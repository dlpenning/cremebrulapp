<?php

namespace App\Controller\Service\User;

use App\Entity\User;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\ResponseHeaderBag;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_USER')]
final class ProfilePictureServiceController extends AbstractController
{
    #[Route('/app/service/user/pf/{user}', name: 'service.user.pf')]
    public function index(User $user, KernelInterface $kernel, Request $request): Response
    {
        $pd = $kernel->getProjectDir();

        $pictureFile = $user->getProfilePicture();

        if ($pictureFile !== null) {
            $directory = realpath($pd . '/private');
            $path = $directory !== false && $pictureFile->getPath() !== null
                ? realpath($directory . '/' . $pictureFile->getPath())
                : false;

            if ($path === false || !Path::isBasePath($directory, $path) || !is_file($path) || !is_readable($path)) {
                throw $this->createNotFoundException('Dit bestand bestaat niet.');
            }

            $response = $this->file($path, null, ResponseHeaderBag::DISPOSITION_INLINE);
        } else {
            $response = $this->file(Path::join($pd, 'public', 'img', 'default_user.jpg'), null, ResponseHeaderBag::DISPOSITION_INLINE);
        }

        // Only cache URLs identifying the current picture; replacements get a new URL.
        $version = (string) ($pictureFile?->getId() ?? 'default');
        $response->headers->set('Cache-Control', $request->query->get('v') === $version
            ? 'private, max-age=86400'
            : 'private, no-store');
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        return $response;
    }
}
