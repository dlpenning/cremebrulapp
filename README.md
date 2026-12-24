# Cremebrulapp

> [!IMPORTANT]
> This application is a work in progress, and is not intended to be used by
> others.

Simple Symfony application for a friend-group application. Supports counters and event bingo cards at the moment. Not intended to be a serious application, merely for fun.

## Apache shared hosting

Upload the application with both `.htaccess` files, including dependencies in
`vendor/` and compiled assets in `public/build/`. If the hosting document root is
the project directory, the root `.htaccess` forwards requests into `public/`.
If the document root already points to `public/`, only its `.htaccess` is used.

The host must already enable `mod_rewrite` and allow `.htaccess` directives for
rewriting, `DirectoryIndex` and `Options` (`AllowOverride All`, or the equivalent
individual permissions). These server permissions cannot be enabled from an
`.htaccess` file. No virtual host changes are needed when they are available.

Configure production settings in `.env.local` (`APP_ENV=prod`, `APP_DEBUG=0`,
`APP_SECRET` and `DATABASE_URL`) and give PHP write access to `var/`, `private/`
and the SQLite database directory if applicable.

Database URLs may contain percent-encoded credentials. Only the literal
`%kernel.project_dir%` placeholder in the default SQLite URL is expanded;
percent-encoded values are passed unchanged to Doctrine.

With `APP_ENV=dev`, open `/util` to initialize or update the database without
logging in. Both migration actions require submitting the page's CSRF-protected
forms. The page, migration endpoint and navigation link are available only in
`dev`; in production the endpoints return 404. Production migrations can be run
from the command line with `APP_ENV=prod php bin/console doctrine:migrations:migrate`.

After deploying configuration changes, clear the production cache with
`APP_ENV=prod APP_DEBUG=0 php bin/console cache:clear` if shell access is available.
Otherwise, remove the contents of `var/cache/prod/` through the hosting file
manager before opening the application again.
