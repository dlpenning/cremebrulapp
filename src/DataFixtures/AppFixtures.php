<?php

namespace App\DataFixtures;

use App\Entity\File;
use App\Entity\User;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AppFixtures extends Fixture
{

    public function __construct(private UserPasswordHasherInterface $passwordHasher)
    {
    }

    public function load(ObjectManager $manager): void
    {


        $user = new User();
        $user->setUsername('admin');
        $user->setPassword($this->passwordHasher->hashPassword($user, 'admin'));
        $user->setFirstname('Daan');
        $user->setLastname('Penning');


        $file = new File();
        $file->setUploader($user);
        $file->setPath('user.jpg');
        $file->setPublic(true);

        $user->setProfilePicture($file);

        $manager->persist($user);
        $manager->persist($file);

        // $product = new Product();
        // $manager->persist($product);

        $manager->flush();
    }
}
