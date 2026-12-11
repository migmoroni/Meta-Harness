# `mh-kit` — Meta-Harness (Governança para Desenvolvimento Assistido por IA)

O **`mh-kit`** é a sua **Matriz Global** reutilizável para estruturar, governar e escalar o desenvolvimento assistido por IA em qualquer repositório — de scripts e MVPs até monorepos poliglotas (com presets dedicados a **TypeScript, Node.js e Rust**) e projetos não-código.

Seu objetivo é transformar modelos de linguagem probabilísticos em colaboradores de alto rigor: **divergentes e críticos** na fase de descoberta; **determinísticos e submetidos a validação objetiva** na fase de execução.

---

## 1. Arquitetura Central: Matriz Global vs. Instância Local

Nunca misture regras genéricas com decisões específicas de um projeto. O sistema opera com separação estrita entre dois espaços:

- **Matriz Global (`mh-kit/`):** Este repositório (41 arquivos homologados; versão em `VERSION`). É agnóstico de negócio e nunca guarda segredos ou regras de um projeto privado. Reúne o motor comportamental (`AGENTS.md`), 3 skills compostas para IDE, orquestrador de adoção, templates dos 3 Anéis, 9 Cartões Cognitivos atômicos (`protocols/`), guardrails mecânicos e checklists de manutenção.
- **Instância Local (`<projeto>/.context/` + `AGENTS.md`):** Versionada no Git junto ao código de cada projeto. Contém apenas verdades, contratos e restrições daquele repositório, crescendo exclusivamente por demanda real (*Pull, not Push*).

---

## 2. Os 4 Pilares Operacionais do MH

### 2.1 Hierarquia das Barreiras (Mecânico Primeiro)
Nunca gaste tokens em documentação para impedir algo que a máquina consegue bloquear sozinha. Toda restrição deve seguir rigorosamente esta ordem de prioridade:

1. **Sistema de Tipos ou Schema** (`0 tokens` no `.context/`): torne o estado inválido irrepresentável.
2. **Linter, Teste Automatizado ou Script de Terminal** (`0 tokens` no `.context/`): bloqueie no **Árbitro Cego** (código de saída `!= 0`).
3. **Documentação de Contexto** (último recurso): adicione **1 linha objetiva** em `invariants.md` ou **1 par Proibido vs. Permitido** em `anti-patterns.md`.

### 2.2 Topologia Concêntrica (3 Anéis Evolutivos)
Não crie burocracia antecipada (*No BDUF*). Todo projeto nasce no **Anel 1** e só promove artefatos dos Anéis 2 e 3 quando um gatilho real dispara (veja `checklists/ring-promotion-triggers.md`):

| Anel | Quando Ativar | Núcleo Ativo no Projeto | Tempo de Setup |
| :--- | :--- | :--- | :--- |
| **Anel 1 (MVH)** | Todo projeto novo ou legado adotando MH. | `AGENTS.md`, ponteiro da IDE, `.context/invariants.md` (`≤ 1k` tokens), `.context/state.md` (`≤ 1.5k` tokens), protocolos essenciais e 1 comando de **Árbitro Cego**. | ~15–25 min |
| **Anel 2 (Coerência)** | Projeto > 1 semana, > 10 arquivos críticos, ou IA repetindo erros / esquecendo decisões. | + `.context/anti-patterns.md`, `.context/adr/`, `.context/directory-topology.md`, todos os 9 protocolos cognitivos e segregação **Builder vs. Auditor**. | Incremental (~5 min/peça) |
| **Anel 3 (Industrial)** | `.context/` > 2.000 tokens, múltiplos módulos/linguagens ou tarefa repetida 3+ vezes. | + `.context/INDEX.md` (*Tiered Context*), `glossary.md`, `skills/`, `turn-templates.md`, `stage-evolution.md`, auditores de fronteira/higiene, CLI/MCP local e suíte *Red-Teaming*. | Sob demanda |

### 2.3 Dois Modos de Operação + Escala de Altitude
A IA nunca deve misturar exploração aberta com edição de código de produção, nem discutir arquitetura macro no mesmo turno em que escreve sintaxe micro:

- **Modo Descoberta (Divergente):** Explorar alternativas, questionar premissas, analisar riscos ou diagnosticar bugs. Proibido editar código de produção (exceto *spikes* explicitamente descartáveis). Encerra com **"Premissas não verificadas"**.
- **Modo Execução (Convergente):** Escopo e contrato fechados. Opera no ciclo atômico: **Especificação → Contrato/Schema → Teste → Implementação Mínima → Árbitro Cego (`exit 0`)**.
- **Altitude do Turno:** `Nível 1 (Propósito/Invariantes)` | `Nível 2 (Arquitetura/Contratos)` | `Nível 3 (Fluxo/Algoritmo)` | `Nível 4 (Implementação/Sintaxe)`.

### 2.4 Loop Contínuo de Imunização e Higiene
- **Erro-para-Regra (`mh:erro-regra`):** Toda falha real cometida pela IA é convertida em barreira permanente seguindo a Hierarquia das Barreiras.
- **Higiene Anti-*Context Rot* (`mh:podar`):** Limpeza periódica de regras obsoletas, compactação de histórico encerrado em `state.md` e validação automática dos tetos de tokens (`guardrails/check-context-hygiene.mjs`).

---

## 3. Mapa Completo do Repositório `mh-kit/` (41 Arquivos)

```text
mh-kit/
├── README.md                              # Este manual mestre
├── VERSION                                # Fonte única da versão atual da matriz (SemVer)
│
├── skills/                                # 3 skills compostas (piloto assistido via IDE)
│   ├── mh-kit/SKILL.md                    # Instalar/migrar (Anel 1), promover Anéis 2–3 e podar
│   ├── mh-planejar/SKILL.md               # Planejamento Contract-First em docs/plans/<slug>/
│   └── mh-executar-plano/SKILL.md         # Execução de plano aprovado em lote controlado
│
├── core/
│   ├── AGENTS.md                          # Motor comportamental universal (11 comandos mh:*)
│   └── ide-pointers.md                    # Ponteiro Único por IDE/CLI
│
├── bootstrap/
│   ├── 00-operar-harness.md               # Orquestrador único IDE-first (roteia Anéis 1–3 e poda)
│   ├── 01-ativar-anel-1.md                # Adoção unificada: triagem → 2A (novo) | 2B (existente) → consolidação
│   ├── 02-promover-anel-2.md              # Promoção controlada para o Anel 2
│   └── 03-promover-anel-3.md              # Promoção modular para o Anel 3
│
├── templates/
│   ├── anel-1/
│   │   ├── invariants.tpl.md              # Axiomas invioláveis (≤ 1.000 tokens no Anel 1)
│   │   ├── state.tpl.md                   # Livro-razão vivo e handoff (≤ 1.500 tokens)
│   │   └── arbiter-guide.tpl.md           # Contrato do Árbitro Cego + modo não-código
│   ├── anel-2/
│   │   ├── anti-patterns.tpl.md           # Pares Proibido vs. Permitido (apenas erros reais)
│   │   ├── adr.tpl.md                     # Registro imutável de decisão arquitetural
│   │   └── directory-topology.tpl.md      # Árvore física e grafo unidirecional (TOPO-XX)
│   └── anel-3/
│       ├── INDEX.tpl.md                   # Roteador determinístico de Tiered Context
│       ├── glossary.tpl.md                # Taxonomia canônica anti-semantic-drift
│       ├── skill.tpl.md                   # Molde de Agent Skill modular (≤ 1.200 tokens)
│       ├── turn-templates.tpl.md          # Cabeçalho [TASK-HEADER] + 4 moldes de turno
│       ├── stage-evolution.tpl.md         # Evolução incremental de travas por estágios
│       └── introspection-mcp.tpl.md       # Especificação de CLI local e MCP stdio (zero deps)
│
├── protocols/                             # 9 Cartões Cognitivos atômicos dos comandos mh:*
│   ├── 01-descobrir.md                    # mh:descobrir
│   ├── 02-premortem.md                    # mh:premortem
│   ├── 03-diagnosticar.md                 # mh:diagnosticar
│   ├── 04-executar.md                     # mh:executar
│   ├── 05-auditar.md                      # mh:auditar
│   ├── 06-erro-regra.md                   # mh:erro-regra
│   ├── 07-fechar-e-podar.md               # mh:fechar e mh:podar
│   ├── 08-pensamento-profundo.md          # mh:extrair, mh:sintetizar, mh:dialetica
│   └── 09-recusa-e-parada.md              # Stop & Ask + Protocolo de Recusa em 3 passos
│
├── guardrails/
│   ├── verify-harness-presets.md          # Presets de Árbitro Cego (TypeScript, Node.js e Rust)
│   ├── check-context-hygiene.mjs          # Auditor executável de tokens, links e órfãos (Node puro)
│   ├── check-boundaries.mjs               # Auditor executável de fronteiras arquiteturais (Node puro)
│   ├── boundary-audit-spec.md             # Especificação e guia de configuração de `check-boundaries.mjs`
│   ├── adversarial-redteam.tpl.md         # Suíte de calibração adversária (chat + terminal)
│   └── verify-mh-kit.mjs                  # Árbitro Cego executável desta Matriz Global
│
└── checklists/
    ├── ring-promotion-triggers.md         # Critérios objetivos de promoção (e simplificação) de Anéis
    ├── context-hygiene-routine.md         # Tetos rígidos de tokens, cadência e retorno ao `mh-kit/`
    └── kit-homologation.md                # Homologação do `mh-kit/` e roteiro dos primeiros 15 min
```

---

## 4. Divisão Real de Trabalho (Humano vs. IA)

O MH foi desenhado para que o humano atue **85%–90% como orquestrador, decisor e revisor de *diffs***, e apenas **10%–15% editando arquivos diretamente**. A IA redige os rascunhos de `state.md`, ADRs, anti-padrões, configurações de linter e scripts; o humano concentra energia exclusivamente nos **3 pontos intransferíveis**:

1. **Curadoria afiada de `.context/invariants.md`:** Cortar qualquer conselho genérico ("código limpo", "boas práticas") que a IA tente inserir.
2. **Julgamento de valor e trade-offs:** Escolher entre as 3 alternativas geradas no `mh:descobrir` e priorizar prazo, risco e extensibilidade.
3. **Veto sobre testes e disparo do *2-Strike Reset*:** Garantir nos *diffs* que a IA não enfraqueceu testes/contratos para "ficar verde" e encerrar o chat após 2 falhas consecutivas no mesmo erro.

---

## 5. Guia Rápido de Adoção (Primeiros 15 Minutos)

O roteiro completo passo a passo está em `checklists/kit-homologation.md`. Em resumo:

### Fluxo Único em IDE / CLI (Projeto Novo ou Existente)
1. Com a skill `skills/mh-kit/SKILL.md` vinculada na IDE (ou apontando direto para `bootstrap/00-operar-harness.md`), peça ao agente para **ativar o meta-harness** no repositório-alvo.
2. O agente executa `bootstrap/01-ativar-anel-1.md` em modo somente-leitura e escolhe o ramo após a triagem:
   - **Ramo 2A (novo / só boilerplate):** diagnóstico rápido + até 5 perguntas no chat.
   - **Ramo 2B (existente com código, planos ou docs):** inventário, confronto docs vs. código, proposta de organização não-destrutiva e posicionamento.
3. Responda às decisões pontuais no chat (máximo 5 perguntas) ou revise eventuais `TODO(decidir):` pré-preenchidos diretamente no arquivo indicado (ex.: `.context/invariants.md`).
4. Após o "OK", ambos os ramos convergem na **Etapa 3 (Consolidação)**: o agente aplica a organização aprovada (se 2B), copia `AGENTS.md`, ponteiro da IDE (se não nativa) e protocolos direto da matriz, configura a proteção contra formatadores locais e comprova o **Árbitro Cego** (`exit 0`).
5. **Em projeto existente com erros recorrentes da IA:** liste os 2 ou 3 principais e peça `mh:erro-regra` logo após a ativação para convertê-los em travas mecânicas ou pares em `anti-patterns.md`.

### Ritmo Diário (4 Momentos)
1. **Abertura (1 min):** A IA lê `AGENTS.md` + `invariants.md` + `state.md`. Você escolhe o modo: `mh:descobrir` (se incerto) ou `mh:executar` (se fechado).
2. **Operação:** Use `mh:premortem` antes de mudanças críticas, `mh:diagnosticar` diante de bugs difíceis, `mh:extrair` + `mh:sintetizar` em grandes volumes e `mh:auditar` sobre o `git diff` antes de commitar entregas sensíveis.
3. **Imunização (2 min, quando houver erro):** Rode `mh:erro-regra` para blindar o projeto contra a repetição da falha.
4. **Fechamento (1–2 min):** Rode `mh:fechar`, revise o *diff* curto de `.context/state.md` e faça `git commit`.

---

## 6. Tetos Rígidos de Orçamento de Contexto

Auditados automaticamente por `guardrails/check-context-hygiene.mjs` (`1 token ≈ 4 chars`):

| Camada / Arquivo | Teto Máximo | Regra de Manutenção |
| :--- | :---: | :--- |
| **Tier 0 — Anel 1 (`.context/invariants.md`)** | `≤ 1.000 tokens` | Apenas axiomas, fronteiras e proibições verificáveis. |
| **Tier 0 — Anéis 2 e 3 (`invariants.md` + `directory-topology.md`)** | `≤ 2.500 tokens` | Detalhes de subdomínio migram para Tier 1/2. |
| **Livro-Razão (`.context/state.md`)** | `≤ 1.500 tokens` | Compactar marcos encerrados em 1 linha de baseline via `mh:podar`. |
| **Constituição Operacional (`AGENTS.md`)** | `≤ 2.500 tokens` | Núcleo universal; regras específicas do projeto vivem em `.context/`. |
| **Ponteiros de IDE (`CLAUDE.md`, `.cursorrules`, etc.)** | `≤ 150 tokens` | Apenas o Ponteiro Único mínimo apontando para `AGENTS.md`. |
| **Cartões Cognitivos (`.context/protocols/*`)** | `≤ 1.400 tokens` | Carregamento sob demanda pelo comando `mh:*` (teto rígido na matriz: `1.600`). |
| **Documentos Modulares (`skills/*`, `guides/*`, `workflows/*`, `glossary.md`)** | `≤ 1.200 tokens` | Carregamento cirúrgico sob demanda; nunca carregar todos juntos. |

---

## 7. Homologação e Evolução da Matriz Global (`mh-kit/`)

Antes de versionar qualquer mudança neste repositório — ou após incorporar padrões genéricos vencedores na revisão mensal (`checklists/context-hygiene-routine.md`, Rito 3) —, execute o Árbitro Cego da própria Matriz Global na raiz de `mh-kit/`:

```bash
node guardrails/verify-mh-kit.mjs
```

O comando comprova `exit 0` validando a presença dos 41 arquivos, a versão em `VERSION`, o frontmatter e as referências das 3 skills em `skills/`, a paridade entre `core/AGENTS.md`, `protocols/` e `templates/anel-3/INDEX.tpl.md`, ausência de vazamentos privados, sintaxe dos scripts `.mjs` e o `--self-test` + bloqueio de política vazia do `check-boundaries.mjs`.