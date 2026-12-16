# Definitions — Business

As Business Definitions definem como a intenção de negócio deve ser *estruturada* para que um LLM consiga trabalhar com ela de forma determinística. Não prescrevem uma metodologia específica — definem as propriedades que qualquer abordagem de especificação de negócio deve satisfazer.

A escolha concreta de como capturar e estruturar o negócio — que formato usar, que artefactos produzir, que convenções adoptar — é uma decisão de Product.

---

## O problema que o framing resolve

Intenção de negócio expressa em linguagem natural é ambígua. Dois LLMs a ler a mesma descrição de negócio produzem implementações diferentes. O framing de negócio existe para eliminar essa ambiguidade: transformar intenção em estrutura que um LLM consegue interpretar sem preencher lacunas com assunções.

---

## Propriedades de um bom framing de negócio

### Determinismo

A mesma intenção de negócio, processada pelo mesmo framing, produz sempre o mesmo resultado. Dois LLMs a trabalhar com os mesmos artefactos de negócio convergem para a mesma implementação — não por acidente, mas porque o framing elimina a ambiguidade.

### Testabilidade

Cada regra, cada comportamento esperado, cada condição de activação deve ser verificável por um observador externo. Se um comportamento não pode ser verificado, não está especificado — está apenas descrito.

Critérios qualitativos ("quando fizer sentido", "se relevante") são lacunas de spec, não propriedades do domínio.

### Completude

Um domínio de negócio especificado incompleto é mais perigoso do que um não especificado: cria a ilusão de que o comportamento está definido quando não está.

Completude implica cobertura de todos os caminhos — não apenas o caminho feliz. Falhas, condições limite e comportamentos excepcionais são parte da especificação, não casos especiais.

### Isolamento

Domínios de negócio distintos têm fronteiras explícitas. Conhecimento que pertence a um domínio não vaza para outro. Quando dois domínios precisam de comunicar, o contrato entre eles é explícito.

A violação deste princípio não é apenas um problema de arquitectura — é um problema de spec. Um domínio que não consegue ser especificado sem referenciar o interior de outro está mal delimitado.

### Observabilidade de sucesso

O negócio define critérios concretos para saber se está a funcionar. Métricas de sucesso são parte da especificação de negócio, não um afterthought de operações.

---

## O que o framing deve capturar

Independentemente da abordagem concreta escolhida, o framing de negócio deve ser capaz de expressar:

- **Quem** actua no sistema e com que permissões
- **O quê** o sistema faz em resposta a cada acção
- **Quando** um comportamento ocorre e em que condições
- **Como** o sistema sabe que algo correu bem ou mal
- **Que estados** as entidades relevantes podem ter e como transitam entre eles
- **Que invariantes** nunca podem ser violadas, independentemente do fluxo
