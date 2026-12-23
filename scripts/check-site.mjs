import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const dist = new URL('.vitepress/dist/', root)
const { homepage, version } = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'))
const read = name => readFileSync(new URL(name, dist), 'utf8')
const locales = new Map([['zh-CN', ''], ['en', 'en/'], ['ja', 'ja/'], ['ko', 'ko/']])
const slugs = readdirSync(root).filter(name => name.endsWith('.md') && name !== 'README.en.md')
  .map(name => name === 'index.md' ? '' : name.slice(0, -3))
const sitemap = new Set(Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]))
const pages = new Map()
const headings = new Map()
const chunks = readdirSync(new URL('assets/chunks/', dist))
let links = 0

assert.ok(read('_worker.js').includes(`const version = '${version}'`), 'Download worker release version')

for (const [lang, prefix] of locales) {
  const key = prefix.slice(0, -1) || 'root'
  assert.ok(chunks.some(file => file.startsWith('@localSearchIndex' + key + '.')), lang + ' search index')
  for (const slug of slugs) {
    const path = prefix + slug
    const url = new URL(path, homepage)
    const html = read(prefix + (slug || 'index') + '.html')
    const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0]
    assert.ok(main && main.includes('<h1'), path + ' main heading')
    assert.doesNotMatch(main, /\*\*|<strong>(?:(?!<\/strong>).)*<strong>|�/, path + ' unrendered markup')
    assert.ok(html.includes('<html lang="' + lang + '"'), path + ' language')
    assert.match(html, /<title>[^<]+ \| CastLeaf<\/title>/, path + ' title')
    assert.ok(sitemap.has(url.href), path + ' sitemap')
    assert.ok(html.includes('rel="canonical" href="' + url.href + '"'), path + ' canonical link')
    assert.ok(html.includes('href="/download/castleaf.zip"'), path + ' ZIP')
    if (slug === 'README' || slug === 'cards') {
      for (const sample of ['cen', 'qiao']) {
        const url = `https://github.com/HePudding/castleaf/releases/download/v${version}/${sample}.zip`
        assert.ok(main.includes('href="' + url + '"'), path + ' → ' + url)
      }
    }
    for (const [alternate, dir] of [...locales, ['x-default', '']]) {
      const href = new URL(dir + slug, homepage).href
      assert.ok(html.includes('hreflang="' + alternate + '" href="' + href + '"'), path + ' → ' + href)
      if (dir !== prefix) assert.ok(html.includes('href="/' + dir + slug + '"'), path + ' language menu ' + alternate)
    }

    const ids = Array.from(html.matchAll(/ id="([^"]+)"/g), match => match[1])
    assert.equal(ids.length, new Set(ids).size, path + ' duplicate ID')
    // Every translation must resolve all four permalinks at the same section.
    const anchors = Array.from(main.matchAll(/<h[1-6] id="[^"]+"[^>]*>(?:<span class="section-alias"[^>]*><\/span>)*/g),
      match => Array.from(match[0].matchAll(/ id="([^"]+)"/g), id => id[1]).sort())
    if (prefix) assert.deepEqual(anchors, headings.get(slug), path + ' translated section links')
    else headings.set(slug, anchors)
    pages.set(url.pathname, { url, html, ids: new Set(ids) })
  }
}

assert.equal(sitemap.size, pages.size, 'Unexpected URLs in sitemap')
for (const { url, html } of pages.values()) {
  for (const [, href] of html.matchAll(/<(?:a|img)\s[^>]*?(?:href|src)="([^"]+)"/g)) {
    const target = new URL(href, url)
    if (target.origin !== url.origin || target.pathname === '/download/castleaf.zip') continue
    const page = pages.get(target.pathname)
    const label = url.pathname + ' → ' + href
    if (page) {
      if (target.hash) assert.ok(page.ids.has(decodeURIComponent(target.hash.slice(1))), label)
    } else {
      assert.ok(existsSync(new URL(target.pathname.slice(1), dist)), label)
    }
    links++
  }
}
console.log('Checked ' + pages.size + ' pages, ' + links + ' internal links, language menus, permalinks and search indexes.')
