import { readdirSync, readFileSync } from 'node:fs'
import { deepStrictEqual, strictEqual, ok } from 'node:assert'
import { files, output } from './site.mjs'

const entries = readdirSync(output, { withFileTypes: true })
deepStrictEqual(entries.map(entry => entry.name).sort(), Object.keys(files).sort())
let anchors
for (const entry of entries) {
  ok(entry.isFile(), entry.name)
  const source = readFileSync(output + '/' + entry.name, 'utf8')
  strictEqual(source, files[entry.name], 'Unexpected contents in ' + entry.name)
  if (!entry.name.endsWith('.html')) continue
  strictEqual(source.match(/<article /g)?.length, 10)
  strictEqual(source.match(/class="diagram"/g)?.length, 2)
  const ids = [...source.matchAll(/ id="([^"]+)"/g)].map(match => match[1])
  strictEqual(ids.length, new Set(ids).size, 'Duplicate anchor')
  if (anchors) deepStrictEqual(ids, anchors, "Missing counterpart")
  anchors = ids
  ok(source.includes('<a href="#chapter-07">IDSDLC</a>'))
  ok(!source.includes("{{") && !source.includes("undefined"))
  const links = [...source.matchAll(/(?:href|src)="([^"]+)"/g)]
  for (const [, target] of links) {
    ok(target.startsWith('#') ? ids.includes(target.slice(1)) : Object.hasOwn(files, target), target)
  }
  console.log(entry.name, ids.length, 'anchors,', links.length, 'links and assets checked')
}
console.log('Verified artifacts:', Object.keys(files).join(', '))
