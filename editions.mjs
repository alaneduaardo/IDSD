export const editions = {
  'pt-BR': {
    other: 'en', languageName: 'English',
    skip: 'Ir para o conteúdo', contents: 'Índice', chaptersLabel: 'Capítulos', opening: 'Abertura',
    field: 'Guia de desenvolvimento de produtos',
    caption: link => `No Ciclo de Tangibilidade, em azul, ${link('tc', 'defina a meta de retiradas')}. A sobreposição das curvas ilustra a Produção, em que a equipe pode ${link('chapter-07', 'criar um serviço para avisar os leitores mais cedo')}. No Ciclo de Reflexão, em laranja, ${link('rc', 'investigue por que alguns leitores não buscaram os livros')}. Se os leitores relatarem que o trabalho impediu a visita, confira os turnos e reavalie o horário de atendimento.`,
    TC: ['Mais livros retirados', 'Das 100 reservas disponíveis, 70 terminaram em retirada e 30 reservas venceram, uma por leitor. Dos 30 leitores, 20 disseram que souberam tarde demais.', 'Avisar antes daria tempo de ir? 15 dos 20 dizem que sim. Sobre os outros cinco, não sabemos.', 'De 70 para pelo menos 80 retiradas por 100 reservas disponíveis no próximo mês'],
    RC: [
      ['82 retiradas · 18 vencidas', '71 retiradas · 29 vencidas'],
      ['Leitores dizem que o tempo extra ajudou na visita.', '29 reservas vencidas, uma por leitor. 22 dizem que sabiam da chegada do livro, mas trabalhavam durante todo o atendimento. Sete casos ficam em aberto.'],
      ['Os relatos sustentam a premissa. A causa continua em aberto.', 'Se os conflitos se confirmarem e o horário não mudar, o máximo nesse grupo é 78 (71 + 7).'],
      ['Mantenha o tempo para planejar a visita. Verifique se os avisos sozinhos bastam.', 'Confira os turnos e reavalie o acesso depois do trabalho.']
    ],
    comparison: 'Mesmo mês, dois cenários · 100 reservas disponíveis em cada um · meta de pelo menos 80 retiradas',
    map: 'Três momentos', here: 'Nesta página',
    headline: 'O que muda quando a <em>intenção</em> vem primeiro?',
    alt: 'Duas órbitas entrelaçadas representam os ciclos de Tangibilidade e de Reflexão.',
    chapter: 'Capítulo', back: 'Voltar à pergunta',
    missing: 'Seção não encontrada. Abra o índice para escolher um capítulo.'
  },
  en: {
    other: 'pt-BR', languageName: 'Português',
    skip: 'Skip to content', contents: 'Contents', chaptersLabel: 'Chapters', opening: 'Opening',
    field: 'A guide to product development',
    caption: link => `In the blue Tangibility Cycle, ${link('tc', 'set a pickup goal')}. The overlap illustrates Production, where the team can ${link('chapter-07', 'build a service that notifies readers sooner')}. In the orange Reflection Cycle, ${link('rc', 'check why pickups were missed')}. If readers report that work prevented a visit, check their shifts and reconsider opening hours.`,
    TC: ['More books collected', 'Of 100 ready holds, 70 led to pickups. The 30 expired holds belonged to 30 different readers. Of these, 20 said they found out too late.', 'Would earlier notice have left time to visit? 15 of the 20 say yes. We don’t know whether the other five could have visited.', 'From 70 to at least 80 pickups per 100 ready holds next month'],
    RC: [
      ['82 pickups · 18 expired', '71 pickups · 29 expired'],
      ['Readers say the extra time helped them visit.', '29 expired holds, one per reader. 22 say they knew the book was ready but worked throughout opening hours. Seven cases remain unexplained.'],
      ['The accounts support the premise. Causation remains open.', 'If the conflicts hold and hours stay the same, this group can reach at most 78 (71 + 7).'],
      ['Keep giving readers time to plan. Check whether notices alone suffice.', 'Check shifts and reconsider access after work.']
    ],
    comparison: 'Same month, two alternatives · 100 ready holds each · target of at least 80 pickups',
    map: 'Three moments', here: 'On this page',
    headline: 'What changes when <em>intent</em> comes first?',
    alt: 'Two interwoven orbits represent the Tangibility and Reflection Cycles.',
    chapter: 'Chapter', back: 'Back to the question',
    missing: 'Section not found. Open the contents to choose a chapter.'
  }
}

export const orientation = {
  en: {
    start: '<strong>Try it on your product.</strong> Write down who needs what to change. Name one assumption behind your proposed fix and one observation that would make you reconsider. <a href="en-05.html#draft">See how this works in a text editor</a>.',
    action: 'Explore the three moments',
    title: 'From intent to a product in use',
    overview: 'These three moments can overlap. There’s no fixed schedule. While one person builds a notification service, another can investigate whether library hours prevent pickups.',
    foundation: 'The decision foundation applies throughout',
    principle: 'Preserve the intent, check the evidence and name who owns each choice.',
    moments: [
      ['Conceptualization · Tangibility Cycle (TC)', 'Derive an objective. Some readers found out too late. Could earlier notice raise pickups from 70 to at least 80 per 100 ready holds next month?'],
      ['Production · IDSDLC', 'IDSDLC is the working name for the way a team puts IDSD into practice. Build the notice. Include the branch and pickup deadline. Give the librarian an alert if delivery fails and a way to contact the reader while there’s still time.'],
      ['Evolution · Reflection Cycle (RC)', 'Reconsider the premise. Compare actual pickups with readers’ accounts. If library hours are the obstacle, take that evidence back to the TC and rethink the objective.']
    ]
  },
  'pt-BR': {
    start: '<strong>Experimente no seu produto.</strong> Escreva o que precisa mudar e para quem. Do que depende a solução proposta? Que observação faria você mudar de ideia? <a href="pt-05.html#draft">Veja como fazer isso em um editor de texto</a>.',
    action: 'Explorar os três momentos',
    title: 'Da intenção ao produto em uso',
    overview: 'Os três momentos podem se sobrepor. Não há um calendário obrigatório. Enquanto uma pessoa desenvolve o serviço de avisos, outra pode investigar se o horário da biblioteca impede as retiradas.',
    foundation: 'A fundação de decisão vale nos três momentos',
    principle: 'Preserve a intenção, confira as evidências e identifique quem responde por cada escolha.',
    moments: [
      ['Conceitualização · Ciclo de Tangibilidade (TC)', 'Defina um objetivo. Alguns leitores souberam tarde demais. Avisar antes ajudaria a passar de 70 para pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês?'],
      ['Produção · IDSDLC', 'IDSDLC é o nome provisório do método para pôr o IDSD em prática. Crie um aviso com a unidade e o prazo de retirada. Se o envio falhar, alerte a equipe do balcão e ofereça outra forma de contato enquanto ainda dá tempo de buscar o livro.'],
      ['Evolução · Ciclo de Reflexão (RC)', 'Reexamine a premissa. Compare as retiradas com os relatos dos leitores. Se o obstáculo for o horário da biblioteca, leve essa evidência de volta ao TC para repensar o objetivo.']
    ]
  }
}
