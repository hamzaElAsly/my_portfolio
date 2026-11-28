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

The form posts JSON to `/api/contact.php`. The PHP endpoint uses only the native `mail()` function and sends to `hamzaelasly01@gmail.com`. It preserves server validation, the honeypot, persistent per-IP rate limiting (five attempts per hour), origin checks, UTF-8 headers, generic JSON errors and visitor `Reply-To`. A `200` response with `success: true` means `mail()` accepted the message for handoff; it does not confirm Gmail delivery.

For Hostinger deployment:

1. Run `powershell -ExecutionPolicy Bypass -File .\scripts\prepare-hostinger-contact.ps1` from the project root. Upload the contents of `dist/` to `public_html/`. The package contains `index.html`, `assets/`, `api/contact.php`, and `.htaccess`; the endpoint has no external mail dependencies.
2. Set `CONTACT_FROM_EMAIL` in Hostinger's PHP/server environment if using a sender other than the default `contact@marocautomation.com`. The address must be a mailbox or sender authorized for `marocautomation.com` by Hostinger's mail setup. Do not set the visitor address as `From`; it is used only in `Reply-To`. The destination remains fixed at `hamzaelasly01@gmail.com`.
3. The default rate-limit files are stored in `.contact-rate-limits` one directory above `public_html`, outside the document root. Private error messages go to `.contact-errors.log` beside that directory; they do not contain form contents or addresses. The PHP account must be able to create and write both paths. If needed, set `CONTACT_RATE_LIMIT_DIR` to a persistent writable path outside `public_html`. The endpoint creates the directory with restrictive permissions and fails closed with `503` if storage is unavailable.
4. Merge `dist/.htaccess` with any existing Hostinger rules instead of overwriting hosting rules blindly. It preserves real files/directories and routes client pages to `index.html`, while allowing `/api/contact.php` to reach PHP.
5. Check PHP execution after deployment with `curl -i https://elasly.marocautomation.com/api/contact.php`. GET should return JSON with HTTP `405` and `method_not_allowed`. This check must be done on the live Hostinger site: a local PHP check cannot prove the production handler is active. If the response contains PHP source, disable/remove the endpoint and contact Hostinger support to enable PHP before restoring it.
6. Confirm the Hostinger plan supports PHP 8.1+ and native `mail()`, and that the domain's sender is configured. Hostinger's mail handoff, DNS authentication (SPF/DKIM/DMARC), spam filtering, and Gmail delivery affect deliverability. `mail() === true` only confirms acceptance by the local mail subsystem. Generic response codes include `200` accepted, `400` malformed JSON, `405` wrong method, `413` oversized body, `415` wrong content type, `422` invalid fields, `429` rate limited, `502` mail handoff failure, and `503` unavailable configuration or rate-limit storage.

## Hostinger static frontend deployment

1. Run the preparation script above and upload the contents of `dist/` to `public_html/`. The deployed tree should contain `index.html`, `assets/`, `api/contact.php`, and `.htaccess`.
2. Configure the server to return `index.html` for client routes such as `/fr` and `/en`, while preserving real files and directories.
3. If the site uses Apache/LiteSpeed, review existing Hostinger `.htaccess` rules before merging `dist/.htaccess`. Do not replace existing rules blindly. It preserves files and excludes API paths from the SPA fallback.
4. The endpoint does not load `.env` files. Configure `CONTACT_FROM_EMAIL` and, if needed, `CONTACT_RATE_LIMIT_DIR` through the PHP environment in Hostinger.
5. When the domain is known, set `VITE_SITE_URL` in `.env.production` or the build environment. The app then emits canonical/hreflang URLs, and the build script generates `dist/sitemap.xml` plus its `robots.txt` directive. With no domain configured, it deliberately skips sitemap output rather than publishing invented URLs.

## Quality commands

```bash
npm run lint
npm run test
npm run build
```

The contact form uses Zod 4 and native constraints. Six Node built-in contract tests cover portfolio content, form behavior, PHP endpoint validation and rate limiting, simulated `mail()` acceptance/failure, deployment packaging, sitemap generation, and responsive breakpoints. The simulated mail acceptance test does not send an email.
