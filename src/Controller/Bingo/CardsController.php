<?php

namespace App\Controller\Bingo;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class CardsController extends AbstractController
{
    #[Route('/bingo', name: 'app_bingo_cards')]
    public function index(): Response
    {
        return $this->render('pages/bingo/cards.html.twig', []);
    }
}
