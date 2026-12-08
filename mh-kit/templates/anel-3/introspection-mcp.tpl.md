# Guia — Consulta local opcional

Avalie primeiro se navegar os arquivos tornou-se gargalo. Este molde especifica uma integração a implementar e homologar no cliente; não contém um servidor pronto nem exige ferramenta nova.

## Quando e como aplicar

Opcional no Anel 3; depende de escolha explícita e validação de permissões, saídas e protocolo utilizado.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-3/introspection-mcp.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-3/introspection-mcp.tpl.md) para preencher `.context/guides/introspection-mcp.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Especificação de Introspecção Local para Agentes (CLI & MCP `stdio`) — <NOME DO PROJETO>

> **Gatilho de Ativação (*Pull, not Push*):** **NÃO** implemente esta camada em projetos pequenos. Ative-a apenas no **Anel 3** quando o repositório tiver muitos módulos/pacotes ou múltiplas linguagens e o custo de navegar arquivos, explicar topologia ou verificar compatibilidade entre pacotes virar um gargalo real para a IA.

---

**Decisão de instalação:** medir gargalo/frequência na navegação de componentes/contratos ou unidades/fontes/versões; obter árvore, INDEX, estado, acesso e decisão de ambiente/interface. Este molde é especificação, não instalação. Se navegação nativa basta, omita com razão. Ferramenta nova exige plano/autorização próprios.

## 1. Arquitetura: Um Núcleo de Leitura, Duas Interfaces

Para evitar duplicação de lógica e manter zero atrito de manutenção, toda a lógica de inspeção vive em um único módulo puro (somente leitura) consumido por duas entradas finas:

```text
scripts/harness/
├── introspect-core.mjs      # Núcleo determinístico (Node puro, zero deps externas, read-only)
├── inspect-cli.mjs          # Interface CLI para terminal e agentes shell (`harness:inspect`)
└── mcp-stdio.mjs            # Interface MCP via JSON-RPC 2.0 sobre stdin/stdout (`harness:mcp`)
```

**Produção editorial — núcleo:** consultar unidades, versões, pauta, fontes/fichas e pareceres existentes, retornando localização/proveniência/limite de acesso. Listar arquivo ou metadado não significa consultar fonte nem validar argumento. O diagrama técnico acima é exemplo condicionado ao ambiente/interface escolhido.

### Invariantes de Segurança da Camada de Introspecção
1. **Estritamente Somente Leitura (*Read-Only*):** Nenhuma ferramenta de introspecção pode criar, editar ou apagar arquivos, nem executar comandos arbitrários de shell.
2. **Confinamento ao Repositório (*Path Sandboxing*):** Todo caminho recebido como parâmetro deve ser normalizado (`path.resolve`) e rejeitado caso escape da raiz do repositório (`..`).
3. **Zero Rede e Zero Dependências Pesadas:** Opera 100% offline sobre os arquivos locais usando apenas a biblioteca padrão do runtime (Node.js ESM ou equivalente da stack).
4. **Higiene de `stdout` (Regra Crítica do MCP):** No modo `mcp-stdio.mjs`, **apenas** mensagens JSON-RPC válidas podem ser gravadas em `process.stdout`. Qualquer log de diagnóstico deve ir exclusivamente para `process.stderr`.

---

Em ambos os contextos, preservar permissão de material restrito; ausência/acesso insuficiente ficam explícitos. Conflito de acesso exige parada.

## 2. Catálogo Canônico de Ferramentas / Subcomandos

**Desenvolvimento de sistemas, quando a ferramenta estiver instalada:** antes de criar arquivos/imports ou integrar módulos, o agente consulta o estado real do repositório através destas 4 operações determinísticas:

| Ferramenta MCP | Subcomando CLI Equivalente | Parâmetros | Resposta JSON Determinística |
| :--- | :--- | :--- | :--- |
| `<prefixo>_inspect_topology` | `harness:inspect topology <caminho>` | `path: string` | Camada correspondente em `directory-topology.md`, documentos obrigatórios de Tier 1/2 segundo `INDEX.md`, lista de imports permitidos e proibidos (`TOPO-XX`). |
| `<prefixo>_inspect_contracts` | `harness:inspect contracts [modulo]` | `module?: string` | Lista de módulos/domínios, arquivos de contrato/schema existentes, entrypoints públicos e localização das suítes de teste de contrato. |
| `<prefixo>_validate_manifest` | `harness:inspect validate <arquivo>` | `manifestPath: string` | Resultado binário (`valid: boolean`), lista objetiva de erros estruturais e metadados extraídos do manifesto/configuração alvo. |
| `<prefixo>_inspect_gates` | `harness:inspect gates` | *(nenhum)* | Anel MH ativo, estágio atual (`state.md`), comando oficial do Árbitro Cego e resumo da última auditoria de higiene de contexto. |

<!-- Adicione ferramentas específicas de domínio (ex.: inspect_capabilities para projetos multi-SO/multi-host) somente quando necessário. -->

---

**Produção editorial — catálogo:** defina consultas locais por necessidade: unidade (ID/caminho → propósito, versão, rotas); apoio/continuidade (afirmação/unidade → fonte/passagem ou ficha/versão); revisão (unidade/versão → critério, parecer, revisor, pendência/autorização); consistência estrutural (registro → IDs/links/campos ausentes). Cada retorno cita artefato/versão e limita acesso. Não buscar fonte externa, inventar consulta ou equiparar validação estrutural a verdade/voz/argumento.

## 3. Contrato Mínimo do Servidor MCP (`stdio` / JSON-RPC 2.0)

Este contrato só se aplica se MCP foi escolhido e houver plano próprio de implementação; fixe versão e compatibilidade do cliente antes de implementar. Catálogo/editorial precisa de schemas próprios, não herdados de imports/módulos. No exemplo técnico, para rodar sem SDKs pesados, `scripts/harness/mcp-stdio.mjs` implementa o subconjunto mínimo do **Model Context Protocol** lendo mensagens delimitadas por quebra de linha (`NDJSON`) em `stdin` e respondendo em `stdout`:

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
   Em caso de caminho inválido ou erro de validação, retorna `isError: true` com código de erro determinístico (nunca derruba o processo com exceção não tratada).

---

## 4. Integração no Repositório e nas IDEs Agênticas

**Integração por contexto:** sistemas usa manifesto/ambiente escolhido; editorial só registra ferramenta/ambiente realmente adotados. Navegação nativa é válida. Configuração planejada não significa serviço ativo; confira caminhos/acesso e mantenha rotas autônomas sem depender do opcional.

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
**Gate editorial:** comparar unidade/fonte/ficha/parecer com registros reais, provar origem/versão e ausência/acesso negado, sem afirmar revisão semântica. Em ambos os contextos, registrar comando/inspeção real e alcance; alteração de estrutura/acesso atualiza catálogo, testes, INDEX e estado. Zero escrita/rede e limites de raiz/permissão continuam obrigatórios; stdout limpo somente quando MCP escolhido.
