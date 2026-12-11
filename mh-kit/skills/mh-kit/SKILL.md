---
name: mh-kit
description: >-
  Use this skill when the user asks to initialize, adopt, migrate, audit, prune,
  or promote a repository with Meta-Harness (mh-kit) — including unified triage
  and Ring 1 (MVH) setup for greenfield or existing repositories with docs/plans,
  Ring 2/3 promotion, or context-hygiene and boundary guardrails setup inside an IDE/CLI.
---

# Operar Meta-Harness (`mh-kit`)

Conduza todo o ciclo do Meta-Harness diretamente no disco do repositório-alvo, sem pedir para o humano copiar arquivos ou colar prompts da matriz.

## 1. Localizar a matriz (`<MH_KIT_DIR>`)

Tente localizar a raiz da matriz nesta ordem:
1. Dois níveis acima do caminho real (resolvendo symlinks) deste `SKILL.md` (`../../`).
2. `./mh-kit` no workspace atual (caso o usuário esteja no próprio repositório do `mh-kit`).
3. Caminho explícito informado pelo usuário.

Confirme que `<MH_KIT_DIR>/bootstrap/00-operar-harness.md` e `<MH_KIT_DIR>/core/AGENTS.md` existem. Se não encontrar ou não tiver permissão de leitura fora do workspace, **pare e peça ao usuário** o caminho local (ou liberação de leitura) da pasta `mh-kit/`.

## 2. Executar o fluxo guiado

- **Se o objetivo for operar um projeto-alvo (instalar, migrar, promover ou podar):**
  1. Leia `<MH_KIT_DIR>/bootstrap/00-operar-harness.md` e siga exatamente o roteamento, as regras de operação e o mapa de cópia direta.
  2. Aplique *progressive disclosure*: leia somente o roteiro de `bootstrap/`, os templates e os protocolos exigidos pela rota detectada — nunca carregue toda a matriz de uma vez.
  3. Mantenha a operação **somente leitura até o Checkpoint humano** antes de mover/arquivar docs existentes, alterar `AGENTS.md` prévio ou gravar regras finais.
  4. **Canal de interação:** faça perguntas pontuais/curtas no chat (máximo 5 por checkpoint, com recomendação). Quando precisar de curadoria estruturada (ex.: `.context/invariants.md`, `directory-topology.md`, `CONFIG` de `check-boundaries.mjs`), pré-preencha o arquivo alvo com `TODO(decidir): <lacuna>` e informe `arquivo:linha` para edição direta na IDE.
  5. Antes de encerrar, execute o gate de encerramento de `00-operar-harness.md` (Árbitro Cego, orçamento de tokens, exclusão em formatadores locais e ausência de arquivos internos da matriz no projeto-alvo).
  6. **Se o usuário pedir um comando operacional de um projeto já instalado** (ex.: `mh:descobrir`, `mh:executar`, `mh:auditar`, `mh:erro-regra`, `mh:fechar`, `mh:podar`), priorize sempre o `AGENTS.md` e o `.context/` locais do próprio projeto — não sobrescreva regras locais com a matriz.

- **Se o objetivo for alterar a própria matriz `mh-kit/`:**
  1. Preserve o foco em desenvolvimento de sistemas, a simplicidade e o agnosticismo (zero caminhos absolutos locais, segredos ou regras de projetos privados).
  2. Mantenha `guardrails/verify-mh-kit.mjs`, `README.md`, `mh-kit/README.md` e `checklists/kit-homologation.md` sincronizados se adicionar ou remover arquivos.
  3. Valide ao final executando `(cd mh-kit && node guardrails/verify-mh-kit.mjs)` e reporte a saída real.
