<?php

namespace App\Controller\Stats;

use App\Entity\Statistic;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class StatController extends AbstractController
{
    #[Route('/app/stats/{stat}', name: 'stats.stat')]
    public function index(Statistic $stat): Response
    {
        return $this->render('pages/stats/stat.html.twig', [
            'stat' => $stat,
            'active' => 'stats'
        ]);
    }

    // Api route
    #[Route('/app/stats/{stat}/increment', name: 'stats.stat.increment')]
    public function incrementAjax( Statistic $stat, EntityManagerInterface $manager) : JsonResponse {

        $stat->setSingletonValue($stat->getSingletonValue() + 1);
        $manager->persist($stat);
        $manager->flush();

        return $this->json([
            'success' => true,
        ]);
    }

    #[Route('/app/stats/{stat}/decrease', name: 'stats.stat.decrease')]
    public function decreaseAjax( Statistic $stat, EntityManagerInterface $manager) : JsonResponse {

        $stat->setSingletonValue($stat->getSingletonValue() - 1);
        $manager->persist($stat);
        $manager->flush();

        return $this->json([
            'success' => true,
        ]);
    }
}
