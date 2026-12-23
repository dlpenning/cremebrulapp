<?php

namespace App\Tests\Entity;

use App\Entity\BingoCard;
use App\Entity\BingoClass;
use App\Entity\BingoOption;
use App\Entity\BingoSquare;
use App\Entity\User;
use Doctrine\DBAL\DriverManager;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\ORM\EntityManager;
use Doctrine\ORM\Mapping\UnderscoreNamingStrategy;
use Doctrine\ORM\ORMSetup;
use Doctrine\ORM\Tools\SchemaTool;
use PHPUnit\Framework\TestCase;
use Psr\Log\NullLogger;

final class BingoTest extends TestCase
{
    public function testGenerationSelects25DistinctOptionsAndAssignsPositions(): void
    {
        $class = $this->bingoClass(40);
        $user = new User();
        $card = $class->generateCard($user);

        self::assertSame($class, $card->getBingoClass());
        self::assertSame($user, $card->getUser());
        self::assertCount(25, $card->getSquares());
        $selected = [];
        foreach ($card->getSquares() as $position => $square) {
            self::assertSame($position, $square->getPosition());
            self::assertSame($card, $square->getCard());
            self::assertTrue($class->getOptions()->contains($square->getOption()));
            self::assertFalse($square->isCrossedOff());
            $selected[] = spl_object_id($square->getOption());
        }
        self::assertCount(25, array_unique($selected));
    }

    public function testGenerationRequires25Options(): void
    {
        $class = $this->bingoClass(24);

        $this->expectException(\DomainException::class);
        try {
            $class->generateCard(new User());
        } finally {
            self::assertCount(0, $class->getCards());
        }
    }

    public function testUserCannotGenerateAnotherCardForTheSameClass(): void
    {
        $class = $this->bingoClass(25);
        $user = new User();
        $class->generateCard($user);
        self::assertCount(25, $this->bingoClass(25)->generateCard($user)->getSquares());

        $this->expectException(\DomainException::class);
        $class->generateCard($user);
    }

    public function testSquareRejectsAnOptionFromAnotherClass(): void
    {
        $card = $this->bingoClass(25)->generateCard(new User());
        $otherClass = $this->bingoClass(25);

        $this->expectException(\DomainException::class);
        $card->getSquares()->first()->setOption($otherClass->getOptions()->first());
    }

    public function testPositionsMustFitThe5By5Grid(): void
    {
        $this->expectException(\InvalidArgumentException::class);
        (new BingoSquare())->setPosition(25);
    }

    public function testCardsKeepTheirLayoutAndShareCrossedOffStateAfterReload(): void
    {
        $em = $this->entityManager();
        try {
            $class = $this->bingoClass(30);
            $firstUser = $this->user('first');
            $secondUser = $this->user('second');
            $em->persist($firstUser);
            $em->persist($secondUser);
            $first = $class->generateCard($firstUser);
            $second = $class->generateCard($secondUser);
            $em->persist($class);
            $em->flush();
            $firstId = $first->getId();
            $secondId = $second->getId();
            $layout = $this->layout($first);
            $secondLayout = $this->layout($second);
            $sharedId = array_values(array_intersect($layout, $secondLayout))[0];

            $em->clear();
            $option = $em->find(BingoOption::class, $sharedId);
            $option->setCrossedOff(true);
            $em->flush();
            $em->clear();

            $first = $em->find(BingoCard::class, $firstId);
            $second = $em->find(BingoCard::class, $secondId);
            self::assertSame($layout, $this->layout($first));
            self::assertSame($secondLayout, $this->layout($second));
            foreach ([$first, $second] as $card) {
                foreach ($card->getSquares() as $square) {
                    self::assertSame($square->getOption()->getId() === $sharedId, $square->isCrossedOff());
                }
            }

            $em->find(BingoOption::class, $sharedId)->setCrossedOff(false);
            self::assertFalse($first->getSquares()->filter(fn (BingoSquare $square) => $square->getOption()->getId() === $sharedId)->first()->isCrossedOff());
        } finally {
            $em->getConnection()->close();
        }
    }

    public function testDatabaseRejectsDuplicateUserClassCards(): void
    {
        $em = $this->entityManager();
        try {
            $class = $this->bingoClass(25);
            $user = $this->user('first');
            $em->persist($user);
            $class->generateCard($user);
            $em->persist($class);
            $em->flush();

            // Bypass generation to verify the database also protects concurrent requests.
            $em->persist((new BingoCard())->setBingoClass($class)->setUser($user));
            $this->expectException(UniqueConstraintViolationException::class);
            $em->flush();
        } finally {
            $em->getConnection()->close();
        }
    }

    public function testMigrationCreatesUsableTablesAndRollsBackWithForeignKeysEnabled(): void
    {
        require_once dirname(__DIR__, 2).'/migrations/Version20261223122020.php';
        require_once dirname(__DIR__, 2).'/migrations/Version20261223123732.php';
        $em = $this->entityManager();
        $connection = $em->getConnection();
        try {
            foreach (['bingo_square', 'bingo_card', 'bingo_option', 'bingo_class'] as $table) {
                $connection->executeStatement('DROP TABLE '.$table);
            }
            $connection->executeStatement('PRAGMA foreign_keys = ON');
            $schemaManager = $connection->createSchemaManager();
            $migration = new \DoctrineMigrations\Version20261223122020($connection, new NullLogger());
            $migration->up($schemaManager->introspectSchema());
            foreach ($migration->getSql() as $query) {
                $connection->executeStatement($query->getStatement(), $query->getParameters(), $query->getTypes());
            }
            $activeMigration = new \DoctrineMigrations\Version20261223123732($connection, new NullLogger());
            $activeMigration->up($schemaManager->introspectSchema());
            foreach ($activeMigration->getSql() as $query) {
                $connection->executeStatement($query->getStatement(), $query->getParameters(), $query->getTypes());
            }

            $class = $this->bingoClass(25);
            $user = $this->user('migration');
            $em->persist($user);
            $class->generateCard($user);
            $em->persist($class);
            $em->flush();
            self::assertSame(25, (int) $connection->fetchOne('SELECT COUNT(*) FROM bingo_square'));
            self::assertSame([], $connection->fetchAllAssociative('PRAGMA foreign_key_check'));
            self::assertSame([], (new SchemaTool($em))->getUpdateSchemaSql($em->getMetadataFactory()->getAllMetadata()));

            $activeRollback = new \DoctrineMigrations\Version20261223123732($connection, new NullLogger());
            $activeRollback->down($schemaManager->introspectSchema());
            foreach ($activeRollback->getSql() as $query) {
                $connection->executeStatement($query->getStatement(), $query->getParameters(), $query->getTypes());
            }
            self::assertSame(25, (int) $connection->fetchOne('SELECT COUNT(*) FROM bingo_square'));
            self::assertSame([], $connection->fetchAllAssociative('PRAGMA foreign_key_check'));

            $rollback = new \DoctrineMigrations\Version20261223122020($connection, new NullLogger());
            $rollback->down($schemaManager->introspectSchema());
            foreach ($rollback->getSql() as $query) {
                $connection->executeStatement($query->getStatement(), $query->getParameters(), $query->getTypes());
            }
            self::assertFalse($schemaManager->tablesExist(['bingo_class']));
            self::assertSame(1, (int) $connection->fetchOne('SELECT COUNT(*) FROM user'));
        } finally {
            $connection->close();
        }
    }

    private function bingoClass(int $optionCount): BingoClass
    {
        $class = (new BingoClass())->setName('Jaarbingo');
        for ($i = 0; $i < $optionCount; ++$i) {
            $class->addOption((new BingoOption())->setText('Gebeurtenis '.$i));
        }

        return $class;
    }

    private function user(string $username): User
    {
        return (new User())->setUsername($username)->setPassword('unused')->setFirstname('Test')->setLastname('User');
    }

    /** @return list<int> */
    private function layout(BingoCard $card): array
    {
        return array_values($card->getSquares()->map(fn (BingoSquare $square) => $square->getOption()->getId())->toArray());
    }

    private function entityManager(): EntityManager
    {
        $config = ORMSetup::createAttributeMetadataConfiguration([dirname(__DIR__, 2).'/src/Entity'], true);
        $config->setNamingStrategy(new UnderscoreNamingStrategy(CASE_LOWER));
        $em = new EntityManager(DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]), $config);
        (new SchemaTool($em))->createSchema($em->getMetadataFactory()->getAllMetadata());

        return $em;
    }
}
