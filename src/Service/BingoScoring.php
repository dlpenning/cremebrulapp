<?php

namespace App\Service;

use App\Entity\BingoCard;
use Doctrine\DBAL\Connection;

final class BingoScoring
{
    public function __construct(private readonly Connection $connection)
    {
    }

    public function recalculateForClass(int $classId): void
    {
        $rows = $this->connection->fetchAllAssociative(
            'SELECT c.id, s.position, o.crossed_off FROM bingo_card c
             LEFT JOIN bingo_square s ON s.card_id = c.id LEFT JOIN bingo_option o ON o.id = s.option_id
             WHERE c.bingo_class_id = :class',
            ['class' => $classId],
        );

        $grids = [];
        foreach ($rows as $row) {
            $id = (int) $row['id'];
            $grids[$id] ??= array_fill(0, BingoCard::SQUARE_COUNT, false);
            if ($row['position'] !== null) {
                $grids[$id][(int) $row['position']] = (bool) $row['crossed_off'];
            }
        }

        foreach ($grids as $id => $grid) {
            $score = $this->calculate($grid);
            $this->connection->update('bingo_card', [
                'bingo_count' => $score['bingoCount'],
                'distance_to_bingo' => $score['distanceToBingo'],
            ], ['id' => $id]);
        }
    }

    /**
     * @param array<int, bool> $grid Crossed-off status indexed by square position (0–24).
     * @return array{bingoCount: int, distanceToBingo: int}
     */
    private function calculate(array $grid): array
    {
        $size = BingoCard::GRID_SIZE;
        $lines = [];
        $diagonal = [];
        $reverseDiagonal = [];
        for ($i = 0; $i < $size; ++$i) {
            $row = [];
            $column = [];
            for ($j = 0; $j < $size; ++$j) {
                $row[] = $i * $size + $j;
                $column[] = $j * $size + $i;
            }
            $lines[] = $row;
            $lines[] = $column;
            $diagonal[] = $i * $size + $i;
            $reverseDiagonal[] = $i * $size + ($size - 1 - $i);
        }
        $lines[] = $diagonal;
        $lines[] = $reverseDiagonal;

        $bingoCount = 0;
        $distance = $size;
        foreach ($lines as $line) {
            $missing = 0;
            foreach ($line as $position) {
                if (!$grid[$position]) {
                    ++$missing;
                }
            }
            if ($missing === 0) {
                ++$bingoCount;
            }
            $distance = min($distance, $missing);
        }

        return ['bingoCount' => $bingoCount, 'distanceToBingo' => $distance];
    }
}
