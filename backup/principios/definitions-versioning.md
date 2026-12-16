# Definitions — Versionamento

O versionamento em IDSD protege contra breaking changes silenciosas nas specs. Quando uma mudança pode invalidar artefactos gerados, dados persistidos ou integrações existentes, essa mudança requer nova versão — não patch na versão actual.

---

## O princípio base

**Specs versionam. Código não.**

O código é regenerado a partir da versão activa das specs. Não tem versão própria. Tags e releases de código derivam da versão da spec — não o contrário.

---

## Tipos de mudança

### Aditiva

Acrescenta sem alterar o que existe. Novo comportamento, nova condição limite, nova regra que não contradiz as existentes, nova especificação independente.

**Não requer nova versão.** Aplica-se na versão actual.

### Correctiva

Correcção de lacuna ou erro na spec sem alterar a intenção de negócio. A spec dizia X, o comportamento esperado sempre foi X, mas a spec estava incompleta ou ambígua.

**Não requer nova versão.** Aplica-se na versão actual como correcção de spec.

### Breaking de negócio

Mudança que altera o comportamento de negócio observável. O que o sistema fazia antes deixa de ser verdade.

**Requer nova versão.** Exemplos: regra de negócio que muda, estado que desaparece, actor que muda de papel, output que muda de estrutura.

### Breaking técnico

Mudança na stack técnica que requer regeneração completa ou migração. O negócio não muda, mas a implementação anterior é incompatível.

**Requer nova versão.** As specs de negócio são copiadas sem alteração — o que muda é apenas a decisão de stack. Isto é a prova da separação entre negócio e técnico.

---

## Anti-patterns

- Criar nova versão para mudança aditiva — versioning é protecção, não burocracia
- Aplicar breaking change na versão actual sem criar nova versão
- Alterar specs de negócio numa mudança que deveria ser apenas de stack

---

## Retenção

Versões anteriores não se apagam. São referência histórica. Apenas uma versão é activa em cada momento — a mais recente.
