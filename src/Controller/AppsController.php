<?php

namespace App\Controller;

use App\Service\AppDirectory;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class AppsController extends AbstractController
{
    #[Route('/app/apps', name: 'apps', methods: ['GET'])]
    public function index(AppDirectory $directory): Response
    {
        return $this->render('pages/apps/overview.html.twig', [
            'active' => 'apps',
            'apps' => $directory->all(),
        ]);
    }
}
