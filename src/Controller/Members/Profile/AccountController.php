<?php

namespace App\Controller\Members\Profile;

use App\Entity\User;
use App\Form\UserForm;
use Cassandra\Type\UserType;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;

final class AccountController extends AbstractController
{
    #[Route('/app/members/profile/account/{user}', name: 'members.profile.account')]
    public function index( UserPasswordHasherInterface $passwordHasher, EntityManagerInterface $manager, Request $request, ?User $user = null): Response
    {

        $isNew = is_null($user);

        $form = $this->createForm(UserForm::class, [
            'username' => $user?->getUsername(),
            'firstname' => $user?->getFirstname(),
            'lastname' => $user?->getLastname(),
        ]);

        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {

            $raw = $form->getData();

            if (is_null($user)) {
                $user = new User();
            }

            if ($raw['password'] !== null) {
                $user->setPassword( $passwordHasher->hashPassword($user, $raw['password']) );
            }

            $user->setUsername($raw['username']);
            $user->setFirstname($raw['firstname']);
            $user->setLastname($raw['lastname']);

            $manager->persist($user);
            $manager->flush();

            return $this->redirectToRoute('members');
        }

        return $this->render('pages/members/profile/account.html.twig', [
            'active' => 'members',
            'user' => $user,
            'form' => $form
        ]);
    }
}
