<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Initial MySQL/MariaDB schema generated from the entity mappings and Messenger schema.
 * Use only for a new installation; the SQLite history remains in migrations/.
 */
final class Version20261224143000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create the initial MySQL/MariaDB schema, including the Messenger queue.';
    }

    public function isTransactional(): bool
    {
        // MySQL DDL commits implicitly.
        return false;
    }

    public function up(Schema $schema): void
    {
        $this->abortIf(!($this->connection->getDatabasePlatform() instanceof AbstractMySQLPlatform), 'This migration requires MySQL or MariaDB.');

        // Refuse to overwrite a populated or partially initialized application schema.
        foreach (['bingo_card', 'bingo_class', 'bingo_option', 'bingo_square', 'file', 'statistic', 'statistic_log', 'user', 'messenger_messages'] as $table) {
            $this->abortIf($schema->hasTable($table), 'Initial installation requires an empty application schema; table already exists: '.$table);
        }

        $this->addSql('CREATE TABLE bingo_card (id INT AUTO_INCREMENT NOT NULL, bingo_class_id INT NOT NULL, user_id INT NOT NULL, bingo_count INT DEFAULT 0 NOT NULL, distance_to_bingo INT DEFAULT 5 NOT NULL, INDEX IDX_3999E97C8FC7DB7B (bingo_class_id), INDEX IDX_3999E97CA76ED395 (user_id), UNIQUE INDEX UNIQ_BINGO_CARD_USER_CLASS (user_id, bingo_class_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE bingo_class (id INT AUTO_INCREMENT NOT NULL, name VARCHAR(100) NOT NULL, draft TINYINT(1) DEFAULT 1 NOT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE bingo_option (id INT AUTO_INCREMENT NOT NULL, bingo_class_id INT NOT NULL, text LONGTEXT NOT NULL, crossed_off TINYINT(1) NOT NULL, active TINYINT(1) DEFAULT 1 NOT NULL, INDEX IDX_541BCEB18FC7DB7B (bingo_class_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE bingo_square (id INT AUTO_INCREMENT NOT NULL, card_id INT NOT NULL, option_id INT NOT NULL, position SMALLINT NOT NULL, INDEX IDX_C37EA6A84ACC9A20 (card_id), INDEX IDX_C37EA6A8A7C41D6F (option_id), UNIQUE INDEX UNIQ_BINGO_SQUARE_POSITION (card_id, position), UNIQUE INDEX UNIQ_BINGO_SQUARE_OPTION (card_id, option_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE file (id INT AUTO_INCREMENT NOT NULL, uploader_id INT DEFAULT NULL, created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\', path LONGTEXT NOT NULL, public TINYINT(1) NOT NULL, INDEX IDX_8C9F361016678C77 (uploader_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE statistic (id INT AUTO_INCREMENT NOT NULL, name VARCHAR(100) NOT NULL, mode VARCHAR(12) NOT NULL, singleton_value INT NOT NULL, permission_read VARCHAR(30) DEFAULT NULL, permission_write VARCHAR(30) DEFAULT NULL, PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE statistic_log (id INT AUTO_INCREMENT NOT NULL, statistic_id INT NOT NULL, created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\', INDEX IDX_99BF28C153B6268F (statistic_id), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE user (id INT AUTO_INCREMENT NOT NULL, profile_picture_id INT DEFAULT NULL, username VARCHAR(180) NOT NULL, roles LONGTEXT NOT NULL COMMENT \'(DC2Type:json)\', password VARCHAR(255) NOT NULL, firstname VARCHAR(30) NOT NULL, lastname VARCHAR(30) NOT NULL, INDEX IDX_8D93D649292E8AE2 (profile_picture_id), UNIQUE INDEX UNIQ_IDENTIFIER_USERNAME (username), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('CREATE TABLE messenger_messages (id BIGINT AUTO_INCREMENT NOT NULL, body LONGTEXT NOT NULL, headers LONGTEXT NOT NULL, queue_name VARCHAR(190) NOT NULL, created_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\', available_at DATETIME NOT NULL COMMENT \'(DC2Type:datetime_immutable)\', delivered_at DATETIME DEFAULT NULL COMMENT \'(DC2Type:datetime_immutable)\', INDEX IDX_75EA56E0FB7336F0 (queue_name), INDEX IDX_75EA56E0E3BD61CE (available_at), INDEX IDX_75EA56E016BA31DB (delivered_at), PRIMARY KEY(id)) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
        $this->addSql('ALTER TABLE bingo_card ADD CONSTRAINT FK_3999E97C8FC7DB7B FOREIGN KEY (bingo_class_id) REFERENCES bingo_class (id)');
        $this->addSql('ALTER TABLE bingo_card ADD CONSTRAINT FK_3999E97CA76ED395 FOREIGN KEY (user_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE bingo_option ADD CONSTRAINT FK_541BCEB18FC7DB7B FOREIGN KEY (bingo_class_id) REFERENCES bingo_class (id)');
        $this->addSql('ALTER TABLE bingo_square ADD CONSTRAINT FK_C37EA6A84ACC9A20 FOREIGN KEY (card_id) REFERENCES bingo_card (id)');
        $this->addSql('ALTER TABLE bingo_square ADD CONSTRAINT FK_C37EA6A8A7C41D6F FOREIGN KEY (option_id) REFERENCES bingo_option (id)');
        $this->addSql('ALTER TABLE file ADD CONSTRAINT FK_8C9F361016678C77 FOREIGN KEY (uploader_id) REFERENCES user (id)');
        $this->addSql('ALTER TABLE statistic_log ADD CONSTRAINT FK_99BF28C153B6268F FOREIGN KEY (statistic_id) REFERENCES statistic (id)');
        $this->addSql('ALTER TABLE user ADD CONSTRAINT FK_8D93D649292E8AE2 FOREIGN KEY (profile_picture_id) REFERENCES file (id)');
    }

    public function down(Schema $schema): void
    {
        $this->abortIf(!($this->connection->getDatabasePlatform() instanceof AbstractMySQLPlatform), 'This migration requires MySQL or MariaDB.');

        $this->addSql('ALTER TABLE bingo_card DROP FOREIGN KEY FK_3999E97C8FC7DB7B');
        $this->addSql('ALTER TABLE bingo_card DROP FOREIGN KEY FK_3999E97CA76ED395');
        $this->addSql('ALTER TABLE bingo_option DROP FOREIGN KEY FK_541BCEB18FC7DB7B');
        $this->addSql('ALTER TABLE bingo_square DROP FOREIGN KEY FK_C37EA6A84ACC9A20');
        $this->addSql('ALTER TABLE bingo_square DROP FOREIGN KEY FK_C37EA6A8A7C41D6F');
        $this->addSql('ALTER TABLE file DROP FOREIGN KEY FK_8C9F361016678C77');
        $this->addSql('ALTER TABLE statistic_log DROP FOREIGN KEY FK_99BF28C153B6268F');
        $this->addSql('ALTER TABLE user DROP FOREIGN KEY FK_8D93D649292E8AE2');
        $this->addSql('DROP TABLE bingo_card');
        $this->addSql('DROP TABLE bingo_class');
        $this->addSql('DROP TABLE bingo_option');
        $this->addSql('DROP TABLE bingo_square');
        $this->addSql('DROP TABLE file');
        $this->addSql('DROP TABLE statistic');
        $this->addSql('DROP TABLE statistic_log');
        $this->addSql('DROP TABLE user');
        $this->addSql('DROP TABLE messenger_messages');
    }
}
