<?php

namespace App\Entity;

use App\Repository\BingoCardClassRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: BingoCardClassRepository::class)]
class BingoCardClass
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 50)]
    private ?string $name = null;

    #[ORM\Column]
    private ?bool $synced = null;

    /**
     * @var Collection<int, BingoCard>
     */
    #[ORM\OneToMany(targetEntity: BingoCard::class, mappedBy: 'class', orphanRemoval: true)]
    private Collection $cards;

    /**
     * @var Collection<int, BingoCardClassOption>
     */
    #[ORM\OneToMany(targetEntity: BingoCardClassOption::class, mappedBy: 'class', orphanRemoval: true)]
    private Collection $options;

    public function __construct()
    {
        $this->cards = new ArrayCollection();
        $this->options = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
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

    public function isSynced(): ?bool
    {
        return $this->synced;
    }

    public function setSynced(bool $synced): static
    {
        $this->synced = $synced;

        return $this;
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
            $card->setClass($this);
        }

        return $this;
    }

    public function removeCard(BingoCard $card): static
    {
        if ($this->cards->removeElement($card)) {
            // set the owning side to null (unless already changed)
            if ($card->getClass() === $this) {
                $card->setClass(null);
            }
        }

        return $this;
    }

    /**
     * @return Collection<int, BingoCardClassOption>
     */
    public function getOptions(): Collection
    {
        return $this->options;
    }

    public function addOption(BingoCardClassOption $option): static
    {
        if (!$this->options->contains($option)) {
            $this->options->add($option);
            $option->setClass($this);
        }

        return $this;
    }

    public function removeOption(BingoCardClassOption $option): static
    {
        if ($this->options->removeElement($option)) {
            // set the owning side to null (unless already changed)
            if ($option->getClass() === $this) {
                $option->setClass(null);
            }
        }

        return $this;
    }
}
