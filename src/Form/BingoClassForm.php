<?php

namespace App\Form;

use App\Entity\BingoCard;
use App\Entity\BingoClass;
use App\Entity\BingoOption;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\CollectionType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints as Assert;

final class BingoClassForm extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $class = $builder->getData();
        $entries = array_values($class->getAvailableOptions()->toArray());
        if ($class->getId() === null && $entries === []) {
            for ($i = 0; $i < BingoCard::SQUARE_COUNT; ++$i) {
                $entries[] = new BingoOption();
            }
        }

        $builder
            ->add('name', TextType::class, [
                'label' => 'Naam',
                'attr' => ['maxlength' => 100],
                'constraints' => [
                    new Assert\NotBlank(message: 'Vul een naam in.'),
                    new Assert\Length(max: 100, maxMessage: 'Gebruik maximaal {{ limit }} tekens.'),
                ],
            ])
            ->add('options', CollectionType::class, [
                'label' => 'Vakjes',
                'mapped' => false,
                'data' => $entries,
                'entry_type' => BingoOptionForm::class,
                'entry_options' => ['label' => false, 'required' => false],
                'allow_add' => true,
                'allow_delete' => true,
                'delete_empty' => static fn (?BingoOption $option): bool => $option === null || trim($option->getText() ?? '') === '',
                'by_reference' => false,
            ]);
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults(['data_class' => BingoClass::class]);
    }
}
