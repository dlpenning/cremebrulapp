<?php

namespace App\Controller\Stats;

use App\Entity\Statistic;
use Doctrine\DBAL\Connection;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class StatController extends AbstractController
{
    #[Route('/app/stats/{stat}', name: 'stats.stat')]
    public function index(Statistic $stat): Response
    {
        return $this->render('pages/stats/stat.html.twig', [
            'stat' => $stat,
            'active' => 'stats'
        ]);
    }

    #[Route('/app/stats/{stat}/value', name: 'stats.stat.value', methods: ['GET'])]
    public function value(Statistic $stat): JsonResponse
    {
        return $this->json(['value' => $stat->getSingletonValue()], headers: [
            'Cache-Control' => 'no-store, private',
        ]);
    }

    #[Route('/app/stats/{stat}/increment', name: 'stats.stat.increment', methods: ['POST'])]
    public function incrementAjax(Statistic $stat, Request $request, Connection $connection): JsonResponse
    {
        return $this->changeValue($stat, $request, $connection, 1);
    }

    #[Route('/app/stats/{stat}/decrease', name: 'stats.stat.decrease', methods: ['POST'])]
    public function decreaseAjax(Statistic $stat, Request $request, Connection $connection): JsonResponse
    {
        return $this->changeValue($stat, $request, $connection, -1);
    }

    private function changeValue(Statistic $stat, Request $request, Connection $connection, int $delta): JsonResponse
    {
        if (!$this->isCsrfTokenValid('stat-counter-'.$stat->getId(), $request->headers->get('X-CSRF-Token'))) {
            return $this->json(['error' => 'Invalid CSRF token'], Response::HTTP_FORBIDDEN, [
                'Cache-Control' => 'no-store, private',
            ]);
        }

        // Database arithmetic prevents concurrent clients from overwriting each other.
        // Read inside the same transaction so the response matches this update.
        $value = $connection->transactional(function (Connection $connection) use ($stat, $delta): int {
            $updated = $connection->executeStatement(
                'UPDATE statistic SET singleton_value = singleton_value + :delta WHERE id = :id',
                ['delta' => $delta, 'id' => $stat->getId()],
            );

            if ($updated !== 1) {
                throw $this->createNotFoundException();
            }

            return (int) $connection->fetchOne(
                'SELECT singleton_value FROM statistic WHERE id = :id',
                ['id' => $stat->getId()],
            );
        });

        return $this->json(['value' => $value], headers: [
            'Cache-Control' => 'no-store, private',
        ]);
    }
}
