# Introspecção Local — <PROJETO>

> Opcional no Anel 3, por gargalo de navegação/consulta demonstrado. Documentar não instala CLI/MCP. Se navegação nativa resolve, omita o módulo e registre a razão. Documento local ≤ 1.200 tokens.

**Insumos:** árvore, INDEX, contratos/pauta, estado, fontes/fichas e acesso permitido. Registre tarefa lenta, frequência, consulta necessária e decisão de ambiente/interface. Material ausente/inacessível fica identificado; leitura de metadados não equivale à consulta da fonte. Não adicionar servidor ou dependência sem plano e autorização próprios.

## 1. Núcleo de Leitura e Interfaces Escolhidas

Um núcleo somente leitura, interfaces finas quando aprovadas. Exemplo técnico de organização, sem criar estes arquivos pelo molde:

```text
scripts/harness/introspect-core.mjs  # leitura determinística
scripts/harness/inspect-cli.mjs     # CLI harness:inspect
scripts/harness/mcp-stdio.mjs       # MCP harness:mcp
```

**Desenvolvimento de sistemas:** núcleo consulta componentes, contratos, entrypoints e gates reais. **Produção editorial:** consulta unidades, versões, pauta, registros de fontes/fichas e revisão; conteúdo retornado traz localização/proveniência e limite de acesso. Não declara fonte consultada ou argumento validado por listar arquivo.

Quatro invariantes: somente leitura, sem comandos arbitrários; caminho normalizado e confinado à raiz autorizada, rejeitando escape; offline/biblioteca padrão do ambiente escolhido; se MCP stdio, stdout contém só mensagens JSON-RPC, diagnóstico em stderr. Registre permissões de material restrito e pare diante de conflito de acesso.

## 2. Catálogo de Consultas

### Desenvolvimento de sistemas

Exemplo de quatro consultas a implementar somente por decisão posterior:

| Ferramenta / CLI | Parâmetro | Retorno e origem |
| :--- | :--- | :--- |
| inspect_topology / topology | path | Componente, TOPO, permissões e rotas do INDEX |
| inspect_contracts / contracts | module opcional | Contratos/schemas, entrypoints, testes existentes |
| validate_manifest / validate | manifestPath | valid, erros estruturais, metadados do arquivo |
| inspect_gates / gates | nenhum | Anel/estágio, comando declarado e última prova no estado |

Nomes/prefixos vêm da interface escolhida. Confira resultados contra arquivos reais, sem inventar módulos.

### Produção editorial

Defina nome/parâmetro/retorno no catálogo local conforme necessidade:
- **Unidade:** caminho/ID → propósito, versão e rotas, com origem na pauta/INDEX/texto.
- **Apoio/continuidade:** unidade/afirmação → fonte/passagem ou ficha/versão já registrada; ausência/limite de acesso explícitos.
- **Revisão:** unidade/versão → critérios, parecer, revisor, pendências e autorização registrada; não inferir revisão por haver texto.
- **Consistência estrutural:** registro → IDs/links/campos ausentes ou conflitantes; declarar que não verifica verdade/voz/argumento.

Cada retorno identifica artefato e versão consultados; não recupera fonte externa nem expõe material restrito fora da autorização. Consulta de apoio não substitui confronto semântico.

## 3. Contrato MCP — Somente se Escolhido

Exemplo de servidor stdio/JSON-RPC 2.0 com mensagens NDJSON. Antes de implementar, fixar versão do protocolo e compatibilidade do cliente no plano local.

1. initialize retorna protocolVersion, capabilities.tools e serverInfo com nome/versão.
2. notifications/initialized não recebe resposta; notificação sem id permanece sem resposta.
3. tools/list lista consultas realmente implementadas, description e inputSchema estrito com additionalProperties false.
4. tools/call valida argumentos, chama núcleo e retorna content com type text e JSON serializado; isError false no sucesso. Caminho/argumento inválido retorna isError true e erro determinístico, sem derrubar processo.

Ambos os contextos preservam limites de acesso e proveniência; catálogos editoriais não herdam schemas de módulo/import.

## 4. Integração e Configuração

**Desenvolvimento de sistemas:** manifesto/ambiente local escolhido fornece comandos e diretório. **Produção editorial:** só registrar comando/interface quando ferramenta/ambiente foram escolhidos e instalados; navegação nativa continua válida.

Exemplo técnico de scripts:
```json
{"scripts":{"harness:inspect":"node scripts/harness/inspect-cli.mjs","harness:mcp":"node scripts/harness/mcp-stdio.mjs"}}
```
Exemplo condicional de cliente MCP:
```json
{"mcpServers":{"<projeto>-harness":{"command":"node","args":["scripts/harness/mcp-stdio.mjs"]}}}
```
Confira configuração, caminhos e acesso; configuração planejada não é serviço ativo. Indexe apenas o guia instalado e mantenha rotas independentes do serviço opcional.

## 5. Gate e Manutenção

Antes de declarar ativo: consulta válida retorna origem/versão/campos esperados; caminho fora da raiz e material não autorizado são rejeitados; ausência é explícita; zero escrita/rede/dependência indevida. Se MCP escolhido, provar initialize/list/call e stdout limpo. Sistemas compara topologia/contrato/gate com disco; editorial compara unidade/fonte/ficha/parecer com registros, sem afirmar validação de conteúdo. Registre comandos ou inspeções reais, resultado e pendências; mudança de estrutura/acesso atualiza catálogo, provas, INDEX e estado.
