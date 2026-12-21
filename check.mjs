import { readdirSync, readFileSync } from 'node:fs'
import { ok } from 'node:assert'
import { files, output } from './site.mjs'
import { validate } from './contract.mjs'

const rendered = {}
for (const entry of readdirSync(output, { withFileTypes: true })) {
  ok(entry.isFile() && Object.hasOwn(files, entry.name), 'Unexpected output ' + entry.name)
  rendered[entry.name] = readFileSync(output + '/' + entry.name, 'utf8')
}
validate(rendered)
for (const name of Object.keys(files)) ok(rendered[name] === files[name], 'Stale content in ' + name)
console.log('Verified', Object.keys(rendered).length, 'artifacts with paired topics and links')
