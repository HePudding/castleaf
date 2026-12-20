// Repository fixtures only. Runtime semantics and roleplay quality are tested separately.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import Ajv from 'ajv/dist/2020.js'

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
const json = name => JSON.parse(read(name))
const schema = name => name + '.schema.json'
const ajv = new Ajv({ strictTypes: false })
for (const name of ['package', 'shared', 'agent', 'cards']) {
  ajv.addSchema(json(schema(name)), schema(name))
}

function fixture(type, path) {
  const value = json('examples/' + path)
  const validate = ajv.getSchema(schema(type))
  assert.ok(validate(value), path + ' ' + ajv.errorsText(validate.errors))
  return value
}

function index(rows) {
  const items = new Map(rows.map(row => [row.id, row]))
  assert.equal(items.size, rows.length, 'Duplicate ID')
  return items
}

function pinned(ref, item) {
  assert.ok(item, 'Missing ' + ref.id)
  assert.deepEqual(ref, { id: item.id, revision: item.revision })
}

function checkWorld(world, volumes) {
  const byId = index(volumes)
  assert.equal(index(world.volumes).size, byId.size, 'Unexpected volume')
  for (const ref of world.volumes) {
    const volume = byId.get(ref.id)
    pinned(ref, volume)
    assert.equal(volume.world, world.id)
  }
}

function checkRole(role, card, world) {
  pinned(role.card, card)
  assert.ok(index(card.characters).has(role.character), 'Unknown character ' + role.character)
  assert.ok(index(world.people).has(role.person), 'Unknown person ' + role.person)
}

const original = fixture('package', 'harbor.json')
const agent = fixture('agent', 'harbor-agent.json')
for (const profile of agent.profiles) assert.ok(index(original.characters).has(profile.character))

const world = fixture('shared', 'shared/world.json')
const binding = fixture('shared', 'shared/binding.json')
pinned(binding.world, world)
checkWorld(world, world.volumes.map(ref => fixture('shared', 'shared/' + ref.id + '.json')))
for (const role of binding.roles) {
  checkRole(role, fixture('package', 'shared/' + role.person + '.json'), world)
}

const shared = fixture('cards', 'cards/harbor.wld')
checkWorld(shared.world, shared.volumes)
for (const name of ['cen', 'qiao']) {
  const pair = fixture('cards', 'cards/' + name + '.chr')
  const role = pair.binding.roles[0]
  assert.equal(role.person, name)
  pinned(pair.binding.world, shared.world)
  checkRole(role, pair.card, shared.world)
  for (const part of index(pair.personal).values()) {
    assert.ok(index(shared.volumes).has(part.id), 'Unknown personal volume ' + part.id)
    for (const entry of part.entries ?? []) assert.equal(entry.person, role.person)
    for (const fact of part.facts ?? []) assert.deepEqual(fact.scope.knowers, [role.person])
  }
  const player = pair.card.extensions?.['ing.pudding.vita.player']
  if (player) {
    assert.ok(index(shared.world.people).has(player.person))
    assert.notEqual(player.person, role.person)
  }
}

for (const [file, prefix, count] of [['cases', 'A', 20], ['shared-cases', 'S', 19]]) {
  const cases = index(json('examples/' + file + '.json'))
  for (let i = 1; i <= count; i++) assert.ok(cases.has(prefix + String(i).padStart(2, '0')))
}

const { homepage } = json('package.json')
for (const doc of ['README.md', 'README.en.md']) {
  assert.ok(read(doc).includes('href="' + homepage + '"'), doc + ' has an outdated website link')
}
assert.ok(read('public/robots.txt').includes('Sitemap: ' + new URL('sitemap.xml', homepage).href))
assert.ok(read('REFERENCE.md').includes(new URL('download/castleaf.zip', homepage).href))

const root = new URL('../', import.meta.url)
for (const doc of readdirSync(root).filter(name => name.endsWith('.md'))) {
  for (const [, target] of read(doc).matchAll(/(?:\]\(|\b(?:src|href)=")([^)"\s]+)/g)) {
    const path = target.split('#')[0]
    if (path && !path.includes('://')) assert.ok(existsSync(new URL(path, root)), doc + ' → ' + path)
  }
}
console.log('Example schemas, bindings, test case IDs, website URLs and local document links passed.')
