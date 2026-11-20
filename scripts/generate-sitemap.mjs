import { readFile, writeFile } from 'node:fs/promises'

async function readConfiguredSiteUrl() {
  if (process.env.VITE_SITE_URL?.trim()) return process.env.VITE_SITE_URL.trim()
  for (const file of ['.env.production.local', '.env.local', '.env.production', '.env']) {
    try {
      const content = await readFile(file, 'utf8')
      const line = content.split(/\r?\n/).find(value => /^\s*VITE_SITE_URL\s*=/.test(value))
      if (line) return line.replace(/^\s*VITE_SITE_URL\s*=\s*/, '').trim().replace(/^['"]|['"]$/g, '')
    } catch {
      // Optional environment file.
    }
  }
  return ''
}

const configuredUrl = await readConfiguredSiteUrl()
if (!configuredUrl) {
  console.info('Skipping sitemap generation: set VITE_SITE_URL when the production domain is known.')
  process.exit(0)
}

let base
try {
  base = new URL(configuredUrl)
  if (base.protocol !== 'https:' || base.pathname !== '/' || base.search || base.hash) throw new Error()
} catch {
  console.error('VITE_SITE_URL must be the production HTTPS origin, for example https://example.com')
  process.exit(1)
}

const origin = base.origin
const pages = ['fr', 'en']
const entries = pages.map(language => {
  const alternates = pages.map(code => `      <xhtml:link rel="alternate" hreflang="${code}" href="${origin}/${code}"/>`).join('\n')
  return `  <url>\n    <loc>${origin}/${language}</loc>\n${alternates}\n  </url>`
}).join('\n')
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`
await writeFile('dist/sitemap.xml', xml, 'utf8')
const robotsPath = 'dist/robots.txt'
const robots = await readFile(robotsPath, 'utf8')
await writeFile(robotsPath, `${robots.trimEnd()}\nSitemap: ${origin}/sitemap.xml\n`, 'utf8')
console.info(`Generated sitemap for ${origin}`)
