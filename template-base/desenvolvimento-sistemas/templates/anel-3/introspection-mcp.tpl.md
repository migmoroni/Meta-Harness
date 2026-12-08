# Especificação de Introspecção Local para Agentes (CLI & MCP `stdio`) — <NOME DO PROJETO>

> **Ativação:** somente no Anel 3, após comprovar gargalo de navegação, topologia ou compatibilidade entre módulos. Não ative por tamanho presumido.

---

Exemplo opcional: confirme ferramentas e versão do protocolo no cliente. Adoção exige contrato e gate próprios; o molde não instala comandos.

## 1. Arquitetura: Um Núcleo de Leitura, Duas Interfaces

Uma única lógica de leitura serve às interfaces CLI e MCP:

```text
scripts/harness/
├── introspect-core.mjs      # Núcleo determinístico (Node puro, zero deps externas, read-only)
├── inspect-cli.mjs          # Interface CLI para terminal e agentes shell (`harness:inspect`)
└── mcp-stdio.mjs            # Interface MCP via JSON-RPC 2.0 sobre stdin/stdout (`harness:mcp`)
```

### Invariantes de Segurança da Camada de Introspecção
1. **Estritamente Somente Leitura (*Read-Only*):** Proibido escrever/apagar arquivos ou executar shell arbitrário.
2. **Confinamento ao Repositório (*Path Sandboxing*):** Normalize caminhos e rejeite escapes da raiz, inclusive por links simbólicos.
3. **Zero Rede e Zero Dependências Pesadas:** Opere offline sobre arquivos locais com a biblioteca padrão escolhida.
4. **Higiene de `stdout` (Regra Crítica do MCP):** Em MCP, `stdout` contém apenas JSON-RPC; diagnósticos vão para `stderr`.

---

## 2. Catálogo Canônico de Ferramentas / Subcomandos

Antes de criar ou integrar módulos, consulte estas quatro operações:

| Ferramenta MCP | Subcomando CLI Equivalente | Parâmetros | Resposta JSON Determinística |
| :--- | :--- | :--- | :--- |
| `<prefixo>_inspect_topology` | `harness:inspect topology <caminho>` | `path: string` | Camada correspondente em `directory-topology.md`, documentos obrigatórios de Tier 1/2 segundo `INDEX.md`, lista de imports permitidos e proibidos (`TOPO-XX`). |
| `<prefixo>_inspect_contracts` | `harness:inspect contracts [modulo]` | `module?: string` | Lista de módulos/domínios, arquivos de contrato/schema existentes, entrypoints públicos e localização das suítes de teste de contrato. |
| `<prefixo>_validate_manifest` | `harness:inspect validate <arquivo>` | `manifestPath: string` | Resultado binário (`valid: boolean`), lista objetiva de erros estruturais e metadados extraídos do manifesto/configuração alvo. |
| `<prefixo>_inspect_gates` | `harness:inspect gates` | *(nenhum)* | Anel MH ativo, estágio atual (`state.md`), comando oficial do Árbitro Cego e resumo da última auditoria de higiene de contexto. |

<!-- Acrescente ferramentas somente por necessidade observada. -->

---

## 3. Contrato Mínimo do Servidor MCP (`stdio` / JSON-RPC 2.0)

O adaptador MCP usa JSON-RPC delimitado por linha em `stdin/stdout`; valide a compatibilidade com o cliente escolhido:

1. **`initialize`:** Retorna `protocolVersion`, `capabilities: { tools: {} }` e `serverInfo: { name: "<projeto>-harness", version: "1.0.0" }`.
2. **`notifications/initialized`:** Reconhece silenciosamente (notificação sem `id` não gera resposta).
3. **`tools/list`:** Retorna o catálogo das 4 ferramentas acima com `name`, `description` concisa e `inputSchema` (JSON Schema estrito com `additionalProperties: false`).
4. **`tools/call`:** Valida argumentos, invoca a função correspondente em `introspect-core.mjs` e retorna:
   ```json
   {
     "content": [
       { "type": "text", "text": "<JSON determinístico serializado>" }
     ],
     "isError": false
   }
   ```
   Caminho ou argumento inválido retorna `isError: true` e código estável, sem encerrar o processo.

---

## 4. Integração no Repositório e nas IDEs Agênticas

### Scripts no Manifesto Raiz (ex.: `package.json` ou `Makefile`)
```json
{
  "scripts": {
    "harness:inspect": "node scripts/harness/inspect-cli.mjs",
    "harness:mcp": "node scripts/harness/mcp-stdio.mjs"
  }
}
```

### Registro em Clientes MCP (Claude Code, Cursor, Windsurf, Cline)
Adicione à configuração MCP local da IDE (ex.: `.mcp.json` ou `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "<projeto>-harness": {
      "command": "node",
      "args": ["scripts/harness/mcp-stdio.mjs"]
    }
  }
}
```

---

## 5. Gate de Aceite da Camada de Introspecção

Antes de registrar esta camada como ativa em `.context/state.md`:

- [ ] `harness:inspect topology <caminho-real>` retorna JSON válido com a camada e os guias exatos do `.context/INDEX.md`.
- [ ] Tentativa de path traversal (`harness:inspect topology ../../etc/passwd`) é rejeitada com erro determinístico.
- [ ] `mcp-stdio.mjs` responde corretamente a `initialize`, `tools/list` e `tools/call` sem poluir `stdout` com logs.
- [ ] Zero dependências externas adicionadas e zero operações de escrita em disco.
