# Ponteiros Mínimos por IDE / CLI

Para evitar duplicação e deriva de regras entre ferramentas diferentes, toda a constituição operacional vive em **`AGENTS.md`** na raiz do projeto.

Os arquivos específicos de cada IDE/CLI contêm **apenas um ponteiro curto** apontando para `AGENTS.md`. O agente deve gravar apenas o(s) bloco(s) correspondente(s) às ferramentas usadas no projeto.

> **Suporte nativo (sem ponteiro extra):** **OpenAI Codex** e **Antigravity** leem `AGENTS.md` diretamente na raiz do repositório. Se o projeto usar apenas ferramentas com suporte nativo, **nenhum arquivo-ponteiro adicional** precisa ser criado.

---

## 1. Claude Code (`CLAUDE.md` na raiz)

```markdown
# CLAUDE.md

Antes de qualquer ação neste repositório, leia e obedeça integralmente o arquivo `AGENTS.md` na raiz do projeto e execute sua Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir).

Todas as regras de Modo, Altitude, Árbitro Cego, Imutabilidade Assimétrica, *2-Strike Reset* e comandos `mh:*` definidos em `AGENTS.md` são mandatórios.
```

---

## 2. Cursor — Regra Moderna (`.cursor/rules/mh-core.mdc`)

Recomendado para versões recentes do Cursor (carregamento garantido em todos os chats e Composer):

```markdown
---
description: "Constituição Operacional Meta-Harness (Boot obrigatório via AGENTS.md)"
globs:
alwaysApply: true
---

Leia e obedeça integralmente `AGENTS.md` na raiz deste repositório antes de planejar, responder ou editar qualquer arquivo.
Execute obrigatoriamente a Rotina de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` quando presente) e despache todos os comandos `mh:*` conforme a tabela de `AGENTS.md`.
```

### Cursor — Fallback Legado (`.cursorrules` na raiz)

Use caso sua versão ou ambiente ainda leia `.cursorrules`:

```markdown
Leia e obedeça integralmente `AGENTS.md` na raiz deste repositório antes de qualquer análise ou edição.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir) e aplique todas as leis de sessão e comandos `mh:*` definidos em `AGENTS.md`.
```

---

## 3. GitHub Copilot / VS Code Agent (`.github/copilot-instructions.md`)

```markdown
# Instruções do Repositório (Meta-Harness)

Siga rigorosamente o protocolo operacional definido em `AGENTS.md` na raiz deste repositório.

- Execute sempre a Rotina Obrigatória de Boot lendo `.context/invariants.md`, `.context/state.md` e, se existir, `.context/INDEX.md`.
- Respeite o Modo (Descoberta vs. Execução), a Imutabilidade Assimétrica, o *2-Strike Reset* e valide toda entrega de código com o comando do Árbitro Cego no terminal.
- Reconheça e execute todos os comandos `mh:descobrir`, `mh:premortem`, `mh:diagnosticar`, `mh:executar`, `mh:auditar`, `mh:erro-regra`, `mh:fechar`, `mh:podar`, `mh:extrair`, `mh:sintetizar` e `mh:dialetica` consultando `.context/protocols/` quando presente.
```

---

## 4. Windsurf (`.windsurfrules` na raiz)

```markdown
Antes de propor mudanças ou editar arquivos neste repositório, leia e obedeça integralmente `AGENTS.md` na raiz do projeto.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir) e siga todos os guardrails e comandos `mh:*` descritos em `AGENTS.md`.
```

---

## 5. Gemini CLI / Ferramentas Google (`GEMINI.md` na raiz)

```markdown
# GEMINI.md

Siga integralmente a constituição operacional definida em `AGENTS.md` na raiz deste repositório.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir) antes de qualquer planejamento ou escrita, respeite os guardrails de sessão e despache os comandos `mh:*` via `.context/protocols/`.
```

---

## 6. Cline / Roo Code (`.clinerules` na raiz ou `.roo/rules/mh-core.md`)

```markdown
Leia e obedeça integralmente `AGENTS.md` na raiz do projeto antes de qualquer passo.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` quando existir), respeite a Imutabilidade Assimétrica e nunca declare conclusão sem saída `0` do comando do Árbitro Cego no terminal.
```