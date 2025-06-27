<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250627144220 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TEMPORARY TABLE __temp__bingo_card_class_option AS SELECT id, text, synced_ticked FROM bingo_card_class_option');
        $this->addSql('DROP TABLE bingo_card_class_option');
        $this->addSql('CREATE TABLE bingo_card_class_option (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, class_id INTEGER NOT NULL, text CLOB NOT NULL, synced_ticked BOOLEAN NOT NULL, CONSTRAINT FK_C4FBA84EA000B10 FOREIGN KEY (class_id) REFERENCES bingo_card_class (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('INSERT INTO bingo_card_class_option (id, text, synced_ticked) SELECT id, text, synced_ticked FROM __temp__bingo_card_class_option');
        $this->addSql('DROP TABLE __temp__bingo_card_class_option');
        $this->addSql('CREATE INDEX IDX_C4FBA84EA000B10 ON bingo_card_class_option (class_id)');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TEMPORARY TABLE __temp__bingo_card_class_option AS SELECT id, text, synced_ticked FROM bingo_card_class_option');
        $this->addSql('DROP TABLE bingo_card_class_option');
        $this->addSql('CREATE TABLE bingo_card_class_option (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, text CLOB NOT NULL, synced_ticked BOOLEAN NOT NULL)');
        $this->addSql('INSERT INTO bingo_card_class_option (id, text, synced_ticked) SELECT id, text, synced_ticked FROM __temp__bingo_card_class_option');
        $this->addSql('DROP TABLE __temp__bingo_card_class_option');
    }
}
