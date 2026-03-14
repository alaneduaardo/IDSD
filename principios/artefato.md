# Artefacto Tecnológico

O artefacto tecnológico é a saída concreta gerada a partir do Product: código, binário, ficheiro de configuração, script de infraestrutura. É o que vai ser usado ou enviado para a infraestrutura.

---

## É output derivado

O artefacto tecnológico não é a source of truth. Product é.

Quando existe divergência entre o artefacto e a spec, a spec prevalece. *"Corrigir o artefacto directamente"* não existe neste modelo — existe "corrigir a spec" ou "corrigir a geração".

---

## É efémero

O artefacto tecnológico pode ser regenerado a partir do Product sem perda de intenção de negócio. Se a implementação está má, regenera-se. Se o negócio mudou, actualiza-se a spec e regenera-se.

As consequências desta propriedade são profundas:

- A linguagem de programação torna-se um parâmetro de configuração
- Refactoring deixa de existir como conceito — substitui-se por regeneração
- Manutenção de código transforma-se em manutenção de specs

---

## Deve estar sempre em paridade com o Product

O artefacto tecnológico que não reflecte a spec está errado — independentemente de funcionar. Funcionamento não é sinónimo de correctitude no modelo IDSD.

---

## Completude

Um artefacto tecnológico só está completo quando:

- Todos os componentes de integração com sistemas externos estão implementados — sem stubs ou placeholders
- Todos os comportamentos especificados têm testes correspondentes
- Testes cobrem cenários de sucesso, falha e condições limite declarados na spec
- A integração entre componentes está funcional

::: tip Exemplos por padrão arquitectural
- **Hexagonal**: adapters de entrada e saída implementados, ports com contratos verificados
- **Layered**: cada camada implementada, interfaces entre camadas testadas
- **Microservices**: cada serviço implementado, contratos de comunicação verificados

O padrão arquitectural é uma decisão de stack definida em Product. Os critérios de completude aplicam-se independentemente do padrão escolhido.
:::

Os testes não são opcionais. São parte do artefacto, não um passo posterior. Um comportamento especificado sem testes correspondentes não está gerado — está incompleto.
