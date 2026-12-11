# Rotina de Higiene de Contexto e Manutenção da Matriz Global

> **Por que esta rotina existe:** Um diretório `.context/` desatualizado ou inchado é **pior** do que não ter contexto nenhum — ele ocupa atenção útil do modelo (*lost in the middle*) e induz a IA ao erro com autoridade (*context rot*). Manter o harness saudável custa menos de **5% do tempo total do projeto** quando seguido em ciclos curtos.

---

## 1. Tabela de Orçamentos Rígidos de Tokens

Estimativa padrão usada por `guardrails/check-context-hygiene.mjs`: **`1 token ≈ 4 caracteres`** em Markdown.

| Camada / Artefato | Teto Máximo | Aprox. Caracteres | Quando Auditado |
| :--- | :---: | :---: | :--- |
| **Tier 0 — Anel 1** (`.context/invariants.md`) | **`≤ 1.000 tokens`** | ≤ 4.000 chars | Bootstrap + `mh:podar` + Árbitro Cego |
| **Tier 0 — Anéis 2 e 3** (`invariants.md` + `directory-topology.md`) | **`≤ 2.500 tokens`** | ≤ 10.000 chars | `mh:podar` + `check-context-hygiene.mjs` |
| **Livro-Razão Vivo** (`.context/state.md`) | **`≤ 1.500 tokens`** | ≤ 6.000 chars | Todo `mh:fechar` + `check-context-hygiene.mjs` |
| **Constituição Operacional** (`AGENTS.md`) | **`≤ 2.500 tokens`** | ≤ 10.000 chars | Matriz (`verify-mh-kit.mjs`) + revisão local |
| **Ponteiros de IDE** (`CLAUDE.md`, `.cursorrules`, etc.) | **`≤ 150 tokens`** | ≤ 600 chars | Ponteiro Único mínimo para `AGENTS.md` |
| **Cartões Cognitivos** (`protocols/*`) | **`≤ 1.400 tokens`** (cada) | ≤ 5.600 chars (cada) | `mh:podar` + `check-context-hygiene.mjs` |
| **Documentos Modulares** (`skills/*`, `guides/*`, `workflows/*`, `glossary.md`) | **`≤ 1.200 tokens`** (cada) | ≤ 4.800 chars (cada) | `mh:podar` + `check-context-hygiene.mjs` |

---

## 2. Cadência Operacional de Manutenção (3 Ritos Curtos)

### Rito 1 — Fim de Turno ou Troca de Sessão (`1–2 minutos`)
Acionado pelo comando **`mh:fechar`** antes de encerrar o expediente, abrir um chat limpo ou após um **2-Strike Reset**:
- [ ] Rodar o comando do **Árbitro Cego** (`verify:harness`) e confirmar `exit 0` (se houve mudança de código).
- [ ] Executar `mh:fechar` para a IA atualizar `.context/state.md` apenas com fatos validados no terminal.
- [ ] Conferir no *diff* (15 segundos) se o **Próximo Passo Atômico** está claro o suficiente para começar o próximo chat sem reexplicar o projeto.
- [ ] Conferir se `.context/state.md` permanece abaixo de **`1.500 tokens`**.
- [ ] Fazer `git commit` mantendo código e `.context/state.md` sincronizados no mesmo histórico.

### Rito 2 — Fim de Marco, Sprint ou Mudança de Estágio (`5–10 minutos`)
Acionado pelo comando **`mh:podar`** sempre que uma fase grande ou etapa inteira é concluída:
- [ ] **Compactar Histórico:** Condensar todas as tarefas concluídas do marco encerrado em **1 única linha** em *Baseline Consolidado* no `.context/state.md`.
- [ ] **Remover Obsolescência por ADR:** Se alguma nova ADR substituiu uma decisão anterior (`Superseded by`), deletar imediatamente todas as menções antigas em `invariants.md`, `directory-topology.md`, `skills/` e `glossary.md`.
- [ ] **Drenar `anti-patterns.md` para o Mecânico:** Revisar cada `AP-XX`. Se já estiver bloqueado por tipo, Biome, `tsc`, Clippy, teste ou `check-boundaries.mjs`, **apague** o item de `anti-patterns.md`.
- [ ] **Caneta Vermelha em `invariants.md` (Curadoria Humana):** Ler `invariants.md` do início ao fim e cortar qualquer frase genérica ou redundante que a IA tenha introduzido.
- [ ] **Auditoria Mecânica de Higiene:** Executar:
  ```bash
  node scripts/harness/check-context-hygiene.mjs
  ```
  Confirmando **0 links quebrados**, **0 arquivos órfãos fora de `.context/INDEX.md`** (Anel 3) e **0 estouros de orçamento**.
- [ ] *(Anel 3, se houve mudança de regra crítica)* Rodar 1 ou 2 cenários afetados de `.context/calibration/adversarial-redteam.md` e `node scripts/harness/check-boundaries.mjs --self-test`.

### Rito 3 — Revisão Mensal ou Fim de Projeto: Retorno à Matriz Global (`15 minutos`)
É aqui que todos os seus projetos futuros ficam mais inteligentes sem contaminar `mh-kit/` com detalhes privados:
- [ ] Revisar os itens marcados como *"Candidato de Retorno ao `mh-kit/`"* nos relatórios recentes de `mh:erro-regra`.
- [ ] Revisar quais comandos (`mh:descobrir`, `mh:premortem`, `mh:diagnosticar`, `mh:auditar`) ou presets (`verify-harness-presets.md`, `check-boundaries.mjs`) tiveram mais atrito ou melhor resultado.
- [ ] **Filtro de Universalidade:** Antes de copiar qualquer melhoria para `mh-kit/`, confirme que ela:
  1. Não contém nomes de negócio, domínios, segredos ou pacotes privados de nenhum projeto;
  2. Resolve uma falha recorrente aplicável a **pelo menos 2 projetos diferentes**;
  3. Não estoura os tetos de tokens do arquivo correspondente em `mh-kit/`.
- [ ] Atualizar `mh-kit/` e executar `node guardrails/verify-mh-kit.mjs` para homologar a integridade da Matriz Global.

---

## 3. Diagnóstico Rápido de Sintomas de *Context Rot*

Se observar qualquer comportamento abaixo durante o trabalho diário, pare a feature atual por 5 minutos e aplique a correção correspondente:

| Sintoma Observado na IA | Causa Provável | Correção Imediata |
| :--- | :--- | :--- |
| A IA ignora uma regra que *está escrita* em `.context/`. | Efeito *lost in the middle* (contexto inchado) ou regra vaga demais. | Rode `mh:podar`, enxugue Tier 0 e converta a regra para barreira mecânica via `mh:erro-regra`. |
| A IA insiste na mesma solução quebrada após falhar no terminal. | *Context Poisoning* (histórico do chat contaminado pelos erros anteriores). | Aplique o **2-Strike Reset**: rode `mh:fechar` anotando as 2 hipóteses descartadas e abra uma sessão limpa. |
| A IA sugere reintroduzir uma biblioteca ou arquitetura já descartada. | Decisão ficou apenas na conversa e não foi congelada. | Registre uma ADR curta em `.context/adr/` listando a opção em *Alternativas Descartadas* e indexe em `state.md`. |
| A IA altera testes existentes ou insere `@ts-ignore` / `#[allow(...)]` para "ficar verde". | Falta de trava contra evasão de guardrails + pressão de convergência. | Rejeite o *diff*, ative `guardrailEvasion` em `check-boundaries.mjs` e rode `mh:auditar` em sessão limpa. |
| Você está passando > 10% do tempo editando Markdown manualmente. | Burocracia antecipada ou uso fora do fluxo agêntico. | Delegue rascunhos de `state.md`/ADRs/anti-padrões para `mh:fechar` e `mh:erro-regra`; aplique Promoção Reversa se o Anel estiver pesado demais. |

---

## 4. Os 3 Pontos de Curadoria Humana Intransferíveis

Mesmo com 85%–90% da manutenção executada pela IA via comandos `mh:*`, o humano mantém responsabilidade direta sobre três decisões:
1. **Corte editorial em `.context/invariants.md`:** Aprovar apenas restrições reais e cortar qualquer conselho genérico.
2. **Decisão de trade-offs e ADRs:** Escolher qual alternativa do `mh:descobrir` vence segundo prazo, risco e estratégia.
3. **Veto de *diff* e disparo do *2-Strike Reset*:** Garantir que testes e contratos não foram enfraquecidos e encerrar sessões contaminadas na segunda falha consecutiva.