<?php

namespace App\Command;

use App\Service\ProfilePictureStorage;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Console\Style\SymfonyStyle;

#[AsCommand(name: 'app:profile-pictures:cleanup', description: 'Verwijder ongebruikte profielfoto’s en bestanden zonder metadata die ouder zijn dan 24 uur.')]
final class CleanupProfilePicturesCommand extends Command
{
    public function __construct(private readonly ProfilePictureStorage $pictures)
    {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $removed = $this->pictures->cleanupUnused();
        (new SymfonyStyle($input, $output))->success(sprintf('%d ongebruikte uploads opgeruimd.', $removed));

        return Command::SUCCESS;
    }
}
