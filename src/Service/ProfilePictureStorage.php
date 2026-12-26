<?php

namespace App\Service;

use App\Entity\File;
use App\Entity\User;
use App\Repository\FileRepository;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Filesystem\Path;
use Symfony\Component\HttpFoundation\File\Exception\FileException;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\RateLimiter\RateLimiterFactoryInterface;

final class ProfilePictureStorage
{
    private const MAX_STORAGE_BYTES = 20_000_000;
    private const ORPHAN_GRACE_SECONDS = 86400;

    public function __construct(
        #[Autowire(param: 'kernel.project_dir')]
        private readonly string $projectDir,
        private readonly FileRepository $files,
        private readonly UserRepository $users,
        private readonly EntityManagerInterface $manager,
        private readonly Filesystem $filesystem,
        private readonly RateLimiterFactoryInterface $profilePictureUploadLimiter,
        private readonly LoggerInterface $logger,
    ) {
    }

    /** @param callable(): void $saveAccount */
    public function replace(User $account, User $uploader, UploadedFile $upload, callable $saveAccount): void
    {
        $lock = $this->acquireLock();

        try {
            if (!$this->profilePictureUploadLimiter->create((string) $uploader->getId())->consume()->isAccepted()) {
                throw new FileException('Je hebt te vaak een profielfoto geüpload. Probeer het later opnieuw.');
            }

            // The account was loaded before the lock; another request may have replaced its picture.
            if ($account->getId() !== null) {
                $this->manager->refresh($account);
            }

            $this->cleanupUnusedLocked();
            $usedBytes = 0;
            foreach ($this->files->findProfilePictures($uploader) as $file) {
                $usedBytes += $this->storedSize($file);
            }

            $previous = $account->getProfilePicture();
            // Allow replacement at the quota only when the old file can actually be reclaimed.
            if ($previous !== null && $previous->getUploader()?->getId() === $uploader->getId()
                && $this->users->count(['profilePicture' => $previous]) === 1
                && $this->files->count(['path' => $previous->getPath()]) === 1) {
                $usedBytes -= $this->storedSize($previous);
            }

            if ($usedBytes + $upload->getSize() > self::MAX_STORAGE_BYTES) {
                throw new FileException('Je hebt onvoldoende opslagruimte voor deze profielfoto. Je kunt in totaal maximaal 20 MB aan profielfoto’s uploaden.');
            }

            $relativePath = 'profile-pictures/' . bin2hex(random_bytes(16)) . '.' . $upload->guessExtension();
            try {
                $uploadedFile = $upload->move($this->directory(), basename($relativePath));
            } catch (FileException $exception) {
                $this->logger->warning('Could not store profile picture.', ['exception' => $exception]);
                throw new FileException('De profielfoto kon niet worden opgeslagen. Probeer het opnieuw.', previous: $exception);
            }

            try {
                $this->manager->getConnection()->transactional(function () use ($account, $uploader, $relativePath, $saveAccount): void {
                    $picture = (new File())->setPath($relativePath)->setPublic(false);
                    $account->setProfilePicture($picture);
                    $uploader->addUpload($picture);
                    $this->manager->persist($picture);
                    $saveAccount();
                    $this->manager->flush();
                });
            } catch (\Throwable $exception) {
                try {
                    $this->filesystem->remove($uploadedFile->getPathname());
                } catch (\Throwable $cleanupException) {
                    $this->logger->error('Could not remove failed profile picture upload.', ['exception' => $cleanupException]);
                }

                throw $exception;
            }

            // Never remove the previous picture until the new account state has committed.
            try {
                $this->cleanupUnusedLocked();
            } catch (\Throwable $exception) {
                $this->logger->error('Could not clean up unused profile pictures after saving.', ['exception' => $exception]);
            }
        } finally {
            flock($lock, LOCK_UN);
            fclose($lock);
        }
    }

    public function cleanupUnused(): int
    {
        $lock = $this->acquireLock();

        try {
            return $this->cleanupUnusedLocked();
        } finally {
            flock($lock, LOCK_UN);
            fclose($lock);
        }
    }

    private function cleanupUnusedLocked(): int
    {
        $removed = 0;
        foreach ($this->files->findProfilePictures() as $file) {
            if (!$this->isManagedPath($file->getPath()) || $this->users->count(['profilePicture' => $file]) !== 0) {
                continue;
            }

            try {
                $path = $this->storedPath($file);
                if ($path !== null && $this->files->count(['path' => $file->getPath()]) === 1) {
                    $this->filesystem->remove($path);
                }
            } catch (\Throwable $exception) {
                // Retain metadata when removal fails so the file still counts towards its owner's quota.
                $this->logger->warning('Could not remove unused profile picture.', ['file' => $file->getId(), 'exception' => $exception]);
                continue;
            }

            $file->getUploader()?->removeUpload($file);
            $this->manager->remove($file);
            ++$removed;
        }
        $this->manager->flush();

        // Interrupted requests can leave files without metadata. Keep recent files for recovery.
        foreach (new \DirectoryIterator($this->directory()) as $entry) {
            $relativePath = 'profile-pictures/' . $entry->getFilename();
            if (!$entry->isFile() || $entry->isLink() || !$this->isManagedPath($relativePath)
                || $entry->getMTime() > time() - self::ORPHAN_GRACE_SECONDS
                || $this->files->count(['path' => $relativePath]) !== 0) {
                continue;
            }

            try {
                $this->filesystem->remove($entry->getPathname());
                ++$removed;
            } catch (\Throwable $exception) {
                $this->logger->warning('Could not remove abandoned profile picture.', ['exception' => $exception]);
            }
        }

        return $removed;
    }

    private function storedSize(File $file): int
    {
        $path = $this->storedPath($file);
        if ($path === null) {
            return 0;
        }

        $size = filesize($path);
        if ($size === false) {
            throw new FileException('De gebruikte opslagruimte kon niet worden bepaald. Probeer het later opnieuw.');
        }

        return $size;
    }

    private function storedPath(File $file): ?string
    {
        if (!$this->isManagedPath($file->getPath())) {
            return null;
        }

        $directory = realpath($this->directory());
        if ($directory === false) {
            throw new FileException('De opslagruimte is tijdelijk niet beschikbaar. Probeer het later opnieuw.');
        }
        $candidate = $directory . '/' . basename($file->getPath());
        clearstatcache(true, $candidate);
        $path = realpath($candidate);
        if (is_link($candidate) || ($path !== false && (!Path::isBasePath($directory, $path) || !is_file($path)))) {
            throw new FileException('De profielfoto kon niet veilig worden verwerkt.');
        }

        return $path === false ? null : $path;
    }

    private function isManagedPath(?string $path): bool
    {
        return $path !== null && preg_match('~\Aprofile-pictures/[a-f0-9]{32}\.(?:jpe?g|png|gif|webp)\z~', $path) === 1;
    }

    private function directory(): string
    {
        return $this->projectDir . '/private/profile-pictures';
    }

    /** @return resource */
    private function acquireLock()
    {
        try {
            $this->filesystem->mkdir($this->directory());
        } catch (\Throwable $exception) {
            throw new FileException('De profielfoto kon niet worden opgeslagen. Probeer het later opnieuw.', previous: $exception);
        }

        // Uploads and cleanup share one lock on the same filesystem as the pictures.
        try {
            $lock = fopen($this->directory() . '/.storage.lock', 'c');
        } catch (\Throwable $exception) {
            throw new FileException('De opslagruimte is tijdelijk niet beschikbaar. Probeer het later opnieuw.', previous: $exception);
        }
        if ($lock === false) {
            throw new FileException('De opslagruimte is tijdelijk niet beschikbaar. Probeer het later opnieuw.');
        }
        if (!flock($lock, LOCK_EX | LOCK_NB)) {
            fclose($lock);
            throw new FileException('Er wordt al een profielfoto verwerkt. Probeer het opnieuw.');
        }

        return $lock;
    }
}
