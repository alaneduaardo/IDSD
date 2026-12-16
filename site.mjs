import { editions } from './editions.mjs'
import { readFileSync } from 'node:fs'
import { marked } from 'marked'

const read = file => readFileSync(file, 'utf8')
const number = n => String(n).padStart(2, '0')
const chapterId = n => n === 5 ? 'ciclos' : 'chapter-' + number(n)

function renderSection(source, chapter, position) {
  const [title, ...lines] = source.split('\n')
  const cycle = title.match(/^(TC|RC) — /)?.[1]
  const id = cycle?.toLowerCase() ?? chapterId(chapter) + '-' + position
  let body = marked.parse(lines.join('\n'))
  if (chapter === 3) {
    body = body.replace('IDSDLC', '<a href="#chapter-07">IDSDLC</a>')
    const headings = [...body.matchAll(/<th>(.*?)<\/th>/g)].map(match => match[1])
    let column = 0
    body = body.replaceAll('<td>', () =>
      '<td><span class="column" aria-hidden="true">' + headings[column++ % headings.length] + '</span>')
  }
  if (cycle) {
    const steps = [...body.matchAll(/<li><strong>(.*?)\.<\/strong>/g)]
    if (steps.length !== 4) throw Error('Expected four steps for ' + cycle)
    const diagram = `<ol class="diagram" aria-label="${title}">${steps.map(([, step]) =>
      `<li>${step}</li>`).join('')}</ol>`
    body = body.replace('<ol>', diagram + '<ol>')
  }
  return `<section id="${id}">
    <h3><a href="#${id}">${title}</a></h3>
    ${body}
  </section>`
}

function edition(language) {
  const labels = editions[language]
  const [opening, ...parts] = read('content/' + language + '.md').trim().split(/^## /m)
  const [, question, intro] = opening.trim().split('\n\n')
  if (!intro || parts.length !== 10) throw Error('Unexpected chapter structure')
  const index = []
  const chapters = parts.map((part, i) => {
    const [title, ...sections] = part.trim().split(/^### /m)
    const n = i + 1
    const id = chapterId(n)
    index.push(`<a href="#${id}">${number(n)} · ${title.trim()}</a>`)
    if (n === 5) {
      for (const section of sections) {
        const cycle = section.match(/^(TC|RC) — .*/)?.[0]
        if (cycle) index.push(`<a class="sub" href="#${cycle.slice(0, 2).toLowerCase()}">${cycle}</a>`)
      }
    }
    return `<article id="${id}">
      <div class="margin">
        <p class="label">${labels.chapter} ${number(n)}</p>
        <h2><a href="#${id}">${title.trim()}</a></h2>
        <a href="#inicio">↑ ${labels.back}</a>
      </div>
      <div class="prose">
        ${sections.map((s, j) => renderSection(s, n, j + 1)).join('\n')}
        ${n === parts.length ? `<a class="action" href="#inicio">${labels.back} ↑</a>` : ''}
      </div>
    </article>`
  })
  const slots = {
    ...labels, language,
    question: marked.parse(question),
    intro: marked.parse(intro),
    index: index.join('\n'),
    chapters: chapters.join('\n')
  }
  return read('design/template.html').replace(/{{(\w+)}}/g, (_, key) => slots[key])
}

export const output = '.vitepress/dist'
export const files = {
  'index.html': edition('pt-BR'),
  'en.html': edition('en'),
  'reading.css': read('design/reading.css'),
  'cycles.svg': read('design/cycles.svg')
}
