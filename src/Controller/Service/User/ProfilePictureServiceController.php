<?php

namespace App\Controller\Service\User;

use App\Entity\User;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\ResponseHeaderBag;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_USER')]
final class ProfilePictureServiceController extends AbstractController
{
    #[Route('/app/service/user/pf/{user}', name: 'service.user.pf')]
    public function index(User $user, KernelInterface $kernel): Response
    {

        $pd = $kernel->getProjectDir();

        $pictureFile = $user->getProfilePicture();

        if ($pictureFile !== null) {
            $response = $this->redirectToRoute('file', ['file' => $pictureFile->getId()]);
        } else {
            $response = $this->file(Path::join($pd, 'public', 'img', 'default_user.jpg'), null, ResponseHeaderBag::DISPOSITION_INLINE);
        }

        $response->headers->set('Cache-Control', 'private, no-store');

        return $response;
    }
}
