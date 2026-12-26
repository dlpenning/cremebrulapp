<?php

namespace App\Controller\Members\Profile;

use App\Entity\User;
use App\Form\UserForm;
use App\Repository\UserRepository;
use App\Service\ProfilePictureStorage;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\File\Exception\FileException;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_USER')]
final class AccountController extends AbstractController
{
    #[Route('/app/members/profile/account/{user}', name: 'members.profile.account', requirements: ['user' => '\d+'], methods: ['GET', 'POST'])]
    public function index(
        UserPasswordHasherInterface $passwordHasher,
        EntityManagerInterface $manager,
        UserRepository $users,
        Request $request,
        ProfilePictureStorage $pictures,
        ?User $user = null,
    ): Response {
        if ($user === null && $request->attributes->get('user') !== null) {
            throw $this->createNotFoundException('Dit lid bestaat niet.');
        }

        if ($user !== null && $user->getId() !== $this->getUser()->getId()) {
            throw $this->createAccessDeniedException('Je kunt alleen je eigen account bewerken.');
        }

        $form = $this->createForm(UserForm::class, [
            'username' => $user?->getUsername(),
            'firstname' => $user?->getFirstname(),
            'lastname' => $user?->getLastname(),
        ], ['is_new' => $user === null]);

        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $raw = $form->getData();

            if ($user !== null && $raw['password'] !== null && $raw['password'] !== '') {
                $currentPassword = $form->get('currentPassword')->getData() ?? '';
                if (!$passwordHasher->isPasswordValid($user, $currentPassword)) {
                    $form->get('currentPassword')->addError(new FormError('Het huidige wachtwoord is onjuist.'));
                }
            }

            $existingUser = $users->findOneBy(['username' => $raw['username']]);

            if ($existingUser !== null && $existingUser->getId() !== $user?->getId()) {
                $form->get('username')->addError(new FormError('Deze gebruikersnaam is al in gebruik.'));
            }

            if ($form->isValid()) {
                $account = $user ?? new User();
                $saveAccount = function () use ($account, $raw, $passwordHasher, $manager): void {
                    if ($raw['password'] !== null && $raw['password'] !== '') {
                        $account->setPassword($passwordHasher->hashPassword($account, $raw['password']));
                    }

                    $account->setUsername($raw['username']);
                    $account->setFirstname($raw['firstname']);
                    $account->setLastname($raw['lastname']);
                    $manager->persist($account);
                };

                $upload = $form->get('profilePicture')->getData();
                if ($upload !== null) {
                    try {
                        $pictures->replace($account, $this->getUser(), $upload, $saveAccount);
                    } catch (FileException $exception) {
                        $form->get('profilePicture')->addError(new FormError($exception->getMessage()));
                    }
                } else {
                    $saveAccount();
                    $manager->flush();
                }

                if ($form->isValid()) {
                    return $this->redirectToRoute('members', status: Response::HTTP_SEE_OTHER);
                }
            }
        }

        return $this->render('pages/members/profile/account.html.twig', [
            'active' => $user !== null ? 'profile' : 'members',
            'user' => $user,
            'form' => $form,
        ]);
    }
}
