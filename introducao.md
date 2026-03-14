# O que é o IDSD

Intent-Driven Software Development (IDSD) é uma metodologia de desenvolvimento onde a intenção de negócio é o ponto de partida de qualquer trabalho, onde o negócio é descrito através de especificações concretas, e o artefacto técnico é gerado e mantido a partir dessas especificações via modelos de inteligência artificial.

Em outras palavras: uma forma estruturada de criar uma visão 360 sobre como desenvolver produto via AI.

---

## A inversão fundamental

A indústria de software foi construída sobre uma premissa herdada: humanos pensam, traduzem pensamento para código, máquina executa. O código é a tradução — e toda a indústria é a indústria da tradução.

O IDSD propõe uma inversão: a especificação de negócio é o *source of truth*. Não descreve o sistema — é o sistema. O artefacto técnico, quando necessário, é output derivado automaticamente, como um binário compilado. Ninguém edita binários.

---

## Os três artefactos

Qualquer projecto IDSD opera com três camadas de artefactos:

### Definitions

Regras do modelo que se aplicam a qualquer projecto. Não contêm decisões específicas do produto — contêm *como pensar* sobre especificação, arquitectura, qualidade e versionamento.

São a metodologia em forma operacional: o conjunto de princípios e taxonomias que governam como qualquer produto deve ser especificado e gerado.

### Product

Decisões concretas do produto numa versão específica, baseadas no que está definido em Definitions. O que o sistema faz, como está estruturado, que tecnologia usa.

Product é sempre derivado de Definitions — nunca o contrário. Uma decisão de produto que contradiz as Definitions é uma anomalia, não uma excepção.

### Artefacto Tecnológico

Saída gerada a partir do que está definido em Product. É o produto em concreto: código, binário, ficheiro de configuração — o que vai ser usado ou enviado para a infraestrutura.

O artefacto tecnológico é efémero. Pode ser regenerado a partir do Product sem perda de intenção de negócio.

---

## A relação com o humano

O humano expressa a intenção de negócio. O LLM estrutura, documenta e verifica consistência. O humano valida o produto gerado.

As perguntas ao humano são sempre em linguagem de negócio:

✅ "o que acontece quando o cliente tenta subscrever duas vezes?"

✅ "um parceiro suspenso pode reactivar a conta sozinho?"

Nunca em linguagem técnica:

❌ "devo usar optimistic locking ou pessimistic locking?"

❌ "preferes REST ou eventos para comunicar entre contextos?"

Se uma decisão técnica precisa ser tomada, o LLM toma-a com base nas Definitions e informa o humano em linguagem de negócio do impacto.

