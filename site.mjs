import { editions, orientation } from './editions.mjs'
import { readFileSync } from 'node:fs'
import { marked } from 'marked'

const read = file => readFileSync(file, 'utf8')
const number = n => String(n).padStart(2, '0')
const chapterId = n => n === 5 ? 'ciclos' : 'chapter-' + number(n)

function renderSection(source, chapter, position, page, labels) {
  const [title, ...lines] = source.split('\n')
  const cycle = title.match(/^(TC|RC) — /)?.[1]
  const id = { tc: ['tc', 'ciclos-2', 'objective', 'access'], rc: ['rc', 'revision'], 5: ['ciclos-4', 'draft'] }[chapter]?.[position - 1]
    ?? chapterId(chapter) + '-' + position
  let body = marked.parse(lines.join('\n'))
  if (chapter === 3) {
    body = body.replace('IDSDLC', '<a href="' + page(7) + '#chapter-07">IDSDLC</a>')
    body = body.replace(/(Tangibility Cycle|Ciclo de Tangibilidade) \(TC\)/, '<a href="' + page('tc') + '#tc">$&</a>')
    body = body.replace(/(Reflection Cycle|Ciclo de Reflexão) \(RC\)/, name => '<a href="' + page('rc') + '#rc">' + name + '</a>')
  }
  if (chapter === 3 || chapter === 7) {
    const headings = [...body.matchAll(/<th>(.*?)<\/th>/g)].map(match => match[1])
    let column = 0
    body = body.replaceAll('<td>', () =>
      '<td><span class="column" aria-hidden="true">' + headings[column++ % headings.length] + '</span>')
  }
  if (cycle) {
    const steps = [...body.matchAll(/<li><strong>(.*?)\.<\/strong>/g)]
    if (steps.length !== 4) throw Error('Expected four steps for ' + cycle)
    const rows = steps.map(([, step], i) => {
      const facts = labels[cycle][i]
      const detail = cycle === 'RC'
        ? facts.map((fact, j) => `<b><strong>${j ? 'B' : 'A'}</strong> ${fact}</b>`).join('')
        : `<b>${facts}</b>`
      return `<li><span>${step}</span>${detail}</li>`
    })
    const context = cycle === 'RC' ? `<p class="comparison">${labels.comparison}</p>` : ''
    const diagram = context + `<ol class="diagram" aria-label="${title}">${rows.join('')}</ol>`
    if (!body.includes('<!-- example -->')) throw Error('Missing example placement for ' + cycle)
    body = body.replace('<!-- example -->', diagram)
  }
  return `<section id="${id}">
    <h2><a href="#${id}">${title}</a></h2>
    ${body}
  </section>`
}

const template = (file, values) => read('design/' + file + '.html')
  .replace(/{{(\w+)}}/g, (_, key) => values[key])

function edition(language, bookmarks) {
  const labels = { ...editions[language], ...orientation[language], language }
  const route = (lang, n) => n
    ? lang.slice(0, 2) + '-' + number(n) + '.html'
    : lang === 'en' ? 'en.html' : 'pt.html'
  const page = n => route(language, n)
  const [opening, ...parts] = read('content/' + language + '.md').trim().split(/^## /m)
  const [, question, intro] = opening.trim().split('\n\n')
  if (!intro || parts.length !== 10) throw Error('Unexpected chapter structure')

  function chapterPage(part, n) {
    const [title, ...sections] = part.trim().split(/^### /m)
    return {
      n, id: ({ tc: 'concept', rc: 'evolution' })[n] ?? chapterId(n), title: title.trim(),
      body: sections.map((s, j) => renderSection(s, n, j + 1, page, labels)).join('\n')
    }
  }
  const chapters = parts.map((part, i) => chapterPage(part, i + 1))
  const concept = chapterPage(read('content/' + language + '-tc.md').slice(3), 'tc')
  const evolution = chapterPage(read('content/' + language + '-rc.md').slice(3), 'rc')
  const articles = [...chapters, concept, evolution]
  const destinations = {}
  for (const chapter of articles) {
    destinations[chapter.id] = page(chapter.n)
    for (const [, id] of chapter.body.matchAll(/<section id="([^"]+)"/g)) destinations[id] = page(chapter.n)
  }
  const link = (id, text) => `<a href="${destinations[id]}#${id}">${text}</a>`
  const cycles = chapters[4]
  cycles.body = '<p>' + link('tc', labels.moments[0][0]) + ' → ' + link('chapter-07', labels.moments[1][0]) +
    ' → ' + link('rc', labels.moments[2][0]) + '</p>' + cycles.body
  const moments = labels.moments.map(([title, detail], i) => {
    const target = ['tc', 'chapter-07', 'rc'][i]
    return `<h3>${link(target, title)}</h3><p>${detail}</p>`
  }).join('\n')
  const legend = labels.caption(link)
  function openingPage(entry) {
    const cover = template('cover', { ...labels, legend, destination: entry ? 'en.html#moments' : '#moments', question: marked.parse(question), intro: marked.parse(intro) })
    return `${cover}
      <section class="path" id="${entry ? 'overview' : 'moments'}">
        <div class="margin"><h2>${labels.title}</h2></div>
        <div class="prose"><p>${labels.overview}</p>
          ${moments}
          <p>${link('chapter-04', labels.foundation)}. ${labels.principle}</p>
        </div>
      </section>`
  }

  const pages = {}
  for (const {n, id, title, body} of [{n: 0, title: labels.opening}, ...articles]) {
    const menuLink = (i, text) => `<a href="${page(i)}"${n === i ? ' aria-current="page"' : ''}>${text}</a>`
    const index = [
      menuLink(0, labels.opening),
      '<p>' + labels.map + '</p>',
      menuLink('tc', labels.moments[0][0]),
      link('chapter-07', labels.moments[1][0]),
      menuLink('rc', labels.moments[2][0]),
      '<p>' + labels.chaptersLabel + '</p>',
      ...chapters.map(c => menuLink(c.n, number(c.n) + ' · ' + c.title))
    ]
    const headings = [...(body || '').matchAll(/<h2>(<a .*?<\/a>)<\/h2>/g)]
    const outline = headings.length > 1
      ? '<div class="outline"><small>' + labels.here + '</small>' + headings.map(m => m[1]).join('') + '</div>'
      : ''
    const next = n === 'tc' ? chapters[6] : n === 'rc' ? chapters[9] : chapters[n]
    const onward = next
      ? `<a class="action" rel="next" href="${page(next.n)}">${number(next.n)} · ${next.title} →</a>`
      : `<a class="action" href="${page(0)}">${labels.back} ↑</a>`
    const content = n ? `<article id="${id}">
      <div class="margin">
        <p class="label">${typeof n === 'string' ? 'IDSD' : labels.chapter + ' ' + number(n)}</p>
        <h1><a href="#${id}">${title}</a></h1>
        <a href="${page(0)}">↑ ${labels.back}</a>
        ${outline}
      </div>
      <div class="prose">${body}${onward}</div>
    </article>` : openingPage(false) + onward
    const alternate = route(labels.other, n)
    // Without scripts, expose a direct translation at the bookmarked heading.
    const translated = content.replace(/<(section|article)(?: class="path")? id="([^"]+)">([\s\S]*?<\/h[12]>)/g,
      (heading, tag, anchor) => heading + passageLink(anchor))
    function passageLink(anchor) {
      return `<noscript class="translation"><a lang="${labels.other}" href="${alternate}#${anchor}">${labels.languageName} ↔</a></noscript>`
    }
    const layout = {
      ...labels, index: index.join('\n'), home: page(0), content: translated,
      alternate, bodyId: n ? '' : ' id="inicio"',
      prefix: n ? title + ' · ' : '', destinations: JSON.stringify(n === 5
        ? { tc: page('tc'), rc: page('rc'), 'ciclos-2': page('tc') }
        : n ? {} : destinations)
    }
    pages[page(n)] = template('template', layout)
    if (!n && bookmarks) {
      const fallback = Object.entries(bookmarks).map(([id, page]) =>
        `<a id="${id}" href="${page}#${id}" lang="pt-BR">Abrir esta seção em português →</a>`
      ).join('\n')
      pages['index.html'] = template('template', {
        ...layout, bodyId: '', destinations: JSON.stringify(bookmarks),
        content: `<noscript class="bookmarks">${fallback}</noscript>` + openingPage(true).replace('</h2>', '</h2>' + passageLink('moments')) + onward
      })
    }
  }
  return { pages, destinations }
}

// Bare visits are English. Fragment bookmarks on the previous index were Portuguese.
const portuguese = edition('pt-BR')
const bookmarks = { inicio: 'pt.html', moments: 'pt.html', ...portuguese.destinations }
const english = edition('en', bookmarks)

export const output = '.vitepress/dist'
export const files = {
  ...portuguese.pages, ...english.pages,
  'reading.css': read('design/reading.css'),
  'cycles.svg': read('design/cycles.svg')
}
