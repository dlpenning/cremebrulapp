<?php

namespace App\Twig\Components;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent]
final class TopTray
{
    public bool $showBack = true;
    public ?string $backHref = null;

    /** @var list<array{href: string, icon: string, name: string}> */
    public array $actions = [];
}
