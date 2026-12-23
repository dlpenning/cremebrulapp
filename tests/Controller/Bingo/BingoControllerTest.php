<?php

namespace App\Tests\Controller\Bingo;

use App\Entity\BingoCard;
use App\Entity\BingoClass;
use App\Entity\BingoOption;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\Tools\SchemaTool;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class BingoControllerTest extends WebTestCase
{
    private KernelBrowser $client;
    private EntityManagerInterface $em;
    private User $user;
    private array $previousDatabase = [];

    protected function setUp(): void
    {
        // Every request in the test uses this isolated connection, never the local database.
        $this->previousDatabase = [$_ENV['DATABASE_URL'] ?? null, $_SERVER['DATABASE_URL'] ?? null];
        $_ENV['DATABASE_URL'] = $_SERVER['DATABASE_URL'] = 'sqlite:///:memory:';
        $this->client = self::createClient();
        $this->client->disableReboot();
        $this->em = self::getContainer()->get(EntityManagerInterface::class);
        (new SchemaTool($this->em))->createSchema($this->em->getMetadataFactory()->getAllMetadata());
        $this->em->getConnection()->executeStatement('PRAGMA foreign_keys = ON');
        $this->user = $this->user('first');
        $this->client->loginUser($this->user);
    }

    protected function tearDown(): void
    {
        $this->em->getConnection()->close();
        parent::tearDown();
        foreach (['_ENV', '_SERVER'] as $index => $global) {
            if ($this->previousDatabase[$index] === null) {
                unset($GLOBALS[$global]['DATABASE_URL']);
            } else {
                $GLOBALS[$global]['DATABASE_URL'] = $this->previousDatabase[$index];
            }
        }
    }

    public function testOverviewIsAlphabeticalAndFooterLinksToBingo(): void
    {
        $this->bingo('Zomer');
        $this->bingo('avond');
        $crawler = $this->client->request('GET', '/app/bingo');

        self::assertResponseIsSuccessful();
        self::assertSame(['avond', 'Zomer'], $crawler->filter('a p.font-semibold')->each(fn ($node) => $node->text()));
        self::assertSelectorExists('a[href="/app/bingo/new"]');
        self::assertSelectorTextContains('footer', 'Bingo');
        self::assertSelectorTextNotContains('footer', 'Menu');
    }

    public function testNewEditorAcceptsAddedAndRemovedRowsAndGeneratesOnlyOneCard(): void
    {
        $crawler = $this->client->request('GET', '/app/bingo/new');
        self::assertResponseIsSuccessful();
        self::assertSelectorCount(25, '[data-bingo-editor-target="list"] textarea');
        self::assertSelectorExists('template[data-bingo-editor-target="prototype"]');
        $form = $crawler->selectButton('Opslaan')->form();
        $values = $form->getPhpValues();
        $values['bingo_class_form']['name'] = 'Jaarbingo';
        foreach ($values['bingo_class_form']['options'] as $index => &$option) {
            $option['text'] = 'Gebeurtenis '.$index;
        }
        unset($option, $values['bingo_class_form']['options'][2]);
        $values['bingo_class_form']['options'][40] = ['text' => 'Later toegevoegd'];
        $this->client->request('POST', '/app/bingo/new', $values);

        self::assertResponseRedirects(null, 303);
        $class = $this->em->getRepository(BingoClass::class)->findOneBy(['name' => 'Jaarbingo']);
        self::assertCount(25, $class->getAvailableOptions());
        self::assertContains('Later toegevoegd', $class->getOptions()->map(fn ($option) => $option->getText())->toArray());
        $crawler = $this->client->followRedirect();
        self::assertSelectorExists('button[type="submit"]');
        $generate = $crawler->selectButton('Genereer mijn kaart')->form();
        $this->client->submit($generate);
        self::assertResponseRedirects('/app/bingo/'.$class->getId(), 303);
        $this->client->followRedirect();
        self::assertSelectorCount(25, '[data-bingo-card-target="square"]');

        $this->client->submit($generate);
        self::assertResponseRedirects('/app/bingo/'.$class->getId(), 303);
        self::assertSame(1, $this->em->getRepository(BingoCard::class)->count([]));
    }

    public function testInvalidFormCannotPersistAnIncompleteBingo(): void
    {
        $crawler = $this->client->request('GET', '/app/bingo/new');
        $values = $crawler->selectButton('Opslaan')->form()->getPhpValues();
        $values['bingo_class_form']['name'] = 'Te klein';
        $values['bingo_class_form']['options'] = [['text' => 'Eén gebeurtenis']];
        $this->client->request('POST', '/app/bingo/new', $values);

        self::assertResponseStatusCodeSame(422);
        self::assertSelectorTextContains('form', 'Voeg minstens 25 gebeurtenissen toe');
        self::assertSame(0, $this->em->getRepository(BingoClass::class)->count([]));
        self::assertSelectorCount(1, '[data-bingo-editor-target="list"] textarea');
    }

    public function testEditKeepsRemovedOptionsOnExistingCardsButExcludesThemFromNewCards(): void
    {
        $class = $this->bingo('Bestaande bingo');
        $card = $class->generateCard($this->user);
        $this->em->persist($card);
        $this->em->flush();
        $removed = $class->getOptions()->first();
        $removedId = $removed->getId();
        $originalLayout = $card->getSquares()->map(fn ($square) => $square->getOption()->getId())->toArray();

        $crawler = $this->client->request('GET', '/app/bingo/'.$class->getId().'/edit');
        $values = $crawler->selectButton('Opslaan')->form()->getPhpValues();
        $values['bingo_class_form']['name'] = 'Bijgewerkt';
        unset($values['bingo_class_form']['options'][0]);
        $values['bingo_class_form']['options'][30] = ['text' => 'Nieuwe gebeurtenis'];
        $this->client->request('POST', '/app/bingo/'.$class->getId().'/edit', $values);

        self::assertResponseRedirects(null, 303);
        $this->em->clear();
        $class = $this->em->find(BingoClass::class, $class->getId());
        self::assertSame('Bijgewerkt', $class->getName());
        self::assertFalse($this->em->find(BingoOption::class, $removedId)->isActive());
        self::assertCount(25, $class->getAvailableOptions());
        $oldCard = $this->em->find(BingoCard::class, $card->getId());
        self::assertSame($originalLayout, $oldCard->getSquares()->map(fn ($square) => $square->getOption()->getId())->toArray());
        $newCard = $class->generateCard($this->user('second'));
        foreach ($newCard->getSquares() as $square) {
            self::assertNotSame($removedId, $square->getOption()->getId());
        }
    }

    public function testToggleAndPollingShareStateAcrossUsersAndRespectCsrfAndCardMembership(): void
    {
        $class = $this->bingo('Samen');
        $secondUser = $this->user('second');
        $first = $class->generateCard($this->user);
        $second = $class->generateCard($secondUser);
        $this->em->persist($first);
        $this->em->persist($second);
        $this->em->flush();
        $option = $class->getOptions()->first();
        $path = '/app/bingo/'.$class->getId();
        $crawler = $this->client->request('GET', $path);
        $token = $crawler->filter('[data-bingo-card-csrf-value]')->attr('data-bingo-card-csrf-value');

        $this->client->request('POST', $path.'/options/'.$option->getId().'/toggle');
        self::assertResponseStatusCodeSame(403);
        self::assertFalse((bool) $this->em->getConnection()->fetchOne('SELECT crossed_off FROM bingo_option WHERE id = ?', [$option->getId()]));

        $this->client->request('POST', $path.'/options/'.$option->getId().'/toggle', server: ['HTTP_X_CSRF_TOKEN' => $token]);
        self::assertResponseIsSuccessful();
        self::assertSame(25, count($this->payload()['options']));
        self::assertCount(1, array_filter($this->payload()['options'], fn ($row) => $row['id'] === $option->getId() && $row['crossedOff']));
        self::assertTrue($this->client->getResponse()->headers->hasCacheControlDirective('no-store'));

        $this->client->loginUser($secondUser);
        $this->client->request('GET', $path.'/state');
        self::assertResponseIsSuccessful();
        self::assertCount(1, array_filter($this->payload()['options'], fn ($row) => $row['id'] === $option->getId() && $row['crossedOff']));

        $crawler = $this->client->request('GET', $path);
        $secondToken = $crawler->filter('[data-bingo-card-csrf-value]')->attr('data-bingo-card-csrf-value');
        $this->client->request('POST', $path.'/options/'.$option->getId().'/toggle', server: ['HTTP_X_CSRF_TOKEN' => $secondToken]);
        self::assertResponseIsSuccessful();
        self::assertCount(0, array_filter($this->payload()['options'], fn ($row) => $row['crossedOff']));

        $otherClass = $this->bingo('Andere kaart');
        $this->client->request('POST', $path.'/options/'.$otherClass->getOptions()->first()->getId().'/toggle', server: ['HTTP_X_CSRF_TOKEN' => $secondToken]);
        self::assertResponseStatusCodeSame(404);
        $this->client->request('GET', $path.'/options/'.$option->getId().'/toggle');
        self::assertResponseStatusCodeSame(405);
    }

    private function bingo(string $name): BingoClass
    {
        $class = (new BingoClass())->setName($name);
        for ($i = 0; $i < 25; ++$i) {
            $class->addOption((new BingoOption())->setText('Gebeurtenis '.$i));
        }
        $this->em->persist($class);
        $this->em->flush();

        return $class;
    }

    private function user(string $username): User
    {
        $user = (new User())->setUsername($username)->setPassword('unused')->setFirstname('Test')->setLastname('User');
        $this->em->persist($user);
        $this->em->flush();

        return $user;
    }

    private function payload(): array
    {
        return json_decode($this->client->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
    }
}
