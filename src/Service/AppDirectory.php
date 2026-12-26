<?php

namespace App\Service;

final class AppDirectory
{
    public function all(): array
    {
        return [
            [
                'name' => 'Bingo',
                'description' => 'De befaamde Bingo',
                'icon' => 'heroicons:squares-2x2-16-solid',
                'route' => 'bingo',
            ],
            [
                'name' => 'Statistiekies',
                'description' => 'Dingetjes bijhouden',
                'icon' => 'heroicons:chart-bar-16-solid',
                'route' => 'stats',
            ],
        ];
    }
}
