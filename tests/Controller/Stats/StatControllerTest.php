<?php

namespace App\Tests\Controller\Stats;

use App\Controller\Stats\StatController;
use App\Entity\Statistic;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\DriverManager;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DependencyInjection\Container;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\Security\Csrf\CsrfToken;
use Symfony\Component\Security\Csrf\CsrfTokenManagerInterface;

final class StatControllerTest extends TestCase
{
    private Connection $connection;
    private StatController $controller;

    protected function setUp(): void
    {
        $this->connection = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
        $this->connection->executeStatement('CREATE TABLE statistic (id INTEGER PRIMARY KEY, singleton_value INTEGER NOT NULL)');
        $this->connection->insert('statistic', ['id' => 1, 'singleton_value' => 10]);

        $csrf = $this->createMock(CsrfTokenManagerInterface::class);
        $csrf->method('isTokenValid')->willReturnCallback(
            static fn (CsrfToken $token): bool => $token->getId() === 'stat-counter-1' && $token->getValue() === 'valid-token',
        );
        $container = new Container();
        $container->set('security.csrf.token_manager', $csrf);
        $this->controller = new StatController();
        $this->controller->setContainer($container);
    }

    protected function tearDown(): void
    {
        $this->connection->close();
    }

    public function testChangesFromStaleClientsUseTheDatabaseValue(): void
    {
        // Both requests have loaded the same old entity value before either writes.
        $first = $this->statistic(10);
        $second = $this->statistic(10);

        $response = $this->controller->incrementAjax($first, $this->request(), $this->connection);
        self::assertSame(['value' => 11], json_decode($response->getContent(), true));
        self::assertTrue($response->headers->hasCacheControlDirective('no-store'));
        self::assertFalse($this->connection->isTransactionActive());

        $response = $this->controller->incrementAjax($second, $this->request(), $this->connection);
        self::assertSame(['value' => 12], json_decode($response->getContent(), true));
        self::assertSame(12, (int) $this->connection->fetchOne('SELECT singleton_value FROM statistic WHERE id = 1'));
    }

    public function testDecreaseReturnsThePersistedValueIncludingNegativeCounts(): void
    {
        $this->connection->update('statistic', ['singleton_value' => 0], ['id' => 1]);
        $response = $this->controller->decreaseAjax($this->statistic(10), $this->request(), $this->connection);

        self::assertSame(['value' => -1], json_decode($response->getContent(), true));
        self::assertSame(-1, (int) $this->connection->fetchOne('SELECT singleton_value FROM statistic WHERE id = 1'));
    }

    public function testInvalidAndMissingCsrfTokensCannotChangeTheCounter(): void
    {
        foreach (['wrong-token', null] as $token) {
            $request = $this->request();
            $request->headers->remove('X-CSRF-Token');
            if ($token !== null) {
                $request->headers->set('X-CSRF-Token', $token);
            }

            $response = $this->controller->incrementAjax($this->statistic(10), $request, $this->connection);
            self::assertSame(403, $response->getStatusCode());
        }

        self::assertSame(10, (int) $this->connection->fetchOne('SELECT singleton_value FROM statistic WHERE id = 1'));
    }

    public function testDeletionBetweenLoadingAndUpdatingReturnsNotFound(): void
    {
        $this->connection->delete('statistic', ['id' => 1]);
        try {
            $this->controller->incrementAjax($this->statistic(10), $this->request(), $this->connection);
            self::fail('A deleted statistic must not return a fabricated value.');
        } catch (NotFoundHttpException) {
            self::assertFalse($this->connection->isTransactionActive());
        }
    }

    public function testPollingReturnsAnUncacheableSnapshot(): void
    {
        $response = $this->controller->value($this->statistic(42));

        self::assertSame(['value' => 42], json_decode($response->getContent(), true));
        self::assertTrue($response->headers->hasCacheControlDirective('no-store'));
        self::assertTrue($response->headers->hasCacheControlDirective('private'));
    }

    private function statistic(int $value): Statistic
    {
        $stat = (new Statistic())->setSingletonValue($value);
        (new \ReflectionProperty(Statistic::class, 'id'))->setValue($stat, 1);

        return $stat;
    }

    private function request(): Request
    {
        return Request::create('/app/stats/1/increment', 'POST', server: ['HTTP_X_CSRF_TOKEN' => 'valid-token']);
    }
}
