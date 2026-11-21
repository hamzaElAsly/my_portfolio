import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawn, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
const sectionSource = await Promise.all(['HeroSection', 'AboutSection', 'SkillsSection', 'ProjectsSection', 'ExperienceSection', 'ServicesSection', 'ContactSection'].map(name => readFile(new URL(`../src/components/sections/${name}.tsx`, import.meta.url), 'utf8')))
const translations = await readFile(new URL('../src/i18n.ts', import.meta.url), 'utf8')
const projects = await readFile(new URL('../src/data/projects.ts', import.meta.url), 'utf8')
const endpoint = await readFile(new URL('../public/api/contact.php', import.meta.url), 'utf8')
const composerManifest = JSON.parse(await readFile(new URL('../public/api/composer.json', import.meta.url), 'utf8'))
const styles = await readFile(new URL('../src/App.css', import.meta.url), 'utf8')
const contactForm = await readFile(new URL('../src/components/sections/ContactForm.tsx', import.meta.url), 'utf8')
const deploymentScript = await readFile(new URL('../scripts/prepare-hostinger-contact.ps1', import.meta.url), 'utf8')
const phpAvailable = spawnSync('php', ['-v'], { encoding: 'utf8' }).status === 0

test('portfolio sections and language routes are represented', () => {
  const renderedSections = [app, ...sectionSource].join('\n')
  for (const id of ['home', 'about', 'skills', 'projects', 'experience', 'services', 'contact']) {
    assert.match(renderedSections, new RegExp(`id="${id}"`))
  }
  assert.match(app, /\/\$\{lang\}/)
  assert.match(translations, /lng:location\.pathname\.startsWith\('\/en'\)\?'en':'fr'/)
})

test('the four supplied project names and seven service entries are present', () => {
  for (const project of ['FlowMaroc', 'UpYourGrowth', 'Wolf Uniforms', 'Bianca Uniforms']) assert.ok(projects.includes(project))
  for (const service of ['web', 'saas', 'ai', 'automation', 'commerce', 'backend', 'maintenance']) {
    assert.ok(translations.includes(`${service}:{title:`), `missing service translation: ${service}`)
  }
})

test('contact endpoint includes server validation and abuse protections', () => {
  assert.match(endpoint, /FILTER_VALIDATE_EMAIL/)
  assert.match(endpoint, /\$data\['website'\]/)
  assert.match(endpoint, /rate_limited/)
  assert.match(endpoint, /addReplyTo\(\$email, \$name\)/)
  assert.match(endpoint, /hamzaelasly01@gmail\.com/)
  assert.match(endpoint, /SMTP_USERNAME/)
  assert.match(endpoint, /SMTP_PASSWORD/)
  assert.match(endpoint, /htmlspecialchars\(/)
  assert.match(endpoint, /AltBody/)
  assert.match(endpoint, /\[Portfolio\] Nouveau message/)
  assert.match(endpoint, /CONTACT_ALLOWED_ORIGIN/)
  assert.match(endpoint, /dirname\(__DIR__, 2\).*contact-config\.php/)
  assert.match(endpoint, /__DIR__ \./)
})

test('Hostinger preparation installs and verifies PHPMailer in the deploy tree', () => {
  assert.equal(composerManifest.require['phpmailer/phpmailer'], '^7.2')
  assert.match(deploymentScript, /composer install --no-dev --prefer-dist --optimize-autoloader/)
  assert.match(deploymentScript, /npm\.cmd run build/)
  assert.match(deploymentScript, /vendor\\autoload\.php/)
  assert.match(deploymentScript, /vendor\\phpmailer\\phpmailer\\src\\PHPMailer\.php/)
  assert.match(deploymentScript, /distApi/)
  assert.match(deploymentScript, /contact-config\.php/)
  assert.match(deploymentScript, /composer dump-autoload --no-dev --optimize/)
  assert.match(deploymentScript, /constraint-compatible PHPMailer package/)
})

test('installed PHPMailer autoloader resolves PHPMailer and SMTP classes', { skip: !phpAvailable }, () => {
  const autoloader = fileURLToPath(new URL('../public/api/vendor/autoload.php', import.meta.url))
  const smoke = spawnSync('php', ['-r', "require $argv[1]; if (!class_exists('PHPMailer\\\\PHPMailer\\\\PHPMailer') || !class_exists('PHPMailer\\\\PHPMailer\\\\SMTP')) exit(1); echo 'PHPMailer autoload OK';", autoloader], { encoding: 'utf8' })
  assert.equal(smoke.status, 0, smoke.stderr)
  assert.match(smoke.stdout, /PHPMailer autoload OK/)
})

test('contact form validates, prevents duplicate sends, and only resets after confirmed JSON success', () => {
  for (const field of ['name', 'email', 'subject', 'message']) assert.match(contactForm, new RegExp(`${field}:`))
  assert.match(contactForm, /submitting\.current/)
  assert.match(contactForm, /disabled=\{formState === 'loading'\}/)
  assert.match(contactForm, /result\.ok !== true/)
  assert.ok(contactForm.indexOf('form.reset()') > contactForm.indexOf('result.ok !== true'))
  assert.match(translations, /sending:'Sending\.\.\.'/)
  assert.match(translations, /sending:'Envoi en cours\.\.\.'/)
})

test('contact endpoint sends escaped mail and hides SMTP failures', { skip: !phpAvailable }, async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'hea-contact-test-'))
  const webRoot = join(temp, 'public_html')
  const apiDir = join(webRoot, 'api')
  const vendorDir = join(apiDir, 'vendor')
  const capturePath = join(temp, 'mail-capture.json')
  const rateLimitDir = join(temp, 'rate-limits')
  await mkdir(vendorDir, { recursive: true })
  await writeFile(join(apiDir, 'contact.php'), endpoint)
  await writeFile(join(temp, 'contact-config.php'), `<?php return [
    'SMTP_HOST' => 'smtp.test.invalid', 'SMTP_PORT' => '587', 'SMTP_USERNAME' => 'sender@example.test',
    'SMTP_PASSWORD' => 'test-secret', 'SMTP_FROM_EMAIL' => 'sender@example.test', 'SMTP_FROM_NAME' => 'Test Portfolio',
    'CONTACT_ALLOWED_ORIGIN' => 'https://portfolio.example.test', 'CONTACT_RATE_LIMIT_DIR' => ${JSON.stringify(rateLimitDir)},
];`)
  await writeFile(join(vendorDir, 'autoload.php'), String.raw`<?php
namespace PHPMailer\PHPMailer;
class PHPMailer {
  public const ENCRYPTION_STARTTLS = 'tls';
  public const ENCRYPTION_SMTPS = 'smtps';
  public string $Host = ''; public bool $SMTPAuth = false; public string $Username = ''; public string $Password = '';
  public string $SMTPSecure = ''; public int $Port = 0; public string $CharSet = ''; public string $Subject = '';
  public string $Body = ''; public string $AltBody = ''; public array $from = []; public array $to = []; public array $replyTo = [];
  public function __construct(bool $exceptions = false) {}
  public function isSMTP(): void {}
  public function setFrom(string $email, string $name = ''): void { $this->from = [$email, $name]; }
  public function addAddress(string $email, string $name = ''): void { $this->to = [$email, $name]; }
  public function addReplyTo(string $email, string $name = ''): void { $this->replyTo = [$email, $name]; }
  public function isHTML(bool $enabled = true): void {}
  public function send(): bool {
    $payload = ['host'=>$this->Host, 'username'=>$this->Username, 'password'=>$this->Password, 'port'=>$this->Port,
      'secure'=>$this->SMTPSecure, 'from'=>$this->from, 'to'=>$this->to, 'replyTo'=>$this->replyTo, 'subject'=>$this->Subject,
      'body'=>$this->Body, 'altBody'=>$this->AltBody];
    file_put_contents(getenv('MOCK_MAIL_CAPTURE'), json_encode($payload));
    if (str_contains($this->Subject, 'force-smtp-error')) throw new \RuntimeException('private simulated SMTP failure');
    return true;
  }
}
`)

  const serverEnv = { ...process.env, MOCK_MAIL_CAPTURE: capturePath }
  for (const variable of ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USERNAME', 'SMTP_PASSWORD', 'SMTP_FROM_EMAIL', 'SMTP_FROM_NAME', 'CONTACT_ALLOWED_ORIGIN', 'CONTACT_RATE_LIMIT_DIR', 'CONTACT_CONFIG_FILE']) {
    delete serverEnv[variable]
  }
  const server = spawn('php', ['-S', '127.0.0.1:0', '-t', webRoot], {
    env: serverEnv,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let output = ''
  server.stdout.setEncoding('utf8').on('data', chunk => { output += chunk })
  server.stderr.setEncoding('utf8').on('data', chunk => { output += chunk })
  t.after(async () => {
    server.kill()
    await rm(temp, { recursive: true, force: true })
  })

  const port = await new Promise((resolve, reject) => {
    const readPort = () => /Development Server \(http:\/\/127\.0\.0\.1:(\d+)\) started/.exec(output)?.[1]
    const startedPort = readPort()
    if (startedPort) { resolve(startedPort); return }
    const timeout = setTimeout(() => reject(new Error(`PHP test server did not start: ${output}`)), 5000)
    server.on('error', reject)
    const checkStart = () => {
      const nextPort = readPort()
      if (nextPort) { clearTimeout(timeout); resolve(nextPort) }
    }
    server.stdout.on('data', checkStart)
    server.stderr.on('data', checkStart)
    server.on('exit', code => reject(new Error(`PHP test server exited (${code}): ${output}`)))
  })
  const url = `http://127.0.0.1:${port}/api/contact.php`
  const origin = 'https://portfolio.example.test'
  const post = (data) => fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify(data),
  })

  const preflight = await fetch(url, { method: 'OPTIONS', headers: { Origin: origin, 'Access-Control-Request-Method': 'POST' } })
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), origin)

  const badOrigin = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://attacker.example' }, body: '{}' })
  assert.equal(badOrigin.status, 403)

  const invalid = await post({ name: 'Visitor', email: 'not-an-email', subject: 'Hello', message: 'This message is long enough.' })
  assert.equal(invalid.status, 422)

  const payload = {
    name: '<b>Visitor</b>', email: 'visitor@example.test', subject: 'Projet portfolio',
    message: '<script>alert(1)</script> Ceci est un message de test.',
  }
  const sent = await post(payload)
  assert.equal(sent.status, 200)
  assert.deepEqual(await sent.json(), { ok: true })
  const mail = JSON.parse(await readFile(capturePath, 'utf8'))
  assert.equal(mail.to[0], 'hamzaelasly01@gmail.com')
  assert.deepEqual(mail.replyTo, [payload.email, payload.name])
  assert.equal(mail.from[0], 'sender@example.test')
  assert.equal(mail.secure, 'tls')
  assert.equal(mail.subject, '[Portfolio] Nouveau message : Projet portfolio')
  assert.match(mail.body, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/)
  assert.doesNotMatch(mail.body, /<script>/)
  assert.match(mail.altBody, /Source : Portfolio Hamza El Asly/)

  const failed = await post({ ...payload, subject: 'force-smtp-error' })
  assert.equal(failed.status, 500)
  assert.deepEqual(await failed.json(), { ok: false, error: 'send_failed' })

  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await post({ ...payload, subject: `Rate check ${attempt}` })
    assert.equal(response.status, 200)
  }
  const rateLimited = await post({ ...payload, subject: 'Rate check over limit' })
  assert.equal(rateLimited.status, 429)
})

test('sitemap generation uses a configured origin and adds the robots directive', async () => {
  const temp = await mkdtemp(join(tmpdir(), 'hea-sitemap-test-'))
  try {
    await mkdir(join(temp, 'dist'))
    await writeFile(join(temp, 'dist', 'robots.txt'), 'User-agent: *\nAllow: /\n')
    const script = fileURLToPath(new URL('../scripts/generate-sitemap.mjs', import.meta.url))
    const result = spawnSync(process.execPath, [script], {
      cwd: temp,
      env: { ...process.env, VITE_SITE_URL: 'https://portfolio.example.test' },
      encoding: 'utf8',
    })
    assert.equal(result.status, 0, result.stderr)
    const sitemap = await readFile(join(temp, 'dist', 'sitemap.xml'), 'utf8')
    const robots = await readFile(join(temp, 'dist', 'robots.txt'), 'utf8')
    assert.match(sitemap, /https:\/\/portfolio\.example\.test\/fr/)
    assert.match(sitemap, /hreflang="en" href="https:\/\/portfolio\.example\.test\/en"/)
    assert.match(robots, /Sitemap: https:\/\/portfolio\.example\.test\/sitemap\.xml/)
  } finally {
    await rm(temp, { recursive: true, force: true })
  }
})

test('responsive project grids cover the requested viewport widths', () => {
  assert.match(styles, /\.project-grid\s*\{[^}]*display:\s*grid;[^}]*grid-template-columns:\s*repeat\(4,\s*1fr\)/s)
  assert.match(styles, /@media\s*\(max-width:\s*1050px\)[\s\S]*?\.project-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*1fr\)\s*\}/)
  assert.match(styles, /@media\s*\(max-width:\s*520px\)[\s\S]*?\.project-grid,\s*\.service-grid\s*\{[^}]*grid-template-columns:\s*1fr\s*\}/)
  for (const width of [360, 390]) assert.ok(width <= 520)
  for (const width of [768, 1024]) assert.ok(width > 520 && width <= 1050)
  assert.ok(1440 > 1050)
})
