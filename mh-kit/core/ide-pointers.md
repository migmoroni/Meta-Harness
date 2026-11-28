# Ponteiros para ferramentas de IA

Use somente o arquivo de instruções reconhecido pela ferramenta em uso. Confira o mecanismo vigente da ferramenta antes de instalar o ponteiro. A regra compartilhada fica em `AGENTS.md`; copie um bloco curto e ajuste o caminho se a ferramenta exigir.

## Exemplos de ponteiro

**`CLAUDE.md`**

```markdown
Leia `AGENTS.md` na raiz deste repositório e as instruções locais aplicáveis antes de agir.
```

**`.cursor/rules/mh-core.mdc`** ou **`.cursorrules`**

```markdown
Leia `AGENTS.md` na raiz deste repositório e as instruções locais aplicáveis antes de agir.
```

**`.github/copilot-instructions.md`**

```markdown
Leia `AGENTS.md` na raiz deste repositório e as instruções locais aplicáveis antes de agir.
```

**`.windsurfrules`**

```markdown
Leia `AGENTS.md` na raiz deste repositório e as instruções locais aplicáveis antes de agir.
```

**`GEMINI.md`**

```markdown
Leia `AGENTS.md` na raiz deste repositório e as instruções locais aplicáveis antes de agir.
```

**`.clinerules`** ou **`.roo/rules/mh-core.md`**

```markdown
Leia `AGENTS.md` na raiz deste repositório e as instruções locais aplicáveis antes de agir.
```

Se o projeto já usa um arquivo de instruções da ferramenta, integre a referência nele sem apagar regras existentes. Não replique neste ponteiro os detalhes de `.context/`, verificadores ou protocolos: eles mudam na instância local.

## Chat sem acesso ao repositório

Forneça ao agente o conteúdo de `AGENTS.md` e o contexto relevante à tarefa. Quando ele não puder executar verificações, execute-as no ambiente do projeto e compartilhe o resultado literal. Identifique explicitamente o que ainda não foi verificado.
