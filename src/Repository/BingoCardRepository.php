<?php

namespace App\Repository;

use App\Entity\BingoCard;
use App\Entity\BingoClass;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<BingoCard>
 */
class BingoCardRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, BingoCard::class);
    }

    /** @return list<array{id: int, bingoCount: int, distanceToBingo: int, userId: int, firstname: string, lastname: string}> */
    public function findRankedForClass(BingoClass $bingoClass, ?BingoCard $exclude = null): array
    {
        // Scalar results read the latest scores, including updates made through DBAL.
        $query = $this->createQueryBuilder('c')
            ->select('c.id AS id', 'c.bingoCount AS bingoCount', 'c.distanceToBingo AS distanceToBingo', 'u.id AS userId', 'u.firstname AS firstname', 'u.lastname AS lastname')
            ->innerJoin('c.user', 'u')
            ->andWhere('c.bingoClass = :class')
            ->setParameter('class', $bingoClass)
            ->orderBy('c.bingoCount', 'DESC')
            ->addOrderBy('c.distanceToBingo', 'ASC')
            ->addOrderBy('LOWER(u.firstname)', 'ASC')
            ->addOrderBy('LOWER(u.lastname)', 'ASC')
            ->addOrderBy('c.id', 'ASC');

        if ($exclude !== null) {
            $query->andWhere('c.id != :exclude')->setParameter('exclude', $exclude->getId());
        }

        return $query->getQuery()->getArrayResult();
    }
}
