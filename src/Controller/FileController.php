<?php

namespace App\Controller;

use App\Entity\File;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\ResponseHeaderBag;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[IsGranted('ROLE_USER')]
final class FileController extends AbstractController
{
    #[Route('/file/{file}', name: 'file', requirements: ['file' => '\d+'], methods: ['GET'])]
    public function index(File $file, KernelInterface $kernel): Response
    {
        $directory = realpath($kernel->getProjectDir() . '/private');
        $path = $directory !== false && $file->getPath() !== null
            ? realpath($directory . '/' . $file->getPath())
            : false;

        if ($path === false || !Path::isBasePath($directory, $path) || !is_file($path) || !is_readable($path)) {
            throw $this->createNotFoundException('Dit bestand bestaat niet.');
        }

        $response = $this->file($path, null, ResponseHeaderBag::DISPOSITION_INLINE);
        $response->headers->set('Cache-Control', 'private, no-store');
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        return $response;
    }
}
