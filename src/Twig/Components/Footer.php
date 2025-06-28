<?php

namespace App\Twig\Components;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent]
final class Footer
{

    /** @var array<string> $links Link Components  */
    public array $links = [];
}
