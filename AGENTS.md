# Cremebrulapp

## Purpose and current scope

Cremebrulapp is a private application for a friend group to track shared counters
and statistics. It also has member profiles, account management and shared event
bingo cards, including drafts with fewer than 25 options.

The interface uses mostly Dutch text, although Symfony's configured default
locale is `en`. Preserve the existing language and visual style when adding UI.

## Technology stack

| Area | Implementation |
| --- | --- |
| Backend | PHP, Symfony 7.3, Composer, Symfony Flex |
| Persistence | Doctrine ORM 3, DBAL 3, Doctrine Migrations; PHP attributes for mapping |
| Rendering | Twig, Symfony UX Twig Components, Symfony UX Icons (Heroicons) |
| Frontend behavior | Hotwire: Symfony UX Turbo and Stimulus; plain JavaScript controllers |
| Styling | Tailwind CSS 4.1 through PostCSS 8 and `@tailwindcss/postcss`; Nunito Sans font |
| Asset build | Webpack 5 with Symfony Webpack Encore 5, Babel and the Symfony Stimulus bridge |
| Forms and authentication | Symfony Forms, Validator, Security, CSRF protection, session authentication |
| Supporting packages | Symfony Mailer, Notifier, Messenger with Doctrine transport, Monolog |
| Development tools | PHPUnit 12.2, BrowserKit, CSS Selector, MakerBundle, Doctrine Fixtures, Symfony profiler |

`composer.json` declares PHP >=8.2, but the locked PHPUnit dependency requires
PHP >=8.3 for development/test installations. Composer and npm lockfiles record
the resolved dependency versions.

The committed `.env` selects SQLite via `DATABASE_URL`, and existing migrations
contain SQLite SQL. Docker Compose separately provides PostgreSQL 16 and, in its
development override, Mailpit. Check the effective database configuration before
working on migrations; the Compose database is not the committed default.

React and React DOM are listed in `package.json`, but the React Encore preset is
disabled and the current application uses Twig and Stimulus. TypeScript and Sass
loaders are also disabled. The active asset pipeline is Encore.

## Code organization and behavior

- `src/Controller/`: attribute-based routes and controllers grouped by feature,
  including `Stats`, `Members`, profile pictures, authentication and confirmation.
  Services use Symfony autowiring and autoconfiguration (`config/services.yaml`).
- `src/Entity/` and `src/Repository/`: Doctrine entities and repositories under
  the `App\` namespace. `Statistic` holds a name, mode and integer
  `singletonValue`. `StatisticLog` exists, but counter mutations currently update
  `singletonValue` directly without writing logs. `User` stores account/profile
  data; `File` stores file metadata and a relative storage path.
- `src/Form/`: Symfony form types for statistic information and user accounts.
- `templates/`: `base.html.twig` loads Encore's `app` CSS and JavaScript;
  `app.html.twig` adds application navigation; `layout.html.twig` adds a content
  container. Feature pages live in `templates/pages/`.
- `src/Twig/Components/` and `templates/components/`: reusable buttons, footer
  navigation and form fields, registered with `#[AsTwigComponent]`.
- `assets/app.js`: frontend entry point importing `bootstrap.js` and
  `styles/app.css`. `bootstrap.js` starts Stimulus; `controllers.json` enables
  Turbo eagerly and disables the Mercure Turbo Stream controller.
- `assets/controllers/`: Stimulus controllers. `stat_controls_controller.js`
  connects to Twig through `data-controller`, values, targets and actions. It
  optimistically updates the displayed count, then fetches JSON from Symfony
  increment/decrease routes. The existing fetch calls use the default GET method.
- `assets/styles/app.css`: Tailwind 4's `@import "tailwindcss"` entry point plus
  a few custom styles. PostCSS is configured in `postcss.config.mjs`.
- `migrations/`: versioned Doctrine database migrations.
- `private/`: files served through controllers; `public/img/`: public images and
  the default profile picture. File metadata is stored in the database.
- `config/packages/`: framework and bundle configuration. Security uses a
  username-based Doctrine user provider, form login with CSRF and remember-me.
  The configured `^/app` access rule requires `ROLE_USER`; routes outside that
  prefix need their own access considerations.
- `tests/`: PHPUnit bootstrap; there are currently no test cases. Test settings
  live in `phpunit.dist.xml`, including strict handling of warnings/notices and
  deprecations. Doctrine adds a test database name suffix in the test environment.

## Development commands

Run commands from the repository root:

```sh
composer install
npm ci
npm run dev                         # Build development assets once
npm run watch                       # Rebuild assets when sources change
npm run dev-server                  # Encore development server (assets)
npm run build                       # Production assets
php bin/console debug:router
php bin/console lint:twig templates
php bin/console lint:yaml config
php bin/phpunit
php bin/console doctrine:migrations:diff
php bin/console doctrine:migrations:migrate
```

Install Composer dependencies before npm dependencies: the UX Turbo npm package
references `vendor/symfony/ux-turbo/assets`. Encore writes generated assets to
`public/build/`. Serve the Symfony application with a PHP/Symfony-compatible web
server whose document root is `public/`; Encore's dev server only serves assets.

Migration commands modify or generate database changes; use the intended local
database and review generated SQL. `src/DataFixtures/AppFixtures.php` contains
development seed data; fixture loading normally purges existing data.

## Working conventions

- Do not modify `README.md`. The user retains full control over that file.
- Follow the existing Symfony, Twig component and Stimulus patterns when adding
  features. Keep Tailwind utility classes in templates and browser behavior in
  Stimulus controllers.
- Follow `.editorconfig`: UTF-8, LF, four spaces, final newline; Compose YAML
  uses two spaces.
- Change source assets rather than generated `public/build/` files. Treat
  `vendor/`, `node_modules/` and `var/` as dependencies or runtime output.
- Keep machine-specific environment overrides in ignored `.env.local` or
  `.env.*.local` files. Do not copy secrets into documentation or source code.
- Do not generate or run automated tests, or inspect the result in a browser,
  unless the user explicitly requests it. The user checks changes manually.
  Asset builds and database migrations may still be run as needed.
