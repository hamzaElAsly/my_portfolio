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

1. From `public/api/`, run `composer install --no-dev --optimize-autoloader`; PHPMailer should be installed to `public/api/vendor/`.
2. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL`, and optionally `SMTP_FROM_NAME` as server environment variables. The sender must be authorized by the SMTP provider. Keep secrets outside the public root and out of `VITE_*` variables.
3. Check the selected plan's support for PHP environment variables and outbound SMTP. If unsupported, use Hostinger's protected server-side configuration mechanism or deploy this endpoint to a compatible PHP service.
4. Send a real test message after deployment. SMTP credentials are not present, so mail delivery is not configured or claimed operational.

`.env.example` is a reference only; PHP does not load it automatically.

## Hostinger static frontend deployment

1. Run `npm run build` and upload the contents of `dist/` to `public_html/`.
2. Configure the server to return `index.html` for client routes such as `/fr` and `/en`, while preserving real files and directories.
3. If the site uses Apache/LiteSpeed, review existing Hostinger `.htaccess` rules before merging `public/.htaccess.example`. Do not replace existing rules blindly. The example preserves files and excludes API paths from the SPA fallback.
4. Deploy `public/api/contact.php` and its Composer dependencies separately. Uploading the static frontend does not activate the mail backend. If using a separate service, set its public endpoint as `VITE_CONTACT_API_URL` when building and configure that service's CORS policy for the portfolio origin.
5. When the domain is known, set `VITE_SITE_URL` in `.env.production` or the build environment. The app then emits canonical/hreflang URLs, and the build script generates `dist/sitemap.xml` plus its `robots.txt` directive. With no domain configured, it deliberately skips sitemap output rather than publishing invented URLs.

## Quality commands

```bash
npm run lint
npm run test
npm run build
```

The current environment could not reach the npm registry. React Hook Form and Vitest are therefore not included. The contact form uses Zod 4 and native constraints; five Node built-in contract tests cover section/routes, project and service content, backend safeguards, sitemap generation, and responsive grid breakpoints. React Hook Form remains to be integrated when registry access is available.
