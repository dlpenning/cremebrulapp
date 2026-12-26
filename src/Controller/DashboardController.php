<?php

namespace App\Controller;

use App\Entity\User;
use App\Repository\BingoCardRepository;
use App\Service\AppDirectory;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

final class DashboardController extends AbstractController
{
    #[Route('/app/', name: 'dashboard')]
    public function index(BingoCardRepository $cards, AppDirectory $directory, #[CurrentUser] User $user): Response
    {
        return $this->render('pages/dashboard.html.twig', [
            'active' => 'home',
            'apps' => $directory->all(),
            'user' => $user,
            'cards' => $cards->findForUser($user),
        ]);
    }
}
