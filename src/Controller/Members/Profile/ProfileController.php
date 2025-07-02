<?php

namespace App\Controller\Members\Profile;

use App\Entity\User;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class ProfileController extends AbstractController
{
    #[Route('/members/profile/{user}', name: 'members.profile')]
    public function index(User $user): Response
    {

        $isYourself = $user->getId() === $this->getUser()->getId();

        return $this->render('pages/members/profile/profile.html.twig', [
            'active' => 'members',
            'user' => $user,
            'is_you' => $isYourself,
        ]);
    }
}
