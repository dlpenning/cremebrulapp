<?php

namespace App\Entity;

use App\Repository\BingoCardClassOptionRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: BingoCardClassOptionRepository::class)]
class BingoCardClassOption
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: Types::TEXT)]
    private ?string $text = null;

    #[ORM\Column]
    private ?bool $syncedTicked = null;

    #[ORM\ManyToOne(inversedBy: 'options')]
    #[ORM\JoinColumn(nullable: false)]
    private ?BingoCardClass $class = null;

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

    public function isSyncedTicked(): ?bool
    {
        return $this->syncedTicked;
    }

    public function setSyncedTicked(bool $syncedTicked): static
    {
        $this->syncedTicked = $syncedTicked;

        return $this;
    }

    public function getClass(): ?BingoCardClass
    {
        return $this->class;
    }

    public function setClass(?BingoCardClass $class): static
    {
        $this->class = $class;

        return $this;
    }
}
