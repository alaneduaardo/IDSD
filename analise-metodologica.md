# Análise Metodológica — IDSD vs. Metodologias Estabelecidas

> Documento de trabalho. Análise comparativa do IDSD contra padrões de apresentação de metodologias estabelecidas (Scrum, XP, DDD, Lean, SAFe, TOGAF). Para iteração futura.

---

## Onde o IDSD está bem posicionado

### Hierarquia de princípios clara

A progressão Princípios → Definitions → Product → Artefacto é mais rigorosa do que a maioria. O Agile Manifesto tem values + principles mas a relação com as práticas é deliberadamente vaga. XP tem values → principles → practices mas a derivação nem sempre é explícita. O IDSD faz da derivação uma propriedade formal.

### Separação de concerns entre níveis

A distinção entre "framework abstracto" (Definitions) e "decisões concretas" (Product) não tem equivalente directo noutras metodologias. Scrum não separa a teoria de como pensar sobre sprints da prática concreta de sprints — são a mesma coisa. No IDSD, a mesma Definitions pode gerar Products radicalmente diferentes. Isto é uma propriedade genuinamente nova.

### Versionamento como first-class citizen

Nenhuma metodologia mainstream trata versionamento de specs com este nível de rigor formal. É tipicamente um afterthought operacional, não parte da metodologia.

### Mecanismo de qualidade dual (Smells vs Gates)

A distinção por momento (durante vs. depois) é mais precisa do que o que a maioria das metodologias oferece. Scrum tem Sprint Review (gate) mas não tem um mecanismo formal equivalente a smells.

---

## Lacunas identificadas

### 1. Não define papéis formais

Todas as metodologias operacionais definem quem faz o quê:
- **Scrum**: Product Owner, Scrum Master, Development Team
- **XP**: Customer, Coach, Programmer, Tester
- **SAFe**: Release Train Engineer, Product Manager, System Architect

O IDSD menciona "humano" e "LLM/Orchestrator" mas não formaliza. Quem é o "humano"? Um domain expert? Um product owner? Um developer? Diferentes humanos têm diferentes níveis de autoridade sobre a spec. Num contexto onde a spec é literalmente o sistema, a autoridade sobre a spec é a questão mais importante que a metodologia pode definir — e não a define.

### 2. Não tem glossário

Para uma metodologia que exige determinismo e zero ambiguidade, os seus próprios termos-chave não estão definidos formalmente. "Spec", "framing", "domínio", "comportamento especificado", "definição" — todos usados com significados específicos do IDSD que diferem do uso comum.

Scrum Guide tem definições explícitas. DDD tem um glossário extenso. Até o Agile Manifesto, que é deliberadamente minimalista, define os seus termos.

### 3. Não define âmbito de aplicabilidade

Quando é que IDSD deve ser usado? Para que tipos de projecto? Toda metodologia madura responde a isto:
- **Scrum**: "for complex adaptive problems"
- **XP**: "projects with changing requirements and small teams"
- **Lean**: "where waste elimination and flow optimization are priorities"

O IDSD não diz. É para greenfield? Para produtos com domínio estável? Para qualquer software? Os próprios princípios (determinismo, completude, testabilidade) sugerem que domínios com alta ambiguidade intrínseca (exploratórios, criativos, research) podem não ser bons candidatos — mas a metodologia não o declara.

### 4. Os Princípios misturam valores com regras operacionais

A maioria das metodologias distingue entre:
- **Values** — crenças filosóficas (Agile: "Individuals and interactions over processes and tools")
- **Principles** — regras derivadas dos values (Agile: "Welcome changing requirements, even late in development")
- **Practices** — implementações concretas das rules

Nos 7 princípios do IDSD, há uma mistura:
- "Business-First, Sempre" é um **value** — uma crença sobre hierarquia
- "Formato Estruturado para Regras" é uma **practice** — uma prescrição de como fazer
- "Single Source of Truth" é um **principle** — uma regra derivada

Não é obrigatório separá-los, mas a mistura enfraquece a hierarquia que a própria metodologia exige.

### 5. Smells e Gates são definidos mas não exemplificados

O ciclo.md define o mecanismo (smells = durante, gates = depois) mas não dá exemplos abstractos do que constitui cada um. O ponto de equilíbrio seria exemplos ao nível de abstracção correcto — como o Tech Definitions faz com "explicitabilidade" ou "hierarquia de princípios".

### 6. O Orchestrator dentro de Definitions é uma categoria heterogénea

Definitions contém:
- **Orchestrator** — documento processual (como operar)
- **Business** — framework de negócio (como pensar sobre negócio)
- **Tech** — framework técnico (como pensar sobre tecnologia)
- **Versionamento** — política de mudança (como evoluir)

O Orchestrator é operacional; os outros são conceituais. São tipos diferentes de conteúdo no mesmo nível hierárquico. Na maioria das metodologias, processo e substância estão separados:
- Scrum separa **Events** (processo) de **Artifacts** (substância)
- TOGAF separa **ADM** (processo) de **Building Blocks** (substância)

### 7. Falta um "como começar"

Quase toda metodologia tem uma secção de adopção:
- Scrum Guide descreve como montar o primeiro sprint
- XP descreve quais práticas adoptar primeiro
- DDD descreve como fazer event storming para descobrir domínios

O IDSD diz o que é, define os princípios e as propriedades, mas não guia alguém que quer começar a usá-lo. Qual é o primeiro passo concreto? Escrever Definitions? Especificar um domínio? Definir a stack?

### 8. O ciclo é descritivo, não prescritivo

Comparado com ciclos de outras metodologias (Sprint cycle do Scrum, TOGAF ADM phases, PDCA do Lean), o ciclo IDSD é mais filosófico do que operacional. Descreve a direcção (intenção → spec → artefacto) e os mecanismos de qualidade, mas não descreve as fases concretas de trabalho nem os artefactos intermédios.

---

## Opinião geral

O IDSD lê-se como um **manifesto com documentos operacionais** mais do que como uma **metodologia completa**. A base filosófica é sólida e bem articulada — possivelmente mais rigorosa que a maioria das metodologias mainstream. Mas o nível operacional (como efectivamente fazer IDSD no dia-a-dia) é fino comparado com metodologias maduras.

Isto não é necessariamente um problema — o Agile Manifesto também é deliberadamente fino e gerou dezenas de frameworks operacionais. Mas se o IDSD pretende ser auto-suficiente (e os princípios sugerem que sim — "a spec é tudo o que é preciso"), então as lacunas operacionais são inconsistências com essa ambição.
