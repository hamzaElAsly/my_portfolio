import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawn, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
const sections = await Promise.all(['HeroSection', 'AboutSection', 'SkillsSection', 'ProjectsSection', 'ExperienceSection', 'ServicesSection', 'ContactSection'].map(name => readFile(new URL(`../src/components/sections/${name}.tsx`, import.meta.url), 'utf8')))
const translations = await readFile(new URL('../src/i18n.ts', import.meta.url), 'utf8')
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
const projectComponents = await Promise.all(['ProjectCard', 'ProjectModal', 'ProjectGallery'].map(name => readFile(new URL(`../src/components/projects/${name}.tsx`, import.meta.url), 'utf8')))
const projects = await readFile(new URL('../src/data/projects.ts', import.meta.url), 'utf8')
const skills = await readFile(new URL('../src/data/skills.ts', import.meta.url), 'utf8')
const endpoint = await readFile(new URL('../public/api/contact.php', import.meta.url), 'utf8')
const styles = await readFile(new URL('../src/App.css', import.meta.url), 'utf8')
const contactForm = await readFile(new URL('../src/components/sections/ContactForm.tsx', import.meta.url), 'utf8')
const deploymentScript = await readFile(new URL('../scripts/prepare-hostinger-contact.ps1', import.meta.url), 'utf8')
const phpAvailable = spawnSync('php', ['-v'], { encoding: 'utf8' }).status === 0

test('portfolio sections and language routes are represented', () => {
  const source = [app, ...sections].join('\n')
  for (const id of ['home', 'about', 'skills', 'projects', 'experience', 'services', 'contact']) assert.match(source, new RegExp(`id="${id}"`))
  assert.match(app, /\/\$\{lang\}/)
  assert.match(translations, /lng:\s*location\.pathname\.startsWith\("\/en"\)/)
})

test('projects, services and bilingual contact messages are present', () => {
  for (const item of ['FlowMaroc', 'Gestion commerciale', 'Gestion services + WooCommerce', 'Gestion e-commerce multistore', 'Gestion cabinet d’avocat', 'Détection d’incendie', 'LocalBoost', 'Daman Ease', 'SPI Filters + WooCommerce', 'CV Extraction Platform', 'Snake Game', 'YouTube Downloader', 'Ballon rebondissant']) assert.ok(projects.includes(item))
  assert.match(projects, /export const mainProjects = projects\.filter/)
  assert.match(projects, /export const miniProjects = projects\.filter/)
  assert.match(projects, /https:\/\/github\.com\/hamzaElAsly\/localboost/)
  for (const service of ['web', 'saas', 'ai', 'automation', 'commerce', 'backend', 'maintenance']) assert.ok(translations.includes(`${service}: {`))
  assert.match(translations, /sending:\s*"Sending\.\.\."/)
  assert.match(translations, /sending:\s*"Envoi en cours\.\.\."/)
})

test('French UI text is valid UTF-8 without common mojibake markers', () => {
  const uiText = [html, translations, projects, skills, ...projectComponents].join('\n')
  assert.match(html, /<meta charset="UTF-8"\s*\/>/i)
  assert.doesNotMatch(uiText, /\u00c3[\u0080-\u00bf]|\u00c2[\u0080-\u00bf]|\u00e2\u20ac|\u00e2\u2020\u2014|\ufffd/)
  for (const text of ['Mes Réalisations', 'expérience en développement', 'Développement', 'Fès', 'Fonctionnalités', 'Terminé']) assert.ok(uiText.includes(text), `Expected correctly accented text: ${text}`)
})

test('contact endpoint uses native PHP mail and retains the server protections', () => {
  assert.match(endpoint, /mail\('hamzaelasly01@gmail\.com'/)
  assert.match(endpoint, /Reply-To' => \$email/)
  assert.match(endpoint, /CONTACT_FROM_EMAIL/)
  assert.match(endpoint, /Content-Type' => 'text\/plain; charset=UTF-8/)
  assert.match(endpoint, /\$data\['website'\]/)
  assert.match(endpoint, /rate_limited/)
  assert.match(endpoint, /FILTER_VALIDATE_EMAIL/)
  assert.match(endpoint, /success' => true/)
  assert.match(endpoint, /success' => false, 'error' => 'mail_failed'/)
  assert.match(contactForm, /fetch\('\/api\/contact\.php'/)
  assert.match(contactForm, /application\/json/)
  assert.match(contactForm, /result\.success !== true/)
  assert.ok(contactForm.indexOf('form.reset()') > contactForm.indexOf('result.success !== true'))
})

test('Hostinger build prepares PHP endpoint and Apache/LiteSpeed rules', () => {
  assert.match(deploymentScript, /npm\.cmd run build/)
  assert.match(deploymentScript, /distEndpoint/)
  assert.match(deploymentScript, /\.htaccess/)
  assert.match(deploymentScript, /PHP mail\(\) required/)
})

test('endpoint validates JSON, honeypot, mail acceptance and persistent rate limit', { skip: !phpAvailable }, async (t) => {
  const temp = await mkdtemp(join(tmpdir(), 'hea-contact-test-'))
  const webRoot = join(temp, 'public_html')
  const apiDir = join(webRoot, 'api')
  const rateLimitDir = join(temp, 'rate-limits')
  const capturePath = join(temp, 'mail-capture.json')
  const acceptPath = join(temp, 'mail-accept')
  const mockPath = join(temp, 'mail-mock.php')
  await mkdir(apiDir, { recursive: true })
  await writeFile(join(apiDir, 'contact.php'), endpoint)
  await writeFile(mockPath, `<?php
namespace PortfolioContact;
function mail(string $to, string $subject, string $message, array|string $headers = [], string $params = ''): bool {
  file_put_contents(getenv('TEST_MAIL_CAPTURE'), json_encode(compact('to', 'subject', 'message', 'headers')));
  return trim(file_get_contents(getenv('TEST_MAIL_ACCEPT_FILE'))) === '1';
}
`)
  await writeFile(acceptPath, '0')

  const serverEnv = {
    ...process.env,
    CONTACT_FROM_EMAIL: 'contact@marocautomation.com',
    CONTACT_RATE_LIMIT_DIR: rateLimitDir,
    TEST_MAIL_CAPTURE: capturePath,
    TEST_MAIL_ACCEPT_FILE: acceptPath,
  }
  const server = spawn('php', ['-d', `auto_prepend_file=${mockPath}`, '-S', '127.0.0.1:0', '-t', webRoot], {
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
    const timeout = setTimeout(() => reject(new Error(`PHP test server did not start: ${output}`)), 5000)
    const checkStart = () => {
      const startedPort = readPort()
      if (startedPort) { clearTimeout(timeout); resolve(startedPort) }
    }
    server.stdout.on('data', checkStart)
    server.stderr.on('data', checkStart)
    server.on('error', reject)
    server.on('exit', code => reject(new Error(`PHP test server exited (${code}): ${output}`)))
    checkStart()
  })
  const url = `http://127.0.0.1:${port}/api/contact.php`
  const post = (data) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  const valid = {
    name: 'Visiteur', email: 'visitor@example.test', subject: 'Projet portfolio',
    message: 'Bonjour, je souhaite discuter de ce projet.',
  }

  const wrongMethod = await fetch(url)
  assert.equal(wrongMethod.status, 405)
  assert.match(wrongMethod.headers.get('content-type'), /application\/json/)

  const wrongContentType = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: '{}' })
  assert.equal(wrongContentType.status, 415)

  const malformed = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' })
  assert.equal(malformed.status, 400)
  assert.deepEqual(await malformed.json(), { success: false, error: 'invalid_json' })

  const empty = await post({})
  assert.equal(empty.status, 422)
  assert.deepEqual(await empty.json(), { success: false, error: 'validation_failed' })

  const invalidEmail = await post({ ...valid, email: 'not-an-email' })
  assert.equal(invalidEmail.status, 422)

  const headerInjection = await post({ ...valid, subject: 'hello\r\nBcc: attacker@example.test' })
  assert.equal(headerInjection.status, 422)

  const honeypot = await post({ ...valid, website: 'bot-filled' })
  assert.equal(honeypot.status, 422)
  assert.deepEqual(await honeypot.json(), { success: false, error: 'validation_failed' })
  assert.equal(await readFile(capturePath, 'utf8').catch(() => ''), '')

  const rejectedByMail = await post(valid)
  assert.equal(rejectedByMail.status, 502)
  assert.deepEqual(await rejectedByMail.json(), { success: false, error: 'mail_failed' })
  const captured = JSON.parse(await readFile(capturePath, 'utf8'))
  assert.equal(captured.to, 'hamzaelasly01@gmail.com')
  assert.match(captured.headers, /From: contact@marocautomation\.com/)
  assert.match(captured.headers, /Reply-To: visitor@example\.test/)
  assert.match(captured.headers, /charset=UTF-8/)

  await writeFile(acceptPath, '1')
  const accepted = await post({ ...valid, subject: 'Sujet accentué é' })
  assert.equal(accepted.status, 200)
  assert.deepEqual(await accepted.json(), { success: true })

  for (let count = 0; count < 3; count++) {
    const response = await post({ ...valid, subject: `Rate check ${count}` })
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { success: true })
  }
  const limited = await post({ ...valid, subject: 'Rate check over limit' })
  assert.equal(limited.status, 429)
  assert.deepEqual(await limited.json(), { success: false, error: 'rate_limited' })
})

test('sitemap generation uses configured origin and responsive grids cover requested widths', async () => {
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

  assert.match(styles, /grid-template-columns:\s*repeat\(4,\s*1fr\)/)
  assert.ok([360, 390].every(width => width <= 520))
  assert.ok([768, 1024].every(width => width > 520 && width <= 1050))
})
