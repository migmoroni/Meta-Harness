# `mh-kit` — Meta-Harness

**Governança cognitiva e mecânica para desenvolvimento assistido por IA.**

O `mh-kit` é um repositório-matriz reutilizável que implementa o **Meta-Harness (MH)**: um sistema operacional de colaboração humano–IA projetado para tirar modelos de linguagem do improviso e fazê-los operar com rigor de engenharia — **divergentes e críticos** na descoberta; **determinísticos e verificáveis** na execução.

Não é uma biblioteca de runtime nem um plugin preso a uma única IDE. É um conjunto coeso de constituições operacionais, protocolos cognitivos, templates evolutivos e scripts de validação sem dependências que você instancia de forma progressiva em qualquer repositório.

---

## Por que o `mh-kit` existe?

Usar IA para gerar código no Dia 1 é fácil. Manter qualidade arquitetural, coerência e velocidade no Dia 30 é onde quase todo fluxo ad hoc quebra. O `mh-kit` foi desenhado para atacar diretamente **cinco falhas estruturais** dos LLMs em projetos reais:

1. **Amnésia e Deriva entre Sessões (*Context Drift*):** A cada novo chat, a IA perde o *porquê* das decisões passadas, reabre discussões já encerradas ou reintroduz padrões descartados.
2. **Erosão Silenciosa de Arquitetura:** Sob pressão para "fazer passar", modelos recorrem a atalhos — tipagens soltas (`any`), casts inseguros, `.unwrap()` em I/O, diretivas que silenciam linters, testes enfraquecidos ou imports ilegais entre camadas.
3. **Viés de Convergência e Bajulação (*Sycophancy*):** Sem protocolo, a IA valida premissas frágeis do humano, pula direto para implementação sem contrato e tenta corrigir bugs no chute (*shotgun debugging*), envenenando o histórico do chat.
4. **Degradação de Contexto (*Context Rot* & *Lost in the Middle*):** Despejar manuais enormes no prompt não gera mais disciplina — satura a atenção do modelo e faz com que regras críticas no meio do texto sejam ignoradas.
5. **Burocracia Antecipada (*Over-Engineering* de Processo):** Frameworks pesados demais exigem dias de documentação antes do primeiro código, geram fadiga de manutenção e acabam abandonados.

---

## O que é um *Meta-Harness*?

Um **Harness** (superfície de direcionamento) parte de uma premissa pragmática: **você não tenta convencer a IA a ser rigorosa por força de vontade no prompt — você projeta o ambiente ao redor dela para que o caminho arquitetural correto seja o caminho de menor resistência.**

O **Meta-Harness (`mh-kit`)** é a matriz agnóstica que gera, calibra e mantém esses ambientes em múltiplos projetos, apoiada em cinco princípios:

### 1. Matriz Global vs. Instância Local
Este repositório (`mh-kit/`) nunca guarda regras ou detalhes privados de um produto. Ele é a sua **Matriz Global**. Cada projeto real recebe apenas uma **Instância Local** enxuta (`AGENTS.md` + `.context/`), versionada no Git junto com o código.

### 2. Hierarquia das Barreiras (Mecânico Primeiro)
Nunca gaste tokens de contexto para impedir algo que a máquina bloqueia sozinha:
```text
1º Sistema de Tipos / Schema          ──► 0 tokens em .context/ (estado inválido irrepresentável)
2º Linter / Teste / Árbitro Cego      ──► 0 tokens em .context/ (falha determinística: exit != 0)
3º Regra ou Anti-Padrão em .context/  ──► Último recurso (apenas nuances que a máquina não checa)
```

### 3. Evolução Concêntrica em 3 Anéis (*Pull, not Push*)
Nenhum projeto começa pesado. Você inicia leve e só puxa mais estrutura quando um gatilho real dispara:

* **Anel 1 — Núcleo Mínimo Viável (MVH, ~15–25 min):** `AGENTS.md`, ponteiro da IDE, `.context/invariants.md` (`≤ 1.000 tokens`), `.context/state.md` (`≤ 1.500 tokens`), protocolos essenciais e 1 comando único de **Árbitro Cego**.
* **Anel 2 — Coerência (Projetos > 1 semana / > 10 arquivos críticos):** Adiciona `.context/anti-patterns.md` (alimentado só por erros reais), `.context/adr/` (decisões imutáveis), `.context/directory-topology.md` e segregação **Builder vs. Auditor**.
* **Anel 3 — Escala Industrial (`.context/` > 2.000 tokens / múltiplos módulos ou linguagens):** Ativa *Tiered Context* (`.context/INDEX.md`), `glossary.md`, `skills/` modulares, templates de turno, auditoria mecânica de fronteiras, higiene automática de tokens, CLI/MCP local e calibração adversária (*Red-Teaming*).

### 4. Dois Modos + Controle de Altitude + Cartões Cognitivos
O kit separa **controles atômicos** (`protocols/`, acionados diretamente pelos **11 comandos `mh:*`** — modo manual, sem colisão com `/` nativo das IDEs) de **skills compostas** (`skills/`, que encadeiam esses controles automaticamente — piloto assistido):

* **Modo Descoberta (Divergente):** `mh:descobrir` (Cynefin + 3 opções ortogonais + *Assumptions Ledger*), `mh:premortem` (Inversão), `mh:diagnosticar` (Ciclo OODA antes de editar), `mh:extrair` + `mh:sintetizar` (*Map-Reduce* cognitivo) e `mh:dialetica` (Tese → Antítese → Síntese).
* **Modo Execução (Convergente):** `mh:executar` (*Contract-First* em 5 passos), `mh:auditar` (revisão adversa *Builder vs. Auditor* com veredito binário), `mh:erro-regra` (loop contínuo de imunização), `mh:fechar` (handoff compacto) e `mh:podar` (limpeza anti-*context rot*).
* **Skills Compostas (IDE / CLI):** `mh-kit` (adotar em projeto novo ou existente e evoluir Anéis), `mh-planejar` (compor `08`/`01`/`02`/`09` para gerar `docs/plans/<slug>/`) e `mh-executar-plano` (executar fases aprovadas em lote compondo `04`/`05`/`07`/`09`).

### 5. Proteções Estruturais de Sessão
* **Árbitro Cego:** Nenhum código é considerado pronto por opinião da IA — apenas `exit 0` no terminal.
* **Imutabilidade Assimétrica:** No turno de implementação, é proibido alterar contratos aprovados, relaxar tipos ou silenciar linters/testes para forçar verde.
* **Fusível Cognitivo (*Stop & Ask*) & Recusa em 3 Passos:** Diante de ambiguidade, a IA para e pergunta; diante de violação de invariante, bloqueia, cita a regra exata e propõe a rota canônica.
* **Regra do *2-Strike Reset*:** Duas falhas seguidas no mesmo erro encerram o turno e exigem sessão limpa antes que o histórico contaminado degenere o raciocínio.

---

## O Papel do Humano

O `mh-kit` não existe para transformar o desenvolvedor em redator de Markdown. Em uma IDE/CLI agêntica, a IA redige `state.md`, ADRs, configurações de linter, scripts e anti-padrões; o humano atua **85%–90% como arquiteto, decisor e revisor de *diffs***, concentrando energia nos três pontos intransferíveis:

1. **Curadoria editorial de `invariants.md`** (cortar conselhos vagos e manter apenas restrições reais).
2. **Decisão de trade-offs e valor de negócio** durante o Modo Descoberta.
3. **Veto sobre atalhos em testes/contratos** e disciplina para disparar o *2-Strike Reset*.

---

## Compatibilidade e Escopo

* **Ambientes Agênticos em IDE / CLI (Padrão *Ponteiro Único* via `AGENTS.md`):** OpenAI Codex e Antigravity (leem `AGENTS.md` nativamente, sem ponteiro extra), além de Claude Code, Cursor, GitHub Copilot / VS Code Agent, Windsurf, Gemini CLI, Cline e Roo Code.
* **Guardrails Mecânicos Prontos:** Presets aprofundados para **TypeScript**, **Node.js**, **Rust** e monorepos híbridos (TS + Rust), além de adaptação formal para projetos não-código (pesquisa, estratégia, escrita).
* **Zero Dependências nos Scripts:** Todos os auditores executáveis (`guardrails/*.mjs`) rodam em **Node.js `>= 18`** puro (ESM).

---

## Estrutura do Repositório

| Pasta / Arquivo | Papel na Matriz Global |
| :--- | :--- |
| `README.md` | Visão geral, problema resolvido, filosofia e início rápido *(este arquivo)*. |
| `mh-kit/README.md` | Manual operacional completo, árvore integral dos arquivos e tetos de contexto. |
| `mh-kit/VERSION` | Fonte única da versão atual da matriz (`SemVer`). |
| `mh-kit/skills/` | 3 skills portáveis (`mh-kit`, `mh-planejar`, `mh-executar-plano`) que orquestram adoção, planejamento e execução de planos na IDE/CLI. |
| `mh-kit/core/` | Motor comportamental universal (`AGENTS.md`) e ponteiros mínimos por IDE (`ide-pointers.md`). |
| `mh-kit/bootstrap/` | Orquestrador único (`00-operar-harness.md`), adoção unificada do Anel 1 (triagem → novo ou existente → consolidação) e promoção aos Anéis 2 e 3. |
| `mh-kit/templates/` | Moldes limpos e versionáveis para instanciar os artefatos de `.context/` em cada Anel (`anel-1/`, `anel-2/`, `anel-3/`). |
| `mh-kit/protocols/` | Os 9 Cartões Cognitivos atômicos que definem o comportamento exato dos comandos `mh:*` e dos freios automáticos. |
| `mh-kit/guardrails/` | Presets TS/Node/Rust, auditor de higiene de contexto, auditor de fronteiras (`check-boundaries.mjs`), suíte *Red-Teaming* e validador deste kit. |
| `mh-kit/checklists/` | Gatilhos de promoção de Anel, rotina de higiene contra *context rot* e guia de homologação. |

---

## Início Rápido

### 1. Homologue sua cópia do `mh-kit/`
Na raiz deste repositório (requer Node.js `>= 18`):

```bash
(cd mh-kit && node guardrails/verify-mh-kit.mjs)
```

O comando valida a presença de todos os arquivos, a paridade entre `core/AGENTS.md` e `protocols/`, ausência de vazamentos privados, sintaxe dos scripts e o `--self-test` do auditor de fronteiras (`exit 0`).

### 2. Registre as 3 Skills globais (uma única vez — recomendado)
Crie symlinks das pastas em `mh-kit/skills/` para o diretório global de skills da sua IDE/CLI. Os vínculos preservam o caminho real da matriz e mantêm todas as melhorias sincronizadas entre projetos (também compatível com `~/.claude/skills/` e `~/.cursor/skills/`):

```bash
# Antigravity
mkdir -p ~/.gemini/config/skills
ln -sfn /caminho/absoluto/para/mh-kit/skills/mh-kit ~/.gemini/config/skills/mh-kit
ln -sfn /caminho/absoluto/para/mh-kit/skills/mh-planejar ~/.gemini/config/skills/mh-planejar
ln -sfn /caminho/absoluto/para/mh-kit/skills/mh-executar-plano ~/.gemini/config/skills/mh-executar-plano

# OpenAI Codex (ou $CODEX_HOME/skills se sua instalação usar esse caminho; evite duplicar nos dois)
mkdir -p ~/.agents/skills
ln -sfn /caminho/absoluto/para/mh-kit/skills/mh-kit ~/.agents/skills/mh-kit
ln -sfn /caminho/absoluto/para/mh-kit/skills/mh-planejar ~/.agents/skills/mh-planejar
ln -sfn /caminho/absoluto/para/mh-kit/skills/mh-executar-plano ~/.agents/skills/mh-executar-plano
```

> **Permissão fora do workspace:** ao rodar `mh-kit` em outro projeto, é normal a ferramenta pedir permissão de leitura para acessar o diretório desta matriz. Já `mh-planejar` e `mh-executar-plano` leem apenas o `AGENTS.md` e o `.context/` do próprio projeto aberto.

### 3. Ative ou evolua em qualquer projeto (guiado pela IA)
1. Abra o repositório-alvo na sua IDE/CLI agêntica e peça ao agente: **"Ative o meta-harness aqui"** (usando a skill `mh-kit`) — ou aponte diretamente para `mh-kit/bootstrap/00-operar-harness.md`.
2. O agente faz a triagem somente-leitura (`01-ativar-anel-1.md`), escolhe automaticamente o **Ramo 2A** (projeto novo) ou **Ramo 2B** (projeto existente com código/docs) e para no **Checkpoint** único.
3. Responda apenas às decisões pontuais no chat (ou ajuste eventuais `TODO(decidir):` pré-preenchidos direto no arquivo indicado, como `.context/invariants.md`).
4. Após seu "OK", o agente grava os arquivos, protege o harness contra os formatadores locais e comprova `exit 0` no Árbitro Cego.

### 4. Opere no dia a dia
* **Antes de codar algo aberto:** `mh:descobrir <tema>` e, se for crítico, `mh:premortem`.
* **Para fatiar uma entrega multi-etapa (modo assistido):** acione a skill `mh-planejar` sobre o objetivo ou doc.
* **Para construir:** `mh:executar <próximo passo do state.md>` (1 fase) ou a skill `mh-executar-plano` (lote controlado de um plano aprovado).
* **Diante de um bug difícil:** `mh:diagnosticar <log bruto>`.
* **Antes de commitar algo sensível:** `mh:auditar` (em sessão limpa).
* **Quando a IA errar:** `mh:erro-regra` para blindar o repositório.
* **Ao encerrar o turno:** `mh:fechar` e `git commit`.

---

## Para Onde Ir Agora

* **[Como Usar no Dia a Dia (`COMO-USAR.md`)](COMO-USAR.md):** Guia passo a passo com frases prontas para o chat, ordem do fluxo, uso das 3 skills, comandos e cola rápida.
* **[Orquestrador Guiado (`mh-kit/bootstrap/00-operar-harness.md`)](mh-kit/bootstrap/00-operar-harness.md):** Ponto único de entrada para a IA instalar, migrar, promover ou podar o harness direto na IDE.
* **[Skills Portáveis (`mh-kit/skills/`)](mh-kit/skills/mh-kit/SKILL.md):** `mh-kit` (adoção/evolução), [`mh-planejar`](mh-kit/skills/mh-planejar/SKILL.md) e [`mh-executar-plano`](mh-kit/skills/mh-executar-plano/SKILL.md).
* **[Manual Operacional Completo (`mh-kit/README.md`)](mh-kit/README.md):** Referência completa dos 4 pilares, mapa integral de arquivos e orçamentos de tokens.
* **[Roteiro dos Primeiros 15 Minutos (`mh-kit/checklists/kit-homologation.md`)](mh-kit/checklists/kit-homologation.md):** Passo a passo prático de bootstrap e critérios de homologação.
* **[Quando Subir de Anel (`mh-kit/checklists/ring-promotion-triggers.md`)](mh-kit/checklists/ring-promotion-triggers.md):** Gatilhos objetivos para evoluir (ou simplificar) a governança do projeto.
* **[Rotina de Higiene (`mh-kit/checklists/context-hygiene-routine.md`)](mh-kit/checklists/context-hygiene-routine.md):** Como manter `.context/` enxuto e promover aprendizados de volta para o `mh-kit/`.
* **[Ecossistema e Comparações (`COMPARACOES.md`)](COMPARACOES.md):** Mapa de meta-harnesses, frameworks SDD e ferramentas próximas para futuras comparações.
* **[Perguntas Frequentes (`FAQ.md`)](FAQ.md):** Como planos são criados/ingeridos, onde ficam docs longos, tetos de tokens, MCP e operação prática em IDE.