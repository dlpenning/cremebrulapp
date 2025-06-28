<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20250628120707 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        // this up() migration is auto-generated, please modify it to your needs
        $this->addSql('DROP TABLE bingo_card');
        $this->addSql('DROP TABLE bingo_card_class');
        $this->addSql('DROP TABLE bingo_card_class_option');
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs
        $this->addSql('CREATE TABLE bingo_card (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, class_id INTEGER NOT NULL, options CLOB NOT NULL COLLATE "BINARY" --(DC2Type:array)
        , ticked_non_synced CLOB NOT NULL COLLATE "BINARY" --(DC2Type:array)
        , CONSTRAINT FK_3999E97CEA000B10 FOREIGN KEY (class_id) REFERENCES bingo_card_class (id) ON UPDATE NO ACTION ON DELETE NO ACTION NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_3999E97CEA000B10 ON bingo_card (class_id)');
        $this->addSql('CREATE TABLE bingo_card_class (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, name VARCHAR(50) NOT NULL COLLATE "BINARY", synced BOOLEAN NOT NULL)');
        $this->addSql('CREATE TABLE bingo_card_class_option (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, class_id INTEGER NOT NULL, text CLOB NOT NULL COLLATE "BINARY", synced_ticked BOOLEAN NOT NULL, CONSTRAINT FK_C4FBA84EA000B10 FOREIGN KEY (class_id) REFERENCES bingo_card_class (id) ON UPDATE NO ACTION ON DELETE NO ACTION NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_C4FBA84EA000B10 ON bingo_card_class_option (class_id)');
    }
}
