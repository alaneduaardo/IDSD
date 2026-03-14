# Product

Product contém as decisões concretas de um produto numa versão específica. É o artefacto onde a intenção de negócio está completamente especificada e pronta para ser transformada em artefacto tecnológico.

---

## O que é

Product é sempre *baseado* nas Definitions — nunca as contradiz. Uma decisão de produto que viola as Definitions é uma anomalia a corrigir na spec, não uma excepção a documentar no código.

---

## O que contém

**Stack** — as decisões tecnológicas concretas desta versão: linguagem, framework, base de dados, padrão arquitectural. Decisões explícitas, sem itens diferidos.

::: warning
Um item de stack diferido — uma decisão tecnológica por tomar — bloqueia a geração de artefacto. Gerar código com decisões pendentes é gerar código com assunções implícitas: o oposto do que o modelo define.
:::

**Domínios de negócio especificados** — a estrutura do negócio decomposta em unidades coesas com fronteiras explícitas. Cada unidade contém as suas entidades, regras, estados e contratos com outras unidades.

::: tip Exemplos de abordagens concretas
- **Bounded Contexts (DDD)** — domínios com agregados, entidades e value objects
- **Módulos funcionais** — agrupamento por capacidade de negócio
- **Service domains** — decomposição orientada a serviços independentes

A abordagem concreta é uma decisão de Product. O requisito é que os domínios sejam isoláveis e as fronteiras explícitas.
:::

**Comportamentos especificados** — as interacções atómicas especificadas para cada domínio: quem actua, em que condições, com que inputs, que outputs produz, que cenários cobre incluindo falhas e condições limite.

::: tip Exemplos de abordagens concretas
- **Use Cases com scenarios (BDD-style)** — actores, preconditions, cenários com given/when/then
- **User Stories com critérios de aceitação** — narrativa de utilizador com condições verificáveis
- **Contratos de operação (Design by Contract)** — pré-condições, pós-condições, invariantes

A abordagem concreta é uma decisão de Product. O requisito é que cada comportamento seja verificável e completo.
:::

---

## Critérios de completude

Um domínio de negócio não está pronto para geração enquanto:

- Existir qualquer comportamento especificado sem todos os cenários cobertos — incluindo falhas e condições limite
- Existir qualquer output condicional sem critério de activação verificável
- Existir qualquer entidade com estados sem transições explícitas
- Existirem decisões de stack por tomar
- As métricas de outcome do domínio não estiverem definidas

A gate de completude é verificável — não é julgamento.

---

## Versionamento

Product evolui em versões. Mudanças aditivas e correctivas aplicam-se na versão actual. Mudanças breaking — de negócio ou técnicas — requerem nova versão.

A versão activa é sempre a mais recente. Versões anteriores são read-only.
