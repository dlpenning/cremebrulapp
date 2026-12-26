<?php

namespace App\Controller\Members;

use App\Entity\User;
use App\Repository\UserRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class OverviewController extends AbstractController
{
    #[Route('/app/members/', name: 'members')]
    public function index(UserRepository $userRepository): Response
    {

        $members = $userRepository->findAll();
        shuffle($members);
        return $this->render('pages/members/overview.html.twig', [
            'active' => 'members',
            'users' => $members,
        ]);
    }
}
