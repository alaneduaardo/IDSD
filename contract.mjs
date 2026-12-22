import { deepStrictEqual, ok, strictEqual } from 'node:assert'

const names = ['inicio moments', 'chapter-01', 'chapter-02', 'chapter-03', 'chapter-04',
  'ciclos ciclos-4 draft', 'chapter-06', 'chapter-07', 'chapter-08', 'chapter-09', 'chapter-10']
const counts = [0, 1, 1, 1, 3, 0, 2, 5, 2, 2, 4]
const topics = names.map((name, i) => [
  ...name.split(' '), ...Array.from({ length: counts[i] }, (_, j) => name + '-' + (j + 1))
])
topics.push(['concept', 'tc', 'ciclos-2', 'objective', 'access'], ['evolution', 'rc', 'revision'])
const routes = (prefix, home) => topics.map((_, i) => i ? prefix + '-' + (i === 11 ? 'tc' : i === 12 ? 'rc' : String(i).padStart(2, '0')) + '.html' : home)
const pages = { 'pt-BR': routes('pt', 'pt.html'), en: routes('en', 'en.html') }
const assets = ['reading.css', 'cycles.svg']
const inventory = ['index.html', ...assets, ...Object.values(pages).flat()].sort()

function checkPage(source, language, i) {
  const local = pages[language]
  const other = language === 'en' ? 'pt-BR' : 'en'
  const file = local[i]
  const alternate = pages[other][i]
  const requireText = text => ok(source.includes(text), file + ' missing ' + text)
  requireText(`<html lang="${language}">`)
  requireText(`rel="alternate" hreflang="${other}" href="${alternate}"`)
  requireText(`class="language" lang="${other}" hreflang="${other}" href="${alternate}"`)
  requireText(`href="${file}" aria-current="page"`)
  requireText('href="reading.css"')
  for (const tag of ['header', 'nav', 'main', 'h1']) {
    strictEqual(source.match(new RegExp('<' + tag + '[ >]', 'g'))?.length, 1, file + ' ' + tag)
  }
  strictEqual(source.split('<article ').length - 1, i ? 1 : 0, file + ' article')
  requireText('<a class="skip" href="#main">')
  requireText('<main id="main" tabindex="-1">')
  deepStrictEqual([...source.replace('<main id="main"', '<main').matchAll(/ id="([^"]+)"/g)].map(m => m[1]), topics[i], file + ' topics')
  strictEqual(source.split('class="diagram"').length - 1, [11, 12].includes(i) ? 1 : 0, file + ' diagrams')
  if (i === 10) {
    requireText('href="https://github.com/alaneduaardo/IDSD/issues"')
    requireText(language === 'en' ? 'The RC has not been validated in practice.' : 'O RC ainda não foi validado na prática.')
  }
  if (i === 3) {
    const name = language === "en" ? "Tangibility Cycle" : "Ciclo de Tangibilidade"
    requireText(`href="${local[11]}#tc">${name} (TC)</a>`)
  }
  if (i === 7) {
    requireText('href="' + local[11] + '#objective"')
    ok(source.split('<section id="chapter-07-4">')[1].split('</section>')[0].includes('href="' + local[12] + '#rc"'), file + ' RC')
    requireText(language === 'en' ? 'at River Street Library' : 'à Biblioteca da Rua do Rio')
    requireText(language === 'en' ? 'The librarian on duty checks' : 'Às 9h15, quem está no balcão')
    const pillars = language === 'en' ? ['Product', 'Technology', 'Process'] : ['Produto', 'Tecnologia', 'Processo']
    const matrix = source.split('<section id="chapter-07-3">')[1].split('</section>')[0]
    deepStrictEqual([...matrix.matchAll(/<th>(.*?)<\/th>/g)].map(match => match[1]), pillars, file + ' matrix')
    deepStrictEqual([...matrix.matchAll(/<td><span class="column" aria-hidden="true">(.*?)<\/span>/g)].map(match => match[1]), [...pillars, ...pillars], file + ' mobile matrix')
    const variants = matrix.split('<li>').slice(1).map(item => item.split('</li>')[0])
    const evidence = language === 'en'
      ? ['Receipt is unknown.', 'confirms delivery to the device', 'no confirmation', 'hold expires']
      : ['Ainda não se sabe se o aviso chegou.', 'confirma a entrega ao aparelho', 'não há confirmação', 'a reserva vence']
    strictEqual(variants.length, evidence.length, file + ' variants')
    evidence.forEach((text, index) => ok(variants[index].includes(text), file + ' evidence ' + index))
  }
  if (i === 12) {
    const example = language === 'en' ? '<h3>Example · pickup notices' : '<h3>Exemplo · avisos de retirada'
    const boundary = source.indexOf(example)
    ok(boundary > source.indexOf('<section id="rc">') && boundary < source.indexOf('<ol class="diagram"'), file + ' separate RC example')
    requireText(language === 'en' ? 'The 29 expired holds belonged to 29 different readers' : 'As 29 reservas vencidas pertenciam a 29 leitores distintos')
    const comparison = source.split('<ol class="diagram"')[1].split('</ol>')[0]
    const conditions = language === 'en'
      ? ['22 say they knew the book was ready', 'If the conflicts hold and hours stay the same']
      : ['22 dizem que sabiam da chegada do livro', 'Se os conflitos se confirmarem e o horário não mudar']
    for (const phrase of [...conditions, '78 (71 + 7)']) ok(comparison.includes(phrase), file + ' missing ' + phrase)
    requireText('href="' + local[7] + '#chapter-07-5"')
    requireText(language === 'en' ? '82 pickups · 18 expired' : '82 retiradas · 18 vencidas')
    requireText(language === 'en' ? '71 pickups · 29 expired' : '71 retiradas · 29 vencidas')
    requireText(language === 'en' ? 'seven cases remain unexplained' : 'sete casos continuam sem explicação')
    requireText(language === 'en' ? 'Acceptance alone leaves delivery unknown' : 'a entrega continua incerta')
    requireText('href="' + local[11] + '#access"')
    requireText(language === 'en' ? '22 of the 29' : '22 dos 29')
    requireText(language === 'en' ? 'awaiting practical validation' : 'sem validação prática')
  }
  if (i === 11) {
    requireText('href="' + local[7] + '#chapter-07-5"')
    const handoff = source.split('<section id="objective">')[1].split('</section>')[0]
    ok(handoff.includes('href="' + local[7] + '#chapter-07"'), file + ' production choice')
    const diagram = source.split('<ol class="diagram"')[1].split('</ol>')[0]
    const cohort = language === 'en' ? ['30 expired holds', '30 different readers', 'whether the other five could have visited'] : ['30 reservas venceram', '30 leitores', 'Sobre os outros cinco, não sabemos']
    for (const phrase of cohort) ok(diagram.includes(phrase), file + ' missing ' + phrase)
    strictEqual(diagram.split('<b>').length, 5, file + ' worked steps')
    ok(diagram.includes('15') && diagram.includes(language === 'en' ? '80 pickups per 100 ready holds' : '80 retiradas por 100 reservas disponíveis'), file + ' example')
    requireText(language === 'en' ? '<strong>15 of the 20' : '<strong>15 dos 20')
    const objective = language === "en"
      ? "at least 80 pickups per 100 holds ready for collection next month"
      : "pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês"
    const goal = language === "en" ? "80 pickups per 100 ready holds next month" : objective
    ok(source.split('<section id="tc">')[1].split("</section>")[0].split('</ol>').at(-1).includes(goal), file + " initial goal")
    ok(handoff.includes(objective), file + " objective")
  }
  if (i) {
    requireText(`<article id="${topics[i][0]}">`)
    for (const id of topics[i].slice(1)) {
      const section = source.split(`<section id="${id}">`)[1]?.split('</section>')[0]
      ok(section?.includes('<p>') || section?.includes('<li>'), file + ' empty ' + id)
    }
  } else {
    requireText('src="cycles.svg"')
    ok(/alt="[^"]+"/.test(source) && source.includes('<figcaption>'), file + ' illustration')
    const caption = source.split('<figcaption>')[1].split('</figcaption>')[0]
    deepStrictEqual([...caption.matchAll(/href="([^"]+)"/g)].map(m => m[1]),
      [local[11] + '#tc', local[7] + '#chapter-07', local[12] + '#rc'])
    ok(caption.includes(language === 'en' ? 'return to the TC' : 'voltar ao TC'), file + ' revision')
    ok(caption.includes(language === "en" ? "At the overlap," : "Na sobreposição das curvas,"), file + " overlap")
    const legacy = JSON.parse(source.match(/const destinations = (.*)/)[1])
    for (const [j, ids] of topics.entries()) if (j) {
      for (const id of ids) strictEqual(legacy[id], local[j], file + ' legacy ' + id)
    }
    const path = source.split('id="moments">')[1].split('</section>')[0]
    requireText('Intent-Driven</em> Software Development (IDSD)')
    requireText('href="' + local[10] + '#chapter-10-4"')
    ok(path.includes(language === 'en' ? 'an observable objective' : 'um objetivo observável'), file + ' objective')
    deepStrictEqual([...path.replace(/<noscript.*?<\/noscript>/g, '').matchAll(/href="([^"]+)"/g)].map(m => m[1]),
      [local[11] + '#tc', local[7] + '#chapter-07', local[12] + '#rc', local[4] + '#chapter-04'])
  }
  for (const id of topics[i].filter(id => id !== 'inicio')) {
    requireText(`<noscript class="translation"><a lang="${other}" href="${alternate}#${id}"`)
  }
  const menu = source.split('<nav ')[1].split('</nav>')[0]
  deepStrictEqual([...menu.matchAll(/href="([^"]+)"/g)].map(m => m[1]),
    [local[0], local[11], local[7] + '#chapter-07', local[12], ...local.slice(1, 11)])
  for (const dest of local) ok(menu.includes(`href="${dest}"`), file + ' menu ' + dest)
  requireText(i === 10 ? `class="action" href="${local[0]}"` : `rel="next" href="${local[i === 11 ? 7 : i === 12 ? 10 : i + 1]}"`)
  for (const [, target] of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (i === 9 && target === 'https://www.infoq.com/articles/real-options-enhance-agility/') continue
    if (i === 10 && target === 'https://github.com/alaneduaardo/IDSD/issues') continue
    if (target === '#main' || assets.includes(target) || target === alternate) continue
    const [dest, id] = target.split('#')
    if (dest === alternate && topics[i].includes(id)) continue
    const j = local.indexOf(dest || file)
    ok(target && j >= 0 && (id === undefined || topics[j].includes(id)), file + ' invalid link ' + target)
  }
}

export function validate(files) {
  deepStrictEqual(Object.keys(files).sort(), inventory, 'Unexpected site inventory')
  const entry = files['index.html']
  ok(entry.includes('<html lang="en">') && entry.includes('href="en.html#moments"'))
  const normalized = entry
    .replace('<body>', '<body id="inicio">')
    .replace(/<noscript class="bookmarks">[\s\S]*?<\/noscript>/, '')
    .replace('href="en.html#moments"', 'href="#moments"')
    .replace('id="overview"', 'id="moments"')
  const withoutRoutes = html => html.replace(/const destinations = .*/, '')
  strictEqual(withoutRoutes(normalized), withoutRoutes(files['en.html']), 'English home parity')
  const routes = JSON.parse(entry.match(/const destinations = (.*)/)[1])
  for (const [j, ids] of topics.entries()) for (const id of ids) {
    strictEqual(routes[id], pages['pt-BR'][j])
    ok(entry.includes(`id="${id}" href="${routes[id]}#${id}"`))
  }
  ok(files["reading.css"].includes(".skip:hover { color: white;"), "skip link hover contrast")
  for (const [file, text] of Object.entries(files)) {
    ok(text && !/\{\{|undefined|\bADR\b|_idsd|_sdlc|MEMORY\.md|\/Users\/|Copero/i.test(text), file + ' unexpected content')
  }
  for (const [lang, list] of Object.entries(pages)) list.forEach((file, i) => checkPage(files[file], lang, i))
}
