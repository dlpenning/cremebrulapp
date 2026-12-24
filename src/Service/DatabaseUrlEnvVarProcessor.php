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
        // Resolve only the SQLite path placeholder, preserving URL-encoded credentials.
        return str_replace('%kernel.project_dir%', $this->projectDir, $getEnv($name));
    }

    public static function getProvidedTypes(): array
    {
        return ['database_url' => 'string'];
    }
}
