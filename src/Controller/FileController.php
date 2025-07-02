<?php

namespace App\Controller;

use App\Entity\File;
use Psr\Container\ContainerExceptionInterface;
use Psr\Container\NotFoundExceptionInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\ResponseHeaderBag;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\HttpKernel\KernelInterface;
use Symfony\Component\Routing\Attribute\Route;

final class FileController extends AbstractController
{
    #[Route('/file/{file}', name: 'file')]
    public function index(File $file, KernelInterface $kernel): Response
    {
        if ($this->getUser() === null && !$file->isPublic()) {
            throw new BadRequestHttpException('You are not allowed to access this file.');
        }

        $pd = $kernel->getProjectDir();

        $path = Path::join($pd, './private/') . '/' . $file->getPath();

        if (!file_exists($path)) {
            throw new BadRequestHttpException('File is invalid.');
        }

        return $this->file($path, null, ResponseHeaderBag::DISPOSITION_INLINE);
    }
}
