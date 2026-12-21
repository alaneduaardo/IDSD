export const editions = {
  'pt-BR': {
    alternate: 'en.html', other: 'en', languageName: 'English',
    skip: 'Ir para o conteúdo', contents: 'Índice', chaptersLabel: 'Capítulos', opening: 'Abertura',
    field: 'Desenvolvimento de software',
    headline: 'O que muda quando a <em>intenção</em> vem primeiro?',
    alt: 'Duas órbitas entrelaçadas representam os ciclos de Tangibilidade e de Reflexão.',
    tc: 'Tangibilidade', rc: 'Reflexão', chapter: 'Capítulo', back: 'Voltar à pergunta',
    missing: 'Seção não encontrada. Abra o índice para escolher um capítulo.'
  },
  en: {
    alternate: 'index.html', other: 'pt-BR', languageName: 'Português',
    skip: 'Skip to content', contents: 'Contents', chaptersLabel: 'Chapters', opening: 'Opening',
    field: 'Software development',
    headline: 'What changes when <em>intent</em> comes first?',
    alt: 'Two interwoven orbits represent the Tangibility and Reflection Cycles.',
    tc: 'Tangibility', rc: 'Reflection', chapter: 'Chapter', back: 'Back to the question',
    missing: 'Section not found. Open the contents to choose a chapter.'
  }
}

export const orientation = {
  en: {
    action: 'Explore the three moments',
    title: 'From intent to a product in use',
    overview: 'These three moments can overlap. There’s no fixed schedule. While one person builds a notification service, another can investigate whether library hours prevent pickups.',
    foundation: 'The decision foundation applies throughout',
    principle: 'Preserve the intent, check the evidence and name who owns each choice.',
    moments: [
      ['Conceptualization · Tangibility Cycle (TC)', 'Derive an objective. If late notice explains missed pickups, could readers collect at least 80 of every 100 available holds next month, up from 70?'],
      ['Production · IDSDLC', 'Build a working product. The team chooses a notification service, checks that notices reach readers and decides who handles failures.'],
      ['Evolution · Reflection Cycle (RC)', 'Reconsider the premise. Compare actual pickups with readers’ accounts. If library hours are the obstacle, take that evidence back to the TC and rethink the objective.']
    ]
  },
  'pt-BR': {
    action: 'Explorar os três momentos',
    title: 'Da intenção ao produto em uso',
    overview: 'Os três momentos podem se sobrepor. Não há um calendário obrigatório. Enquanto uma pessoa desenvolve o serviço de avisos, outra pode investigar se o horário da biblioteca impede as retiradas.',
    foundation: 'A fundação de decisão vale nos três momentos',
    principle: 'Preserve a intenção, confira as evidências e identifique quem responde por cada escolha.',
    moments: [
      ['Conceitualização · Ciclo de Tangibilidade (TC)', 'Definir um objetivo a partir da justificativa. Se o aviso tardio explica as perdas, seria possível passar de 70 para pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês?'],
      ['Produção · IDSDLC', 'Construir um produto que funcione. A equipe implementa um serviço de avisos, verifica se eles chegam aos leitores e define quem resolve as falhas.'],
      ['Evolução · Ciclo de Reflexão (RC)', 'Reexaminar a premissa. Compare as retiradas com os relatos dos leitores. Se o obstáculo for o horário da biblioteca, leve essa evidência de volta ao TC para repensar o objetivo.']
    ]
  }
}
