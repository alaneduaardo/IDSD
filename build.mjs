import { validate } from './contract.mjs'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { files, output } from './site.mjs'

validate(files)
rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })
for (const [name, content] of Object.entries(files)) {
  writeFileSync(output + '/' + name, content)
}
await import('./check.mjs')
