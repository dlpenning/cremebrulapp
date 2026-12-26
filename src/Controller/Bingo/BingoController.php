<?php

namespace App\Controller\Bingo;

use App\Entity\BingoCard;
use App\Entity\BingoClass;
use App\Entity\BingoOption;
use App\Entity\User;
use App\Form\BingoClassForm;
use App\Repository\BingoCardRepository;
use App\Repository\BingoClassRepository;
use App\Service\BingoScoring;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

#[Route('/app/bingo')]
final class BingoController extends AbstractController
{
    #[Route('', name: 'bingo', methods: ['GET'])]
    public function index(BingoClassRepository $classes): Response
    {
        return $this->render('pages/bingo/overview.html.twig', [
            'active' => 'bingo',
            'classes' => $classes->createQueryBuilder('b')->orderBy('LOWER(b.name)', 'ASC')->addOrderBy('b.id', 'ASC')->getQuery()->getResult(),
        ]);
    }

    #[Route('/new', name: 'bingo.new', methods: ['GET', 'POST'])]
    public function new(Request $request, EntityManagerInterface $em): Response
    {
        return $this->editor(new BingoClass(), $request, $em);
    }

    #[Route('/{bingoClass}/edit', name: 'bingo.edit', requirements: ['bingoClass' => '\d+'], methods: ['GET', 'POST'])]
    public function edit(BingoClass $bingoClass, Request $request, EntityManagerInterface $em): Response
    {
        return $this->editor($bingoClass, $request, $em);
    }

    #[Route('/{bingoClass}/delete/confirm', name: 'bingo.delete.confirm', requirements: ['bingoClass' => '\d+'], methods: ['GET'])]
    public function confirmDelete(BingoClass $bingoClass): Response
    {
        $response = $this->render('util/confirmation.html.twig', [
            'active' => 'bingo',
            'msg' => 'Bingokaart ' . $bingoClass->getName() . ' en alle gegenereerde kaarten wilt verwijderen',
            'action' => $this->generateUrl('bingo.delete', ['bingoClass' => $bingoClass->getId()]),
            'back_action' => $this->generateUrl('bingo.edit', ['bingoClass' => $bingoClass->getId()]),
            'csrf_token_id' => 'delete-bingo-' . $bingoClass->getId(),
        ]);
        $response->headers->set('Cache-Control', 'no-store, private');

        return $response;
    }

    #[Route('/{bingoClass}/delete', name: 'bingo.delete', requirements: ['bingoClass' => '\d+'], methods: ['POST'])]
    public function delete(BingoClass $bingoClass, Request $request, EntityManagerInterface $em): Response
    {
        if (!$this->isCsrfTokenValid('delete-bingo-' . $bingoClass->getId(), $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException('Ongeldig formulier.');
        }

        $em->remove($bingoClass);
        $em->flush();

        return $this->redirectToRoute('bingo', status: Response::HTTP_SEE_OTHER);
    }

    #[Route('/{bingoClass}', name: 'bingo.class', requirements: ['bingoClass' => '\d+'], methods: ['GET'])]
    public function enter(BingoClass $bingoClass, BingoCardRepository $cards, #[CurrentUser] User $user): Response
    {
        if ($bingoClass->isDraft()) {
            return $this->redirectToRoute('bingo.edit', ['bingoClass' => $bingoClass->getId()]);
        }

        $card = $cards->findOneBy(['bingoClass' => $bingoClass, 'user' => $user]);
        if ($card !== null) {
            return $this->redirectToRoute('bingo.card', ['card' => $card->getId()]);
        }

        return $this->render('pages/bingo/class.html.twig', [
            'active' => 'bingo',
            'bingoClass' => $bingoClass,
            'players' => $cards->findRankedForClass($bingoClass),
        ]);
    }

    #[Route('/cards/{card}', name: 'bingo.card', requirements: ['card' => '\d+'], methods: ['GET'])]
    public function card(BingoCard $card, BingoCardRepository $cards, #[CurrentUser] User $user): Response
    {
        $bingoClass = $card->getBingoClass();
        if ($bingoClass->isDraft()) {
            return $this->redirectToRoute('bingo.edit', ['bingoClass' => $bingoClass->getId()]);
        }

        return $this->render('pages/bingo/card.html.twig', [
            'active' => 'bingo',
            'bingoClass' => $bingoClass,
            'card' => $card,
            'ownCard' => $cards->findOneBy(['bingoClass' => $bingoClass, 'user' => $user]),
            'players' => $cards->findRankedForClass($bingoClass, null),
        ]);
    }

    #[Route('/{bingoClass}/generate', name: 'bingo.generate', requirements: ['bingoClass' => '\d+'], methods: ['POST'])]
    public function generate(BingoClass $bingoClass, Request $request, EntityManagerInterface $em, BingoCardRepository $cards, BingoScoring $scoring, #[CurrentUser] User $user): Response
    {
        if (!$this->isCsrfTokenValid('bingo-generate-'.$bingoClass->getId(), $request->request->get('_token'))) {
            throw $this->createAccessDeniedException('Ongeldig formulier.');
        }

        if ($bingoClass->isDraft()) {
            return $this->redirectToRoute('bingo.edit', ['bingoClass' => $bingoClass->getId()], Response::HTTP_SEE_OTHER);
        }

        $card = $cards->findOneBy(['bingoClass' => $bingoClass, 'user' => $user]);
        if ($card === null) {
            try {
                $card = $em->getConnection()->transactional(function () use ($em, $bingoClass, $user, $scoring): BingoCard {
                    $card = $bingoClass->generateCard($user);
                    $em->persist($card);
                    $em->flush();
                    $scoring->recalculateForClass($bingoClass->getId());

                    return $card;
                });
            } catch (\DomainException $error) {
                throw new HttpException(Response::HTTP_UNPROCESSABLE_ENTITY, 'Er zijn minstens 25 gebeurtenissen nodig om een kaart te genereren.', $error);
            } catch (UniqueConstraintViolationException) {
                // Another request generated this user's card first; open that card.
                return $this->redirectToRoute('bingo.class', ['bingoClass' => $bingoClass->getId()], Response::HTTP_SEE_OTHER);
            }
        }

        return $this->redirectToRoute('bingo.card', ['card' => $card->getId()], Response::HTTP_SEE_OTHER);
    }

    private function editor(BingoClass $bingoClass, Request $request, EntityManagerInterface $em): Response
    {
        $original = $bingoClass->getAvailableOptions()->toArray();
        $originalTexts = array_map(static fn (BingoOption $option): ?string => $option->getText(), $original);
        $form = $this->createForm(BingoClassForm::class, $bingoClass);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $submitted = $form->get('options')->getData();
            foreach ($original as $key => $option) {
                if (!in_array($option, $submitted, true)) {
                    // Existing squares keep their option and position when the pool changes.
                    $option->setText($originalTexts[$key])->setActive(false);
                }
            }
            foreach ($submitted as $option) {
                $bingoClass->addOption($option->setActive(true));
            }
            $bingoClass->updateDraftState();
            $em->persist($bingoClass);
            $em->flush();

            return $bingoClass->isDraft()
                ? $this->redirectToRoute('bingo', status: Response::HTTP_SEE_OTHER)
                : $this->redirectToRoute('bingo.class', ['bingoClass' => $bingoClass->getId()], Response::HTTP_SEE_OTHER);
        }

        return $this->render('pages/bingo/edit.html.twig', [
            'active' => 'bingo',
            'bingoClass' => $bingoClass,
            'form' => $form,
        ], new Response(status: $form->isSubmitted() ? Response::HTTP_UNPROCESSABLE_ENTITY : Response::HTTP_OK));
    }
}
