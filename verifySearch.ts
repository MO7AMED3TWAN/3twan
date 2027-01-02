import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Check the files that will be served, including the pre-rendered homepage.
// This uses only the HTML patterns emitted by our own templates.
export function verifySearch(dir: string, origin: string) {
  const read = (path: string) => readFileSync(join(dir, path), 'utf8')
  const sitemap = read('sitemap.xml')
  const directory = read('llms.txt')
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
    assert(
      directory.includes('](' + url + ')'),
      'Missing directory link ' + url,
    )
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
    const normalizedTitle = title?.toLowerCase().trim()
    assert(
      normalizedTitle && !titles.has(normalizedTitle),
      'Missing or duplicate title in ' + url,
    )
    assert(
      description && !descriptions.has(description),
      'Missing or duplicate description in ' + url,
    )
    titles.add(normalizedTitle)
    descriptions.add(description)
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, 'Expected one H1 in ' + url)
    assert.equal(html.match(/rel="canonical"/g)?.length, 1, url)
    assert(html.includes('rel="canonical" href="' + url + '"'), url)
    assert(html.includes('property="og:url" content="' + url + '"'), url)
    assert(!/<meta[^>]*content="[^"]*noindex/i.test(html), url)
    const json = html.match(
      /<script type="application\/ld\+json">([^<]+)<\/script>/,
    )?.[1]
    assert(json, 'Missing structured data in ' + url)
    const data = JSON.parse(json)
    assert.equal(data['@context'], 'https://schema.org', url)
    const ar = pathname.startsWith('/ar/')
    const authorPath = ar ? '/ar/' : '/'
    for (const item of data['@graph'] ?? [data]) {
      if (item['@type'] === 'ProfilePage') {
        assert.equal(item.mainEntity['@id'], home + '#mohamed-atwan', url)
      }
      if (['BlogPosting', 'TechArticle'].includes(item['@type'])) {
        assert.equal(item.author['@id'], home + '#mohamed-atwan', url)
        assert.equal(item.inLanguage, ar ? 'ar' : 'en', url)
        assert(
          html.includes('rel="author" href="' + authorPath + '"'),
          'Missing visible author link on ' + url,
        )
      }
    }
    const languages = Object.fromEntries(
      Array.from(
        html.matchAll(
          /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g,
        ),
        (m) => [m[1], m[2]],
      ),
    )
    if (url === home || ar || Object.keys(languages).length) {
      assert.equal(
        languages[ar ? 'ar' : 'en'],
        url,
        'Missing self reference on ' + url,
      )
      assert.equal(languages['x-default'], languages.en, url)
      if (url === home) {
        assert.equal(
          languages.ar,
          home + 'ar/',
          'Missing Arabic homepage alternate',
        )
      }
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
      // Hashes on the homepage open interactive panels rather than static IDs.
      if (target.hash && path !== home) {
        const id = decodeURIComponent(target.hash.slice(1))
        assert(
          read(target.pathname + 'index.html').includes('id="' + id + '"'),
          'Missing fragment ' + href + ' linked from ' + url,
        )
      }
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
      // The English homepage advertises its Arabic version through hreflang.
      // The Arabic homepage is still reachable via the site's other pages.
      if (url !== home && url !== languages[lang])
        assert(
          links.get(url)?.includes(languages[lang]),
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
