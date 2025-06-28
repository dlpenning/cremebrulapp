<?php

namespace App\Twig\Components;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent]
final class FooterLink
{

    public string $icon = 'heroicons:home-16-solid';
    public string $text = 'Home';
    public string $href = '#';

}
