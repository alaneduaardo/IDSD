# IDSD — Intent-Driven Software Development

Se o aviso chegasse antes, mais leitores buscariam seus livros? Veja como a equipe de uma biblioteca usa o IDSD para escolher o que construir, colocar a solução em uso e decidir o que mudar, com ou sem IA.

O **desenvolvimento de software orientado pela intenção** começa com o que as pessoas querem mudar e por quê. Acompanha essa intenção até o produto em uso e volta a examiná-la à luz do que aconteceu. A biblioteca e todos os números deste guia são fictícios. Você pode acompanhar as decisões com papel e lápis. Você pode trabalhar com ou sem IA, sem depender de um aplicativo ou fornecedor específico.

## O que é o IDSD

### Da intenção à escolha

A biblioteca pode enviar todos os avisos no prazo e ainda assim devolver à estante a mesma quantidade de livros reservados. Como saber se a mudança deu certo? Para a equipe de empréstimos, o que conta é o leitor sair da biblioteca com o livro que reservou. Isso muda tanto a solução quanto a maneira de avaliá-la.

O IDSD atua um nível acima do ciclo de vida de desenvolvimento de software (SDLC). As decisões sobre a intenção orientam o modo de trabalhar da equipe. Você pode manter suas ferramentas e seu calendário de entregas. Comece por uma escolha que sua equipe precisa fazer.

- **O que deve mudar e para quem?** Mais leitores devem conseguir retirar o livro.
- **O que impede a retirada?** Alguns ficam sabendo tarde demais. Outros trabalham durante todo o horário de atendimento.
- **O que faria a equipe mudar de ideia?** Se os leitores já sabem a tempo, mas não conseguem ir, vale experimentar um horário mais amplo.

Essas respostas orientam a equipe ao definir o objetivo, construir o produto e aprender com o uso. A última pergunta continua valendo depois da entrega.

## Os três níveis

### O que cada nível explica

Alguém pede um teste do serviço de avisos. O teste pode passar assim que o serviço aceitar o pedido. Por que a equipe também precisa saber se ainda havia tempo para buscar o livro?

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

Pense em uma reserva. Na Conceitualização, a equipe pergunta se o leitor conseguiria buscar o livro caso soubesse antes. Na Produção, inclui a unidade e o prazo no aviso e cria uma forma de a equipe do balcão identificar falhas de envio. Na Evolução, compara o registro do empréstimo com o relato do leitor. O Ciclo de Reflexão é uma proposta para decidir quando essas evidências justificam uma mudança.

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

Por exemplo, “avisar mais cedo dá tempo de buscar o livro” vira uma previsão verificável quando se conhece o tempo de deslocamento do leitor e a hora de fechamento. “Experimente primeiro a mudança mais barata de desfazer” ajuda a ordenar opções. “Quem, o quê, quando?” ajuda a lembrar os dados do aviso. Só a primeira frase traz uma previsão para testar.

Três regras valem em todo o trabalho. Preserve a intenção em cada transformação. Verifique toda afirmação. Identifique quem responde por cada decisão.

## Os dois ciclos

### Como fechar o laço com ou sem IA

O painel do fornecedor mostra 100 pedidos de envio aceitos. Dá para concluir que 100 leitores souberam a tempo? Uma pessoa pode ter várias reservas. O serviço pode aceitar o pedido e o aviso nunca chegar ao aparelho. Mesmo que chegue, pode ficar sem leitura.

**Sem IA**, um colega pode procurar um contraexemplo nos registros. **Com IA**, a equipe pode pedir hipóteses para explicar uma retirada perdida. Suponha que a resposta seja “o leitor ignorou o aviso”. Qual registro mostra que ele viu a mensagem? Se não houver nenhum, a pessoa responsável pelos empréstimos deixa a causa em aberto e ouve o leitor. Nos dois casos, é ela quem responde pela decisão.

Isso muda o produto. Na Produção, a equipe separa a situação do aviso do registro do empréstimo. Na Evolução, conta cada reserva retirada uma única vez. Se uma pessoa reservar vários livros, cada reserva terá seu próprio desfecho.

A intenção ganha forma no TC, a produção entrega o produto e o RC traz o aprendizado de volta. Quando algo muda, o próximo TC conduz a nova decisão à produção. O RC tem antecedentes em PDCA (Deming), OODA (Boyd), aprendizagem de ciclo duplo (Argyris) e construir, medir e aprender (Lean Startup). Ainda é uma proposta sem exercício prático na evolução do projeto de origem. O exemplo ilustra o raciocínio e deixa essa validação em aberto.

## O quarto pilar da decisão

### Construir agora ou adiar?

Três dimensões determinam se dá para construir. A **tangibilidade** indica quanto do trabalho já se consegue conhecer. A **capacidade** indica se há meios de fazê-lo. O **tempo** delimita o que cabe no período disponível.

Quando é viável, entra o quarto pilar, a decisão de **quando agir**. Avalie o custo de adiar combinando a velocidade com que se perde a possibilidade de voltar atrás e a importância das consequências. Trata-se de uma heurística. Conhecer a estrutura permite antecipá-la, mas só o custo de esperar justifica essa antecipação. Adiar uma estrutura já compreendida que ficará cara de mudar cria dívida.

### Uma escolha que pode esperar

E se só uma unidade precisar dos avisos nesta semana e outra aderir no mês que vem? Um teste no balcão pode revelar em um dia se há gente suficiente para atender às falhas. Assinar agora um contrato de vários anos com o fornecedor pode encarecer uma mudança que o teste indicar.

Se cada regra de reserva chamar diretamente um fornecedor de mensagens, mudar de fornecedor exigirá rever todas as regras. Pelo princípio da inversão de dependência (DIP), a equipe pode definir agora a operação de avisar o leitor e fazer os serviços concretos se adaptarem a ela. Assim preserva a possibilidade de escolher ou trocar o canal mais tarde, com menos retrabalho.

## Produção com o IDSDLC

### Como a equipe define o próprio modo de trabalhar

Na terça às 9h, um livro chega à biblioteca. Se às 9h15 ainda não houver confirmação de entrega do aviso ao aparelho do leitor, a pessoa de plantão no balcão recebe um alerta e precisa decidir como agir. Esse acompanhamento faz parte do produto.

Por que começar por aí? Na [Conceitualização](pt-tc.html#objective), a biblioteca fictícia decidiu passar de 70 para **pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês**. As 30 reservas vencidas no mês passado eram de 30 leitores diferentes. Vinte disseram que souberam tarde demais. Desses, 15 afirmaram que teriam conseguido ir se soubessem antes. Não sabemos se os outros cinco conseguiriam. A equipe testa o aviso imediato antes de criar um turno à noite. Se o horário impedir a visita, vale rever a escolha.

**Quando agir** é uma decisão distinta dos três pilares da execução. A equipe conhece o evento que dispara o aviso e o prazo de retirada (tangibilidade), tem pessoal para tratar exceções (capacidade) e consegue entregar uma versão pequena antes do próximo mês (tempo). O trabalho é viável. Adiar custaria um mês de oportunidades de retirada. A equipe implementa o aviso agora e preserva a possibilidade de trocar de fornecedor. Enquanto a troca for barata, o contrato de longo prazo pode esperar.

IDSDLC é o nome provisório da metodologia de execução. Sua metaestrutura organiza três pilares independentes em uma matriz. Cada pilar gera perguntas que a equipe responde para definir a própria prática.

- **Processo.** Quem acompanha uma falha no envio e quando intervém?
- **Produto.** Quanto tempo precisa sobrar para o leitor conseguir buscar o livro?
- **Tecnologia (Tech).** Como saber se o aviso chegou e evitar repetições?

Uma **célula** é o ponto em que uma resposta afeta as outras. A primeira versão prometia avisar todos a tempo. O fornecedor podia aceitar o pedido sem informar se entregou a mensagem. Quem perceberia uma falha silenciosa?

- **Produto** prevê uma tentativa imediata com a unidade e o prazo, além de uma alternativa enquanto ainda dá tempo de ir à biblioteca.
- **Tecnologia** acompanha cada reserva. Sinaliza uma recusa na hora e a falta de confirmação após 15 minutos.
- **Processo** encaminha o alerta a quem está de plantão no balcão de empréstimos. Essa pessoa confere a reserva, tenta o canal alternativo combinado e registra o resultado.

Confira a decisão à luz da intenção. Se o leitor precisar sair em dez minutos, o alerta chegará tarde. Antes do último período de retirada, a pessoa de plantão revisa as pendências e antecipa o contato quando necessário. Se já for impossível ir à biblioteca, registra essa limitação. Acelerar o envio não amplia o horário de atendimento.

### O que pode ser generalizado

A primeira aplicação concreta do IDSDLC forneceu decisões para investigar. A metaestrutura continua candidata à fundação até ser exercitada e passar pelo teste de domínio. Já as escolhas concretas, como Kanban, Arquitetura Limpa e desenvolvimento orientado por testes (TDD), pertencem à operação. Os três pilares da matriz organizam a execução. O quarto pilar do capítulo anterior trata de outro problema, o momento de agir.

### Um livro está disponível

Na terça às 9h, a equipe marca a reserva 42 como disponível. O serviço envia este aviso.

> **Reserva 42 · Disponível para retirada**
>
> Seu exemplar de *O mapa do rio* chegou à Biblioteca da Rua do Rio. Retire o livro no balcão de empréstimos até quarta às 18h.

No balcão, a equipe vê em separado o horário de disponibilidade, o prazo, as tentativas de contato e o empréstimo. Acompanhe os caminhos da mesma reserva. O fornecedor pode recusar ou aceitar o pedido. Se aceitar, a entrega pode ser confirmada ou ficar em aberto.

- **Pedido aceito.** Às 9h01 o fornecedor aceita o pedido. Ainda não se sabe se o aviso chegou. A repetição do evento de disponibilidade não gera outro aviso. A equipe vê a tentativa e o horário.
- **Aviso entregue.** Às 9h03 o canal confirma a entrega ao aparelho. Ainda não se sabe se houve leitura. Ao meio-dia, o leitor busca o livro. O registro do empréstimo conta uma retirada e cancela os lembretes. Uma confirmação tardia não os reativa.
- **Entrega incerta.** Ainda não há confirmação. Às 9h15, quem está no balcão confere se a reserva 42 continua aberta, liga para o número combinado e registra o resultado. Se o leitor buscar o livro ao meio-dia, o empréstimo conta uma vez mesmo sem confirmação de entrega.
- **Falha.** Às 9h01 o fornecedor recusa o pedido. O alerta chega na hora. A pessoa de plantão faz a mesma verificação e liga. Ninguém atende. Na quarta às 18h, a reserva vence sem empréstimo. A tentativa frustrada continua visível e a contagem de retiradas fica em zero.

Antes de repetir o envio, o serviço verifica se houve retirada ou vencimento. Repita o evento de disponibilidade depois do empréstimo. A equipe deve ver a retirada original e nenhum aviso novo.

### O que a equipe pode aprender?

A cada 100 reservas distintas que ficarem disponíveis no próximo mês, conte uma vez cada reserva retirada, mesmo com vários canais de contato. Acompanhe essas reservas até os respectivos prazos, inclusive os que terminarem no mês seguinte. Até lá, mantenha em aberto os casos sem desfecho. Reservas com falha no envio continuam no denominador. A equipe compara as retiradas com a meta de 80, confere os horários e pergunta aos leitores quando souberam da chegada do livro e se podiam ir à biblioteca. A entrega do aviso, por si só, não comprova a retirada nem sua causa.

Na [Evolução, o Ciclo de Reflexão (RC)](pt-rc.html#rc) usa essas observações para reexaminar a premissa. É possível aprender enquanto se constrói. Não há calendário obrigatório nem exigência de IA ou de um fornecedor específico. O exemplo ilustra uma escolha e não valida o método na prática.

### Uma opção de retirada à noite

Se [o novo objetivo](pt-tc.html#access) resistir ao exame, a biblioteca pode testar um plantão à noite antes de investir em armários de retirada. Quem responde pelos empréstimos verifica primeiro a escala e o tempo de deslocamento. Os leitores veem o prazo estendido no aviso. A equipe registra o horário da retirada e pergunta se seria possível ir no horário habitual. As 10 retiradas fora do horário pretendidas a cada 100 reservas disponíveis entram na conta das mesmas 80. Esse teste é uma possibilidade para o futuro, separada da entrega original.

## Como o IDSD surgiu na prática

### O que a equipe sabia na hora da decisão

O IDSD surgiu por indução. Decisões reais em um projeto de software sugeriram princípios que talvez valham em outros contextos. Um registro feito antes de conhecer o resultado preserva os motivos da escolha e as alternativas descartadas. O histórico de alterações no código pode ajudar a localizar essa decisão no tempo.

Veja como a equipe da biblioteca fictícia poderia explicar a escolha antes de entregar a primeira versão.

> Vamos testar o aviso imediato. Em 15 das 30 reservas vencidas, os leitores disseram que teriam conseguido ir se soubessem antes. Vamos adiar a abertura à noite porque ela exige outro turno. Se os leitores souberem a tempo e ainda assim não puderem ir, a pessoa responsável pelos empréstimos vai reavaliar o horário.

Mais tarde, os leitores relatam que trabalhavam durante todo o atendimento. Agora a equipe sabe qual premissa está em dúvida. Se a história fosse escrita só depois de ouvir esses relatos, abrir à noite poderia parecer a escolha óbvia desde o início.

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

“Avisar a tempo” deixa uma escolha em aberto. Se o envio falhar, o sistema deve acionar o balcão na hora ou tentar outro canal primeiro? Um gerador poderia implementar qualquer uma das regras. Cabe à equipe decidir qual delas ainda dá tempo para a visita e como descobrir se errou.

As experiências com arquitetura e desenvolvimento orientados por modelos (MDA e MDD), engenharia de software assistida por computador (CASE) e linguagens de quarta geração (4GL) alertam para os fracassos recorrentes da promessa de converter especificações em código automaticamente. No IDSD, uma mesma intenção admite soluções diferentes. Escolher entre elas, testar a justificativa e assumir a decisão continuam sendo parte do trabalho, mesmo quando uma ferramenta gera o código.

## Questões em aberto

### O que ainda precisa de experiência prática

O RC ainda não foi validado na prática. Como uma equipe confirmaria ou reveria um axioma de trabalho durante a evolução de um produto real? A metaestrutura do IDSDLC ainda precisa passar por um teste em outro domínio. O ciclo e a metaestrutura continuam como candidatos à fundação. Os cenários da biblioteca ilustram as perguntas e não comprovam que essas propostas funcionam.

### Tensões da operação

Imagine uma especificação que trate cada envio bem-sucedido como uma retirada. O relatório e o teste gerados a partir dela podem concordar em 100 retiradas quando só 70 livros saíram da biblioteca. Uma contagem independente no balcão revelaria o erro. Em que outras situações a equipe pode estar testando a mesma premissa duas vezes?

- Até onde vale comparar o desenvolvimento a um compilador? Em que ponto uma especificação tão precisa que gera o programa vira outra linguagem de programação?
- Se uma única fonte de verdade gerar o código e também o resultado esperado nos testes, o que restará de independente no oráculo que deveria detectar o erro?
- Quando uma ferramenta simplifica o código, que parte da dívida técnica desaparece e que parte apenas muda de lugar?
- Como manter a fundação independente de modelos de linguagem (LLMs) se a flexibilidade desses modelos pode ser justamente o que diferencia a execução atual das antigas tentativas de geração automática?

### Técnicas que atravessam o trabalho

A inversão de dependência, a prática de adiar o que ainda não é necessário (YAGNI) e os princípios de design SOLID são técnicas de software com raízes em decisões mais gerais. Em outros domínios, o pré-registro de hipóteses ou o rigor estatístico podem cumprir funções transversais. Resta investigar o que se mantém quando as técnicas mudam.
