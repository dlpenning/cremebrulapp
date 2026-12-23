<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261223125120 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Mark bingo classes with fewer than 25 available options as drafts.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE bingo_class ADD COLUMN draft BOOLEAN DEFAULT 1 NOT NULL');
        $this->addSql('UPDATE bingo_class SET draft = CASE WHEN (SELECT COUNT(*) FROM bingo_option WHERE bingo_option.bingo_class_id = bingo_class.id AND active = 1) < 25 THEN 1 ELSE 0 END');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE bingo_class DROP COLUMN draft');
    }
}
