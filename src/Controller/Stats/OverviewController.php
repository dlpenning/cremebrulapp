<?php

namespace App\Controller\Stats;

use App\Repository\StatisticRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class OverviewController extends AbstractController
{
    #[Route('/app/stats/', name: 'stats')]
    public function index(StatisticRepository $statisticRepository): Response
    {

        $allStats = $statisticRepository->findAll();

        return $this->render('pages/stats/overview.html.twig', ['active' => 'stats', 'stats' => $allStats, 'user' => $this->getUser()]);
    }
}
