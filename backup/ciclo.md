# O Ciclo Completo

O IDSD define um fluxo único para qualquer tarefa de desenvolvimento:

```
Definitions → Intenção de negócio → Spec → Artefacto tecnológico
```

A direcção é sempre a mesma. Não existe caminho inverso.

---

## Ponto de partida invariante

Toda tarefa de desenvolvimento começa pelas Definitions. Não existe excepção.

Ler as Definitions não é preparação — é parte do trabalho. O LLM que não leu as Definitions antes de produzir qualquer artefacto está a usar as suas preferências de treino, não as regras do projecto. São coisas fundamentalmente diferentes.

---

## Como navegar uma tarefa

Antes de produzir qualquer artefacto, identifica o que a tarefa realmente é:

**É uma intenção de negócio nova?**

Pode ser um novo domínio, um novo comportamento, uma nova regra. O trabalho é transformar essa intenção em spec. O LLM faz perguntas até a intenção estar clara o suficiente para ser especificável.

**É uma mudança em algo que já existe?**

Identifica onde na spec a mudança acontece. A mudança é sempre cirúrgica na spec — não no artefacto tecnológico.

**É uma pergunta sobre o sistema?**

A resposta está na spec. Se a spec não responde, a spec está incompleta — e isso é o que deve ser dito, não uma resposta inventada.

---

## Controlo de qualidade

Entre cada passo existem dois mecanismos de qualidade distintos pelo momento em que actuam:

| | Smells | Gates |
|---|---|---|
| **Quando** | Durante a produção | Depois da produção |
| **O quê** | Padrão problemático detectado enquanto se pensa | Checklist verificada quando o artefacto está completo |
| **Acção** | Parar imediatamente, questionar | Verificar, corrigir se necessário, só depois entregar |

Um artefacto que passa os smells mas falha um gate não é entregue. É corrigido primeiro.

---

## Parar não é falhar

Parar é o mecanismo de qualidade do modelo.

Quando um sinal problemático é detectado durante a produção — um output sem critério verificável, uma dependência estrutural onde não deveria existir, uma entidade com estados sem transições explícitas — a paragem precede a produção.

O padrão de falha sistemático em LLMs é identificar o problema e continuar a produzir como se não existisse. O IDSD torna a paragem explícita e obrigatória:

1. Apresentar o sinal detectado com evidência concreta
2. Fazer a pergunta ao humano
3. Aguardar resposta antes de continuar
