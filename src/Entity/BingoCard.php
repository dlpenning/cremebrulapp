<?php

namespace App\Entity;

use App\Repository\BingoCardRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: BingoCardRepository::class)]
#[ORM\UniqueConstraint(name: 'UNIQ_BINGO_CARD_USER_CLASS', fields: ['user', 'bingoClass'])]
class BingoCard
{
    public const GRID_SIZE = 5;
    public const SQUARE_COUNT = self::GRID_SIZE * self::GRID_SIZE;

    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\ManyToOne(inversedBy: 'cards')]
    #[ORM\JoinColumn(nullable: false)]
    private ?BingoClass $bingoClass = null;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private ?User $user = null;

    #[ORM\Column(options: ['default' => 0])]
    private int $bingoCount = 0;

    #[ORM\Column(options: ['default' => 5])]
    private int $distanceToBingo = self::GRID_SIZE;

    /**
     * @var Collection<int, BingoSquare>
     */
    #[ORM\OneToMany(targetEntity: BingoSquare::class, mappedBy: 'card', cascade: ['persist'], orphanRemoval: true)]
    #[ORM\OrderBy(['position' => 'ASC'])]
    private Collection $squares;

    public function __construct()
    {
        $this->squares = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getBingoCount(): int
    {
        return $this->bingoCount;
    }

    public function getDistanceToBingo(): int
    {
        return $this->distanceToBingo;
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

    public function getUser(): ?User
    {
        return $this->user;
    }

    public function setUser(?User $user): static
    {
        $this->user = $user;

        return $this;
    }

    /**
     * @return Collection<int, BingoSquare>
     */
    public function getSquares(): Collection
    {
        return $this->squares;
    }

    public function addSquare(BingoSquare $square): static
    {
        if (!$this->squares->contains($square)) {
            if ($this->squares->count() >= self::SQUARE_COUNT) {
                throw new \DomainException('A bingo card can contain at most 25 squares.');
            }
            foreach ($this->squares as $existing) {
                if ($existing->getPosition() === $square->getPosition() || $existing->getOption() === $square->getOption()) {
                    throw new \DomainException('Each position and option can appear only once on a bingo card.');
                }
            }
            $square->setCard($this);
            $this->squares->add($square);
        }

        return $this;
    }

    public function removeSquare(BingoSquare $square): static
    {
        if ($this->squares->removeElement($square)) {
            // set the owning side to null (unless already changed)
            if ($square->getCard() === $this) {
                $square->setCard(null);
            }
        }

        return $this;
    }
}
