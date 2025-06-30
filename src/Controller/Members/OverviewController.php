<?php

namespace App\Controller\Members;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class OverviewController extends AbstractController
{
    #[Route('/app/members/', name: 'members')]
    public function index(): Response
    {
        return $this->render('pages/members/overview.html.twig', [
            'active' => 'members',
            'members' => [
                [
                    'name' => 'Daan',
                ]
            ]
        ]);
    }
}
