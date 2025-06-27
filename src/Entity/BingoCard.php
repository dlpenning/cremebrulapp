<?php

namespace App\Entity;

use App\Repository\BingoCardRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: BingoCardRepository::class)]
class BingoCard
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(inversedBy: 'cards')]
    #[ORM\JoinColumn(nullable: false)]
    private ?BingoCardClass $class = null;

    #[ORM\Column(type: Types::ARRAY)]
    private array $options = [];

    #[ORM\Column(type: Types::ARRAY)]
    private array $tickedNonSynced = [];

    public function getId(): ?int
    {
        return $this->id;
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

    public function getOptions(): array
    {
        return $this->options;
    }

    public function setOptions(array $options): static
    {
        $this->options = $options;

        return $this;
    }

    public function getTickedNonSynced(): array
    {
        return $this->tickedNonSynced;
    }

    public function setTickedNonSynced(array $tickedNonSynced): static
    {
        $this->tickedNonSynced = $tickedNonSynced;

        return $this;
    }
}
