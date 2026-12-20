import { defineConfig, type HeadConfig } from 'vitepress'
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { homepage, version } from '../package.json'
import { languages, keys, labels, locales, searchLocales } from './locales.mts'

const localPath = (path: string) => path.replace(/^(?:en|ja|ko)\//, '')

export default defineConfig({
  lang: 'zh-CN',
  title: 'CastLeaf',
  description: languages.root.description,
  locales,
  srcExclude: ['README.en.md'],
  cleanUrls: true,
  sitemap: { hostname: homepage },
  transformPageData(pageData) {
    if (pageData.relativePath === '404.md') return
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const url = new URL(path, homepage).href
    if (localPath(path) === 'README') {
      const key = keys.find(k => path.startsWith(k + '/')) ?? 'root'
      pageData.title = labels[key].sections[0][1]
    }
    const alternates: HeadConfig[] = [...keys.map(k => languages[k]), { lang: 'x-default', prefix: '/' }]
      .map(({ lang, prefix }) => ['link', {
        rel: 'alternate', hreflang: lang, href: new URL(prefix + localPath(path), homepage).href
      }])
    // Page-level tags also update on client-side navigation and language changes.
    pageData.frontmatter.head = [
      ...(pageData.frontmatter.head ?? []),
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:site_name', content: 'CastLeaf' }],
      ...alternates
    ]
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/mark.svg' }],
    ['meta', { name: 'theme-color', content: '#13645b' }]
  ],
  markdown: {
    config(md) {
      // The language menu preserves the fragment. Keep each translation's own
      // permalinks and accept its siblings' fragments at the equivalent heading.
      const render = md.renderer.rules.heading_open
      md.renderer.rules.heading_open = (tokens, i, options, env, self) => {
        const tag = render?.(tokens, i, options, env, self) ?? self.renderToken(tokens, i, options)
        if (!env.relativePath || !env.path) return tag
        if (!env.headingAliases) {
          const file = localPath(env.relativePath)
          const root = env.path.slice(0, -env.relativePath.length)
          const aliases: Set<string>[] = []
          for (const key of keys) {
            const sibling = resolve(root, languages[key].prefix.slice(1), file)
            if (sibling === resolve(env.path) || !existsSync(sibling)) continue
            const headings = readFileSync(sibling, 'utf8').match(/^#{1,6} .+$/gm) ?? []
            const parsed = md.parse(headings.join('\n\n'), {})
            parsed.filter(token => token.type === 'heading_open').forEach((heading, j) => {
              const id = heading.attrGet('id')
              if (id) (aliases[j] ??= new Set()).add(id)
            })
          }
          env.headingAliases = aliases
          env.headingNumber = 0
        }
        const ids: Set<string> = env.headingAliases[env.headingNumber++] ?? new Set()
        ids.delete(tokens[i].attrGet('id') ?? '')
        return tag + Array.from(ids, id =>
          '<span class="section-alias" aria-hidden="true" id="' + md.utils.escapeHtml(id) + '"></span>'
        ).join('')
      }
    }
  },
  themeConfig: {
    logo: '/mark.svg',
    socialLinks: [{ icon: 'github', link: 'https://github.com/HePudding/castleaf' }],
    i18nRouting: true,
    search: { provider: 'local', options: {
      locales: searchLocales,
      miniSearch: { options: {
        tokenize(text) {
          // This function also runs in the browser, where build-time imports are unavailable.
          const words = text.normalize('NFKC').toLowerCase()
            .match(/[a-z0-9]+|[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]+/g) || []
          return words.flatMap(word => {
            if (/^[a-z0-9]/.test(word) || word.length < 2) return [word]
            return Array.from(word.slice(1), (_, i) => word.slice(i, i + 2))
          })
        }
      } }
    } }
  },
  buildEnd({ srcDir, outDir }) {
    const worker = resolve(outDir, '_worker.js')
    writeFileSync(worker, readFileSync(worker, 'utf8').replace('__VERSION__', version))
    for (const name of ['package.schema.json', 'shared.schema.json', 'agent.schema.json', 'cards.schema.json', 'examples']) {
      cpSync(resolve(srcDir, name), resolve(outDir, name), { recursive: true })
    }
  }
})
