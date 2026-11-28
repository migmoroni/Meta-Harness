# Fase 7 — Reparar a base por tipo de projeto

**Dependência:** fase 6. **Escopo:** os dois guias em `mh-kit/tipos/`, os dois perfis em `template-base/tipos/`, bootstrap, núcleo local e teste de portabilidade.

## Especificação

Dar ao agente local instruções concretas para **dois tipos definidos pelo usuário**. `desenvolvimento-sistemas` orienta trabalho em apps num monorepo poliglota: descobrir componentes e contratos, mapear impacto entre partes, coordenar programação, interfaces, serviços, persistência, integrações e documentação conforme existam, e executar verificações declaradas em cada escopo afetado. `producao-editorial` orienta pesquisa e escrita: objetivo, público, fontes, estrutura, redação, revisão, atribuição e publicação. Livro, artigo científico e blog são contextos de entrega dentro do mesmo perfil editorial. O núcleo comum já orienta leitura, execução, validação e handoff; os perfis acrescentam o procedimento próprio de cada contexto, sem definir linguagens, stacks ou ferramentas.

## Contrato/Schema

Cada perfil define: evidência de seleção pela entrega principal, escopo, contratos relevantes, sequência de trabalho, entradas e saídas, verificações locais aplicáveis, falhas comuns, critérios de fechamento e manutenção. `template-base/tipos/desenvolvimento-sistemas.md` e `template-base/tipos/producao-editorial.md` são instalados em `.context/guides/` somente nos escopos pertinentes e registrados em `.context/invariants.md`; o `AGENTS.md` local roteia para o perfil correto. A documentação de um sistema segue o perfil de sistemas; um produto editorial independente no mesmo repositório pode receber o perfil editorial em seu próprio escopo. No perfil de sistemas, monorepo poliglota é contexto constitutivo, com fronteiras e gates por componente afetado, sem presumir linguagem, stack ou topologia. No editorial, os critérios de fontes, revisão e publicação são preenchidos pela obra, sem impor formato ou ferramenta. Capacidade opcional não cria terceiro tipo.

**Validação antes da implementação:** escrever a matriz de diferenças entre os dois tipos, com entradas, contratos, provas e limites; detalhar um monorepo com componentes de natureza diferente, uma obra editorial e um repositório com entregas independentes dos dois tipos. Validar no manifesto seleção, conflitos e escopos antes de criar os perfis.

## Teste

Criar primeiro `mh-kit/tests/07-perfis.test.mjs`. Montar instâncias com arquivos reais: monorepo de sistemas com interface, serviço, persistência e documentação, cada parte usando apenas os contratos e verificações que o próprio projeto declarou; livro com estrutura e continuidade; artigo científico com fontes e atribuição; blog com público e revisão. Os três últimos usam **o mesmo perfil editorial**. Incluir repositório com produto de sistema e obra editorial independentes em escopos diferentes. Negativos: criar perfil extra para livro, artigo ou componente do app; aplicar critério de publicação à documentação técnica do sistema; impor comando de uma ferramenta não declarada; aplicar o mesmo gate a todos os componentes do monorepo; apontar para perfil não instalado; atribuir dois perfis ao mesmo escopo sem decisão explícita. O teste registra a falha antes do reparo e usa os perfis reais depois.

## Implementação mínima

Criar os dois perfis e seus guias correspondentes em `mh-kit/tipos/`. Reparar bootstrap e núcleo local para selecionar, instalar, registrar e carregar o perfil por entrega/escopo. Ampliar `verify-portability.mjs` para montar os cenários a partir do núcleo e dos perfis reais, sem fabricar manualmente os invariantes que pretende avaliar. Atualizar manifesto, inventário e ADR-003 com a fronteira entre contextos e exemplos internos.

## Quality Gate

```bash
node --test mh-kit/tests/07-perfis.test.mjs
node --test mh-kit/tests/06-artefatos-base.test.mjs
node mh-kit/guardrails/verify-portability.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** todos retornam `0`; há exatamente dois perfis, as instâncias incluem somente o perfil aplicável por escopo, os cenários internos não viram novos tipos e os negativos são rejeitados. **Auditor:** verificar se cada perfil ensina o trabalho do seu contexto, se um agente pode operar sem consultar a matriz e se o repositório misto evita conflito silencioso. Registrar resultado e limites em `state.md`.
