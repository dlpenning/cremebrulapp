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

final class StatInfoEditorController extends AbstractController
{
    #[Route('/stat/edit/{stat}', name: 'stats.edit')]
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
            'editing' => is_null($stat) ? null : $stat->getName()
        ]);
    }
}
