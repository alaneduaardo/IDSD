# IDSD — Intent-Driven Software Development

“Vamos mandar uma mensagem quando o livro chegar?” Antes de escolher um canal, a equipe da biblioteca precisa descobrir por que tantos livros reservados voltam para a estante sem que ninguém venha buscá-los.

O **desenvolvimento de software orientado pela intenção** começa com o que as pessoas querem mudar e por quê. Acompanha essa intenção até o produto em uso e volta a examiná-la à luz do que aconteceu. A biblioteca e todos os números deste guia são fictícios. Você pode acompanhar as decisões com papel e lápis. O método funciona com ou sem IA e não exige um aplicativo ou fornecedor específico.

## O que é o IDSD

### Da intenção à escolha

A equipe quer que os leitores consigam retirar os livros que reservaram. Mandar uma mensagem é uma possibilidade. Estender o prazo de retirada é outra. Qual delas vale a pena construir depende do que impede a retirada.

O IDSD propõe uma forma de decidir como desenvolver software. Ele atua um nível acima do ciclo de vida de desenvolvimento de software (SDLC). Da forma de decidir, a equipe deriva como vai trabalhar. Por isso, pode adotar o IDSD sem trocar o calendário de entregas ou as ferramentas que usa.

## Os três níveis

### O que cada nível explica

- **Conceito.** O IDSD aborda duas questões complementares. A sequência natural descreve como a intenção ganha forma e evolui. A fundação de decisão orienta as escolhas ao longo de toda essa sequência.
- **SDLC convencional.** Entre o conceito e a operação, os nomes das atividades, como análise, design e testes, ajudam a empresa a coordenar e registrar o trabalho. Por si só, dizem o que se faz. Deixam em aberto como escolher, por que escolher e como resolver conflitos concretos.
- **Operação.** Aqui aparecem as responsabilidades de quem desenvolve e as dificuldades do trabalho real. Quem pode alterar o prazo de uma reserva? Como evitar que alguém receba um aviso depois de já ter retirado o livro?

## A sequência natural

### Três momentos do trabalho

Os momentos descrevem a relação entre a intenção e o produto. A equipe pode estar repensando o prazo de retirada enquanto constrói o envio de avisos. Não há datas obrigatórias para passar de um momento a outro.

| Momento | O que acontece | Camada abstrata | Na prática |
| --- | --- | --- | --- |
| Conceitualização | Dar forma palpável à intenção | Ciclo de Tangibilidade (TC) | Objetivos, inclusive objetivos e resultados-chave (OKRs) |
| Produção | Construir o que ganhou forma | Metaestrutura do IDSDLC | Pilares e métodos de trabalho |
| Evolução | Aprender com o produto e ajustá-lo | Ciclo de Reflexão (RC) | Métricas e processos de evolução |

É fácil contar quantos livros voltaram à estante. O desafio é saber se esse número muda alguma decisão. O RC foi proposto para preencher essa lacuna entre medir a evolução e raciocinar sobre ela.

## A fundação de decisão

### O que permanece quando as ferramentas mudam?

Retire a inteligência artificial (IA), os arquivos YAML e as etapas formais de aprovação. O que ainda orienta uma decisão? Para pertencer à fundação, uma estrutura precisa se manter nos três eixos ao mesmo tempo.

- **Fase.** Vale nos requisitos, no design, no código e na operação?
- **Executor.** Vale para uma pessoa iniciante, uma especialista e um sistema de IA?
- **Domínio.** Vale em um site, um compilador, um fluxo de dados e um sistema embarcado?

Uma prática que depende de uma fase, ferramenta, executor ou domínio pertence à operação. A escolha de um serviço de mensagens é operacional. A exigência de que alguém responda pela decisão continua valendo em qualquer um desses contextos.

### Como descrever uma decisão

Comece pelo que se sabe. Parte da incerteza vem da variabilidade dos acontecimentos (**aleatória**). Outra parte vem do que ainda se desconhece (**epistêmica**). Mesmo conhecendo a rotina de um leitor, é difícil prever um imprevisto. Já a dúvida sobre o horário em que o aviso chegou pode ser resolvida consultando o registro de entrega.

Considere o custo de errar e o de esperar, a facilidade de desfazer a escolha, o tempo e o custo para obter retorno e o grau de compromisso já assumido. Três **heurísticas** ajudam a combinar essas informações.

- Quanto maiores a incerteza e o custo de errar, mais vale encurtar o tempo até receber uma resposta.
- Quanto mais difícil desfazer a escolha e maior o que está em jogo, mais cuidado o processo de decisão exige.
- Quanto maior a lacuna de conhecimento e mais caro o compromisso seguinte, mais vale procurar evidências contra a premissa agora.

### Quanta precisão se pode prometer?

Declare o alcance de cada recurso. Um **modelo** é mensurável e verificável. Uma **heurística** ordena preferências, como nas três relações acima. Um **mnemônico** apenas ajuda a lembrar. Se usar uma fórmula, confira se as unidades dos dois lados são compatíveis. Uma conta que inventa precisão pode induzir mais erro do que admitir a dúvida, sobretudo quando outras decisões vão depender dela.

Três invariantes atravessam o trabalho. Preserve a intenção em cada transformação. Verifique toda afirmação. Identifique quem responde por cada decisão.

## Os dois ciclos

### RC — Ciclo de Reflexão

O *Reflection Cycle* percorre o caminho de volta. Comece pelo produto em uso. Mantenha o critério de contagem do TC e compare dois desfechos possíveis para o mesmo mês.

1. **Sinal.** Observe uso, métricas, incidentes e aceitação. No cenário A, houve 82 retiradas em 100 reservas disponíveis. No cenário B, houve 71 em 100. Em ambos, os registros indicam que os avisos chegaram no prazo.
2. **Interpretação.** No cenário A, leitores que antes perdiam o prazo contam que o aviso os ajudou a planejar a visita. No B, 22 dos 29 que perderam a reserva dizem que sabiam da chegada, mas trabalhavam durante todo o horário de atendimento.
3. **Aprendizado.** O que a funcionalidade revelou de novo? No cenário A, os relatos e as retiradas sustentam a premissa. No B, há evidência contra a ideia de que antecipar o aviso resolve uma parcela suficiente das perdas. Vale reabrir o contraditório e rever o que a equipe entende por acesso ao livro.
4. **Intenção revista ou confirmada.** Em A, mantenha a intenção e registre a confirmação do axioma com a nova evidência. Em B, reformule a intenção para permitir a retirada também a quem trabalha durante o expediente. Volte ao TC com os novos relatos, derive um objetivo verificável e leve a escolha à produção.

A confirmação é um resultado completo e, na expectativa do método, o mais comum. Uma meta perdida pede investigação. É a evidência sobre a premissa que justifica reabrir a decisão. Da mesma forma, superar a meta, por si só, não prova causalidade.

### Como fechar o laço com ou sem IA

Sem IA, uma pessoa pode anotar a premissa, outra pode procurar casos que a contradigam e a responsável pela decisão pode comparar as retiradas com os relatos. Com IA, a equipe pode pedir sugestões de explicações concorrentes e conferir cada sugestão nos registros. Em ambos os casos, a equipe responde pela decisão e precisa mostrar a evidência que a sustenta.

A intenção ganha forma no TC, a produção entrega o produto e o RC traz o aprendizado de volta. Quando algo muda, o próximo TC conduz a nova decisão à produção. O RC tem antecedentes em PDCA (Deming), OODA (Boyd), aprendizagem de ciclo duplo (Argyris) e construir, medir e aprender (Lean Startup). Ainda é uma proposta sem exercício prático na evolução do projeto de origem. O exemplo ilustra o raciocínio e deixa essa validação em aberto.

## O quarto pilar da decisão

### Construir agora ou adiar?

Três dimensões determinam se dá para construir. A **tangibilidade** indica quanto do trabalho já se consegue conhecer. A **capacidade** indica se há meios de fazê-lo. O **tempo** delimita o que cabe no período disponível.

Quando é viável, entra o quarto pilar, a decisão de **quando agir**. Avalie o custo de adiar combinando a velocidade com que se perde a possibilidade de voltar atrás e a importância das consequências. Trata-se de uma heurística. Conhecer a estrutura permite antecipá-la, mas só o custo de esperar justifica essa antecipação. Adiar uma estrutura já compreendida que ficará cara de mudar cria dívida.

### Uma escolha que pode esperar

Se cada regra de reserva chamar diretamente um fornecedor de mensagens, mudar de fornecedor exigirá rever todas as regras. Pelo princípio da inversão de dependência (DIP), a equipe pode definir agora a operação de avisar o leitor e fazer os serviços concretos se adaptarem a ela. Assim preserva a possibilidade de escolher ou trocar o canal mais tarde, com menos retrabalho.

## Produção com o IDSDLC

### Como a equipe define o próprio modo de trabalhar

Nesta biblioteca fictícia, os leitores muitas vezes ficam sabendo tarde demais que um livro chegou. Na [Conceitualização](pt-tc.html#objective), o Ciclo de Tangibilidade (TC) transformou essa premissa em uma aposta. Passar de 70 para **pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês**. A equipe prefere avisar imediatamente a ampliar o horário de atendimento porque os leitores relataram que perderam oportunidades de ir à biblioteca. Se a jornada de trabalho impedir a visita, vale rever a escolha.

**Quando agir** é uma decisão distinta dos três pilares da execução. A equipe conhece o evento que dispara o aviso e o prazo de retirada (tangibilidade), tem pessoal para tratar exceções (capacidade) e consegue entregar uma versão pequena antes do próximo mês (tempo). O trabalho é viável. Adiar custaria um mês de oportunidades de retirada. A equipe implementa o aviso agora e preserva a possibilidade de trocar de fornecedor. Enquanto a troca for barata, o contrato de longo prazo pode esperar.

IDSDLC é o nome provisório da metodologia de execução. Sua metaestrutura organiza três pilares independentes em uma matriz. Cada pilar gera perguntas que a equipe responde para definir a própria prática.

- **Processo.** Quem acompanha uma falha no envio e quando intervém?
- **Produto.** Quanto tempo precisa sobrar para o leitor conseguir buscar o livro?
- **Tecnologia (Tech).** Como saber se o aviso chegou e evitar repetições?

Os pilares se encontram nas **células**, onde uma resposta afeta outra. O primeiro desenho prometia avisar todos a tempo, mas o serviço só informava que tinha aceitado o pedido. Quem perceberia uma falha silenciosa? Nessa célula, **Produto** prevê uma tentativa imediata com o prazo de retirada e uma alternativa enquanto ainda dá tempo de ir à biblioteca. **Tecnologia** distingue o pedido da entrega confirmada e sinaliza a falta de confirmação após 15 minutos. **Processo** atribui o alerta ao responsável pelo balcão de empréstimos no turno. Uma falha explícita dispara o alerta na hora. A equipe confere os dois caminhos à luz do objetivo. Depois do fechamento seria tarde para buscar o livro. Por isso, o responsável também revisa as pendências antes do último período de retirada.

A intenção mantém as respostas coerentes. Para verificar a completude, procure perguntas relevantes sem resposta e conflitos entre pilares ainda sem solução. A matriz ajuda a formular as perguntas. As respostas da equipe constituem sua metodologia de trabalho.

### O que pode ser generalizado

A primeira aplicação concreta do IDSDLC forneceu decisões para investigar. A metaestrutura continua candidata à fundação até ser exercitada e passar pelo teste de domínio. Já as escolhas concretas, como Kanban, Arquitetura Limpa e desenvolvimento orientado por testes (TDD), pertencem à operação. Os três pilares da matriz organizam a execução. O quarto pilar do capítulo anterior trata de outro problema, o momento de agir.

### Um livro está disponível

Na versão fictícia, o livro da reserva 42 fica disponível na terça às 9h. O aviso informa ao leitor qual é o livro, em qual unidade buscá-lo e até quando, quarta às 18h. No balcão, a equipe vê o horário de disponibilidade, o prazo, as tentativas e a situação da entrega ao lado do registro separado de empréstimo. A mesma reserva pode seguir caminhos diferentes.

- **Pedido aceito.** Às 9h01 o fornecedor aceita o pedido. Ainda não se sabe se o aviso chegou. Se o sistema receber de novo a informação de que a reserva 42 está disponível, não envia outro aviso.
- **Aviso entregue.** Às 9h03 o canal confirma a entrega ao aparelho. Ainda não se sabe se o leitor viu a mensagem. Ao meio-dia, o leitor busca o livro e a equipe registra o empréstimo. Esse registro conta como uma retirada e cancela os lembretes pendentes. Uma confirmação tardia não os reativa.
- **Entrega incerta.** Às 9h15 ainda não há confirmação. O responsável pelo balcão verifica se a reserva continua aberta, tenta o contato alternativo combinado e registra o resultado. Se o leitor buscar o livro sem confirmação de entrega do aviso, a retirada conta uma vez.
- **Falha.** Uma recusa às 9h01 leva o responsável a fazer a mesma verificação imediatamente. Se ninguém conseguir contato e o prazo de quarta terminar sem empréstimo, a reserva vence. A equipe vê a tentativa frustrada e nenhuma retirada. Antes de repetir o envio, o sistema verifica se houve retirada ou vencimento e cancela avisos que perderam a validade.

### O que a equipe pode aprender?

A cada 100 reservas distintas que ficarem disponíveis no próximo mês, conte uma vez cada reserva retirada, mesmo com vários canais de contato. Acompanhe essas reservas até os respectivos prazos, inclusive os que terminarem no mês seguinte. Até lá, mantenha em aberto os casos sem desfecho. Reservas com falha no envio continuam no denominador. A equipe compara as retiradas com a meta de 80, confere os horários e pergunta aos leitores quando souberam da chegada do livro e se podiam ir à biblioteca. A entrega do aviso, por si só, não comprova a retirada nem sua causa.

Na [Evolução, o Ciclo de Reflexão (RC)](pt-05.html#rc) usa essas observações para reexaminar a premissa. É possível aprender enquanto se constrói. Não há calendário obrigatório nem exigência de IA ou de um fornecedor específico. O exemplo ilustra uma escolha e não valida o método na prática.

## Como o IDSD surgiu na prática

### O que a equipe sabia na hora da decisão

O IDSD surgiu por indução. Decisões reais em um projeto de software sugeriram princípios que talvez valham em outros contextos. Um registro feito antes de conhecer o resultado preserva os motivos da escolha e as alternativas descartadas. O histórico de alterações no código pode ajudar a localizar essa decisão no tempo.

Imagine que a equipe da biblioteca tenha preferido enviar avisos a ampliar o horário de atendimento porque os leitores disseram que souberam tarde demais. No cenário B, a equipe descobre que o trabalho impedia a visita. O relato original mostra qual premissa mudou. Uma história contada só depois de conhecer o resultado poderia dar a impressão de que isso sempre foi óbvio.

### O que um único projeto permite concluir

Entregar uma funcionalidade representa um avanço no produto. Saber se o raciocínio que levou à escolha vale em outros contextos é uma questão à parte, mesmo que o produto fique inacabado. Um exercício no papel ilustra um princípio. Uma decisão real em outro domínio, como o projeto de um compilador, pode revelar até que ponto esse princípio depende do primeiro projeto.

A biblioteca ilustra uma dessas distinções. A equipe já sabe o que um aviso precisa fazer. Se o adiamento encarecer mudanças futuras, definir a estrutura agora pode preservar a liberdade de escolher o fornecedor mais tarde.

## Ideias que vieram antes

### O que aproveitar de cada referência

- **Donald Reinertsen, *The Principles of Product Development Flow*.** É a referência para tratar filas, custo do atraso, tamanho de lote e CD3, a comparação do custo do atraso dividido pela duração do trabalho.
- **John Boyd, OODA.** Observar, orientar-se, decidir e agir chama a atenção para o tempo que se leva para completar uma decisão.
- **Dave Snowden, Cynefin.** O contexto importa. Reduzir toda incerteza a um único número esconde diferenças como a que existe entre variabilidade e falta de conhecimento.
- **Beck e Matts, opções reais.** Ciclos curtos permitem obter informação a baixo custo enquanto ainda há alternativas.
- **Jeff Bezos, portas de uma ou duas vias.** A possibilidade de desfazer uma escolha ajuda a calibrar o cuidado que ela merece, junto com o que está em jogo.

### Onde termina a automação

As experiências com arquitetura e desenvolvimento orientados por modelos (MDA e MDD), engenharia de software assistida por computador (CASE) e linguagens de quarta geração (4GL) alertam para os fracassos recorrentes da promessa de converter especificações em código automaticamente. No IDSD, uma mesma intenção admite soluções diferentes. Escolher entre elas, testar a justificativa e assumir a decisão continuam sendo parte do trabalho, mesmo quando uma ferramenta gera o código.

## Questões em aberto

### O que ainda precisa de experiência prática

O RC ainda não foi validado na prática. Como uma equipe confirmaria ou reveria um axioma de trabalho durante a evolução de um produto real? A metaestrutura do IDSDLC ainda precisa passar por um teste em outro domínio. O ciclo e a metaestrutura continuam como candidatos à fundação. Os cenários da biblioteca ilustram as perguntas e não comprovam que essas propostas funcionam.

### Tensões da operação

- Até onde vale comparar o desenvolvimento a um compilador? Em que ponto uma especificação tão precisa que gera o programa vira outra linguagem de programação?
- Se uma única fonte de verdade gerar o código e também o resultado esperado nos testes, o que restará de independente no oráculo que deveria detectar o erro?
- Quando uma ferramenta simplifica o código, que parte da dívida técnica desaparece e que parte apenas muda de lugar?
- Como manter a fundação independente de modelos de linguagem (LLMs) se a flexibilidade desses modelos pode ser justamente o que diferencia a execução atual das antigas tentativas de geração automática?

### Técnicas que atravessam o trabalho

A inversão de dependência, a prática de adiar o que ainda não é necessário (YAGNI) e os princípios de design SOLID são técnicas de software com raízes em decisões mais gerais. Em outros domínios, o pré-registro de hipóteses ou o rigor estatístico podem cumprir funções transversais. Resta investigar o que se mantém quando as técnicas mudam.
