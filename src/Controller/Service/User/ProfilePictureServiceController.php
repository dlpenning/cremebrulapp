<?php

namespace App\Controller\Service\User;

use App\Entity\User;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\ResponseHeaderBag;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Routing\Attribute\Route;

final class ProfilePictureServiceController extends AbstractController
{
    #[Route('/app/service/user/pf/{user}', name: 'service.user.pf')]
    public function index(User $user, KernelInterface $kernel): Response
    {

        $pd = $kernel->getProjectDir();

        $pictureFile = $user->getProfilePicture();

        $file = is_null($pictureFile) ? Path::join($pd, 'public', 'img', 'default_user.jpg') : Path::join($pd, 'private', $pictureFile->getPath());

        return $this->file($file, null, ResponseHeaderBag::DISPOSITION_INLINE);
    }
}
