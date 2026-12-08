# Introspecção Editorial — Catálogo Local e Interfaces Opcionais

Ative no Anel 3 somente se localizar unidades, fontes e revisões virou gargalo comprovado. A obra funciona com arquivos e revisão manual. CLI/MCP são opções de implementação sujeitas a decisão, contrato, ferramentas autorizadas e versão compatível; nenhum servidor é instalado por este molde.

## 1. Núcleo de Consulta e Segurança

Um único núcleo de leitura produz respostas para catálogo, CLI ou MCP escolhidos. Exemplo de responsabilidades:

```text
<consulta-local>/     # leitura de índices, pautas e registros
<interface-cli>/     # solicita a mesma consulta por terminal, se adotado
<interface-mcp>/     # expõe consultas por protocolo, se adotado
```

- **Somente Leitura:** não escrever/apagar materiais nem executar comandos arbitrários.
- **confinamento:** normalize caminhos e rejeite escape da raiz, inclusive por links simbólicos.
- **Sem rede implícita:** consulta local não busca fonte externa nem alega tê-la lido.
- **Material restrito:** respeite permissões e limite resposta ao escopo autorizado.
- **MCP stdio:** somente mensagens do protocolo em stdout; diagnóstico em stderr. Runtime e biblioteca vêm da decisão do cliente.

## 2. Quatro Consultas

Defina entradas e saídas antes da implementação. Retorne localizações e pendências, não aprovação de conteúdo.

| Operação | Entrada | Saída determinística |
| :--- | :--- | :--- |
| inspect_units | <caminho/unidade> | Papel, pauta, versão e rotas de guias segundo topologia/INDEX |
| inspect_sources | <unidade/afirmação> | Fontes/fichas declaradas, localizações, versão e lacunas; não atesta sustentação |
| inspect_reviews | <unidade/versão> | Critérios, parecer registrado e pendências; distingue revisão ausente |
| inspect_gates | <escopo> | Anel, estágio, critérios, comandos adotados e última prova registrada |

Exemplo de contrato:

```json
{
  "unidade": "<caminho>",
  "versao": "<identificador>",
  "referencias": [{"origem": "<arquivo>", "localizacao": "<seção>"}],
  "pendencias": ["<critério ainda não conferido>"]
}
```

Caminho ou argumento inválido produz erro estável. Resposta vazia não significa aprovação. Não extraia verdade factual por existência de referência.

## 3. Interface MCP, Quando Escolhida

Valide compatibilidade com a versão escolhida do protocolo antes de implementar. Contrato mínimo da interface stdio:

1. `initialize`: versão, capacidades de ferramentas e identificação do servidor.
2. `notifications/initialized`: notificação sem resposta.
3. `tools/list`: quatro operações, descrições e schemas estritos de entrada, sem campos extras.
4. `tools/call`: validar parâmetros, consultar núcleo e responder conteúdo estruturado ou texto JSON; erros previsíveis indicam falha sem encerrar o processo.

Registre configuração local: <cliente | comando executável real | argumentos | raiz permitida | operações autorizadas>. Não forneça comando fictício; não instale biblioteca ou conecte serviço sem decisão.

## 4. Integração e Uso

- CLI, se adotada: <comando real, operação, parâmetros e diretório>.
- MCP, se adotado: <configuração local e contrato de mensagens>.
- Sem automação: <índice/registro e passos para localizar os mesmos dados>.
- Atualização: <responsável pelos índices; como invalidar informação de versão anterior>.

Antes de redigir, consulte apenas unidade e fontes pertinentes. Fonte ausente volta à pesquisa/decisão; a ferramenta não autoriza inventá-la.

## 5. Gate de Ativação

- [ ] Unidade real retorna pauta e rotas corretas.
- [ ] Fonte ausente e revisão pendente aparecem como lacunas.
- [ ] Versão antiga não aprova texto novo.
- [ ] Escape de caminho e acesso não autorizado são rejeitados.
- [ ] Consultas não alteram arquivos nem acessam rede.
- [ ] Interfaces adotadas produzem o mesmo resultado do núcleo.
- [ ] MCP, se adotado, responde às operações sem logs em stdout.
- [ ] Evidência de cada caso e controle válido registrada.

Só marque ativo após o gate pertinente. Um catálogo semântico continua exigindo revisão humana/agente conforme o árbitro.
