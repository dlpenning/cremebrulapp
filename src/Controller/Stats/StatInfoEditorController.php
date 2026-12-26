<?php

namespace App\Controller\Stats;

use App\Entity\Statistic;
use App\Form\StatInfoForm;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class StatInfoEditorController extends AbstractController
{
    #[Route('/app/stat/edit/{stat}', name: 'stats.edit')]
    public function index(Request $request, EntityManagerInterface $manager, ?Statistic $stat = null): Response
    {

        $form = $this->createForm(StatInfoForm::class , $stat);

        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $stat = $form->getData();
            $manager->persist($stat);
            $manager->flush();

            return $this->redirectToRoute('stats');
        }
        return $this->render('pages/stats/edit.html.twig', [
            'active' => 'stats',
            'form' => $form,
            'editing' => is_null($stat) ? null : $stat->getName(),
            'stat' => $stat,
        ]);
    }

    #[Route('/app/stat/delete/{stat}/confirm', name: 'stats.delete.confirm', requirements: ['stat' => '\d+'], methods: ['GET'])]
    public function confirmDelete(Statistic $stat): Response
    {
        $response = $this->render('util/confirmation.html.twig', [
            'active' => 'stats',
            'msg' => 'Statistiek ' . $stat->getName() . ' wilt verwijderen',
            'action' => $this->generateUrl('stats.delete', ['stat' => $stat->getId()]),
            'back_action' => $this->generateUrl('stats.stat', ['stat' => $stat->getId()]),
            'csrf_token_id' => 'delete-statistic-' . $stat->getId(),
        ]);
        $response->headers->set('Cache-Control', 'no-store, private');

        return $response;
    }

    #[Route('/app/stat/delete/{stat}', name: 'stats.delete', requirements: ['stat' => '\d+'], methods: ['POST'])]
    public function delete(Request $request, Statistic $stat, EntityManagerInterface $manager): Response
    {
        if (!$this->isCsrfTokenValid('delete-statistic-' . $stat->getId(), $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException('Ongeldig formulier.');
        }

        $manager->remove($stat);
        $manager->flush();

        return $this->redirectToRoute('stats', status: Response::HTTP_SEE_OTHER);
    }
}
