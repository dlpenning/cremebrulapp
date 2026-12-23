<?php

namespace App\Entity;

use App\Repository\BingoOptionRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: BingoOptionRepository::class)]
class BingoOption
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: Types::TEXT)]
    private ?string $text = null;

    #[ORM\Column]
    private bool $crossedOff = false;

    #[ORM\Column(options: ['default' => true])]
    private bool $active = true;

    #[ORM\ManyToOne(inversedBy: 'options')]
    #[ORM\JoinColumn(nullable: false)]
    private ?BingoClass $bingoClass = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getText(): ?string
    {
        return $this->text;
    }

    public function setText(string $text): static
    {
        $this->text = $text;

        return $this;
    }

    public function isCrossedOff(): bool
    {
        return $this->crossedOff;
    }

    public function setCrossedOff(bool $crossedOff): static
    {
        $this->crossedOff = $crossedOff;

        return $this;
    }

    public function isActive(): bool
    {
        return $this->active;
    }

    public function setActive(bool $active): static
    {
        $this->active = $active;

        return $this;
    }

    public function getBingoClass(): ?BingoClass
    {
        return $this->bingoClass;
    }

    public function setBingoClass(?BingoClass $bingoClass): static
    {
        $this->bingoClass = $bingoClass;

        return $this;
    }
}
