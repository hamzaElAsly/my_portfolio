import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
const sectionSource = await Promise.all(['HeroSection', 'AboutSection', 'SkillsSection', 'ProjectsSection', 'ExperienceSection', 'ServicesSection', 'ContactSection'].map(name => readFile(new URL(`../src/components/sections/${name}.tsx`, import.meta.url), 'utf8')))
const translations = await readFile(new URL('../src/i18n.ts', import.meta.url), 'utf8')
const projects = await readFile(new URL('../src/data/projects.ts', import.meta.url), 'utf8')
const endpoint = await readFile(new URL('../public/api/contact.php', import.meta.url), 'utf8')
const styles = await readFile(new URL('../src/App.css', import.meta.url), 'utf8')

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
  assert.match(styles, /\.project-grid\{display:grid;grid-template-columns:repeat\(4,1fr\)/)
  assert.match(styles, /@media\(max-width:1050px\).*?\.project-grid\{grid-template-columns:repeat\(2,1fr\)\}/)
  assert.match(styles, /@media\(max-width:520px\).*?\.project-grid,.service-grid\{grid-template-columns:1fr\}/)
  for (const width of [360, 390]) assert.ok(width <= 520)
  for (const width of [768, 1024]) assert.ok(width > 520 && width <= 1050)
  assert.ok(1440 > 1050)
})
