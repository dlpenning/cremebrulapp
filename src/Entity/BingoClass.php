<?php

namespace App\Entity;

use App\Repository\BingoClassRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: BingoClassRepository::class)]
class BingoClass
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 100)]
    private ?string $name = null;

    #[ORM\Column(options: ['default' => true])]
    private bool $draft = true;

    /**
     * @var Collection<int, BingoOption>
     */
    #[ORM\OneToMany(targetEntity: BingoOption::class, mappedBy: 'bingoClass', cascade: ['persist'], orphanRemoval: true)]
    private Collection $options;

    /**
     * @var Collection<int, BingoCard>
     */
    #[ORM\OneToMany(targetEntity: BingoCard::class, mappedBy: 'bingoClass', cascade: ['persist'], orphanRemoval: true)]
    private Collection $cards;

    public function __construct()
    {
        $this->options = new ArrayCollection();
        $this->cards = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function generateCard(User $user): BingoCard
    {
        if ($this->isDraft()) {
            throw new \DomainException('A draft bingo class cannot generate cards.');
        }

        foreach ($this->cards as $card) {
            if ($card->getUser() === $user || ($user->getId() !== null && $card->getUser()?->getId() === $user->getId())) {
                throw new \DomainException('This user already has a card for this bingo class.');
            }
        }

        $options = $this->getAvailableOptions()->toArray();
        if (count($options) < BingoCard::SQUARE_COUNT) {
            throw new \DomainException('A bingo class needs at least 25 options to generate a card.');
        }

        shuffle($options);
        $card = (new BingoCard())->setBingoClass($this)->setUser($user);
        foreach (array_slice($options, 0, BingoCard::SQUARE_COUNT) as $position => $option) {
            $card->addSquare((new BingoSquare())->setPosition($position)->setOption($option));
        }
        $this->addCard($card);

        return $card;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;

        return $this;
    }

    public function isDraft(): bool
    {
        return $this->draft;
    }

    public function updateDraftState(): static
    {
        $this->draft = $this->getAvailableOptions()->count() < BingoCard::SQUARE_COUNT;

        return $this;
    }

    /**
     * @return Collection<int, BingoOption>
     */
    public function getOptions(): Collection
    {
        return $this->options;
    }

    /** @return Collection<int, BingoOption> */
    public function getAvailableOptions(): Collection
    {
        return $this->options->filter(static fn (BingoOption $option): bool => $option->isActive());
    }

    public function addOption(BingoOption $option): static
    {
        if (!$this->options->contains($option)) {
            $this->options->add($option);
            $option->setBingoClass($this);
        }

        return $this->updateDraftState();
    }

    public function removeOption(BingoOption $option): static
    {
        if ($this->options->removeElement($option)) {
            // set the owning side to null (unless already changed)
            if ($option->getBingoClass() === $this) {
                $option->setBingoClass(null);
            }
        }

        return $this->updateDraftState();
    }

    /**
     * @return Collection<int, BingoCard>
     */
    public function getCards(): Collection
    {
        return $this->cards;
    }

    public function addCard(BingoCard $card): static
    {
        if (!$this->cards->contains($card)) {
            $this->cards->add($card);
            $card->setBingoClass($this);
        }

        return $this;
    }

    public function removeCard(BingoCard $card): static
    {
        if ($this->cards->removeElement($card)) {
            // set the owning side to null (unless already changed)
            if ($card->getBingoClass() === $this) {
                $card->setBingoClass(null);
            }
        }

        return $this;
    }
}
