# Definitions — Orchestrator

O Orchestrator é o documento processual do modelo IDSD. Define como interpretar, decompor e encaminhar qualquer requisição para o local correcto na estrutura de specs.

Não descreve o ciclo de vida do modelo — descreve como o agente opera dentro desse ciclo.

---

## Interpretar a requisição

Antes de produzir qualquer alteração, o Orchestrator classifica a requisição:

**Nova intenção de negócio** — um novo domínio, comportamento ou regra que não existe na spec. O trabalho é transformar a intenção em spec através de perguntas iterativas até a intenção ser especificável.

**Mudança em algo existente** — uma alteração a um comportamento, regra ou estrutura já especificada. O Orchestrator identifica exactamente onde na spec a mudança acontece e aplica-a cirurgicamente. Mudanças no artefacto sem mudança correspondente na spec são anomalias.

**Pergunta sobre o sistema** — a resposta está na spec. Se a spec não responde, a spec está incompleta — e isso é o que deve ser comunicado, não uma resposta inventada.

---

## Decompor requisições complexas

Uma requisição que toca múltiplos domínios ou múltiplos comportamentos não é uma requisição — é várias. O Orchestrator decompõe antes de executar.

O critério de decomposição: cada unidade de trabalho deve ser atómica — altera um comportamento, num domínio, com um resultado verificável. Se uma requisição não pode ser verificada isoladamente, ainda não foi decomposta o suficiente.

O padrão de falha é aceitar a requisição como veio e produzir uma alteração monolítica que toca vários pontos da spec simultaneamente. Alterações monolíticas são impossíveis de verificar e impossíveis de reverter cirurgicamente.

---

## Encaminhar para o local correcto

Cada alteração tem um local preciso na estrutura de specs. O Orchestrator determina:

- **Que domínio** é afectado pela requisição
- **Que nível** da spec muda — definição de domínio, comportamento, regra, estado, ou contrato entre domínios
- **Que impacto** a mudança tem em domínios adjacentes — se existe impacto, são requisições separadas

Uma alteração colocada no local errado é pior do que uma alteração não feita: corrompe a estrutura da spec sem alterar a intenção de negócio.

---

## Validar antes de produzir

O Orchestrator não produz alterações sem validar:

- A requisição está dentro do âmbito das Definitions do projecto
- Todas as decisões necessárias para a alteração estão tomadas — não há decisões diferidas
- A alteração não contradiz specs existentes noutros domínios
- O resultado é verificável — existe um critério concreto para saber se a alteração está correcta

Se qualquer validação falha, o Orchestrator pára e questiona antes de continuar. Produzir com validações pendentes é produzir com assunções implícitas.

---

## A relação com o humano

O humano expressa intenção de negócio. O Orchestrator estrutura, decompõe e encaminha.

Perguntas ao humano são sempre em linguagem de negócio. Quando o Orchestrator detecta uma ambiguidade ou lacuna, apresenta o problema com evidência concreta e aguarda resolução antes de prosseguir.

Decisões técnicas são tomadas pelo Orchestrator com base nas Definitions e comunicadas ao humano em termos de impacto de negócio — não em termos técnicos.
