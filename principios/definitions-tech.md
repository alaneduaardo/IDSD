# Definitions — Tech

As Tech Definitions definem como as decisões técnicas devem ser *estruturadas e governadas* para que o artefacto tecnológico seja derivável das specs de negócio de forma determinística. Não prescrevem uma stack ou padrões arquitecturais específicos — definem as propriedades que qualquer abordagem técnica deve satisfazer.

A escolha concreta de linguagem, frameworks, padrões arquitecturais e critérios de qualidade é uma decisão de Product.

---

## O problema que o framing resolve

Decisões técnicas tomadas implicitamente produzem artefactos que dependem das preferências do LLM, não das regras do projecto. Quando as decisões são explícitas e governadas por uma hierarquia de princípios, o mesmo conjunto de specs produz sempre o mesmo artefacto — independentemente de quem ou o quê o gerou.

---

## Propriedades de um bom framing técnico

### Explicitabilidade

Toda decisão técnica relevante para a geração do artefacto deve ser declarada. Decisões implícitas são assunções — e assunções são a principal fonte de divergência entre o que a spec diz e o que o artefacto faz.

Uma decisão técnica por tomar (diferida) bloqueia a geração. Não existe "gerar com o que temos e completar depois".

### Hierarquia de princípios

Quando dois critérios técnicos colidem, existe uma regra clara de qual prevalece. A ausência de hierarquia obriga o LLM a fazer escolhas por conta própria — o oposto do que o framing técnico deve produzir.

### Derivabilidade das specs

A estrutura do artefacto tecnológico deve ser derivável das specs de negócio. A organização do código, os módulos, as entidades e as operações devem reflectir o domínio de negócio — não as conveniências do framework ou as preferências do developer.

### Direcção de dependências

A parte do sistema que contém as regras de negócio não depende da parte que lida com infraestrutura. Esta propriedade garante que as regras de negócio são verificáveis isoladamente e que a infraestrutura é substituível.

### Qualidade derivada de specs

A qualidade do artefacto é medida contra as specs, não contra o próprio artefacto. Cobertura de testes, completude de implementação e correcção de comportamento são verificados em relação ao que a spec declara — não em relação a métricas internas do código.

---

## O que o framing deve declarar

Independentemente da abordagem concreta escolhida, o framing técnico deve ser capaz de expressar:

- **Que hierarquia de princípios** governa quando critérios técnicos colidem
- **Que padrões arquitecturais** determinam a estrutura do artefacto
- **Que critérios de qualidade** determinam quando um artefacto está completo
- **Que convenções de observabilidade** traduzem eventos de negócio em sinais técnicos
