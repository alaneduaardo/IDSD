import { test } from 'node:test'
import { throws, notEqual } from 'node:assert'
import { files } from './site.mjs'
import { validate } from './contract.mjs'

test('complete guide', () => validate(files))
function reject(name, file, before, after) {
  test(name, () => {
    const changed = files[file].replace(before, after)
    notEqual(changed, files[file])
    throws(() => validate({ ...files, [file]: changed }), { name: 'AssertionError' })
  })
}
reject('missing topic', 'en-04.html', /<section id="chapter-04-2">[\s\S]*?<\/section>/, '')
reject('broken link', 'pt-03.html', 'pt-07.html#chapter-07', 'pt-07.html#tc')
reject('duplicate id', 'en-08.html', 'id="chapter-08-2"', 'id="chapter-08-1"')
reject('missing diagram', 'pt-rc.html', 'class="diagram"', '')
reject('wrong language topic', 'en-09.html', 'class="language" lang="pt-BR" hreflang="pt-BR" href="pt-09.html"', 'class="language" lang="pt-BR" hreflang="pt-BR" href="pt-08.html"')
for (const name of ['draft.html', 'backup.md']) {
  test(name, () => throws(() => validate({ ...files, [name]: 'private' }), /inventory/))
}
reject('missing TC label', 'en-03.html', '>Tangibility Cycle (TC)<', '>const headings =<')
reject('changed pickup denominator', 'pt-tc.html', '80 retiradas em cada 100 reservas disponíveis no próximo mês</strong>', '80 retiradas em cada 100 avisos enviados</strong>')
reject('wrong handover', 'en-tc.html', 'rel="next" href="en-07.html"', 'rel="next" href="en-08.html"')
reject('provider acceptance mistaken for delivery', 'en-07.html', 'Receipt is unknown.', 'Acceptance confirms delivery.')
reject('aceite confundido com entrega', 'pt-07.html', 'Ainda não se sabe se o aviso chegou.', 'O aceite confirma a entrega.')
reject('production skips reflection', 'pt-07.html', 'href="pt-rc.html#rc">Evolução', 'href="pt-05.html#ciclos-4">Evolução')
reject('missing RC caveat', 'en-rc.html', 'awaiting practical validation', 'proven in practice')
reject('generic TC jump', 'pt-rc.html', 'pt-tc.html#access', 'pt-tc.html#tc')
reject('generic Production jump', 'en-tc.html', 'en-07.html#chapter-07-5', 'en-07.html#chapter-07')
reject('retired bookmark sent to wrong topic', 'en.html', '"tc":"en-tc.html"', '"tc":"en-rc.html"')
reject('translated figure changed', 'pt-rc.html', '22 dos 29', '12 dos 29')
reject('skip link lost', 'en-07.html', 'class="skip"', 'class="lost"')
reject('missing Production on cover', 'en.html', /<a href="en-07.html#chapter-07">build a service that notifies readers sooner<\/a>/, '')
reject('missing Production in moment menu', 'pt-04.html', 'href="pt-07.html#chapter-07">Produção', 'href="pt-03.html#chapter-03">Produção')
reject('missing objective to production link', 'en-tc.html', 'href="en-07.html#chapter-07">Production with IDSDLC<', 'href="en-07.html#chapter-07-5">Production with IDSDLC<')
reject('missing challenge count', 'pt-tc.html', '<strong>15 dos 20', '<strong>20 dos 20')
reject('diagram loses denominator', 'en-tc.html', '80 pickups per 100 ready holds', '80 pickups per 100 sends')
reject('missing branch in notice', 'en-07.html', 'at River Street Library', 'at your library')
reject('missing uncertain owner', 'pt-07.html', 'Às 9h15, quem está no balcão', 'Às 9h15, alguém')
reject('diagram loses distinct readers', 'en-tc.html', '30 different readers', 'several readers')
reject('unknowns become established losses', 'pt-tc.html', 'Sobre os outros cinco, não sabemos', 'Os outros cinco não podiam ir')
reject('missing comparison', 'en-rc.html', '82 pickups · 18 expired', '81 pickups · 19 expired')
reject('unknown reasons invented', 'pt-rc.html', 'sete casos continuam sem explicação', 'sete não quiseram ir')
reject('unverified device receipt', 'en-rc.html', 'Acceptance alone leaves delivery unknown', 'Acceptance proves delivery')
reject('reported awareness becomes timely awareness', 'en-rc.html', '22 say they knew the book was ready', '22 knew in time')
reject('limite sem condição', 'pt-rc.html', 'Se os conflitos se confirmarem e o horário não mudar', 'Em qualquer situação')
reject('reported discovery is not delivery latency', 'pt.html', 'leitores souberam tarde demais', 'o aviso chegou tarde')
reject('late discovery on English home', 'en.html', 'readers found out too late', 'the service was slow')
reject('skip link loses contrasting hover', 'reading.css', '.skip:hover', '.missing:hover')

reject('loss of RC caveat', 'en-10.html', 'The RC has not been validated in practice.', '')
reject('perda da ressalva sobre o RC', 'pt-10.html', 'O RC ainda não foi validado na prática.', '')
reject('substituted discussion destination', 'pt-10.html', '/IDSD/issues', '/other/issues')
reject('English required at canonical entry', 'index.html', '<html lang="en">', '<html lang="pt-BR">')
reject('preserve Portuguese root bookmarks', 'index.html', '"chapter-07":"pt-07.html"', '"chapter-07":"en-07.html"')
reject('missing visible switch at entry', 'index.html', 'class="language"', '')
reject('incomplete English entry', 'index.html', 'Imagine a library', '')
reject('missing old static bookmark', 'index.html', 'href="pt-07.html#chapter-07"', '')
