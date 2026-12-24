<?php

namespace App\Controller\Members\Profile;

use App\Entity\File;
use App\Entity\User;
use App\Form\UserForm;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\File\Exception\FileException;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\KernelInterface;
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
        KernelInterface $kernel,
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
            $existingUser = $users->findOneBy(['username' => $raw['username']]);

            if ($existingUser !== null && $existingUser->getId() !== $user?->getId()) {
                $form->get('username')->addError(new FormError('Deze gebruikersnaam is al in gebruik.'));
            }

            $upload = $form->get('profilePicture')->getData();
            $uploadedFile = null;
            $picture = null;

            if ($form->isValid() && $upload !== null) {
                $relativePath = 'profile-pictures/' . bin2hex(random_bytes(16)) . '.' . $upload->guessExtension();

                try {
                    $uploadedFile = $upload->move(
                        $kernel->getProjectDir() . '/private/profile-pictures',
                        basename($relativePath),
                    );
                    $picture = (new File())
                        ->setPath($relativePath)
                        ->setPublic(false);
                } catch (FileException) {
                    $form->get('profilePicture')->addError(new FormError('De profielfoto kon niet worden opgeslagen. Probeer het opnieuw.'));
                }
            }

            if ($form->isValid()) {
                $user ??= new User();

                try {
                    if ($raw['password'] !== null && $raw['password'] !== '') {
                        $user->setPassword($passwordHasher->hashPassword($user, $raw['password']));
                    }

                    $user->setUsername($raw['username']);
                    $user->setFirstname($raw['firstname']);
                    $user->setLastname($raw['lastname']);

                    if ($picture !== null) {
                        $user->setProfilePicture($picture);
                        $this->getUser()->addUpload($picture);
                        $manager->persist($picture);
                    }

                    $manager->persist($user);
                    $manager->flush();
                } catch (\Throwable $exception) {
                    // A failed save must not leave the new upload on disk.
                    if ($uploadedFile !== null) {
                        unlink($uploadedFile->getPathname());
                    }

                    throw $exception;
                }

                return $this->redirectToRoute('members', status: Response::HTTP_SEE_OTHER);
            }
        }

        return $this->render('pages/members/profile/account.html.twig', [
            'active' => 'members',
            'user' => $user,
            'form' => $form,
        ]);
    }
}
