<?php

namespace App\Entity;

use App\Repository\BingoSquareRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: BingoSquareRepository::class)]
#[ORM\UniqueConstraint(name: 'UNIQ_BINGO_SQUARE_POSITION', fields: ['card', 'position'])]
#[ORM\UniqueConstraint(name: 'UNIQ_BINGO_SQUARE_OPTION', fields: ['card', 'option'])]
class BingoSquare
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: Types::SMALLINT)]
    private ?int $position = null;

    #[ORM\ManyToOne(inversedBy: 'squares')]
    #[ORM\JoinColumn(nullable: false)]
    private ?BingoCard $card = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?BingoOption $option = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getPosition(): ?int
    {
        return $this->position;
    }

    public function setPosition(int $position): static
    {
        if ($position < 0 || $position >= BingoCard::SQUARE_COUNT) {
            throw new \InvalidArgumentException('A bingo square position must be between 0 and 24.');
        }

        $this->position = $position;

        return $this;
    }

    public function getCard(): ?BingoCard
    {
        return $this->card;
    }

    public function setCard(?BingoCard $card): static
    {
        if ($card !== null && $this->option !== null && $this->option->getBingoClass() !== $card->getBingoClass()) {
            throw new \DomainException('A square must use an option from its card\'s bingo class.');
        }
        $this->card = $card;

        return $this;
    }

    public function getOption(): ?BingoOption
    {
        return $this->option;
    }

    public function isCrossedOff(): bool
    {
        return $this->option?->isCrossedOff() ?? false;
    }

    public function setOption(?BingoOption $option): static
    {
        if ($option !== null && $this->card !== null && $option->getBingoClass() !== $this->card->getBingoClass()) {
            throw new \DomainException('A square must use an option from its card\'s bingo class.');
        }
        $this->option = $option;

        return $this;
    }
}
