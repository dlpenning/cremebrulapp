<?php

namespace App\Form;

use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\FileType;
use Symfony\Component\Form\Extension\Core\Type\PasswordType;
use Symfony\Component\Form\Extension\Core\Type\RepeatedType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

class UserForm extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('password', RepeatedType::class, [
                'type' => PasswordType::class,
                'invalid_message' => 'De velden moeten overeen komen!',
                'required' => $options['is_new'],
                'constraints' => $options['is_new'] ? [new Assert\NotBlank(message: 'Vul een wachtwoord in.')] : [],
                'first_options' => [
                    'label' => $options['is_new'] ? 'Wachtwoord' : 'Nieuw wachtwoord',
                    'attr' => ['autocomplete' => 'new-password'],
                ],
                'second_options' => [
                    'label' => $options['is_new'] ? 'Herhaal Wachtwoord' : 'Herhaal nieuw wachtwoord',
                    'attr' => ['autocomplete' => 'new-password'],
                ],

            ])
            ->add('firstname', TextType::class, [
                'label' => 'Voornaam',
                'constraints' => [
                    new Assert\NotBlank(message: 'Vul een voornaam in.'),
                    new Assert\Length(max: 30, maxMessage: 'Gebruik maximaal {{ limit }} tekens.'),
                ],
            ])
            ->add('lastname', TextType::class, [
                'label' => 'Achternaam',
                'constraints' => [
                    new Assert\NotBlank(message: 'Vul een achternaam in.'),
                    new Assert\Length(max: 30, maxMessage: 'Gebruik maximaal {{ limit }} tekens.'),
                ],
            ])
            ->add('username', TextType::class, [
                'label' => 'Gebruikersnaam',
                'constraints' => [
                    new Assert\NotBlank(message: 'Vul een gebruikersnaam in.'),
                    new Assert\Length(max: 180, maxMessage: 'Gebruik maximaal {{ limit }} tekens.'),
                ],
            ])
            ->add('profilePicture', FileType::class, [
                'label' => 'Profielfoto uploaden',
                'mapped' => false,
                'required' => false,
                'attr' => ['accept' => 'image/jpeg,image/png,image/gif,image/webp'],
                'constraints' => [
                    new Assert\Image(
                        maxSize: '5M',
                        mimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
                        minWidth: 1,
                        minHeight: 1,
                        maxSizeMessage: 'De profielfoto mag maximaal {{ limit }} {{ suffix }} groot zijn.',
                        mimeTypesMessage: 'Kies een JPG-, PNG-, GIF- of WebP-afbeelding.',
                        sizeNotDetectedMessage: 'Kies een geldige afbeelding.',
                    ),
                ],
            ])
        ;

        if (!$options['is_new']) {
            $builder->add('currentPassword', PasswordType::class, [
                'label' => 'Huidig wachtwoord',
                'mapped' => false,
                'required' => false,
                'attr' => ['autocomplete' => 'current-password'],
            ]);
        }
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'is_new' => false,
            // Account editing already uses a session; keep its token independent of stateless form cookies.
            'csrf_token_id' => 'user_account',
        ]);
        $resolver->setAllowedTypes('is_new', 'bool');
    }
}
