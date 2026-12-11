# Ecossistema e Referências Comparativas

> **Atualizado em:** 2026-12-10 · **Versão de referência do `mh-kit`:** `0.2.0` (`mh-kit/VERSION`).
> Documento de apoio do repositório (não faz parte da matriz instalável em `mh-kit/`). Serve para posicionar o `mh-kit` frente a projetos parecidos ou adjacentes e orientar comparações futuras sem importar burocracia desnecessária.

---

## Nota conceitual: "Meta-Harness" vs. Kit de Governança de Harness

Na literatura e na prática atual, o termo aparece em **duas camadas diferentes**:

- **Otimização automática de harness (camada acadêmica):** representada por [Meta-Harness (Stanford IRIS Lab)](https://github.com/stanford-iris-lab/meta-harness) (`arXiv:2603.28052`). Um agente em *loop* externo lê código, *traces* de execução e notas de iterações anteriores para reescrever automaticamente o código/prompts de um harness.
- **Matriz / Kit de *Harness Engineering* (onde o `mh-kit` está):** um conjunto reutilizável de constituição operacional (`AGENTS.md`), memória compacta versionada (`.context/`), protocolos cognitivos e guardrails mecânicos instanciados em múltiplos repositórios sob supervisão humana.

---

## Mapa Comparativo Rápido

| Projeto | Família / Camada | Forte em | Cerimônia | Guardrails mecânicos próprios | Distribuição | Proximidade com `mh-kit` |
| :--- | :--- | :--- | :---: | :---: | :--- | :---: |
| **`mh-kit`** *(este repo)* | Disciplina + contexto + guardrails | Adoção progressiva (3 Anéis), anti-*context rot* e fronteiras | Baixa → Média | Higiene de contexto e auditor de fronteiras (`.mjs`, zero deps) | Skill + orquestrador Markdown | — |
| **Superpowers** | Disciplina comportamental / skills | TDD estrito, debugging sistemático, revisão e *worktrees* | Média | Via fluxo/skills e disciplina de testes | Biblioteca/plugin de skills | **Muito alta** |
| **Get Shit Done (GSD)** | Context engineering + fases | Combate a *context rot*, `STATE` e subagentes limpos | Baixa → Média | Commits atômicos e fluxo de fases | CLI / comandos e Markdown | **Muito alta** |
| **Agent OS** | Padrões de codebase + specs | Descobrir e injetar convenções locais em repos reais | Baixa → Média | Não é o foco | Comandos/templates Markdown | **Alta** |
| **Cline Memory Bank** | Memória persistente em Markdown | Continuidade simples entre sessões (`activeContext`, `progress`) | Baixa | Não | Convenção de arquivos Markdown | **Alta** *(precursor)* |
| **OpenSpec** | Spec-Driven (SDD) | *Brownfield* via *delta specs* (`specs/` + `changes/`) | Baixa | Validação estrutural leve | CLI + Markdown | **Média** *(complementar)* |
| **GitHub Spec Kit** | Spec-Driven (SDD) | Pipeline linear *greenfield* (`constitution → tasks → implement`) | Média | Scaffolding e estrutura de artefatos | CLI + *slash commands* | **Média** *(complementar)* |
| **AWS Kiro** | IDE Spec-Driven nativa | *Steering files* + `requirements / design / tasks` integrados | Média | Integrados à IDE | IDE proprietária | **Média** |
| **BMAD-Method** | Simulação ágil multi-agente | Projetos grandes que pedem personas (PM, Architect, QA, SM) | Alta | Gate por papel/fase (documental) | Pacote npm + Markdown | **Baixa** *(contra-exemplo de peso)* |
| **Beads** | Memória / tracker estruturado | Rastreamento multi-agente local com dependências (`bd ready`) | Média | Banco SQL versionado (Dolt) + IDs por hash | CLI + banco no repo | **Baixa** *(complementar em escala)* |
| **Claude Task Master** | Gestão de tarefas via MCP | Quebra hierárquica de PRD em tarefas e subtarefas | Média | Schema de tarefas via MCP | Servidor MCP + CLI | **Baixa** |
| **Meta-Harness (Stanford)** | Auto-otimização de harness | Busca em *loop* externo usando código + *traces* + scores | Pesquisa | Avaliação em benchmarks (ex.: TerminalBench-2) | Código de pesquisa | **Mesmo nome, outra camada** |

---

## 1. Mais próximos do `mh-kit` (Disciplina, Skills e Contexto)

- **Superpowers** — https://github.com/obra/superpowers *(Jesse Vincent)*
  - **O que é:** biblioteca de *skills* Markdown componíveis focada em comportamento de engenharia (brainstorming, planejamento, TDD estrito, debugging sistemático, execução com subagentes, revisão e isolamento em *git worktrees*).
  - **Semelhança:** é o projeto mais próximo dos `protocols/` do `mh-kit` (mesma ideia de "leis de ferro" contra atalhos e separação entre pensar e codar).
  - **O que observar:** uso nativo de *git worktrees*, subagentes limpos por tarefa e empacotamento fino em *skills* componíveis.

- **Get Shit Done (GSD)** — https://github.com/gsd-build/get-shit-done *(evolução em https://github.com/open-gsd/gsd-core)*
  - **O que é:** sistema de *context engineering* e meta-prompting focado em eliminar *context rot* via artefatos curtos (`PROJECT`, `ROADMAP`, `STATE`), fatiamento por fase, subagentes com janela limpa e commits atômicos.
  - **Semelhança:** ataca o mesmo inimigo central do `mh-kit` e usa equivalente direto de `.context/state.md` + sessão limpa (nosso *Builder vs. Auditor* / *2-Strike Reset*).
  - **O que observar:** ergonomia de handoff e automação do reset de contexto via subagentes.

- **Agent OS** — https://github.com/buildermethods/agent-os *(Builder Methods)*
  - **O que é:** sistema para extrair, organizar e injetar padrões e convenções de um repositório (inclusive com descoberta automática de padrões existentes) antes da escrita de specs e código.
  - **Semelhança:** mesma tese de matriz reutilizável entre múltiplos projetos e respeito às convenções do código existente.
  - **O que observar:** fluxo de descoberta de padrões diretamente do código real (útil para futuras melhorias na nossa Fase 0).

- **Cline Memory Bank** — https://docs.cline.bot/improving-your-prompting-skills/custom-instructions-library/cline-memory-bank
  - **O que é:** convenção minimalista de persistência em Markdown (`projectbrief.md`, `productContext.md`, `systemPatterns.md`, `techContext.md`, `activeContext.md`, `progress.md`) lida a cada nova sessão.
  - **Semelhança:** ancestral direto de `.context/invariants.md`, `directory-topology.md` e `state.md` — o `mh-kit` adiciona tetos rígidos de tokens, evolução em 3 Anéis, protocolos e guardrails mecânicos para evitar que o *memory bank* apodreça.

---

## 2. Spec-Driven Development — SDD (Camada Complementar de Artefatos)

Enquanto o `mh-kit` foca em **como o agente opera** e **quais invariantes protege**, ferramentas de SDD focam em **como especificar cada feature ou mudança**. São frequentemente combináveis:

- **OpenSpec** — https://github.com/Fission-AI/OpenSpec
  - Gerencia mudanças em projetos já existentes (*brownfield*) por meio de *delta specs* (`specs/` e `changes/`), descrevendo apenas o que uma proposta adiciona, altera ou remove. Muito leve e econômico em tokens; excelente referência para evoluir a nossa Fase 0 ou trabalhar features em repos maduros.
- **GitHub Spec Kit** — https://github.com/github/spec-kit
  - Pipeline linear com CLI e *slash commands*: `constitution → specify → plan → tasks → implement`. A `constitution` corresponde ao par `AGENTS.md` + `.context/invariants.md`. Mais forte em *greenfield*; pode pesar para ajustes pequenos.
- **AWS Kiro** — https://kiro.dev *(docs: https://kiro.dev/docs)*
  - IDE que embute nativamente *steering files* (equivalente a `.context/` + `AGENTS.md`) e especificações em três arquivos (`requirements.md`, `design.md`, `tasks.md`).
- **BMAD-Method** — https://github.com/bmad-code-org/BMAD-METHOD
  - Simula um time ágil completo com personas especializadas (Analyst, PM, Architect, Scrum Master, QA, Dev). Referência útil de alto nível para ambientes corporativos — e bom **contra-exemplo** do excesso de cerimônia que o Anel 1 do `mh-kit` evita intencionalmente.

---

## 3. Memória Estruturada e Gestão de Tarefas

Alternativas relevantes apenas quando `.context/state.md` e planos em Markdown deixam de dar conta (ex.: muitos agentes em paralelo ou backlogs longos):

- **Beads** — https://github.com/gastownhall/beads *(Steve Yegge)*
  - Rastreador de issues e memória *AI-native* versionado no repositório sobre SQL/Dolt, com IDs por hash (evita colisões multi-agente) e seleção de próximas tarefas por grafo de dependências (`bd ready`).
- **Claude Task Master** — https://github.com/eyaltoledano/claude-task-master
  - Gerenciador hierárquico de tarefas e subtarefas exposto via MCP para decomposição de PRDs em múltiplos editores.

---

## 4. Pesquisa e Fundamentos de Referência

- **Meta-Harness: End-to-End Optimization of Model Harnesses** — [GitHub](https://github.com/stanford-iris-lab/meta-harness) · [arXiv:2603.28052](https://arxiv.org/abs/2603.28052)
  - Mostra a fronteira além de kits manuais: usar *traces* reais de falha do agente como entrada para otimizar o próprio harness (análoga, em versão automatizada, ao nosso rito manual `/erro-regra` + retorno à matriz).
- **Harness Engineering (OpenAI) — *"Harness engineering: leveraging Codex in an agent-first world"***
  - Formaliza a fórmula `Agent = Model + Harness` dividida em instruções (*feedforward*), ferramentas, sensores (*feedback* determinístico — nosso Árbitro Cego) e isolamento de ambiente.
- **Effective Harnesses for Long-Running Agents (Anthropic)**
  - Referência para agentes em sessões longas: logs curtos de progresso, protocolos explícitos de *handoff*, retomada em sessão limpa e fronteiras rígidas.
- **Padrão aberto `AGENTS.md`**
  - Convenção multi-ferramenta adotada como "README para agentes", sobre a qual se apoia o Ponteiro Único do `mh-kit`.

---

## Onde o `mh-kit` se diferencia hoje

- **Forças próprias:**
  - **Evolução explícita em 3 Anéis com anti-gatilhos e *downsizing*** (`mh-kit/checklists/ring-promotion-triggers.md`) — raro nos concorrentes, que costumam instalar toda a cerimônia no Dia 1.
  - **Hierarquia das Barreiras + loop `/erro-regra`** — trata texto em `.context/` como último recurso, priorizando tipos, linters, testes e scripts determinísticos.
  - **Guardrails executáveis embutidos sem dependências** (`check-context-hygiene.mjs` com tetos explícitos e `check-boundaries.mjs` com bloqueio de política vazia).
  - **Zero *lock-in* e zero runtime:** funciona em qualquer IDE/CLI com Markdown puro e Node `>= 18` opcional.
- **Lacunas reais em relação aos melhores do ecossistema** *(só atacar se doer em uso real)*:
  - **Automação de instalação/atualização:** ferramentas como Spec Kit, OpenSpec e GSD oferecem CLI de *init/upgrade*; hoje o `mh-kit` delega cópias ao agente via `SKILL.md` + `00-operar-harness.md`.
  - **Hooks nativos e *worktrees*:** `Superpowers` e harnesses modernos apoiam a disciplina com isolamento por *git worktree* e hooks de ciclo de vida do agente/Git.
  - **Avaliação por *traces* reais:** hoje o `verify-mh-kit.mjs` valida apenas integridade estrutural da matriz, não taxa real de obediência em tarefas de benchmark ou logs de projetos (diferencial do *Meta-Harness* de Stanford).
  - **Fluxo formal de *delta specs* por mudança:** em repos maduros, algo leve no estilo `OpenSpec` pode complementar bem `.context/state.md`.

---

## Checklist para futuras comparações

Antes de trazer qualquer ideia de outra ferramenta para o `mh-kit`, responda:

1. Isso resolve uma **dor já observada** em um projeto real usando o `mh-kit`?
2. Pertence à camada do **harness** (disciplina, contexto, barreira) ou é uma ferramenta complementar de **spec/backlog** que deve ficar separada?
3. Pode virar **trava mecânica** (tipo/linter/script/hook) em vez de mais prosa no boot?
4. Se exigir mais arquivos ou tokens no Dia 1, **qual Anel** deve abrigá-la para manter o Anel 1 mínimo?
