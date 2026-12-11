# Protocolo `/planejar` — Macro de Fatiamento *Contract-First* em 1 Passada

- **Comando:** `/planejar <objetivo, decisão do /descobrir ou caminho de doc/spec>`
- **Modo / Altitude:** `MODO DESCOBERTA (Convergência de Plano)` — `Nível 2–3`
- **Trava Absoluta:** **PROIBIDO editar código de produção.** Apenas leia o repo, proponha o plano e — **somente após aprovação no Checkpoint** — grave `docs/plans/<slug>.md` e atualize `.context/state.md` com o link e a **Fase 1**.

> **Uso (automático vs. manual):** condensa extração, checagem rápida de risco e fatiamento em **1 passada** para entregas **Claras / Complicadas** multi-etapa. *Trade-off:* menor exploração divergente que o fluxo manual (`/extrair` → `/sintetizar` → `/descobrir` → `/premortem`), que permanece obrigatório para decisões complexas ou docs muito extensos.

---

## 1. Fusível de Entrada (Antes de Fatiar)

1. Leia `.context/invariants.md`, `state.md` e, se existirem, `directory-topology.md`, `anti-patterns.md` e `adr/*`.
2. **Se a entrada for um arquivo/doc:** extraia requisitos e conflitos com o código ou `.context/` (não trate proposta externa como ordem cega). Se o volume arriscar omissões, **alerte** e recomende `/extrair` + `/sintetizar` em sessões limpas.
3. **Filtro Cynefin:**
   - **Claro / Complicado** *(ou decisão já fechada no `/descobrir`)* → gere o plano abaixo.
   - **Complexo / arquitetura aberta / ambíguo** → **acione *Stop & Ask*** e recomende `/descobrir` antes de fatiar (só prossiga se o humano confirmar).

---

## 2. As 5 Regras Obrigatórias do Plano

1. **Invariantes e Fronteiras Primeiro:** cite `INV-XX`, topologia e direção unidirecional de dependências aplicáveis antes das tarefas.
2. **Fases Atômicas (*Contract-First*):** divida em **3 a 7 fases pequenas (1 turno cada)** na ordem de dependências, seguindo **Especificação → Contrato/Schema → Teste → Implementação Mínima → Árbitro Cego**.
3. **Árbitro Cego por Fase:** toda fase exige critério **verificável no terminal (`exit 0`)** (tipos, linter sem supressões, testes). Sem prova objetiva, o plano está incompleto.
4. **Restrições Negativas e Fora de Escopo:** explicite o que **não** entra e os atalhos proibidos (`any`, casts inseguros, supressões de linter, acoplamento ilegal, refatoração carona).
5. **Memória, Riscos e Handoff:** inclua **3 riscos principais** com mitigação verificável, eventuais **ADRs** (Anel 2+) e atualização compacta de `.context/state.md` a cada fase.

---

## 3. Formato Obrigatório de Saída e Checkpoint (*Stop & Ask*)

Entregue o plano abaixo e **PARE aguardando aprovação** antes de gravar no disco:

```markdown
## [PLANO] <Nome da Entrega>

- **Destino:** `docs/plans/<slug>.md` | **Cynefin:** `Claro | Complicado` | **Origem:** `<pedido/arquivo>`

### 1. Invariantes, Fronteiras e Fora de Escopo
- **Regras / dependências:** `<INV-XX, TOPO-XX, AP-XX, ADR-NNN e camadas afetadas>`
- **Fora de escopo:** `<não-objetivos>`
- **Restrições negativas:** `<padrões/atalhos proibidos>`

### 2. Fases Atômicas (Contract-First)
| # | Tipo | Entrega (1 turno) | Arquivos-alvo | Pré-condição | Árbitro Cego (`exit 0`) | `/auditar` |
| :-: | :---: | :--- | :--- | :--- | :--- | :---: |
| 1 | `CONTRACT` | `<...>` | `<caminhos>` | `<...>` | `<comando real>` | `Sim/Não` |
| 2 | `IMPL` | `<...>` | `<caminhos>` | `Fase 1 verde` | `<comando real>` | `Sim/Não` |

### 3. Riscos Principais (Mini Pre-Mortem)
1. `<risco>` → **Mitigação:** `<verificável>`
2. `<risco>` → **Mitigação:** `<verificável>`
3. `<risco>` → **Mitigação:** `<verificável>`

### 4. Memória e Lacunas
- **ADRs previstas:** `<ADR-NNN ou "Nenhuma">`
- **Divergências / premissas não verificadas:** `<...>`

### 5. Checkpoint
Aprova gravar `docs/plans/<slug>.md` e colocar a **Fase 1** em `.context/state.md`?
```

---

## 4. Pós-Aprovação e Execução

1. Com o "OK", grave `docs/plans/<slug>.md` (nunca dentro de `.context/`) e registre em `.context/state.md` o **link do plano** + apenas a **Fase 1**.
2. **Padrão:** execute **1 fase por turno** (`/executar` → `/auditar` em sessão limpa se marcado `Sim` → `/fechar`).
3. **Lote (opcional):** só se autorizado explicitamente para fases pequenas/claras, mantendo em **cada fase** Imutabilidade Assimétrica, Árbitro Cego (`exit 0`), *Stop & Ask* e *2-Strike Reset* — pausando antes de fases críticas.
