# Hamza El Asly - Portfolio

Bilingual React + TypeScript single-page portfolio. The interface uses a near-black canvas, green accents, Space Grotesk headings, Inter body text, and an original CSS developer avatar placeholder.

## Run locally

```bash
npm install
npm run dev
```

Production build and local preview:

```bash
npm run build
npm run preview
```

## Features and structure

- French and English routes at `/fr` and `/en`; changing language preserves the current section.
- Responsive navigation, working skill filters, animated project cards, keyboard-close project dialogs, and a bilingual contact form.
- Translation resources are in `src/i18n.ts`; contact links are in `src/data/personal.ts`; project, service, and skill records are in `src/data/`.
- Shared headings live in `src/components/common/`; the page sections are in `src/components/sections/`; project cards and dialogs are in `src/components/projects/`.
- Design tokens and responsive styles are in `src/index.css` and `src/App.css`.
- Zod validates the contact form in the browser; the PHP endpoint validates again on the server.

## Assets and factual notes

The approved V2 reference image, project screenshots, CV PDF, and production domain were not included in the workspace or objective attachment. The hero uses an original CSS illustration. Project cards use abstract placeholders labeled with the supplied project names; they are not presented as real captures. Add confirmed screenshots under `public/images/projects/`. A CV link is intentionally absent until a real PDF is provided. The custom HEA favicon is in `public/favicon.svg`.

Education dates and project completion states follow the supplied brief. The institution for the professional AI degree is not specified. Wolf Uniforms and Bianca Uniforms remain pending confirmation. No performance metrics or availability claim is shown.

## Contact email backend

The static frontend posts JSON to `/api/contact.php`. The endpoint requires PHP 8.1+, Composer, and outbound SMTP. It includes server validation, a honeypot, per-IP hourly rate limiting, header injection checks, same-host origin validation, structured JSON errors, and PHPMailer delivery with the visitor email in `Reply-To`.

On a PHP-capable Hostinger plan:

1. The endpoint resolves PHPMailer at `__DIR__ . '/vendor/autoload.php'`. Thus `public/api/contact.php` expects `public/api/vendor/autoload.php` in source, and deployed `public_html/api/contact.php` expects `public_html/api/vendor/autoload.php`. The Vite build copies `public/api/contact.php` and `public/api/composer.json` into `dist/api/`.
2. On Windows, from the project root, run `powershell -ExecutionPolicy Bypass -File .\scripts\prepare-hostinger-contact.ps1`. It installs PHPMailer in `public/api/`, builds the site, and verifies that `dist/api/` contains the endpoint, Composer metadata, PHPMailer source, and Composer autoloader. Run it on a machine that can reach Packagist. Alternatively, upload `dist/` first, change to the actual `public_html/api/` directory over Hostinger SSH, and run `composer install --no-dev --prefer-dist --optimize-autoloader`. The committed manifest already declares PHPMailer; Composer creates `composer.lock` when one is not present.
3. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_FROM_EMAIL`, and `SMTP_FROM_NAME` as server environment variables, or create `contact-config.php` one directory above `public_html`. For example, if the document root is `/home/account/domains/example.com/public_html`, the default config path is `/home/account/domains/example.com/contact-config.php`. The endpoint reads a PHP file returning an array with those six keys; fill it only with the real values provided by Hostinger/your SMTP provider. If overriding `CONTACT_CONFIG_FILE`, use an absolute path (a relative path resolves from the directory above `public_html`). Restrict the file permissions to the hosting account. The sender must be authorized by the SMTP provider. Keep secrets outside the public root and out of `VITE_*` variables; `.env.example` is documentation only and is not loaded by PHP.
4. Confirm the selected plan supports PHP 8.1+, Composer, the PHP `ctype`, `filter`, `hash`, and `openssl` extensions, and outbound SMTP on the selected port. Port 465 uses implicit SMTPS; other configured ports use STARTTLS. The endpoint falls back to byte length checks if `mbstring` is unavailable. If Hostinger does not provide a protected way to set server configuration or outbound SMTP, deploy the endpoint to a compatible PHP service and set the public URL in `VITE_CONTACT_API_URL`.
5. `contact.php` returns only generic JSON errors to visitors and logs SMTP details to the server error log. Rate limiting allows five submissions per IP per hour. A same-host Origin check is applied when browsers send an Origin header. For a separately hosted API, set `CONTACT_ALLOWED_ORIGIN` to the exact portfolio origin (for example `https://example.com`); the endpoint then answers JSON preflight requests for that origin only.
6. Send a real test message after deployment. SMTP credentials are not present, so mail delivery is not configured or claimed operational.

`.env.example` is a reference only; PHP does not load it automatically.

## Hostinger static frontend deployment

1. Run the preparation script above (or `npm run build` after installing Composer dependencies in `public/api/`) and upload the contents of `dist/` to `public_html/`. The deployed tree should contain `api/contact.php`, `api/composer.json`, and `api/vendor/` with `autoload.php`, `phpmailer/phpmailer/`, and `composer/`.
2. Configure the server to return `index.html` for client routes such as `/fr` and `/en`, while preserving real files and directories.
3. If the site uses Apache/LiteSpeed, review existing Hostinger `.htaccess` rules before merging `public/.htaccess.example`. Do not replace existing rules blindly. The example preserves files and excludes API paths from the SPA fallback.
4. PHP dependency paths are relative to the endpoint file, not the process working directory. The deployed endpoint loads `public_html/api/vendor/autoload.php`; by default it loads secrets from one directory above `public_html`. Never transfer `contact-config.php` into `dist/` or `public_html`. If using a separate API service, set its public endpoint as `VITE_CONTACT_API_URL` when building and configure `CONTACT_ALLOWED_ORIGIN` for the exact portfolio origin.
5. When the domain is known, set `VITE_SITE_URL` in `.env.production` or the build environment. The app then emits canonical/hreflang URLs, and the build script generates `dist/sitemap.xml` plus its `robots.txt` directive. With no domain configured, it deliberately skips sitemap output rather than publishing invented URLs.

## Quality commands

```bash
npm run lint
npm run test
npm run build
```

The current environment could not reach the npm registry. React Hook Form and Vitest are therefore not included. The contact form uses Zod 4 and native constraints; five Node built-in contract tests cover section/routes, project and service content, backend safeguards, sitemap generation, and responsive grid breakpoints. React Hook Form remains to be integrated when registry access is available.
