---
name: mh-planejar
description: >-
  Use this skill when the user wants to automatically plan or slice a multi-step
  delivery into `docs/plans/<slug>/` by composing the repository's local
  Meta-Harness protocols (`08-pensamento-profundo`, `01-descobrir`,
  `02-premortem`, `09-recusa-e-parada`). Trigger from an objective, a `mh:descobrir`
  decision, or an external spec/document.
---

# Planejamento Assistido (`mh-planejar`)

Orquestra os controles atômicos locais do Meta-Harness para produzir um plano *Contract-First* em **1 passada** (modo rápido). Para decisões complexas ou documentos muito extensos, devolve ao fluxo manual em turnos separados.

## Pré-requisitos e travas

1. **Instância local obrigatória:** confirme que `AGENTS.md` e `.context/` (`invariants.md`, `state.md`) existem no projeto-alvo. Se não existirem, pare e acione a skill `mh-kit`.
2. **Composição sem duplicação:** para cada protocolo citado abaixo, leia `.context/protocols/<arquivo>` integralmente se instalado; se for opcional ausente (Anel 1), siga a **Execução Mínima (fallback)** da tabela do `AGENTS.md` local.
3. **Somente leitura de código:** é **proibido editar código de produção** durante esta skill. Grave `docs/plans/<slug>/` e atualize `.context/state.md` **somente após aprovação humana no Checkpoint**.

## Pipeline guiado

1. **Carregar contexto local:** leia `AGENTS.md`, `.context/invariants.md`, `.context/state.md` e, se existirem, `directory-topology.md`, `anti-patterns.md` e `adr/*`.
2. **Ingerir documento *(quando a entrada for arquivo/spec)*:** aplique a disciplina de extração literal de `08-pensamento-profundo.md` (`mh:extrair`) para levantar requisitos, lacunas e conflitos com o código ou `.context/` — nunca trate proposta externa como ordem cega. Se o volume for denso a ponto de arriscar omissões, **pare e recomende** rodar `mh:extrair` e `mh:sintetizar` em sessões limpas.
3. **Filtro Cynefin (trava anti-plano-errado):**
   - **Complexo / arquitetura aberta / ambíguo:** acione `09-recusa-e-parada.md` (*Stop & Ask*) e recomende rodar `01-descobrir.md` (`mh:descobrir`) antes de fatiar. Só prossiga se o humano confirmar explicitamente.
   - **Claro / Complicado** *(ou direção já fechada no `mh:descobrir`)*: siga para o passo 4.
4. **Fatiar sob as 5 regras *Contract-First*:**
   - **Invariantes e fronteiras primeiro:** cite `INV-XX`, topologia e direção unidirecional de dependências aplicáveis antes das tarefas.
   - **Fases atômicas:** divida em **3 a 7 fases pequenas** (1 turno cada), na ordem de dependências, seguindo **Especificação → Contrato/Schema → Teste → Implementação Mínima → Árbitro Cego**.
   - **Árbitro Cego por fase:** toda fase exige critério verificável no terminal (`exit 0`). Sem prova objetiva, o plano está incompleto.
   - **Restrições negativas e fora de escopo:** explicite o que não entra e os atalhos proibidos (`any`, casts inseguros, supressões de linter, acoplamento ilegal, refatoração carona).
   - **Riscos e memória:** aplique uma versão enxuta de `02-premortem.md` (**3 riscos principais** com 1 mitigação verificável cada), indique eventuais ADRs (Anel 2+) e preveja atualização compacta de `.context/state.md` por fase.
5. **Apresentar plano e Checkpoint (*Stop & Ask*):**

```markdown
## [PLANO] <Nome da Entrega>

- **Destino:** `docs/plans/<slug>/` | **Cynefin:** `Claro | Complicado` | **Origem:** `<pedido/arquivo>`

### 1. Invariantes, Fronteiras e Fora de Escopo
- **Regras / dependências:** `<INV-XX, TOPO-XX, AP-XX, ADR-NNN e camadas afetadas>`
- **Fora de escopo:** `<não-objetivos>`
- **Restrições negativas:** `<padrões/atalhos proibidos>`

### 2. Fases Atômicas (Contract-First)
| # | Tipo | Entrega (1 turno) | Arquivos-alvo | Pré-condição | Árbitro Cego (`exit 0`) | `mh:auditar` |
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
Aprova gravar o plano em `docs/plans/<slug>/` e definir a **Fase 1** como próximo passo em `.context/state.md`?
```

6. **Materializar após o "OK":**
   - **Estrutura fixa em pasta `docs/plans/<slug>/`:** grave `README.md` (índice, links para `.context/`, fora de escopo, tabela de fases e riscos). Se o plano for curto, mantenha **apenas `README.md`**; se as fases forem detalhadas, separe cada uma em `fases/01-<fase>.md`, `02-<fase>.md`... (e `contratos.md` opcional) para leitura cirúrgica por turno.
   - **Zero duplicação com `.context/`:** **não** crie `state.md`, `invariantes`, `protocolo-execucao`, `quality-gates` nem `adr/` dentro da pasta do plano — referencie `.context/` e registre decisões duráveis em `.context/adr/`.
   - Atualize `.context/state.md` com o **link do plano** + apenas a **Fase 1** (apontando para `fases/01-*.md` quando existir).
   - Sugira a próxima ação: modo manual (`mh:executar` fase a fase) ou modo assistido em lote (skill `mh-executar-plano`).
