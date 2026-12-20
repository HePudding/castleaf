import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { unzipSync, zipSync } from 'fflate'

const root = fileURLToPath(new URL('../', import.meta.url))
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const files = [
  'LICENSE', 'package.json', 'package-lock.json', '.gitignore', '.gitattributes', '.vitepress/config.mts', '.vitepress/locales.mts',
  'package.schema.json', 'shared.schema.json', 'agent.schema.json', 'cards.schema.json',
]

function collect(dir, pattern) {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const path = dir ? `${dir}/${entry.name}` : entry.name
    if (dir && entry.isDirectory()) collect(path, pattern)
    if (entry.isFile() && pattern.test(entry.name)) files.push(path)
  }
}

collect('', /\.md$/)
for (const locale of ['en', 'ja', 'ko']) collect(locale, /\.md$/)
collect('examples', /\.(json|chr|wld)$/)
collect('.vitepress/theme', /\.(ts|vue|css)$/)
collect('public', /\.(svg|ico)$|^(_headers|_redirects|_routes\.json|_worker\.js|robots\.txt)$/)
collect('scripts', /\.mjs$/)

// Stable entry order and ZIP timestamps keep identical sources byte-for-byte reproducible.
const release = join(root, '.vitepress/release')
mkdirSync(release, { recursive: true })

function writeZip(filename, entries) {
  const bytes = zipSync(entries, { level: 9, mtime: new Date(2000, 0, 1) })
  const restored = unzipSync(bytes)
  assert.deepEqual(Object.keys(restored), Object.keys(entries))
  for (const [path, content] of Object.entries(entries)) assert.ok(content.equals(restored[path]), path)
  writeFileSync(join(release, filename), bytes)
  console.log(`${Object.keys(entries).length} files, ${bytes.length} bytes → .vitepress/release/${filename}`)
}

writeZip(`castleaf-${version}.zip`, Object.fromEntries(files.sort().map(path => [
  `castleaf/${path}`, readFileSync(join(root, path)),
])))

for (const character of ['cen', 'qiao']) {
  writeZip(character + '.zip', {
    [character + '.chr']: readFileSync(join(root, 'examples/cards', character + '.chr')),
    'harbor.wld': readFileSync(join(root, 'examples/cards/harbor.wld')),
  })
}
