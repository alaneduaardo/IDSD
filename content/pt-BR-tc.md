## Conceitualização

### TC — Ciclo de Tangibilidade

No Intent-Driven Software Development (IDSD), a Conceitualização transforma uma mudança desejada em objetivo observável antes da escolha de uma solução. O Ciclo de Tangibilidade (TC) parte de uma necessidade e das evidências disponíveis.

1. **Intenção.** Identifique quem precisa de uma mudança e por que ela importa.
2. **Justificativa.** Explicite a premissa que liga a necessidade a um resultado. Registre evidências e suposições.
3. **Contraditório.** Busque evidências que derrubariam a premissa. Se ela falhar, reveja a justificativa. Se resistir, use-a como axioma de trabalho até que novas evidências justifiquem outra análise.
4. **Objetivo.** Derive da premissa um resultado observável. Defina população, medida e período. Identifique quem responde pela avaliação.

Um colega ou sistema de IA pode sugerir objeções. Pessoas conferem as evidências e escolhem o objetivo. A Produção usa esse objetivo para comparar soluções. O uso real pode levar à revisão da premissa.

<h3>Exemplo fictício · reservas em biblioteca</h3>

Cada reserva corresponde a um livro. Uma pessoa pode ter várias reservas. No mês passado, 100 ficaram disponíveis e 70 terminaram em retirada no prazo.

<!-- example -->

**Escolha da meta.** Entre os que souberam tarde demais, **15 dos 20** dizem que poderiam ter ido antes. Com um grupo semelhante, recuperar dez dessas oportunidades bastaria para passar de 70 para **pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês**. A biblioteca escolheu tentar esse ganho de dez. As entrevistas não demonstram o efeito de um aviso nem permitem prever se a equipe vai atingir a meta.

**Contraditório.** Talvez os leitores não conseguissem chegar durante o horário de atendimento. Compare o momento em que cada um soube da disponibilidade do livro, por qualquer meio, com a jornada de trabalho e o tempo de deslocamento. Se os relatos resistirem ao contraditório, quem responde pelos empréstimos pode considerar que, para alguns leitores, saber tarde demais é um obstáculo evitável. Essa premissa vira um *axioma de trabalho*. A equipe só reabre a discussão quando surgem novas evidências.

Suponha que as escalas revelem que 12 dos 15 trabalhavam durante todo o atendimento. Entre os 15, restariam no máximo três visitas plausíveis. Reexamine a premissa. Agora há pouco fundamento para esperar dez retiradas a mais só com avisos mais rápidos.

**Medição.** Mesmo que o horário do aviso importe, é possível enviar 100 avisos sem que ninguém retire um livro. Escolher primeiro o que é fácil contar e depois buscar uma justificativa gera uma métrica de vaidade. Conte cada reserva retirada no prazo. Uma pessoa pode buscar vários livros, então confira [quem se beneficiou](pt-07.html#chapter-07-4) antes de concluir que o acesso melhorou.

<h3>Exemplo fictício · folha de pagamento</h3>

Os funcionários precisam receber em dia. Seis de 50 pagamentos atrasaram, todos com folhas de ponto atrasadas. Confira os horários das transferências bancárias antes de atribuir a causa ao ponto. Se cumprir o prazo evitaria ao menos três atrasos, um objetivo possível é pagar 47 dos próximos 50 no dia combinado.

### Decomposição do objetivo

Repita o TC em cada parte do trabalho. A decisão maior é o pai. Cada decisão menor que contribui para ela é um filho. **O objetivo do pai vira a justificativa de cada filho.** Na raiz, a justificativa vem das evidências originais. Pare quando a equipe puder verificar o resultado diretamente.

**Exemplo · biblioteca.** Entrevistas e registros de empréstimo sugerem dois caminhos para chegar a pelo menos 80 retiradas por 100 reservas disponíveis.

- **Dar tempo para planejar a visita.** Se os 15 relatos se sustentarem, procure fazer com que o leitor saiba da chegada do livro enquanto ainda tem ao menos uma chance de ir à biblioteca. O comprovante de entrega prova que ele soube? Uma mensagem pode chegar ao aparelho e ficar sem leitura.
- **Viabilizar a visita.** Se o trabalho impedir a ida à biblioteca, procure oferecer um horário em que o leitor consiga chegar depois do expediente. Confira também o tempo de deslocamento. Uma hora a mais não ajuda se o ônibus chegar depois do fechamento.

**Evidência necessária.** O objetivo maior dá sentido a cada caminho. Ainda é preciso verificar se ele pode ajudar. Quanto mais caro for errar, mais evidências vale exigir. Alguns relatos conferidos podem justificar um teste fácil de desfazer. Antes de manter uma equipe à noite em definitivo, abra por uma noite e confira quem conseguiu ir. Se as duas opções parecerem promissoras, comece pelo teste que esclarecer mais cedo a dúvida de maior impacto.

Suponha que os relatos iniciais resistam ao contraditório. Escolha o primeiro caminho porque as entrevistas indicam que havia tempo para a visita. Confira uma reserva. Um leitor leva 30 minutos para chegar à unidade, que fecha às 18h. O aviso chegou ao aparelho às 16h. Ele conta que só viu a mensagem às 17h45. Mesmo saindo na hora, chegaria às 18h15.

**Critério de parada.** Essa **folha** é uma verificação que a equipe já pode fazer. Compare o momento em que o leitor soube com a última hora em que poderia sair. Refaça o caminho de volta pelo tempo para planejar a visita, pela possibilidade de retirada e pelo acesso ao livro. Só o empréstimo registrado conta para a meta.

**Examine também o conjunto.** Uma classificação de leitores sem relação com a meta é uma peça órfã, sinal de expansão indevida do escopo. Ao buscar uma divisão em partes mutuamente exclusivas e coletivamente exaustivas (MECE), procure lacunas e sobreposições. Dois canais pelo celular podem excluir quem não tem aparelho. Dois avisos sobre a mesma reserva rendem no máximo uma retirada. O objetivo limita as opções e cabe à equipe escolher entre elas.

### Exemplo · passagem à Produção

A meta é passar de 70 para **pelo menos 80 retiradas em cada 100 reservas disponíveis no próximo mês**. Inclua cada reserva que ficar disponível naquele mês, mesmo se o envio falhar. Acompanhe cada uma até o vencimento. Uma pessoa com duas reservas pode retirar dois livros.

Na [Produção com o IDSDLC](pt-07.html#chapter-07), a equipe ainda precisa escolher entre antecipar os avisos, ampliar o horário de retirada ou combinar as duas opções. Na Evolução, o Ciclo de Reflexão (RC) traz as evidências de uso de volta à discussão da premissa. Os três momentos podem se sobrepor, sem calendário obrigatório.

### Exemplo · revisão do acesso

Considere que a biblioteca passe a avisar mais cedo. Em [dois cenários possíveis depois da mudança](pt-rc.html#rc), os leitores retiram 82 ou 71 das próximas 100 reservas disponíveis. Mesmo 82 retiradas não revelam a causa do aumento. Os leitores souberam antes ou esse grupo tinha mais tempo livre? Compare quando souberam e quando podiam ir à biblioteca nos dois meses antes de atribuir a melhora ao serviço.

Na [alternativa com 71 retiradas](pt-rc.html#revision), as 29 reservas vencidas são de leitores diferentes. Desses, 22 relatam que trabalhavam durante todo o atendimento. Quem responde pelos empréstimos compara turnos, tempo de deslocamento e horários propostos. Se o transporte parar cedo demais, abrir até mais tarde ainda pode excluir parte dessas pessoas.

Se pelo menos dez visitas parecerem viáveis, a equipe pode buscar 10 retiradas distintas fora do horário habitual por leitores antes excluídos a cada 100 reservas disponíveis no mês seguinte. Elas contam para a meta geral de pelo menos 80. Ainda falta [escolher como oferecer acesso na Produção](pt-07.html#chapter-07-5).
