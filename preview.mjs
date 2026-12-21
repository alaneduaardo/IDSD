import './check.mjs'
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { files, output } from './site.mjs'

const types = { html: 'text/html', css: 'text/css', svg: 'image/svg+xml' }
const snapshot = new Map(Object.keys(files).map(name => [
  '/IDSD/' + name, readFileSync(output + '/' + name)
]))
createServer((request, response) => {
  const path = request.url.split('?')[0]
  if (path === '/IDSD') return response.writeHead(308, { Location: '/IDSD/' }).end()
  const key = path === '/IDSD/' ? '/IDSD/index.html' : path
  if (!snapshot.has(key)) return response.writeHead(404).end()
  response.writeHead(200, {
    'Content-Type': types[key.split('.').pop()] + '; charset=utf-8',
    'Cache-Control': 'no-store'
  })
  response.end(snapshot.get(key))
}).listen(4587, '127.0.0.1', () => console.log('IDSD preview http://127.0.0.1:4587/IDSD/'))
