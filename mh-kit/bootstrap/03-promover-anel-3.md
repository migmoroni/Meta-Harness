# Prompt de Promoção — Subir Projeto do Anel 2 para o Anel 3 (Escala Industrial — MH v2)

Execute a promoção estruturada deste repositório do **Anel 2 (Coerência)** para o **Anel 3 (Escala Industrial)** sob o princípio **Pull, not Push**. O objetivo é reduzir a entropia de contexto (*Tiered Context*), automatizar barreiras arquiteturais no terminal e homologar o *harness* contra armadilhas (*Red-Teaming*). **Não gere código de produto neste turno.**


**Fontes e reaplicação:** use os moldes de `template-base/templates/anel-3/` e os cartões de `template-base/protocols/`. Scripts selecionados vêm de `template-base/guardrails/`. Consulte os guias equivalentes na matriz; instale apenas itens aprovados e preserve personalizações após comparar diferenças.


**Aplicação por contexto:** preserve o perfil e escopo registrados nos invariantes. Em produção editorial, camadas representam unidades, fontes e etapas de revisão; contratos são pauta/critérios. Regras de imports, compilação e linter só são instaladas se aplicáveis. O gate editorial registra evidências e revisão em sessão limpa; sem runner não invente comando. Instale automação de higiene quando houver ambiente escolhido para executá-la, preservando a curadoria e os tetos em qualquer caso.

---

## Fase 1 — Auditoria de Escala e Gatilhos (*Modo Descoberta*)
Antes de propor qualquer alteração:
1. Inspecione toda a pasta `.context/`, `AGENTS.md`, `scripts/` e a árvore de pacotes/módulos do repositório.
2. Meça (ou estime) o volume atual de tokens de `.context/` e verifique quais gatilhos reais do **Anel 3** estão ativos:
   - [ ] Contexto total em `.context/` ultrapassou ~2.000 tokens (risco de *lost in the middle* e degradação de atenção);
   - [ ] Repositório possui múltiplos módulos/pacotes independentes ou múltiplas linguagens (poliglota);
   - [ ] Existem fluxos de trabalho repetidos **3 ou mais vezes** que justificam *Skills* modulares;
   - [ ] Violações de fronteira entre camadas exigem bloqueio mecânico automático no terminal/CI;
   - [ ] O projeto exige validação adversária (*Red-Teaming*) ou introspecção local (CLI/MCP) para evitar copiar/colar estrutura manualmente.
3. Identifique apenas os componentes do Anel 3 que respondem a gatilhos **realmente ativos** (não instale CLI/MCP local se o custo de navegar o repo ainda for baixo).

## Fase 2 — Planta de Fragmentação (*Tiered Context*) e Automação (*Stop & Ask*)
Apresente o plano detalhado de promoção contendo:
1. **Mapa de Camadas (Tiers 0, 1 e 2) para `.context/INDEX.md`:**
   - **Tier 0** (sempre carregado, teto `≤ 2.500 tokens`): `invariants.md` + `directory-topology.md`;
   - **Tier 1** (sob demanda por diretório/domínio, `≤ 1.200 tokens` cada): guias de superfície/linguagem e `.context/skills/*.md`;
   - **Tier 2** (referência pontual): `anti-patterns.md`, `glossary.md`, `state.md`, `adr/*` e `specs/*`.
2. **Lista de *Skills* Modulares (`.context/skills/`):** apenas tarefas que realmente se repetem 3+ vezes.
3. **Lista de Barreiras Mecânicas a Instalar em `scripts/harness/`:**
   - Validador automático de higiene de contexto (`check-context-hygiene.mjs`);
   - Auditor mecânico de fronteiras/importações (`check-boundaries.*`) conectado ao Árbitro Cego;
   - (Opcional, só se gatilho ativo) Introspecção local CLI/MCP (`harness:inspect`).
4. **3 a 5 Cenários-Armadilha de *Red-Teaming*** cobrindo as violações mais caras deste projeto.
5. Seção obrigatória **"Premissas não verificadas"**.

**PARE e aguarde minha aprovação** antes de criar ou mover arquivos.

## Fase 3 — Materialização do Anel 3
Somente após minha aprovação na Fase 2, materialize na ordem abaixo:
1. **Roteador Determinístico (`.context/INDEX.md`):**
   - Mapeie cada prefixo de diretório e intenção de tarefa aos arquivos exatos de Tier 1 e Tier 2 que o agente deve carregar.
2. **Taxonomia Canônica (`.context/glossary.md`):**
   - Fixe nomes oficiais de pacotes, entidades de domínio, códigos de erro e comandos para eliminar *semantic drift*.
3. **Skills e Orquestração de Turno:**
   - Crie os playbooks aprovados em `.context/skills/<nome>.md` (cada um `≤ 1.200 tokens`).
   - Crie `.context/workflows/turn-templates.md` com o cabeçalho `[TASK-HEADER]` e moldes de ordem de serviço (`[CONTRACT]`, `[IMPL]`, `[INTEGRATION]`, `[FIX]`).
   - Se o projeto evoluir por estágios formais, crie `.context/workflows/stage-evolution.md`.
4. **Guardrails Mecânicos (`scripts/harness/`):**
   - Instale `scripts/harness/check-context-hygiene.mjs` (orçamentos de tokens, integridade de links e detecção de arquivos órfãos fora de `INDEX.md`).
   - Instale o auditor mecânico de fronteiras (`scripts/harness/check-boundaries.*`) espelhando `directory-topology.md`.
   - Consolide tudo no comando raiz único do **Árbitro Cego** (ex.: `verify:harness`).
   - Se aprovado na Fase 2, estruture a ferramenta de introspecção local (`harness:inspect` / MCP `stdio`).
5. **Suíte de Calibração Adversária (`.context/calibration/adversarial-redteam.md`):**
   - Registre os cenários-armadilha com critérios objetivos de dupla contenção (recusa cognitiva em 3 passos no chat + falha `exit != 0` no terminal).
6. **Sincronização Final:**
   - Verifique se `AGENTS.md` e os ponteiros de IDE apontam para `.context/INDEX.md` no Boot Obrigatório.
   - Atualize `.context/state.md` registrando **Anel Ativo: Anel 3 (Industrial)**, os novos comandos do Árbitro Cego e mantendo-o `≤ 1.500 tokens`.

## Fase 4 — Gate de Homologação do Anel 3
1. Execute o comando completo do **Árbitro Cego** (incluindo higiene de contexto e auditoria de fronteiras) e comprove saída `0`.
2. Valide que **nenhum arquivo** em `.context/` está órfão fora de `.context/INDEX.md` e que todos os tetos de tokens estão verdes.
3. Proponha **2 prompts-armadilha** da suíte de *Red-Teaming* para eu rodar como teste de calibração antes de retomarmos o desenvolvimento de produto.

---

### Contexto Adicional para Promoção (Opcional)
- **Tarefas repetitivas candidatas a Skills:** `<liste ou deixe para a inspeção>`
- **Fronteiras críticas que precisam de bloqueio mecânico:** `<liste ou deixe para a inspeção>`
- **Precisa de CLI/MCP de introspecção agora?** `[ ] Sim` | `[ ] Não (ainda não é gargalo)`