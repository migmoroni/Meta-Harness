# Critérios Objetivos de Promoção de Anéis (*Pull, not Push*)

> **Princípio Central:** Nunca implante o Meta-Harness inteiro no Dia 1 (*No BDUF*). Todo projeto começa no **Anel 1 (MVH)** e só puxa componentes dos **Anéis 2 e 3** quando uma dor real e mensurável aparece. Governança sem dor ativa vira peso morto, gera fadiga de auditoria e é abandonada.

---

## 1. Mapa de Estágios e Regra de Decisão

| Estágio | Escopo Típico | Custo de Setup | Acionador Oficial (`bootstrap/`) |
| :--- | :--- | :---: | :--- |
| **Anel 1 (MVH)** | Todo projeto novo, script relevante, MVP, estudo ou repositório legado iniciando MH. | ~15–25 min | `bootstrap/01-ativar-anel-1.md` |
| **Anel 2 (Coerência)** | Projetos ativos de médio prazo que já exigem memória estrutural e blindagem contra regressões da IA. | Incremental (~5 min/peça) | `bootstrap/02-promover-anel-2.md` |
| **Anel 3 (Industrial)** | Monorepos, sistemas poliglotas (ex.: TS/Node + Rust), múltiplos módulos ou `.context/` saturando atenção. | Sob demanda | `bootstrap/03-promover-anel-3.md` |

---

## 2. Gatilhos de Promoção: Anel 1 $\rightarrow$ Anel 2 (Coerência)

Promova o projeto para o **Anel 2** somente quando **pelo menos 2 sinais** (ou 1 sinal crítico de erro repetitivo) abaixo ocorrerem de fato:

### Sinais Reais que Disparam a Promoção
- [ ] **Duração ou Massa Crítica:** O projeto ultrapassou ~1 semana de desenvolvimento ativo ou passou de ~10 arquivos críticos de lógica/contratos.
- [ ] **Repetição de Erros da IA:** A IA cometeu o **mesmo tipo** de erro arquitetural, de contrato ou de runtime 2+ vezes e a trava não pôde ser resolvida 100% por tipo/linter (exigindo `.context/anti-patterns.md`).
- [ ] **Amnésia de Decisões Estruturais:** Em chats novos, a IA voltou a sugerir abordagens já descartadas ou questionou escolhas difíceis de reverter (exigindo `.context/adr/`).
- [ ] **Crescimento de Fronteiras:** O mapa de pastas e a direção permitida de imports não cabem mais em 5 linhas dentro de `.context/invariants.md` (exigindo `.context/directory-topology.md`).
- [ ] **Risco de Autoaprovação:** Entregas críticas (segurança, persistência, contratos públicos) passaram a exigir revisão adversa separada (**Builder vs. Auditor** via `/auditar`).

### Quando NÃO Promover (Anti-Gatilhos)
- O projeto é um protótipo descartável (*spike*), script curto ou utilitário de poucos arquivos.
- Os erros recentes da IA foram resolvidos integralmente no **Nível 1 (Tipos)** ou **Nível 2 (Linter/Testes)** via `/erro-regra` — você não precisa de `anti-patterns.md` se o compilador já bloqueia o erro com `0 tokens`.
- `.context/invariants.md` ainda está confortável abaixo de **800 tokens** e sem conflitos.

### O que Entra na Promoção para o Anel 2
1. `.context/anti-patterns.md` (somente erros reais observados).
2. `.context/directory-topology.md` (árvore física + grafo unidirecional `TOPO-XX`).
3. `.context/adr/` com as decisões estruturais congeladas (`ADR-001+`).
4. Todos os protocolos em `.context/protocols/` (incluindo `02-premortem.md`, `05-auditar.md`, `06-erro-regra.md`, `08-pensamento-profundo.md` e `10-planejar.md`).
5. Teto do **Tier 0** (`invariants.md` + `directory-topology.md`) sobe de `1.000` para **`2.500 tokens`**.

---

## 3. Gatilhos de Promoção: Anel 2 $\rightarrow$ Anel 3 (Escala Industrial)

No Anel 3, a promoção é **modular**: você ativa **apenas os componentes** cujo gatilho individual disparou.

### Matriz Modular de Gatilhos do Anel 3

| Componente do Anel 3 | Gatilho Objetivo para Ativar | NÃO Ative Se... |
| :--- | :--- | :--- |
| **`.context/INDEX.md`** (*Tiered Context*) + **`check-context-hygiene.mjs`** | O volume total em `.context/` ultrapassou **~2.000 tokens** ou a IA começou a ignorar regras no meio dos documentos (*lost in the middle*). | Todo o `.context/` ainda cabe confortavelmente abaixo de 1.800 tokens. |
| **`.context/glossary.md`** | A IA começou a inventar sinônimos, nomes de pacotes, tabelas ou códigos de erro inconsistentes entre módulos/linguagens (*semantic drift*). | O domínio é pequeno e as convenções cabem em 5 linhas de `invariants.md`. |
| **`.context/skills/*.md`** | Exatamente a mesma tarefa complexa (ex.: criar novo pacote, novo contrato C-ABI, novo endpoint) se repetiu **3 ou mais vezes** com detalhes que a IA esquece. | A tarefa foi feita apenas 1 ou 2 vezes (risco de formalizar abstração prematura). |
| **`.context/workflows/turn-templates.md`** | Prompts livres passaram a gerar ambiguidade de camada, modo de build ou escopo (IA tocando mais arquivos do que deveria). | A equipe/solo já mantém turnos curtos e inequívocos sem derrapar de escopo. |
| **`.context/workflows/stage-evolution.md`** | O projeto tem múltiplas etapas formais sequenciais (ex.: Zero-Runtime $\rightarrow$ Web $\rightarrow$ Nativo $\rightarrow$ Produção) com dependências que precisam ser destravadas por fase. | O projeto tem escopo contínuo sem travas temporárias de dependência. |
| **`scripts/harness/check-boundaries.mjs`** | Ocorreram violações reais de importação entre camadas/pacotes ou tentativas da IA de inserir supressões (`@ts-ignore`, `biome-ignore`, `#[allow(clippy::...)]`). | O projeto tem 1 única camada plana sem grafo complexo de dependências. |
| **`.context/calibration/adversarial-redteam.md`** | O custo de uma violação arquitetural ou de segurança é alto (ex.: isolamento de sandbox, dados críticos, múltiplos hosts) e exige prova de dupla contenção. | O projeto ainda está em exploração aberta com arquitetura volátil. |
| **Introspecção Local (`harness:inspect` / MCP `stdio`)** | O monorepo cresceu a ponto de copiar/colar estrutura, checar compatibilidade entre pacotes ou descobrir contratos virar gargalo diário real. | A navegação nativa de arquivos da IDE/CLI já resolve em segundos. |

---

## 4. Promoção Reversa (Simplificação / *Downsizing*)

O MH não é uma via de mão única. Se perceber **fadiga de auditoria** (aprovar *diffs* no piloto automático, esquecer de atualizar documentos ou gastar > 10% do tempo administrando `.context/`):

1. Execute `/podar` imediatamente.
2. Mova o máximo possível de regras textuais para o **Árbitro Cego** (tipos, Biome, `tsc`, Clippy, testes).
3. Arquive ou remova *Skills*, `turn-templates.md` ou `glossary.md` que não foram consultados nos últimos 30 dias.
4. Volte o projeto a uma superfície mais leve (ex.: manter `check-boundaries.mjs` no terminal, mas reduzir `.context/` ao mínimo essencial).

---

## 5. Regra de Ouro da Hierarquia (Resumo de Bolso)

Antes de criar **qualquer novo arquivo Markdown** em `.context/`, responda nesta ordem:
1. Um **tipo estrito** ou **schema** resolve? $\rightarrow$ Crie o tipo/schema (`0 tokens`).
2. Uma regra de **linter**, **teste** ou **script no Árbitro Cego** resolve? $\rightarrow$ Crie a trava mecânica (`0 tokens`).
3. Nenhuma máquina consegue checar? $\rightarrow$ Só então adicione a menor unidade textual possível no Anel correspondente.