# Guia dos ponteiros de ferramenta

O ponteiro manda consultar uma fonte única: o AGENTS local. Escolha apenas a ferramenta usada; a lista de exemplos não exige instalar todas. Consulte os [trechos copiáveis de sistemas](../../template-base/desenvolvimento-sistemas/core/ide-pointers.md) ou [trechos copiáveis editorial](../../template-base/producao-editorial/core/ide-pointers.md), preserve instruções já existentes e ajuste o caminho conforme o cliente.

Verifique que o ponteiro resolve AGENTS e não replica a constituição. Na troca de ferramenta, mantenha as mesmas regras locais e calibre a leitura em sessão limpa. O fluxo de Chat Web abaixo continua disponível quando não houver acesso ao disco.

## Referência de configuração

# Ponteiros Mínimos por IDE / CLI e Adaptação para Chat Web

Para evitar duplicação e deriva de regras entre ferramentas diferentes, toda a constituição operacional vive em **`AGENTS.md`** na raiz do projeto.

Os arquivos específicos de cada IDE/CLI contêm **apenas um ponteiro curto** apontando para `AGENTS.md`. Copie apenas o(s) bloco(s) correspondente(s) às ferramentas usadas no seu projeto.

---

## 1. Claude Code (`CLAUDE.md` na raiz)

```markdown
# CLAUDE.md

Antes de planejar ou editar, leia `AGENTS.md` na raiz e execute seu boot, incluindo invariantes, estado, perfil escolhido e documentos condicionais instalados.
Siga modos, altitudes, imutabilidade, duas falhas, rotas e formatos do núcleo. Verifique a entrega pelo aceite local: comandos/provas em sistemas; critérios, fontes/continuidade e revisão da versão em editorial. Evidência ausente fica pendente.
```

---

## 2. Cursor — Regra Moderna (`.cursor/rules/mh-core.mdc`)

Use no ambiente que reconhece regras `.mdc`; confira o carregamento do ponteiro na ferramenta escolhida:

```markdown
---
description: "Constituição Operacional Meta-Harness v2 (Boot obrigatório via AGENTS.md)"
globs:
alwaysApply: true
---

Antes de planejar ou editar, leia `AGENTS.md` na raiz e execute seu boot, incluindo invariantes, estado, perfil escolhido e documentos condicionais instalados.
Siga modos, altitudes, imutabilidade, duas falhas, rotas e formatos do núcleo. Verifique a entrega pelo aceite local: comandos/provas em sistemas; critérios, fontes/continuidade e revisão da versão em editorial. Evidência ausente fica pendente.
```

### Cursor — Fallback Legado (`.cursorrules` na raiz)

Use caso sua versão ou ambiente ainda leia `.cursorrules`:

```markdown
Antes de planejar ou editar, leia `AGENTS.md` na raiz e execute seu boot, incluindo invariantes, estado, perfil escolhido e documentos condicionais instalados.
Siga modos, altitudes, imutabilidade, duas falhas, rotas e formatos do núcleo. Verifique a entrega pelo aceite local: comandos/provas em sistemas; critérios, fontes/continuidade e revisão da versão em editorial. Evidência ausente fica pendente.
```

---

## 3. GitHub Copilot / VS Code Agent (`.github/copilot-instructions.md`)

```markdown
# Instruções do Repositório (Meta-Harness v2)

Antes de planejar ou editar, leia `AGENTS.md` na raiz e execute seu boot, incluindo invariantes, estado, perfil escolhido e documentos condicionais instalados.
Siga modos, altitudes, imutabilidade, duas falhas, rotas e formatos do núcleo. Verifique a entrega pelo aceite local: comandos/provas em sistemas; critérios, fontes/continuidade e revisão da versão em editorial. Evidência ausente fica pendente.
```

---

## 4. Windsurf (`.windsurfrules` na raiz)

```markdown
Antes de planejar ou editar, leia `AGENTS.md` na raiz e execute seu boot, incluindo invariantes, estado, perfil escolhido e documentos condicionais instalados.
Siga modos, altitudes, imutabilidade, duas falhas, rotas e formatos do núcleo. Verifique a entrega pelo aceite local: comandos/provas em sistemas; critérios, fontes/continuidade e revisão da versão em editorial. Evidência ausente fica pendente.
```

---

## 5. Gemini CLI / Ferramentas Google (`GEMINI.md` na raiz)

```markdown
# GEMINI.md

Antes de planejar ou editar, leia `AGENTS.md` na raiz e execute seu boot, incluindo invariantes, estado, perfil escolhido e documentos condicionais instalados.
Siga modos, altitudes, imutabilidade, duas falhas, rotas e formatos do núcleo. Verifique a entrega pelo aceite local: comandos/provas em sistemas; critérios, fontes/continuidade e revisão da versão em editorial. Evidência ausente fica pendente.
```

---

## 6. Cline / Roo Code (`.clinerules` na raiz ou `.roo/rules/mh-core.md`)

```markdown
Antes de planejar ou editar, leia `AGENTS.md` na raiz e execute seu boot, incluindo invariantes, estado, perfil escolhido e documentos condicionais instalados.
Siga modos, altitudes, imutabilidade, duas falhas, rotas e formatos do núcleo. Verifique a entrega pelo aceite local: comandos/provas em sistemas; critérios, fontes/continuidade e revisão da versão em editorial. Evidência ausente fica pendente.
```

---

## 7. Adaptação para Chat Web (Gemini / Claude / ChatGPT)

Quando precisar trabalhar em um projeto pelo Chat Web (fora de uma IDE agêntica):

1. **Pacote versionado de boot:** forneça AGENTS, invariantes, estado, perfil escolhido e topologia/AP/INDEX quando instalados; só depois os cartões/Skills da tarefa. Não enviar todo material irrelevante.
2. **Material da tarefa:** sistemas fornece contrato, trecho e log reais; editorial fornece pauta, unidade/versão, fonte/passagem ou ficha e critério. Declare o que não foi consultado; falta material exige decisão/acesso antes de concluir.
3. **Prova local:** se há runner, execute no ambiente escolhido e envie comando/diretório/saída e log bruto pertinente. Em editorial sem runner, forneça confronto localizado e revisão exigida com revisor/versão/resultado; se não ocorreu, mantenha pendente. Chat não simula acesso, teste ou independência.
4. **Retomada:** salvar decisões/estado no cliente e conferir arquivos/versões antes de novo chat. Aprovação de texto não autoriza publicação.

### Atalho opcional para reunir o boot

Defina o caminho do perfil instalado nos invariantes e reúna o pacote. Confira o conteúdo antes de enviar, inclusive permissões das fontes. Exemplos de coleta, sem dependência obrigatória de clipboard:

**Bash/Zsh:**
```bash
MH_PERFIL_CAMINHO='.context/guides/<perfil-escolhido>.md'
for MH_ARQUIVO in AGENTS.md .context/invariants.md .context/state.md "$MH_PERFIL_CAMINHO" .context/directory-topology.md .context/anti-patterns.md .context/INDEX.md; do
  if [ -f "$MH_ARQUIVO" ]; then
    printf '\n# %s\n' "$MH_ARQUIVO"
    cat "$MH_ARQUIVO"
  fi
done
```

**PowerShell:**
```powershell
$mhPerfilCaminho = '.context/guides/<perfil-escolhido>.md'
@('AGENTS.md', '.context/invariants.md', '.context/state.md', $mhPerfilCaminho, '.context/directory-topology.md', '.context/anti-patterns.md', '.context/INDEX.md') | ForEach-Object {
  if (Test-Path $_) { "# $_"; Get-Content $_ -Raw }
}
```

Ausência de AGENTS, invariantes, estado ou perfil é erro de configuração; confira antes de usar a saída. Documentos condicionais só entram quando instalados. Acrescente o cartão e material da tarefa conforme o núcleo.
