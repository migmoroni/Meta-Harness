# Ponteiros Mínimos por IDE / CLI e Adaptação para Chat Web

Para evitar duplicação e deriva de regras entre ferramentas diferentes, toda a constituição operacional vive em **`AGENTS.md`** na raiz do projeto.

Os arquivos específicos de cada IDE/CLI contêm **apenas um ponteiro curto** apontando para `AGENTS.md`. Copie apenas o(s) bloco(s) correspondente(s) às ferramentas usadas no seu projeto.

---

## 1. Claude Code (`CLAUDE.md` na raiz)

```markdown
# CLAUDE.md

Antes de qualquer ação neste repositório, leia e obedeça integralmente o arquivo `AGENTS.md` na raiz do projeto e execute sua Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir).

Todas as regras de Modo, Altitude, Árbitro Cego, Imutabilidade Assimétrica, *2-Strike Reset* e comandos `/...` definidos em `AGENTS.md` são mandatórios.
```

---

## 2. Cursor — Regra Moderna (`.cursor/rules/mh-core.mdc`)

Recomendado para versões recentes do Cursor (carregamento garantido em todos os chats e Composer):

```markdown
---
description: "Constituição Operacional Meta-Harness v2 (Boot obrigatório via AGENTS.md)"
globs:
alwaysApply: true
---

Leia e obedeça integralmente `AGENTS.md` na raiz deste repositório antes de planejar, responder ou editar qualquer arquivo.
Execute obrigatoriamente a Rotina de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` quando presente) e despache todos os comandos `/...` conforme a tabela de `AGENTS.md`.
```

### Cursor — Fallback Legado (`.cursorrules` na raiz)

Use caso sua versão ou ambiente ainda leia `.cursorrules`:

```markdown
Leia e obedeça integralmente `AGENTS.md` na raiz deste repositório antes de qualquer análise ou edição.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir) e aplique todas as leis de sessão e comandos `/...` definidos em `AGENTS.md`.
```

---

## 3. GitHub Copilot / VS Code Agent (`.github/copilot-instructions.md`)

```markdown
# Instruções do Repositório (Meta-Harness v2)

Leia `AGENTS.md` integralmente. Execute seu Boot: `.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` quando existir.
Respeite Modo, Altitude, Árbitro Cego, Imutabilidade Assimétrica e 2-Strike Reset. Despache os onze comandos `/...` pela tabela do núcleo, lendo o cartão de `.context/protocols/` quando instalado. Registre resultado real do aceite.
```

---

## 4. Windsurf (`.windsurfrules` na raiz)

```markdown
Antes de propor mudanças ou editar arquivos neste repositório, leia e obedeça integralmente `AGENTS.md` na raiz do projeto.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir) e siga todos os guardrails e comandos `/...` descritos em `AGENTS.md`.
```

---

## 5. Gemini CLI / Ferramentas Google (`GEMINI.md` na raiz)

```markdown
# GEMINI.md

Siga integralmente a constituição operacional definida em `AGENTS.md` na raiz deste repositório.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` se existir) antes de qualquer planejamento ou escrita, respeite os guardrails de sessão e despache os comandos `/...` via `.context/protocols/`.
```

---

## 6. Cline / Roo Code (`.clinerules` na raiz ou `.roo/rules/mh-core.md`)

```markdown
Leia e obedeça integralmente `AGENTS.md` na raiz do projeto antes de qualquer passo.
Execute a Rotina Obrigatória de Boot (`.context/invariants.md`, `.context/state.md` e `.context/INDEX.md` quando existir), respeite a Imutabilidade Assimétrica e nunca declare conclusão sem critérios, evidências e revisão exigidos no Árbitro Cego.
```

---

## 7. Adaptação para Chat Web (Gemini / Claude / ChatGPT)

Quando precisar trabalhar em um projeto pelo Chat Web (fora de uma IDE agêntica):

1. **Instruções Fixas do Projeto / Gem:** Cole o conteúdo integral de `AGENTS.md` + `.context/invariants.md`.
2. **Abertura de Cada Novo Chat:** Cole apenas `.context/state.md` (e, se for um turno de descoberta/auditoria específico, cole o arquivo correspondente de `.context/protocols/`).
3. **Árbitro Cego Local:** forneça texto/versão, pauta, fontes e critérios ao revisor em sessão limpa. Se houver comando adotado, execute e traga o log bruto. Registre critérios pendentes; não invente terminal ou parecer.

### Atalho de 1 Comando para Copiar o Pacote de Boot (Zero "Trabalho de Carteiro")

As opções abaixo servem somente a ambientes que já usam terminal. Em editor ou chat web, forneça os mesmos arquivos pelo meio escolhido.

**Linux / macOS (Bash/Zsh):**
```bash
# Copia invariants.md + state.md formatados para a área de transferência
{ echo "# INVARIANTS"; cat .context/invariants.md; echo -e "\n---\n# STATE"; cat .context/state.md; } | (pbcopy 2>/dev/null || xclip -selection clipboard 2>/dev/null || wl-copy)
```

**Windows (PowerShell):**
```powershell
# Copia invariants.md + state.md formatados para a área de transferência
@("# INVARIANTS", (Get-Content .context/invariants.md -Raw), "`n---`n# STATE", (Get-Content .context/state.md -Raw)) -join "`n" | Set-Clipboard
```
