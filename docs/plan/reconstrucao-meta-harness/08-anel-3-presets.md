# Fase 8 — Artefatos do Anel 3 e capacidades opcionais

**Dependência:** fase 7. **Escopo:** seis guias e moldes do `templates/anel-3/`, revisão dos quatro presets herdados, capacidades instaláveis justificadas e decisões de ativação.

## Especificação

Ensinar a ativar índice, glossário, skill, molde de turno, evolução por estágios e introspecção somente para problemas observados em qualquer um dos dois tipos. **Reparar os moldes locais correspondentes**, que precisam orientar aplicação e manutenção quando instalados. Explicar o papel do contexto em camadas e o custo de cada componente. Revisar os quatro presets herdados como material histórico: preservar apenas princípios de seleção reutilizáveis, transformar decisões específicas em exemplos atribuídos ou descartá-las com motivo. Nenhum preset herdado define linguagem, stack, arquitetura ou ferramenta para o template.

## Contrato/Schema

Cada componente do Anel 3 define gatilho observável, pré-requisitos, arquivos consumidos/produzidos, verificação, custo de manutenção e condição de retirada. O índice lista apenas arquivos existentes; skill e CLI/MCP precisam de tarefa recorrente ou gargalo demonstrado. Cada preset herdado recebe no inventário decisão `reformular`, `exemplo` ou `descartar-com-motivo`; somente um mecanismo que sirva a pelo menos um dos dois contextos, tenha evidência de uso e precise de instrução recorrente no cliente pode virar módulo em `template-base/capacidades/` com guia correspondente. Um exemplo de decisão permanece no guia, sem instalação. A seleção de capacidade é registrada com escopo na instância local e não altera o núcleo global; monorepo já pertence ao perfil de sistemas.

**Validação antes da implementação:** registrar o destino dos quatro presets no inventário e provar com cenários dos dois tipos que o Anel 1 funciona sem capacidades extras; revisar com a ADR-001 a ausência de dependência reversa.

## Teste

Criar primeiro `mh-kit/tests/08-opcionais.test.mjs`. Casos: monorepo de sistemas seleciona verificações declaradas por componente e só ativa índice quando a navegação exigir; artigo científico pode usar glossário e índice de fontes sem exigir integração externa; livro pode usar molde de turno para continuidade; blog curto dispensa esses artefatos; índice não lista arquivo ausente. Negativos: ativação automática por contagem de arquivos, exigência de stack ou ferramenta herdada, criação de um segundo módulo de monorepo, capacidade sem fonte local e molde do Anel 3 que não explica como mantê-lo. As fixtures partem dos moldes e perfis reais.

## Implementação mínima

Reconstituir as explicações dos seis artefatos, **reparar os seis moldes instanciáveis** e classificar os quatro presets herdados conforme o contrato, sem obrigação de preservá-los como módulos ativos. Criar módulo instalável de capacidade apenas quando houver necessidade operacional demonstrada nos dois tipos. Atualizar links e manifesto; não carregar decisões de projetos anteriores no fluxo padrão de bootstrap.

## Quality Gate

```bash
node --test mh-kit/tests/08-opcionais.test.mjs
node --test mh-kit/tests/07-perfis.test.mjs
node --test mh-kit/tests/06-artefatos-base.test.mjs
node mh-kit/guardrails/verify-portability.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** comandos retornam `0`; casos negativos de seleção e índice são detectados, e os quatro presets herdados têm destino justificado. **Auditor:** verificar que os exemplos dos dois contextos têm condição de uso, custo e limite declarados e que nenhuma tecnologia específica virou regra; registrar no `state.md` o que ainda depende de piloto real.
