<?php

namespace App\Controller\Bingo;

use App\Entity\BingoCard;
use App\Entity\User;
use App\Repository\BingoCardRepository;
use App\Service\BingoScoring;
use Doctrine\DBAL\Connection;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

#[Route('/app/bingo/cards/{card}', requirements: ['card' => '\d+'])]
final class BingoApiController extends AbstractController
{
    #[Route('/state', name: 'bingo.state', methods: ['GET'])]
    public function state(BingoCard $card, Connection $connection, BingoCardRepository $cards, #[CurrentUser] User $user): JsonResponse
    {
        if ($card->getBingoClass()->isDraft()) {
            return $this->json(['error' => 'Deze bingokaart is nog een concept.'], Response::HTTP_CONFLICT, ['Cache-Control' => 'no-store, private']);
        }

        $data = $connection->transactional(fn (): array => $this->payload($card, $connection, $cards, $user));

        return $this->json($data, headers: ['Cache-Control' => 'no-store, private']);
    }

    #[Route('/options/{option}/toggle', name: 'bingo.toggle', requirements: ['option' => '\d+'], methods: ['POST'])]
    public function toggle(BingoCard $card, int $option, Request $request, Connection $connection, BingoCardRepository $cards, BingoScoring $scoring, #[CurrentUser] User $user): JsonResponse
    {
        if (!$this->isCsrfTokenValid('bingo-toggle-'.$card->getId(), $request->headers->get('X-CSRF-Token'))) {
            return $this->json(['error' => 'Ongeldige CSRF-token.'], Response::HTTP_FORBIDDEN, ['Cache-Control' => 'no-store, private']);
        }

        $bingoClass = $card->getBingoClass();
        if ($bingoClass->isDraft()) {
            return $this->json(['error' => 'Deze bingokaart is nog een concept.'], Response::HTTP_CONFLICT, ['Cache-Control' => 'no-store, private']);
        }

        $data = $connection->transactional(function (Connection $connection) use ($card, $bingoClass, $option, $user, $cards, $scoring): array {
            // Toggle in SQL so simultaneous users cannot overwrite a stale entity value.
            $updated = $connection->executeStatement(
                'UPDATE bingo_option SET crossed_off = CASE WHEN crossed_off = TRUE THEN FALSE ELSE TRUE END
                 WHERE id = :option AND bingo_class_id = :class
                 AND EXISTS (SELECT 1 FROM bingo_square s WHERE s.option_id = bingo_option.id AND s.card_id = :card)',
                ['option' => $option, 'class' => $bingoClass->getId(), 'card' => $card->getId()],
            );
            if ($updated !== 1) {
                throw $this->createNotFoundException();
            }

            // Read fresh option values and update every player's score in this transaction.
            $scoring->recalculateForClass($bingoClass->getId());

            return $this->payload($card, $connection, $cards, $user);
        });

        return $this->json($data, headers: ['Cache-Control' => 'no-store, private']);
    }

    private function payload(BingoCard $card, Connection $connection, BingoCardRepository $cards, User $user): array
    {
        $score = $connection->fetchAssociative('SELECT bingo_count, distance_to_bingo FROM bingo_card WHERE id = :card', ['card' => $card->getId()]);
        if ($score === false) {
            throw $this->createNotFoundException();
        }

        $rows = $connection->fetchAllAssociative(
            'SELECT o.id, o.text, o.crossed_off FROM bingo_option o
             INNER JOIN bingo_square s ON s.option_id = o.id WHERE s.card_id = :card ORDER BY s.position',
            ['card' => $card->getId()],
        );

        return [
            'options' => array_map(static fn (array $row): array => [
                'id' => (int) $row['id'], 'text' => $row['text'], 'crossedOff' => (bool) $row['crossed_off'],
            ], $rows),
            'bingoCount' => (int) $score['bingo_count'],
            'distanceToBingo' => (int) $score['distance_to_bingo'],
            'playersHtml' => $this->renderView('pages/bingo/_players.html.twig', [
                'players' => $cards->findRankedForClass($card->getBingoClass(), $card),
                'viewerId' => $user->getId(),
            ]),
        ];
    }
}
