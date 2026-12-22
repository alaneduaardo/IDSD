export const editions = {
  'pt-BR': {
    other: 'en', languageName: 'English',
    skip: 'Ir para o conteúdo', contents: 'Índice', chaptersLabel: 'Capítulos', opening: 'Abertura',
    field: 'Guia de desenvolvimento de produtos',
    caption: link => `No ${link('tc', 'Ciclo de Tangibilidade (TC)')}, em azul, a necessidade vira um objetivo verificável. Na sobreposição das curvas, a ${link('chapter-07', 'Produção')} transforma o objetivo em uma mudança que as pessoas podem usar. No ${link('rc', 'Ciclo de Reflexão (RC)')}, em laranja, os resultados permitem confirmar a intenção ou revê-la e voltar ao TC.`,
    TC: ['Mais livros retirados', 'Das 100 reservas disponíveis, 70 terminaram em retirada e 30 reservas venceram, uma por leitor. Dos 30 leitores, 20 disseram que souberam tarde demais.', 'Avisar antes daria tempo de ir? 15 dos 20 dizem que sim. Sobre os outros cinco, não sabemos.', 'De 70 para pelo menos 80 retiradas por 100 reservas disponíveis no próximo mês'],
    RC: [
      ['82 retiradas · 18 vencidas', '71 retiradas · 29 vencidas'],
      ['Leitores dizem que o tempo extra ajudou na visita.', '29 reservas vencidas de 29 pessoas distintas. 22 dizem que sabiam da chegada do livro, mas trabalhavam durante todo o atendimento. Sete casos ficam em aberto.'],
      ['Os relatos sustentam a premissa. A causa continua em aberto.', 'Se os conflitos se confirmarem e o horário não mudar, o máximo nesse grupo é 78 (71 + 7).'],
      ['Mantenha o tempo para planejar a visita. Verifique se os avisos sozinhos bastam.', 'Confira os turnos e reavalie o acesso depois do trabalho.']
    ],
    comparison: 'Uma pessoa pode ter várias reservas. Mesmo mês, dois cenários · 100 reservas disponíveis em cada um · meta de pelo menos 80 retiradas',
    map: 'Três momentos', here: 'Nesta página',
    headline: '<span lang="en"><em>Intent-Driven</em> Software Development (IDSD)</span>',
    alt: 'O ciclo azul liga a necessidade ao objetivo. Na sobreposição, a Produção entrega a mudança. O ciclo laranja usa os resultados para confirmar a intenção ou levar a intenção revista ao ciclo azul.',
    chapter: 'Capítulo', back: 'Visão geral',
    missing: 'Seção não encontrada. Abra o índice para escolher um capítulo.'
  },
  en: {
    other: 'pt-BR', languageName: 'Português',
    skip: 'Skip to content', contents: 'Contents', chaptersLabel: 'Chapters', opening: 'Opening',
    field: 'A guide to product development',
    caption: link => `In the blue ${link('tc', 'Tangibility Cycle (TC)')}, a need becomes a testable objective. At the overlap, ${link('chapter-07', 'Production')} turns the objective into a usable change. In the orange ${link('rc', 'Reflection Cycle (RC)')}, outcomes inform a decision to confirm the intention or revise it and return to the TC.`,
    TC: ['More books collected', 'Of 100 ready holds, 70 led to pickups. The 30 expired holds belonged to 30 different readers. Of these, 20 said they found out too late.', 'Would earlier notice have left time to visit? 15 of the 20 say yes. We don’t know whether the other five could have visited.', 'From 70 to at least 80 pickups per 100 ready holds next month'],
    RC: [
      ['82 pickups · 18 expired', '71 pickups · 29 expired'],
      ['Readers say the extra time helped them visit.', '29 expired holds from 29 distinct readers. 22 say they knew the book was ready but worked throughout opening hours. Seven cases remain unexplained.'],
      ['The accounts support the premise. Causation remains open.', 'If the conflicts hold and hours stay the same, this group can reach at most 78 (71 + 7).'],
      ['Keep giving readers time to plan. Check whether notices alone suffice.', 'Check shifts and reconsider access after work.']
    ],
    comparison: 'A reader may have several holds. Same month, two alternatives · 100 ready holds each · target of at least 80 pickups',
    map: 'Three moments', here: 'On this page',
    headline: '<span lang="en"><em>Intent-Driven</em> Software Development (IDSD)</span>',
    alt: 'The blue cycle turns a need into an objective. Production delivers the change at the overlap. The orange cycle uses outcomes to confirm the intent or feed a revised intent back to the blue cycle.',
    chapter: 'Chapter', back: 'Guide overview',
    missing: 'Section not found. Open the contents to choose a chapter.'
  }
}

export const orientation = {
  en: {
    start: '<strong>Start with the intended change.</strong> Identify who needs it, why it matters and what evidence would change your mind. <a href="en-05.html#draft">Example · recovering a draft</a> · <a href="en-10.html#chapter-10-4">Challenge the method</a>',
    action: 'Explore the three moments',
    title: 'From intent to a product in use',
    overview: 'The three moments can overlap. The timing of a commitment depends on feasibility and the cost of waiting.',
    foundation: 'The decision foundation applies throughout',
    principle: 'Preserve the intent, check the evidence and name who owns each choice.',
    moments: [
      ['Conceptualization · Tangibility Cycle (TC)', 'State the need, explain the rationale and test it against objections. Derive an observable objective from the premise that survives.'],
      ['Production · IDSDLC', 'Choose and deliver a change. Align the product promise, the technology that supports it and the process people follow. Record how to check the outcome. IDSDLC is the provisional name for this execution layer.'],
      ['Evolution · Reflection Cycle (RC)', 'Compare actual use with the objective. Investigate unexplained differences. Confirm the intention or take a revised one back to the TC. This cycle awaits practical validation.']
    ]
  },
  'pt-BR': {
    start: '<strong>Comece pela mudança pretendida.</strong> Identifique quem precisa dela, por que importa e que evidência levaria a rever a decisão. <a href="pt-05.html#draft">Exemplo · recuperação de rascunhos</a> · <a href="pt-10.html#chapter-10-4">Questionar o método</a>',
    action: 'Explorar os três momentos',
    title: 'Da intenção ao produto em uso',
    overview: 'Os três momentos podem se sobrepor. A decisão de quando assumir um compromisso depende da viabilidade e do custo de esperar.',
    foundation: 'A fundação de decisão vale nos três momentos',
    principle: 'Preserve a intenção, confira as evidências e identifique quem responde por cada escolha.',
    moments: [
      ['Conceitualização · Ciclo de Tangibilidade (TC)', 'Identifique a necessidade, apresente a justificativa e submeta-a ao contraditório. Derive um objetivo observável da premissa que resistir.'],
      ['Produção · IDSDLC', 'Escolha e entregue uma mudança. Alinhe a promessa do produto, a tecnologia que a sustenta e o processo que as pessoas seguem. Registre como verificar o resultado. IDSDLC é o nome provisório dessa camada de execução.'],
      ['Evolução · Ciclo de Reflexão (RC)', 'Compare o uso real com o objetivo. Investigue diferenças sem explicação. Confirme a intenção ou leve uma intenção revista ao TC. Esse ciclo ainda precisa de validação prática.']
    ]
  }
}
