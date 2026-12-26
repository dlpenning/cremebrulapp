<?php

namespace App\Controller\Members\Profile;

use App\Entity\User;
use App\Repository\BingoCardRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapQueryParameter;
use Symfony\Component\Routing\Attribute\Route;

final class ProfileController extends AbstractController
{
    #[Route('/app/members/profile/{user}', name: 'members.profile')]
    public function index(User $user, BingoCardRepository $cards, #[MapQueryParameter] ?bool $fromMembers): Response
    {

        $isYourself = $user->getId() === $this->getUser()->getId();

        return $this->render('pages/members/profile/profile.html.twig', [
            'active' => $isYourself && !$fromMembers ? 'profile' : 'members',
            'user' => $user,
            'is_you' => $isYourself,
            'fromMembers' => $fromMembers,
            'cards' => $cards->findForUser($user),
        ]);
    }
}
