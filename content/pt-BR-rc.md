## Evolução

### RC — Ciclo de Reflexão

A Evolução é o momento da metodologia Intent-Driven Software Development (IDSD) em que a equipe usa evidências do produto em uso para confirmar ou rever a intenção original. O Ciclo de Reflexão (RC) relaciona o que aconteceu na Produção às premissas do objetivo definido no Ciclo de Tangibilidade (TC).

Comece pelo objetivo, pelo público a que ele se aplica, pelo período e pelas regras de contagem. Registre a decisão em análise e a premissa que a justificou.

1. **Sinal.** Registre o que aconteceu e a origem da evidência. Compare dados de uso, incidentes e relatos com o resultado esperado.
2. **Interpretação.** Confira o que cada fonte permite afirmar, quem ficou de fora dos dados e que outras explicações são plausíveis.
3. **Aprendizado.** Identifique a premissa que as evidências sustentam ou põem em dúvida. Explicite as incertezas.
4. **Decisão.** Registre a intenção confirmada ou revista, os motivos e a pessoa responsável.

**Investigue** quando o resultado ficar abaixo da meta e a causa for incerta. Busque evidências que permitam distinguir as explicações antes de mudar a premissa. Quanto maior o risco da decisão, mais sólidas devem ser as evidências. Continue investigando se uma explicação ainda não examinada puder inverter a decisão.

**Confirme** quando novas evidências sustentarem a premissa. Atingir a meta, por si só, não estabelece a causa. A confirmação encerra o ciclo e pode dispensar mudanças no produto.

**Revise** quando as evidências contradisserem a premissa. Leve a nova intenção ao TC para questionar a justificativa e definir um objetivo observável. A Produção então escolhe e entrega uma mudança cujos efeitos a equipe possa avaliar.

**O que muda na revisão.** Compare os requisitos anteriores com os novos. Se outra implementação puder entregar o mesmo resultado às mesmas pessoas nas mesmas condições, mude a implementação na Produção. Se as evidências exigirem outro resultado, público ou condição de acesso, reveja essa parte da intenção no TC. Uma previsão frustrada, por si só, não decide a questão.

A equipe pode comparar registros e questionar as interpretações dos colegas. A IA pode sugerir padrões ou alternativas. As pessoas conferem as fontes, avaliam as incertezas e respondem pela decisão. A reflexão pode ocorrer durante a Produção, sem calendário obrigatório.

**Estágio do método.** O RC é uma proposta sem validação prática. O IDSD prevê mais confirmações do que revisões. Os exemplos fictícios a seguir não comprovam essa expectativa.

<h3>Exemplo · avisos de retirada</h3>

Uma biblioteca pretende ajudar mais leitores a retirar os livros antes do vencimento das reservas. A [premissa de trabalho](pt-tc.html#tc) é que saber tarde demais impede algumas visitas que seriam viáveis. Para dar tempo de planejá-las, a biblioteca escolheu [avisar de imediato e informar o prazo de retirada](pt-07.html#chapter-07-3).

A decisão em análise é manter ou ampliar o alcance da intenção atual: dar tempo para a visita **dentro do horário habitual**. Mantenha esse limite se o serviço atingir a meta e os relatos sustentarem a premissa. Reveja o limite se obstáculos comprovados tornarem a meta inviável nesse horário. Essa decisão independe da previsão de que só antecipar os avisos cobriria a diferença até a meta. A meta para o mês seguinte é passar de 70 para **pelo menos 80 retiradas por 100 reservas disponíveis**.

A e B são alternativas para o mesmo mês. Cada cenário acompanha 100 reservas distintas que ficaram disponíveis naquele mês até o vencimento, mesmo que o prazo termine no mês seguinte. Inclua as falhas de envio. Conte cada reserva retirada uma única vez pelo registro de empréstimos.

Nos dois cenários, os horários registrados nos aparelhos indicam que os avisos com entrega confirmada chegaram antes do prazo. Se o provedor apenas aceitou o pedido de envio, a entrega continua incerta. Mesmo a confirmação do aparelho não revela quando a pessoa leu o aviso ou se podia ir à biblioteca.

<!-- example -->

**A · Confirmação.** Leitores que antes perdiam o prazo dizem que o aviso antecipado ajudou a planejar a visita. Quem responde pelos empréstimos mantém a intenção de viabilizar visitas no horário habitual e a mesma meta de pelo menos 80 retiradas. O serviço atingiu a meta. Os relatos sustentam a premissa de que saber tarde demais impede a visita de alguns leitores. Com isso, fecha-se a decisão de continuar dando tempo para planejar a visita. Manter o serviço atual é uma decisão reversível e dispensa novo investimento.

Não se sabe quantos leitores responderam nem como foram escolhidos. Antes de generalizar, a pessoa responsável pelos empréstimos ouve também quem perdeu o prazo e verifica se o perfil dos leitores mudou ou se a equipe também telefonou para reforçar o aviso. Ambos os fatores poderiam ajudar a explicar as 82 retiradas. Mesmo que as ligações tenham ajudado, o tempo para planejar ainda seria importante para esses leitores. Ainda não se sabe se os avisos sozinhos bastariam. Investigue essa questão antes de suspender qualquer apoio por telefone.

### Revisão · acesso depois do trabalho

**B · Investigação.** Com 71 retiradas e sem registros de entrega nem entrevistas, cabe verificar falhas de envio e perguntar quando os leitores souberam da disponibilidade. A contagem por si só não justifica ampliar o horário.

**B · Evidência contrária.** As 29 reservas vencidas pertenciam a 29 leitores distintos. Além dos registros dos aparelhos, há relatos de 22 dos 29 leitores que dizem que sabiam da chegada do livro, mas trabalhavam durante todo o atendimento. Os relatos não esclarecem quando souberam. Os outros sete casos continuam sem explicação.

Quem responde pelos empréstimos compara os turnos com o horário de atendimento. Se os 22 conflitos se confirmarem e o horário continuar igual, recuperar as outras sete retiradas levaria o total a apenas 78. Nesse grupo, só antecipar o aviso não basta para chegar a 80. A premissa de que alguns leitores se beneficiam pode continuar válida. O que cai é a suposição de que basta oferecer acesso no horário habitual. A meta geral continua em 80. A intenção revista passa a exigir uma oportunidade de retirada fora do horário habitual para quem não consegue ir nesse período. Trocar o provedor de avisos deixaria essa exigência sem resposta.

No [próximo TC](pt-tc.html#access), verifique se o tempo de deslocamento após o trabalho permitiria visitas suficientes. Se for viável, busque 10 retiradas distintas fora do horário habitual por leitores antes excluídos, a cada 100 reservas disponíveis no mês seguinte. Dez é a diferença entre as 70 retiradas iniciais e a meta. Essas retiradas contam para as mesmas 80. Confira também o total. Dez retiradas à noite e apenas 68 durante o dia ainda deixariam o resultado abaixo da meta.

A pessoa responsável confere a escala da equipe antes de [testar um plantão à noite](pt-07.html#chapter-07-5) ou investir em armários de retirada. Confira os horários das retiradas e pergunte se a visita seria possível no horário habitual. O conflito de horários não permite prever quem usará o novo serviço.

<h3>Aplicação em outro produto · agendamento de consultas</h3>

Em um serviço de agendamento, compare as consultas realizadas com a meta do período original de marcação. A falta de registros de cancelamento exige investigação. Conflitos comprovados entre consultas e turnos de trabalho põem em dúvida a premissa de que bastam lembretes para reduzir as faltas. Verifique a viabilidade de outros horários antes de mudar a agenda.
