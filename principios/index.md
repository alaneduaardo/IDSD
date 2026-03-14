# Princípios

Os princípios do IDSD são os axiomas que governam todas as decisões de especificação e geração. Não são recomendações — são invariantes. Qualquer abordagem concreta adoptada num produto deve satisfazê-los.

Os documentos que seguem operacionalizam estes axiomas em três níveis: **Definitions** define o framework abstracto de como pensar sobre negócio, tecnologia e processo. **Product** aplica esse framework a um produto concreto numa versão específica. **Artefacto Tecnológico** é o output derivado de Product — gerado, não escrito.

---

## Business-First, Sempre

Toda decisão técnica é consequência de uma decisão de negócio. A estrutura de documentação, a organização do projecto e a interface do sistema reflectem esta hierarquia: negócio primeiro, tecnologia como serviço. Contexto de negócio precede contexto técnico em todos os documentos.

## Formato Estruturado para Regras

Todas as definições de negócio e técnicas utilizam formatos estruturados em vez de prosa, forçando precisão — não há espaço para ambiguidade. Onde em prosa se escreve "async everywhere", em formatos estruturados é obrigatório decidir: handlers strict, background tasks allowed.

## Single Source of Truth

A spec é simultaneamente a especificação, a base dos testes e a documentação. Não há camadas intermédias. Criar uma camada separada de testes que duplica o que a spec já declara é introduzir uma segunda fonte de verdade — e duas fontes de verdade divergem inevitavelmente.

## Código como Artefacto Efémero

O código gerado é tratado como output compilado. Não se faz manutenção de código — faz-se manutenção de specs. Quando a spec muda, o código é regenerado. Isto elimina o conceito de "dívida técnica" como o conhecemos — a dívida passa a ser exclusivamente de especificação.

## Agnóstico por Design

O modelo não depende de nenhum LLM específico, nenhuma linguagem de programação, nenhum framework. As specs de negócio são universais. A camada tecnológica é substituível. Toda a documentação é optimizada para consumo por LLM, mas qualquer humano pode pedir ao LLM para resumir o que precisar — eliminando a necessidade de manter documentação paralela.

## Tangível, Testável, Objectivo e Claro

Toda regra, assunção, output condicional ou critério de activação numa spec deve ser tangível, testável, objectivo e claro. Não existem outputs "opcionais por julgamento" sem critérios explícitos. Se não sabemos os critérios, é lacuna da spec — não propriedade do domínio. O efeito em produção pode ser desconhecido, mas o comportamento que o produz tem de ser verificável.

## Simetria de Framing

As definições de negócio e as definições técnicas requerem o mesmo nível de framework abstracto. O LLM não chega ao negócio sem framework de como conceber negócio, tal como não chega à tecnologia sem framework de como conceber tecnologia. A estrutura de directórios reflecte esta simetria.
