<?php

namespace App\Controller\Stats;

use App\Entity\Statistic;
use App\Form\StatInfoForm;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Csrf\CsrfToken;
use Symfony\Component\Security\Csrf\CsrfTokenManagerInterface;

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

    #[Route('/app/stat/delete/{stat}', name: 'stats.delete')]
    public function delete( Request $req, Statistic $stat, CsrfTokenManagerInterface $csrf, EntityManagerInterface $manager ): Response {

        if (!$req->query->has('confirmed_token')) {
            $this->addFlash('error', 'Invalid CSRF token');
            return $this->redirectToRoute('stats');
        }

        if (!$csrf->isTokenValid(new CsrfToken('confirmed', $req->query->get('confirmed_token')))) {
            $this->addFlash('error', 'Invalid CSRF token');
            return $this->redirectToRoute('stats');
        }

        $csrf->removeToken('confirmed');

        $manager->remove($stat);
        $manager->flush();

        return $this->redirectToRoute('stats');

    }
}
