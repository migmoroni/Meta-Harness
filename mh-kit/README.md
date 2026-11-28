# `mh-kit` — Meta-Harness v2 (Governança para Desenvolvimento Assistido por IA)

O **`mh-kit`** é a sua **Matriz Global** reutilizável para estruturar, governar e escalar o desenvolvimento assistido por IA em qualquer repositório — de scripts e MVPs até monorepos poliglotas (com presets dedicados a **TypeScript, Node.js e Rust**) e projetos não-código.

Seu objetivo é transformar modelos de linguagem probabilísticos em colaboradores de alto rigor: **divergentes e críticos** na fase de descoberta; **submetidos a contratos e validação objetiva** na fase de execução.

## Dois contextos, um método comum

| Entrega principal | Orientação |
| :--- | :--- |
| Aplicações e sistemas em monorepo poliglota, incluindo sua documentação técnica | [Desenvolvimento de sistemas](tipos/desenvolvimento-sistemas.md) |
| Livro, artigo científico, blog ou outra obra textual independente | [Produção editorial](tipos/producao-editorial.md) |

O bootstrap inspeciona o projeto, seleciona um perfil por escopo e instala `.context/guides/<perfil>.md`. O núcleo lê a rota registrada nos invariantes. Os perfis complementam os cartões e os anéis; não escolhem linguagens, stacks ou ferramentas. Escopos independentes exigem decisão explícita, sem composição automática.

---

## 1. Arquitetura Central: Matriz Global vs. Instância Local

Nunca misture regras genéricas com decisões específicas de um projeto. O sistema opera com separação estrita entre dois espaços:

- **Matriz Global (`mh-kit/`):** A base explicativa desta distribuição. É agnóstico de negócio e nunca guarda segredos ou regras de um projeto privado. Reúne o motor comportamental (`AGENTS.md`), acionadores de bootstrap, templates dos 3 Anéis, Cartões Cognitivos (`protocols/`), guardrails mecânicos e checklists de manutenção.
- **Instância Local (`<projeto>/.context/` + `AGENTS.md`):** Versionada no Git junto ao código de cada projeto. Contém apenas verdades, contratos e restrições daquele repositório, crescendo exclusivamente por demanda real (*Pull, not Push*).

---

## 2. Os 4 Pilares Operacionais do MH v2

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
- **Erro-para-Regra (`/erro-regra`):** Toda falha real cometida pela IA é convertida em barreira permanente seguindo a Hierarquia das Barreiras.
- **Higiene Anti-*Context Rot* (`/podar`):** Limpeza periódica de regras obsoletas, compactação de histórico encerrado em `state.md` e validação automática dos tetos de tokens (fonte em `template-base/guardrails/check-context-hygiene.mjs`).

---

## 3. Mapa das duas bases

```text
mh-kit/                         # Matriz explicativa
  README.md                     # Manual operacional
  core/                         # Guias do núcleo e dos ponteiros
  bootstrap/                    # Inspeção, adoção e promoção
  protocols/                    # Guias e conceitos dos nove cartões
  templates/anel-{1,2,3}/        # Guias de preenchimento e manutenção
  guardrails/                   # Especificações, presets didáticos e verificador
  checklists/                   # Gatilhos, higiene e homologação
  tipos/                        # Guias de sistemas e produção editorial

template-base/                  # Fonte operacional para o cliente
  core/                         # AGENTS cliente e trechos de ponteiros
  protocols/                    # Nove cartões operacionais
  templates/anel-{1,2,3}/        # Moldes a preencher com fatos locais
  guardrails/                   # Scripts únicos e molde de calibração
  tipos/                        # Dois perfis operacionais locais
```

Os caminhos de cópia são relativos à raiz desta distribuição. Cada guia aponta para seu molde. Consulte [o núcleo](core/guia-AGENTS.md), os [ponteiros](core/ide-pointers.md) e o [bootstrap](bootstrap/01-ativar-anel-1.md). Na instância, referências apontam somente para arquivos locais. Scripts explicados aqui são copiados de `template-base/guardrails/` para `scripts/harness/`; nunca se instala o verificador da matriz como gate do produto.


---

## 4. Divisão Real de Trabalho (Humano vs. IA)

O MH v2 foi desenhado para que o humano atue **85%–90% como orquestrador, decisor e revisor de *diffs***, e apenas **10%–15% editando arquivos diretamente**. A IA redige os rascunhos de `state.md`, ADRs, anti-padrões, configurações de linter e scripts; o humano concentra energia exclusivamente nos **3 pontos intransferíveis**:

1. **Curadoria afiada de `.context/invariants.md`:** Cortar qualquer conselho genérico ("código limpo", "boas práticas") que a IA tente inserir.
2. **Julgamento de valor e trade-offs:** Escolher entre as 3 alternativas geradas no `/descobrir` e priorizar prazo, risco e extensibilidade.
3. **Veto sobre testes e disparo do *2-Strike Reset*:** Garantir nos *diffs* que a IA não enfraqueceu testes/contratos para "ficar verde" e encerrar o chat após 2 falhas consecutivas no mesmo erro.

---

## 5. Guia Rápido de Adoção (Primeiros 15 Minutos)

O roteiro completo passo a passo está em `checklists/kit-homologation.md`. Em resumo:

### Projeto Novo (IDE / CLI Agêntica)
1. Copie `template-base/core/AGENTS.md` para a raiz do novo repositório e crie o ponteiro da sua IDE usando `core/ide-pointers.md`.
2. Copie `template-base/protocols/` para `.context/protocols/` (os 5 essenciais `01`, `03`, `04`, `07`, `09` ou todos os 9 arquivos).
3. Preencha `bootstrap/briefing-projeto.tpl.md` e cole `bootstrap/01-ativar-anel-1.md` no chat da IDE.
4. Responda às perguntas objetivas da IA, revise `invariants.md` com "caneta vermelha" e confirme que o comando único do **Árbitro Cego** (presets TS/Node/Rust em `guardrails/verify-harness-presets.md`) retorna `exit 0`.

### Projeto Existente / Legado
1. Execute os passos 1 a 4 acima — `bootstrap/01-ativar-anel-1.md` inspeciona a árvore e os manifestos existentes antes de perguntar.
2. Liste os 2 ou 3 erros que a IA mais repete nesse repositório e rode `/erro-regra` logo após o bootstrap para convertê-los em travas mecânicas ou pares em `anti-patterns.md`.

### Ritmo Diário (4 Momentos)
1. **Abertura (1 min):** A IA lê `AGENTS.md` + `invariants.md` + `state.md`. Você escolhe o modo: `/descobrir` (se incerto) ou `/executar` (se fechado).
2. **Operação:** Use `/premortem` antes de mudanças críticas, `/diagnosticar` diante de bugs difíceis, `/extrair` + `/sintetizar` em grandes volumes e `/auditar` sobre o `git diff` antes de commitar entregas sensíveis.
3. **Imunização (2 min, quando houver erro):** Rode `/erro-regra` para blindar o projeto contra a repetição da falha.
4. **Fechamento (1–2 min):** Rode `/fechar`, revise o *diff* curto de `.context/state.md` e faça `git commit`.

---

## 6. Tetos Rígidos de Orçamento de Contexto

Auditados no cliente pelo script `scripts/harness/check-context-hygiene.mjs` (`1 token ≈ 4 chars`):

| Camada / Arquivo | Teto Máximo | Regra de Manutenção |
| :--- | :---: | :--- |
| **Tier 0 — Anel 1 (`.context/invariants.md`)** | `≤ 1.000 tokens` | Apenas axiomas, fronteiras e proibições verificáveis. |
| **Tier 0 — Anéis 2 e 3 (`invariants.md` + `directory-topology.md`)** | `≤ 2.500 tokens` | Detalhes de subdomínio migram para Tier 1/2. |
| **Livro-Razão (`.context/state.md`)** | `≤ 1.500 tokens` | Compactar marcos encerrados em 1 linha de baseline via `/podar`. |
| **Ponteiros de IDE (`CLAUDE.md`, `.cursorrules`, etc.)** | `≤ 150 tokens` | Apenas o Ponteiro Único mínimo apontando para `AGENTS.md`. |
| **Documentos Modulares (`skills/*`, `guides/*`, `workflows/*`, `glossary.md`, `protocols/*`)** | `≤ 1.200 tokens` | Carregamento cirúrgico sob demanda; nunca carregar todos juntos. |

---

## 7. Homologação e Evolução da Matriz Global (`mh-kit/`)

Antes de versionar qualquer mudança neste repositório — ou após incorporar padrões genéricos vencedores na revisão mensal (`checklists/context-hygiene-routine.md`, Rito 3) —, execute o Árbitro Cego da própria Matriz Global na raiz de `mh-kit/`:

```bash
node guardrails/verify-mh-kit.mjs
```

O comando comprova `exit 0` validando a inventário das duas bases, a paridade entre núcleo, cartões e índice operacionais, ausência de vazamentos privados, sintaxe dos scripts `.mjs` e o `--self-test` do auditor de fronteiras. Isso cobre integridade mecânica; calibração operacional exige sessões e revisão próprias.