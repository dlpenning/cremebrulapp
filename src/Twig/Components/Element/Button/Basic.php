<?php

namespace App\Twig\Components\Element\Button;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent]
final class Basic
{
    public string $text;

    public string $display = 'inline-block';
}
