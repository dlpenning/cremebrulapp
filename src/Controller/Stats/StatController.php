<?php

namespace App\Controller\Stats;

use App\Entity\Statistic;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class StatController extends AbstractController
{
    #[Route('/stats/{stat}', name: 'stats.stat')]
    public function index(Statistic $stat): Response
    {
        return $this->render('pages/stats/stat.html.twig', [
            'stat' => $stat,
            'active' => 'stats'
        ]);
    }
}
