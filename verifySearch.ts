import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Check the files that will be served, including the pre-rendered homepage.
// This uses only the HTML patterns emitted by our own templates.
export function verifySearch(dir: string, origin: string) {
  const read = (path: string) => readFileSync(join(dir, path), 'utf8')
  const sitemap = read('sitemap.xml')
  const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1])
  const home = origin + '/'
  assert(
    urls.includes(home) && urls.length === new Set(urls).size,
    'Invalid sitemap',
  )
  assert(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
  const titles = new Set<string>()
  const descriptions = new Set<string>()
  const bilingual = new Map<string, Record<string, string>>()
  const links = new Map<string, string[]>()
  for (const url of urls) {
    const { pathname, origin: host } = new URL(url)
    assert(
      host === origin && url === host + pathname && pathname.endsWith('/'),
      url,
    )
    const html = read(pathname + 'index.html')
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
    const description = html.match(
      /<meta name="description" content="([^"]+)"/,
    )?.[1]
    assert(title && !titles.has(title), 'Missing or duplicate title in ' + url)
    assert(
      description && !descriptions.has(description),
      'Missing or duplicate description in ' + url,
    )
    titles.add(title)
    descriptions.add(description)
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, 'Expected one H1 in ' + url)
    assert.equal(html.match(/rel="canonical"/g)?.length, 1, url)
    assert(html.includes('rel="canonical" href="' + url + '"'), url)
    assert(html.includes('property="og:url" content="' + url + '"'), url)
    assert(!/<meta[^>]*content="[^"]*noindex/i.test(html), url)
    const json = html.match(
      /<script type="application\/ld\+json">([^<]+)<\/script>/,
    )?.[1]
    assert(json && JSON.parse(json)['@context'] === 'https://schema.org', url)
    const languages = Object.fromEntries(
      Array.from(
        html.matchAll(
          /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g,
        ),
        (m) => [m[1], m[2]],
      ),
    )
    if (pathname.startsWith('/ar/') || Object.keys(languages).length) {
      const ar = pathname.startsWith('/ar/')
      assert.equal(
        languages[ar ? 'ar' : 'en'],
        url,
        'Missing self reference on ' + url,
      )
      assert.equal(languages['x-default'], languages.en, url)
      if (ar) assert(html.includes('<html lang="ar" dir="rtl">'), url)
      bilingual.set(url, languages)
    }
    const targets = []
    for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      const target = new URL(href, url)
      if (target.origin !== origin) continue
      if (
        !target.pathname.endsWith('/') &&
        existsSync(join(dir, target.pathname))
      )
        continue
      const path = origin + target.pathname
      assert(urls.includes(path), 'Unlisted link ' + path + ' from ' + url)
      targets.push(path)
    }
    links.set(url, targets)
  }
  for (const [url, languages] of bilingual) {
    for (const lang of ['ar', 'en']) {
      assert.deepEqual(
        bilingual.get(languages[lang]),
        languages,
        'Missing reciprocal language link on ' + url,
      )
      assert(
        links.get(url)?.includes(languages[lang]) || languages[lang] === url,
        'No visible link to ' + languages[lang],
      )
    }
  }
  const seen = new Set([home])
  for (const url of seen)
    for (const target of links.get(url) ?? []) seen.add(target)
  for (const url of urls)
    assert(seen.has(url), 'No path from homepage to ' + url)
  console.log('Verified search metadata and links on ' + seen.size + ' pages.')
}
