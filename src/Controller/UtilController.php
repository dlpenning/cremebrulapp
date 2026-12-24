<?php

namespace App\Controller;

use Doctrine\Migrations\DependencyFactory;
use Doctrine\Migrations\Metadata\AvailableMigration;
use Doctrine\Migrations\MigratorConfiguration;
use Doctrine\Migrations\Version\Direction;
use Psr\Log\LoggerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/util', name: 'util', env: 'dev')]
final class UtilController extends AbstractController
{
    public function __construct(
        #[Autowire(service: 'doctrine.migrations.dependency_factory')]
        private readonly DependencyFactory $migrations,
        private readonly LoggerInterface $logger,
        #[Autowire(param: 'kernel.project_dir')]
        private readonly string $projectDir,
    ) {
    }

    #[Route('', name: '', methods: ['GET'])]
    public function index(Request $request): Response
    {
        $versions = [];
        $available = [];
        $executed = null;
        $error = null;

        try {
            $available = $this->migrations->getMigrationPlanCalculator()->getMigrations()->getItems();
            if ($available === []) {
                $error = 'Geen migratiebestanden gevonden. Upload de volledige map migrations/ met alle Version*.php-bestanden naar de projectmap op de server.';
            }
        } catch (\Throwable $exception) {
            $this->logger->error('Could not discover migration files.', ['exception' => $exception]);
            $error = 'De migratiebestanden konden niet worden geladen. Controleer de map migrations/ en de serverlogs.';
        }

        if ($available !== []) {
            try {
                $executed = $this->migrations->getMetadataStorage()->getExecutedMigrations();
            } catch (\Throwable $exception) {
                $this->logger->error('Could not read migration status.', ['exception' => $exception]);
                $error = 'De migratiestatus kon niet worden opgehaald. Controleer DATABASE_URL en probeer de migratieopslag te synchroniseren. Bekijk bij aanhoudende problemen de serverlogs.';
            }
        }

        foreach ($available as $migration) {
            $versions[] = [
                'version' => (string) $migration->getVersion(),
                'executed' => $executed?->hasMigration($migration->getVersion()),
            ];
        }

        $response = $this->render('pages/util/index.html.twig', [
            'active' => 'util',
            'versions' => $versions,
            'error' => $error,
            'result' => $request->getSession()->remove('util_migration_result'),
        ]);
        $response->headers->set('Cache-Control', 'no-store, private');

        return $response;
    }

    #[Route('/migrations', name: '.migrations', methods: ['POST'])]
    public function migrations(Request $request): Response
    {
        if (!$this->isCsrfTokenValid('util_migrations', $request->request->getString('_token'))) {
            throw $this->createAccessDeniedException('Ongeldig CSRF-token. Vernieuw de pagina en probeer het opnieuw.');
        }

        $action = $request->request->getString('action');
        if (!in_array($action, ['migrate', 'sync_metadata'], true)) {
            throw $this->createNotFoundException('Onbekende actie.');
        }

        // Serialize utility actions across requests on this installation.
        $lock = fopen($this->projectDir . '/var/migrations.lock', 'c');
        if ($lock === false) {
            throw new \RuntimeException('Could not open the migration lock.');
        }

        try {
            if (!flock($lock, LOCK_EX | LOCK_NB)) {
                $result = ['success' => false, 'message' => 'Er wordt al een migratieactie uitgevoerd. Probeer het later opnieuw.'];
            } elseif ($action === 'migrate' && count($this->migrations->getMigrationPlanCalculator()->getMigrations()) === 0) {
                $result = ['success' => false, 'message' => 'Geen migratiebestanden gevonden. Upload eerst de volledige map migrations/ met alle Version*.php-bestanden naar de projectmap op de server.'];
            } else {
                $this->migrations->getMetadataStorage()->ensureInitialized();
                $message = 'De migratieopslag is gesynchroniseerd.';

                if ($action === 'migrate') {
                    $pending = $this->migrations->getMigrationStatusCalculator()->getNewMigrations();
                    $versions = array_map(
                        static fn (AvailableMigration $migration) => $migration->getVersion(),
                        $pending->getItems(),
                    );
                    $plan = $this->migrations->getMigrationPlanCalculator()->getPlanForVersions($versions, Direction::UP);

                    if (count($plan) > 0) {
                        $configuration = new MigratorConfiguration();
                        $configuration->setAllOrNothing($this->migrations->getConfiguration()->isAllOrNothing());
                        $this->migrations->getMigrator()->migrate($plan, $configuration);
                    }

                    $message = count($plan) === 0
                        ? 'Er zijn geen openstaande migraties.'
                        : sprintf('%d migratie(s) succesvol uitgevoerd.', count($plan));
                }

                $result = ['success' => true, 'message' => $message];
            }
        } catch (\Throwable $exception) {
            $this->logger->error('Migration utility action failed.', ['action' => $action, 'exception' => $exception]);
            $result = ['success' => false, 'message' => 'De actie is mislukt. Sommige migraties kunnen al zijn uitgevoerd. Controleer de status en bekijk de serverlogs voor details.'];
        } finally {
            flock($lock, LOCK_UN);
            fclose($lock);
        }

        $request->getSession()->set('util_migration_result', $result);

        return $this->redirectToRoute('util', status: Response::HTTP_SEE_OTHER);
    }
}
