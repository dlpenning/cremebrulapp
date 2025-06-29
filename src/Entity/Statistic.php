<?php

namespace App\Entity;

use App\Repository\StatisticRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: StatisticRepository::class)]
class Statistic
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 100)]
    private ?string $name = null;

    #[ORM\Column(length: 12)]
    private ?string $mode = null;

    #[ORM\Column]
    private ?int $singletonValue = null;

    #[ORM\Column(length: 30, nullable: true)]
    private ?string $permissionRead = null;

    #[ORM\Column(length: 30, nullable: true)]
    private ?string $permissionWrite = null;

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

    public function getMode(): ?string
    {
        return $this->mode;
    }

    public function setMode(string $mode): static
    {
        $this->mode = $mode;

        return $this;
    }

    public function getSingletonValue(): ?int
    {
        return $this->singletonValue;
    }

    public function setSingletonValue(int $singletonValue): static
    {
        $this->singletonValue = $singletonValue;

        return $this;
    }

    public function getPermissionRead(): ?string
    {
        return $this->permissionRead;
    }

    public function setPermissionRead(?string $permissionRead): static
    {
        $this->permissionRead = $permissionRead;

        return $this;
    }

    public function getPermissionWrite(): ?string
    {
        return $this->permissionWrite;
    }

    public function setPermissionWrite(?string $permissionWrite): static
    {
        $this->permissionWrite = $permissionWrite;

        return $this;
    }
}
