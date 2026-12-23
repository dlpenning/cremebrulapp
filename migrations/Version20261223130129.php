<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261223130129 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Store bingo counts and distance to bingo, including scores for existing cards.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE bingo_card ADD COLUMN bingo_count INTEGER DEFAULT 0 NOT NULL');
        $this->addSql('ALTER TABLE bingo_card ADD COLUMN distance_to_bingo INTEGER DEFAULT 5 NOT NULL');

        // Backfill the five rows, five columns and two diagonals without relying on application code.
        $positions = [];
        for ($i = 0; $i < 5; ++$i) {
            for ($j = 0; $j < 5; ++$j) {
                $positions[] = sprintf('(%d, %d)', $i, $i * 5 + $j);
                $positions[] = sprintf('(%d, %d)', $i + 5, $j * 5 + $i);
            }
            $positions[] = sprintf('(10, %d)', $i * 6);
            $positions[] = sprintf('(11, %d)', $i * 5 + 4 - $i);
        }
        $values = implode(', ', $positions);
        $this->addSql('WITH line_positions(line_index, square_position) AS (VALUES '.$values.'),
            distances AS (
                SELECT c.id AS card_id, l.line_index,
                       SUM(CASE WHEN o.crossed_off = 1 THEN 0 ELSE 1 END) AS missing
                FROM bingo_card c CROSS JOIN line_positions l
                LEFT JOIN bingo_square s ON s.card_id = c.id AND s.position = l.square_position
                LEFT JOIN bingo_option o ON o.id = s.option_id
                GROUP BY c.id, l.line_index
            )
            UPDATE bingo_card SET
                bingo_count = (SELECT COUNT(*) FROM distances WHERE card_id = bingo_card.id AND missing = 0),
                distance_to_bingo = (SELECT MIN(missing) FROM distances WHERE card_id = bingo_card.id)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE bingo_card DROP COLUMN distance_to_bingo');
        $this->addSql('ALTER TABLE bingo_card DROP COLUMN bingo_count');
    }
}
