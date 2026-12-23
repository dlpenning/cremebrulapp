<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261223123732 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Keep removed bingo options on existing cards while excluding them from new cards.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE bingo_option ADD COLUMN active BOOLEAN DEFAULT 1 NOT NULL');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE bingo_option DROP COLUMN active');
    }
}
