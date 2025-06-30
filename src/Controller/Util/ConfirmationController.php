<?php

namespace App\Controller\Util;

use League\Uri\Uri;
use League\Uri\UriTemplate;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\BadRequestHttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Csrf\CsrfToken;
use Symfony\Component\Security\Csrf\CsrfTokenManagerInterface;

final class ConfirmationController extends AbstractController
{
    public function __construct(private CsrfTokenManagerInterface $csrf) {}

    #[Route('/confirm/', name: 'confirm')]
    public function confirmationPage(Request $req): Response
    {

        $token = $this->csrf->getToken('confirm');

        // Required parameters:
        if (!($req->query->has('action') && $req->query->has('back_action'))) {
            throw new BadRequestHttpException('Missing parameters');
        }

        $active = $req->query->get('active', 'home');

        return $this->render('util/confirmation.html.twig', [
            'active' => $active,
            'msg' => $req->query->get('msg', 'NOT SET, DO NOT TRUST'),
            'token' => $token->getValue(),
            'action' => $req->query->get('action'),
            'back_action' => $req->query->get('back_action'),
            'user' => $this->getUser(),
        ]);
    }

    #[Route('/app/confirm/handle', name: 'confirm.handle')]
    public function confirmationHandle(Request $req) {

        if (!($req->query->has('action') && $req->query->has('token'))) {
            throw new BadRequestHttpException('Missing parameters');
        }

        $token = $req->query->get('token');

        if (!$this->csrf->isTokenValid(new CsrfToken('confirm', $token))) {
            throw new BadRequestHttpException('Invalid CSRF token');
        }

        $this->csrf->removeToken('confirm');

        $confirmedToken = $this->csrf->getToken('confirmed');

        $url = $req->query->get('action');

        $url .= (parse_url($url, PHP_URL_QUERY) ? '&' : '?') . 'confirmed_token=' . $confirmedToken;

        return $this->redirect( $url );

    }
}
