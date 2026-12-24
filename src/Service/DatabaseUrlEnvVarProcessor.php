<?php

namespace App\Service;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\DependencyInjection\EnvVarProcessorInterface;

final class DatabaseUrlEnvVarProcessor implements EnvVarProcessorInterface
{
    public function __construct(
        #[Autowire(param: 'kernel.project_dir')]
        private readonly string $projectDir,
    ) {
    }

    public function getEnv(string $prefix, string $name, \Closure $getEnv): string
    {
        $url = $getEnv($name);

        if ($prefix === 'database_migrations_path') {
            $scheme = strtolower((string) parse_url($url, PHP_URL_SCHEME));

            return $this->projectDir . (in_array($scheme, ['mysql', 'mysql2', 'pdo-mysql', 'mysqli'], true)
                ? '/migrations/mysql'
                : '/migrations');
        }

        // Resolve only the SQLite path placeholder, preserving URL-encoded credentials.
        return str_replace('%kernel.project_dir%', $this->projectDir, $url);
    }

    public static function getProvidedTypes(): array
    {
        return ['database_url' => 'string', 'database_migrations_path' => 'string'];
    }
}
