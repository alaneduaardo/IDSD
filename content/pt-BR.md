# IDSD — Intent-Driven Software Development

O IDSD é uma metodologia de desenvolvimento de software orientado pela intenção. A equipe define o que precisa mudar para as pessoas, cria um produto e verifica os efeitos, com ou sem inteligência artificial (IA).

Um recurso pode passar em todos os testes sem resolver o problema original. O IDSD liga cada decisão ao resultado pretendido e às evidências que justificariam revê-la.

## Finalidade e alcance

### Da intenção à escolha

No Intent-Driven Software Development (IDSD), a **intenção** descreve uma mudança para alguém e por que ela importa. O objetivo torna a mudança observável. A solução é uma forma de buscá-la. Essa distinção permite trocar um recurso sem perder sua finalidade.

O IDSD orienta decisões ao longo do ciclo de vida do desenvolvimento de software (SDLC). A equipe pode manter o processo de entrega e as ferramentas. Registre a premissa, quem responde pela escolha e o que levaria a revê-la. Confira o comportamento entregue em relação ao objetivo e reavalie a premissa diante de evidências contrárias.

**Primeira decisão.** Use um item de trabalho ou uma nota de projeto já existente. Um registro curto pode reunir a mudança pretendida, as evidências, a principal objeção, o objetivo, o responsável e o motivo para rever a escolha. Não é preciso criar um formulário. Um teste reversível pode avançar quando o benefício plausível justifica o risco e a equipe consegue detectar danos. Investigue mais se uma explicação alternativa plausível puder mudar uma decisão cara.

**Exemplo fictício · reservas.** A intenção é facilitar a retirada de livros antes do vencimento. Avisar mais cedo ajuda quem soube tarde demais. Ampliar o horário ajuda quem trabalha durante o atendimento. Para escolher, compare quando cada pessoa soube da disponibilidade e quando poderia ir.

## Os três níveis

### O que cada nível explica

O Intent-Driven Software Development (IDSD) distingue o raciocínio que orienta uma escolha, as atividades do ciclo de vida de desenvolvimento de software (SDLC) e as decisões concretas da entrega.

- **Conceito.** O IDSD aborda duas questões complementares. A sequência natural descreve como a intenção ganha forma e evolui. A fundação de decisão orienta as escolhas ao longo de toda essa sequência.
- **SDLC convencional.** Entre o conceito e a operação, os nomes das atividades, como análise, design e testes, ajudam a empresa a coordenar e registrar o trabalho. Por si só, dizem o que se faz. Deixam em aberto como escolher, por que escolher e como resolver conflitos concretos.
- **Prática.** As pessoas distribuem responsabilidades, resolvem conflitos e verificam o comportamento resultante.

**Exemplo · serviço aprovado no teste.** O serviço aceita o aviso às 17h55. A biblioteca fecha às 18h. Quem está a meia hora dali não consegue retirar o livro. Mantenha o teste e verifique à parte se houve tempo para a visita.

## A sequência natural

### Três momentos do trabalho

No Intent-Driven Software Development (IDSD), os momentos descrevem a relação da intenção com o produto. Eles podem se sobrepor sem calendário fixo. IDSDLC é o nome provisório da camada de execução.

| Momento | O que acontece | Camada abstrata | Na prática |
| --- | --- | --- | --- |
| Conceitualização | Dar forma palpável à intenção | Ciclo de Tangibilidade (TC) | Objetivos, inclusive objetivos e resultados-chave (OKRs) |
| Produção | Construir o que ganhou forma | Metaestrutura do IDSDLC | Pilares e métodos de trabalho |
| Evolução | Aprender com o produto e ajustá-lo | Ciclo de Reflexão (RC) | Métricas e processos de evolução |

O primeiro ciclo define um objetivo. A Produção entrega uma mudança e meios de observá-la. O segundo ciclo, ainda em avaliação, confronta a premissa com o uso real. Uma intenção revista inicia outro Ciclo de Tangibilidade.

**Exemplo · biblioteca.** [Definir uma meta de retiradas](pt-tc.html#tc), [entregar um serviço de avisos](pt-07.html#chapter-07-3) e [comparar dois resultados possíveis](pt-rc.html#rc).

## A fundação de decisão

### Critérios para um princípio geral

No Intent-Driven Software Development (IDSD), a fundação de decisão reúne os princípios que a equipe pode levar de um projeto para outro. Ela ajuda a decidir quanta evidência buscar antes de assumir um compromisso. Um princípio só pertence à fundação se valer nas três dimensões ao mesmo tempo.

- **Fase.** Vale nos requisitos, no design, no código e na operação?
- **Executor.** Vale para uma pessoa iniciante, uma especialista e um sistema de IA?
- **Domínio.** Vale em um site, um compilador, um fluxo de dados e um sistema embarcado?

Uma prática que depende de uma fase, ferramenta, executor ou domínio pertence à operação.

**Exemplo · responsabilidade.** A escolha de um serviço de mensagens é operacional. A exigência de que alguém responda pela decisão continua valendo em qualquer um desses contextos.

### Como descrever uma decisão

Comece pelo que se sabe. Parte da incerteza vem da variabilidade dos acontecimentos (**aleatória**). Outra parte vem do que ainda se desconhece (**epistêmica**).

**Exemplo · incerteza.** Mesmo conhecendo a rotina de um leitor, é difícil prever um imprevisto. Já a dúvida sobre o horário em que o aviso chegou pode ser resolvida consultando o registro de entrega.

Considere o custo de errar e o de esperar, a facilidade de desfazer a escolha, o tempo e o custo para obter retorno e o grau de compromisso já assumido. Três **heurísticas** ajudam a combinar essas informações.

- Quanto maiores a incerteza e o custo de errar, mais vale encurtar o tempo até receber uma resposta.
- Quanto mais difícil desfazer a escolha e maior o que está em jogo, mais cuidado o processo de decisão exige.
- Quanto maior a lacuna de conhecimento e mais caro o compromisso seguinte, mais vale procurar evidências contra a premissa agora.

### Limites da precisão

Declare o alcance de cada recurso. Um **modelo** é mensurável e verificável. Uma **heurística** ordena preferências, como nas três relações acima. Um **mnemônico** apenas ajuda a lembrar. Se usar uma fórmula, confira se as unidades dos dois lados são compatíveis. Uma conta que inventa precisão pode induzir mais erro do que admitir a dúvida, sobretudo quando outras decisões vão depender dela.

**Exemplo · previsão.** “Avisar mais cedo dá tempo de buscar o livro” vira uma previsão verificável quando se conhece o tempo de deslocamento do leitor e a hora de fechamento. “Experimente primeiro a mudança mais barata de desfazer” ajuda a ordenar opções. “Quem, o quê, quando?” ajuda a lembrar os dados do aviso. Só a primeira frase traz uma previsão para testar.

Três regras valem em todo o trabalho. Preserve a intenção em cada transformação. Verifique toda afirmação. Identifique quem responde por cada decisão.

**Exemplo · tamanho do aviso.** Retirar um prazo pode atender ao limite de caracteres e impedir que o leitor planeje a visita. Verifique se a mensagem sozinha permite esse planejamento.

## Os dois ciclos

### Como fechar o laço com ou sem IA

O Intent-Driven Software Development (IDSD) liga o planejamento às evidências de uso. IDSDLC é o nome provisório da camada de execução.

O Ciclo de Tangibilidade (TC) transforma uma intenção em objetivo observável. A Produção entrega uma mudança no produto. O Ciclo de Reflexão (RC) compara os efeitos com o objetivo e testa a premissa. Confirmar a intenção pode encerrar o ciclo. Revê-la inicia outro TC.

**Sem inteligência artificial (IA)**, um colega pode buscar contraexemplos nos registros originais. **Com IA**, um modelo pode sugerir explicações concorrentes ou testes. Nos dois casos, pessoas verificam as afirmações de forma independente, identificam o responsável pela decisão e deixam em aberto as explicações sem respaldo.

O RC se inspira em planejar, fazer, verificar e agir (Deming), observar, orientar, decidir e agir (Boyd), aprendizagem de ciclo duplo (Argyris) e construir, medir e aprender (Lean Startup). A validação prática continua em aberto.

### Exemplo fictício · recuperação de rascunhos

Um pedido para ampliar o botão Salvar parte da premissa de que as pessoas perdem alterações porque não encontram o botão.

1. **Conceitualização.** Desligue a internet depois de salvar. Se as alterações seguintes se perderem mesmo quando a autora aperta o botão, aumentar o botão não basta. Combine um objetivo verificável. Depois de perder a conexão e reabrir o aplicativo no mesmo aparelho, a autora consegue recuperar toda alteração indicada como salva.
2. **Produção.** Grave uma cópia local antes de exibir “Salvo neste aparelho”. Oriente o suporte a ajudar na recuperação. Para testar, desligue a internet, digite uma frase inédita, aguarde a confirmação e feche o aplicativo. Abra de novo sem conexão e compare o texto palavra por palavra.
3. **Evolução.** Convide quem relatou perdas a recuperar um rascunho. Talvez o texto esteja intacto, mas a autora o procure em outro aparelho. O teste passa e a sensação de perda continua. Antes de investir em sincronização, a pessoa responsável pelo produto pode rever com os autores o que o aplicativo deve garantir.

**[Matriz de produção](pt-07.html#chapter-07).** Uma promessa envolve três decisões.

- **Produto.** Toda alteração confirmada pode ser recuperada neste aparelho.
- **Tecnologia.** Grave localmente antes de confirmar. O espaço em disco pode acabar antes da gravação da cópia.
- **Processo.** O suporte confere se o texto foi salvo antes de recomendar que a autora reinicie o aplicativo. Reiniciar antes da hora pode apagar a única cópia do texto.

A linha revela um conflito. Com o disco cheio, o aplicativo precisa suspender a confirmação, manter o texto aberto e permitir que a autora o copie para outro lugar. O suporte deve conferir se o texto foi salvo antes de sugerir que ela reinicie o aplicativo. Encha o disco num ambiente de teste e veja se o alerta aparece enquanto ainda dá para salvar o texto.

## O quarto pilar da decisão

### Momento de assumir um compromisso

No Intent-Driven Software Development (IDSD), a decisão de quando assumir um compromisso é distinta dos três pilares da execução, Produto, Tecnologia e Processo. Três dimensões determinam se dá para construir. A **tangibilidade** indica quanto do trabalho já se consegue conhecer. A **capacidade** indica se há meios de fazê-lo. O **tempo** delimita o que cabe no período disponível.

Quando é viável, entra o quarto pilar, a decisão de **quando agir**. Avalie o custo de adiar combinando a velocidade com que se perde a possibilidade de voltar atrás e a importância das consequências. Trata-se de uma heurística. Conhecer a estrutura permite antecipá-la, mas só o custo de esperar justifica essa antecipação. Adiar uma estrutura já compreendida que ficará cara de mudar cria dívida.

### Exemplo · teste reversível

Uma unidade precisa de avisos nesta semana e outra começa no próximo mês. Um teste no balcão pode revelar em um dia se há gente suficiente para atender às falhas. Assinar agora um contrato de vários anos com o fornecedor pode encarecer uma mudança que o teste indicar.

Se cada regra de reserva chamar diretamente um fornecedor de mensagens, mudar de fornecedor exigirá rever todas as regras. Pelo princípio da inversão de dependência (DIP), a equipe pode definir agora a operação de avisar o leitor e fazer os serviços concretos se adaptarem a ela. Assim preserva a possibilidade de escolher ou trocar o canal mais tarde, com menos retrabalho.

## Produção com o IDSDLC

### Do objetivo ao produto em uso

**Intent-Driven Software Development (IDSD)**, ou desenvolvimento de software orientado pela intenção, é uma metodologia para transformar uma intenção em produto e aprender com seu uso. Na **Produção**, a equipe constrói e coloca em uso uma funcionalidade para alcançar um objetivo. **IDSDLC** é o nome provisório da estrutura que orienta a execução.

**Entrada.** Na Conceitualização, o Ciclo de Tangibilidade (TC) fornece um objetivo verificável e a premissa que o sustenta. A equipe escolhe um comportamento do produto que possa alcançar esse objetivo e define como verificá-lo.

**Momento de agir.** Primeiro, avalie a viabilidade. É preciso entender o trabalho o suficiente (tangibilidade), ter os meios para realizá-lo (capacidade) e conseguir concluí-lo no tempo disponível. Se for viável, compare o custo de adiar com o de se comprometer cedo demais. Priorize decisões que ficarão caras de reverter com o adiamento. Essa escolha é separada dos três pilares da execução.

**Saída e aprendizado.** Entregue a funcionalidade com meios de observar seu uso, suas falhas e seus resultados. Na Evolução, o Ciclo de Reflexão (RC) usa essas observações para confirmar ou rever a premissa. Novas evidências podem levar a intenção revista de volta ao TC enquanto o trabalho continua. Os três momentos podem se sobrepor, com ou sem IA.

### A matriz de execução

Cada pilar orienta um tipo de decisão. As respostas da equipe definem seu modo de trabalhar.

- **Produto** especifica o que o usuário pode fazer, em que condições e como verificar o sucesso.
- **Tecnologia** define como o sistema oferece esse comportamento e quais resultados consegue verificar.
- **Processo** atribui responsabilidades pelas decisões, pelas exceções e pelo acompanhamento.

Uma **célula** é o ponto em que as respostas limitam umas às outras. Para cada compromisso com o usuário, compare o que a tecnologia permite verificar com o que ele precisa. Defina quem responde por eventuais lacunas. Se ninguém puder tratar uma exceção, mude a solução ou restrinja o compromisso. Confira se a matriz cobre o objetivo. Para cada resultado necessário, identifique uma funcionalidade em uso, uma evidência observável e um responsável pelas exceções. Se faltar algum desses elementos, a decisão continua em aberto.

**Exemplo · editor offline.** O produto garante a recuperação das alterações confirmadas no mesmo aparelho. O editor precisa salvar uma cópia local antes de confirmar. Se faltar espaço, mantém o texto aberto para cópia. O suporte confere se o texto foi salvo antes de recomendar que se reinicie o aplicativo. Fechar o editor antes disso pode destruir a única cópia.

A matriz ainda é candidata a integrar a fundação de decisão. Precisa de mais aplicações e testes em diferentes domínios. A equipe escolhe métodos operacionais, como Kanban ou desenvolvimento orientado por testes, conforme o contexto.

### Exemplo · avisos de retirada na biblioteca

**Objetivo.** No [exemplo da biblioteca fictícia](pt-tc.html#objective), a meta é passar de 70 para **pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês**. As 30 reservas vencidas no mês passado eram de 30 leitores diferentes. Dos 20 que disseram que souberam tarde demais, 15 afirmaram que teriam conseguido ir se soubessem antes. Não sabemos se os outros cinco conseguiriam.

**Decisão.** Testar avisos imediatos antes de criar um turno à noite. A equipe conhece o evento que dispara o aviso e o prazo, tem pessoal para tratar exceções e consegue entregar uma versão pequena antes do próximo mês. Adiar custaria um mês de oportunidades. Enquanto for barato trocar de fornecedor, o contrato de longo prazo pode esperar.

**Conflito.** O fornecedor aceita pedidos sem garantir a entrega. A biblioteca pode se comprometer com uma tentativa imediata e com o acompanhamento. Não pode garantir que todos saibam a tempo. Cada linha abaixo cobre uma situação. Cada célula registra a decisão de um pilar. A leitura da linha inteira permite verificar se as três decisões funcionam em conjunto.

| Produto | Tecnologia | Processo |
| --- | --- | --- |
| Acompanhar um aviso de entrega incerta. | Sinalizar a recusa na hora ou a falta de confirmação após 15 minutos. | A pessoa de plantão confere a reserva, liga e registra o resultado. |
| Preservar a chance de visita quando faltam dez minutos para o último horário possível de saída. | Usar o horário de saída informado opcionalmente ao fazer a reserva. Sinalizar a reserva na hora. | A pessoa de plantão liga de imediato, antes do prazo habitual. |

A segunda linha corrige uma lacuna da primeira. Sem informação do leitor sobre o horário de saída, a equipe usa a regra habitual e deixa em aberto a viabilidade da visita. Registra qualquer impedimento relatado.

**Funcionamento.** Marcar a reserva 42 como disponível na terça às 9h gera um único aviso.

> **Reserva 42 · Disponível para retirada**
>
> Seu livro chegou à Biblioteca da Rua do Rio. Retire o livro no balcão de empréstimos até quarta às 18h.

No balcão, a equipe vê em separado o horário de disponibilidade, o prazo, as tentativas e o empréstimo. Estes são desfechos alternativos para a mesma reserva.

- **Pedido aceito.** Às 9h01 o fornecedor aceita o pedido. Ainda não se sabe se o aviso chegou. A repetição do evento de disponibilidade não gera outro aviso.
- **Aviso entregue.** Às 9h03 o canal confirma a entrega ao aparelho. A leitura continua incerta. Um empréstimo ao meio-dia registra uma retirada e cancela os lembretes.
- **Entrega incerta.** Ainda não há confirmação. Às 9h15, quem está no balcão confere se a reserva continua aberta, liga para o número combinado e registra o resultado. Um empréstimo ao meio-dia conta uma vez mesmo sem confirmação.
- **Falha.** A recusa às 9h01 gera um alerta imediato no balcão. Valem a mesma verificação e a mesma ligação. Sem resposta nem empréstimo, a reserva vence na quarta às 18h. A tentativa frustrada continua visível. O total de retiradas é zero.

Antes de repetir o envio, o serviço verifica se houve retirada ou vencimento. Depois do encerramento, nem a repetição do evento de disponibilidade nem uma confirmação tardia reativam os avisos.

### Exemplo · evidências para a Evolução

Conte cada reserva distinta que ficar disponível no próximo mês, mesmo se o envio falhar. Acompanhe a reserva até o prazo de retirada, ainda que ele caia no mês seguinte. Mantenha em aberto os casos sem desfecho. Conte no máximo uma retirada por reserva, mesmo com vários canais de contato.

Compare as retiradas por 100 reservas disponíveis com a meta de 80. Na [Evolução com o Ciclo de Reflexão](pt-rc.html#rc), compare os horários registrados com os relatos dos leitores sobre quando souberam e se podiam ir à biblioteca. A entrega do aviso por si só não comprova a retirada nem sua causa. Para testar o efeito da antecipação, compare grupos semelhantes com avisos habituais e imediatos no mesmo mês. Verifique se há diferenças no acesso à unidade antes de atribuir a mudança aos avisos. O RC ainda aguarda validação prática no projeto original.

**Limite da medida.** Com 100 reservas disponíveis em cada mês, 70 pessoas retirando um livro cada somam 70 retiradas. Apenas 41 pessoas retirando dois livros cada somam 82. É possível atingir a meta com menos pessoas retirando livros. Antes de concluir que o acesso melhorou, confira a proporção de leitores com reservas disponíveis que retiraram pelo menos um livro. Se essa proporção cair, quem responde pelos empréstimos deve rever o objetivo no TC antes de ampliar o serviço. Atingir a meta de retiradas por si só não resolve a questão do acesso.

### Alternativa · retirada à noite

Se o horário impedir as visitas, [um objetivo revisto](pt-tc.html#access) pode justificar um plantão à noite antes de investir em armários de retirada. Quem responde pelos empréstimos verifica a escala e o tempo de deslocamento. O aviso informa o prazo estendido. A equipe registra o horário da retirada e pergunta se seria possível ir no horário habitual. As 10 retiradas fora do horário previstas a cada 100 reservas disponíveis entram na conta das mesmas 80. Essa opção é separada da entrega do exemplo.

## Como o IDSD surgiu na prática

### O que a equipe sabia na hora da decisão

O Intent-Driven Software Development (IDSD) surgiu por indução. Decisões reais em um projeto de software sugeriram princípios que talvez valham em outros contextos. Um registro feito antes de conhecer o resultado preserva os motivos da escolha e as alternativas descartadas. O histórico de alterações no código pode ajudar a localizar essa decisão no tempo. Os exemplos públicos ilustram o raciocínio. Eles não demonstram que o método melhorou um produto real.

**Exemplo fictício · registro anterior à entrega.**

Prioridade para avisos imediatos. Em 15 de 30 reservas vencidas, leitores relatam que saber antes daria tempo de ir. O atendimento à noite exige outro turno. A equipe de empréstimos reavaliará o horário se os leitores souberem a tempo e ainda assim não puderem ir.

Conflitos de horário confirmados colocariam a premissa em dúvida. Registrar a justificativa original evita que uma escolha posterior pareça inevitável em retrospecto.

### O que um único projeto permite concluir

Entregar uma funcionalidade representa um avanço no produto. Saber se o raciocínio que levou à escolha vale em outros contextos é uma questão à parte, mesmo que o produto fique inacabado. Um exercício no papel ilustra um princípio. Uma decisão real em outro domínio, como o projeto de um compilador, pode revelar até que ponto esse princípio depende do primeiro projeto.

**Exemplo · flexibilidade.** A equipe de uma biblioteca já sabe o que um aviso precisa fazer. Se o adiamento encarecer mudanças futuras, definir a estrutura agora pode preservar a liberdade de escolher o fornecedor mais tarde.

**Exemplo · editor offline.** Perdas sem conexão justificam recuperação local. Evidências de troca de aparelho levariam a rever o adiamento da sincronização.

## Ideias que vieram antes

### O que aproveitar de cada referência

O Intent-Driven Software Development (IDSD) incorpora ideias sobre atraso, incerteza e escolhas reversíveis. Essas influências ajudam a explicar o método, mas não o validam.

- **Donald Reinertsen, *The Principles of Product Development Flow*.** É a referência para tratar filas, custo do atraso, tamanho de lote e CD3, a comparação do custo do atraso dividido pela duração do trabalho.
- **John Boyd, OODA.** Observar, orientar-se, decidir e agir chama a atenção para o tempo que se leva para completar uma decisão.
- **Dave Snowden, Cynefin.** O contexto importa. Reduzir toda incerteza a um único número esconde diferenças como a que existe entre variabilidade e falta de conhecimento.
- **Ciclos curtos e opções reais.** Ciclos curtos de aprendizado, uma influência de Kent Beck, permitem obter informação a baixo custo. [Olav Maassen e Chris Matts](https://www.infoq.com/articles/real-options-enhance-agility/) descrevem como preservar opções permite incorporar novas informações às decisões.
- **Jeff Bezos, portas de uma ou duas vias.** A possibilidade de desfazer uma escolha ajuda a calibrar o cuidado que ela merece, junto com o que está em jogo.

### Onde termina a automação

Gerar código a partir de uma intenção deixa escolhas em aberto. Cabe às pessoas definir a implementação e verificar seus efeitos.

As experiências com arquitetura e desenvolvimento orientados por modelos (MDA e MDD), engenharia de software assistida por computador (CASE) e linguagens de quarta geração (4GL) levam o IDSD a investigar quais decisões a especificação consegue resolver antes de gerar código. No IDSD, uma mesma intenção admite soluções diferentes. Escolher entre elas, testar a justificativa e assumir a decisão continuam sendo parte do trabalho, mesmo quando uma ferramenta gera o código.

## Questões em aberto

### Candidatos à fundação de decisão

No Intent-Driven Software Development (IDSD), o Ciclo de Reflexão (RC) confronta a intenção com o uso do produto. IDSDLC é o nome provisório da camada de execução. O RC ainda não foi validado na prática. Como uma equipe confirmaria ou reveria um [axioma de trabalho](pt-tc.html#tc), premissa aceita após o contraditório, durante a evolução de um produto real? A metaestrutura do IDSDLC ainda precisa passar por um teste em outro domínio. O ciclo e a metaestrutura continuam como candidatos à [fundação de decisão](pt-04.html#chapter-04), conjunto de princípios válidos em diferentes projetos. Os cenários da biblioteca ilustram as perguntas e não comprovam que essas propostas funcionam.

### Tensões da operação

Evidências independentes importam quando uma especificação gera a implementação e o teste.

**Exemplo · erro de contagem.** Se a especificação equipara envio e retirada, os dois resultados gerados podem indicar 100 retiradas quando apenas 70 livros saíram. Uma contagem independente no balcão revela o erro.

- Até onde vale comparar o desenvolvimento a um compilador? Em que ponto uma especificação tão precisa que gera o programa vira outra linguagem de programação?
- Se uma única fonte de verdade gerar o código e também o resultado esperado nos testes, o que restará de independente no oráculo de teste, a regra para determinar se o resultado está correto?
- Quando uma ferramenta simplifica o código, que parte da dívida técnica desaparece e que parte apenas muda de lugar?
- Como manter a fundação independente de modelos de linguagem (LLMs) se a flexibilidade desses modelos pode ser justamente o que diferencia a execução atual das antigas tentativas de geração automática?

### Técnicas que atravessam o trabalho

A inversão de dependência (depender de abstrações), a prática de adiar o que ainda não é necessário (YAGNI) e os princípios SOLID de organização de responsabilidades e dependências no código são técnicas de software com raízes em decisões mais gerais. Em outros domínios, o pré-registro de hipóteses ou o rigor estatístico podem cumprir funções transversais. Resta investigar o que se mantém quando as técnicas mudam.

O IDSD liga as decisões da intenção ao comportamento e dos efeitos observados de volta à premissa. Outros métodos iterativos também podem fazer isso. Não há evidência comparativa de superioridade.

### Como questionar o método

**Exemplo de objeção.** O [teste de recuperação](pt-05.html#draft) pressupõe uso exclusivo do aparelho. Em um computador compartilhado, verifique se outra pessoa consegue abrir o rascunho. Uma recuperação bem-sucedida pode expor texto privado.

Para contribuir, [consulte as discussões nas issues do IDSD no GitHub](https://github.com/alaneduaardo/IDSD/issues). Entre na sua conta do GitHub para comentar em uma que trate do assunto ou abrir outra. Cite o trecho, descreva uma situação em que a orientação falha e diga o que permitiria distinguir sua explicação da original. Deixe de fora os dados privados.
