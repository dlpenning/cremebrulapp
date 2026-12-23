<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261223122020 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add bingo classes, shared options and positioned user cards.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE bingo_class (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, name VARCHAR(100) NOT NULL)');
        $this->addSql('CREATE TABLE bingo_card (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, bingo_class_id INTEGER NOT NULL, user_id INTEGER NOT NULL, CONSTRAINT FK_3999E97C8FC7DB7B FOREIGN KEY (bingo_class_id) REFERENCES bingo_class (id) NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_3999E97CA76ED395 FOREIGN KEY (user_id) REFERENCES user (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_3999E97C8FC7DB7B ON bingo_card (bingo_class_id)');
        $this->addSql('CREATE INDEX IDX_3999E97CA76ED395 ON bingo_card (user_id)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_BINGO_CARD_USER_CLASS ON bingo_card (user_id, bingo_class_id)');
        $this->addSql('CREATE TABLE bingo_option (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, bingo_class_id INTEGER NOT NULL, text CLOB NOT NULL, crossed_off BOOLEAN NOT NULL, CONSTRAINT FK_541BCEB18FC7DB7B FOREIGN KEY (bingo_class_id) REFERENCES bingo_class (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_541BCEB18FC7DB7B ON bingo_option (bingo_class_id)');
        $this->addSql('CREATE TABLE bingo_square (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, card_id INTEGER NOT NULL, option_id INTEGER NOT NULL, position SMALLINT NOT NULL, CONSTRAINT FK_C37EA6A84ACC9A20 FOREIGN KEY (card_id) REFERENCES bingo_card (id) NOT DEFERRABLE INITIALLY IMMEDIATE, CONSTRAINT FK_C37EA6A8A7C41D6F FOREIGN KEY (option_id) REFERENCES bingo_option (id) NOT DEFERRABLE INITIALLY IMMEDIATE)');
        $this->addSql('CREATE INDEX IDX_C37EA6A84ACC9A20 ON bingo_square (card_id)');
        $this->addSql('CREATE INDEX IDX_C37EA6A8A7C41D6F ON bingo_square (option_id)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_BINGO_SQUARE_POSITION ON bingo_square (card_id, position)');
        $this->addSql('CREATE UNIQUE INDEX UNIQ_BINGO_SQUARE_OPTION ON bingo_square (card_id, option_id)');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE bingo_square');
        $this->addSql('DROP TABLE bingo_card');
        $this->addSql('DROP TABLE bingo_option');
        $this->addSql('DROP TABLE bingo_class');
    }
}
