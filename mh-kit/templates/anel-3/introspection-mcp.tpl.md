# Introspecção local opcional — <projeto>

Ative uma ferramenta de introspecção apenas quando perguntas frequentes sobre o repositório custarem mais que a manutenção da ferramenta. Comece por uma CLI de leitura com saídas pequenas e úteis; adicione MCP somente se os agentes usados precisarem dessa interface. Escolha runtime, SDK e transporte compatíveis com o ambiente atual.

## Perguntas a responder

| Pergunta recorrente | Fonte local confiável | Operação proposta | Resposta mínima |
| :--- | :--- | :--- | :--- |
| `<...>` | `<arquivo/manifesto>` | `<nome da operação>` | `<campos necessários>` |

## Limites de implementação

- Ler somente os caminhos autorizados do repositório; validar entradas e evitar vazamento de dados sensíveis.
- Separar erros de diagnósticos das respostas de protocolo, conforme a interface escolhida.
- Especificar timeout, tamanho máximo de resposta e comportamento quando a fonte não existir.
- Testar caso válido, erro de entrada e tentativa de escapar da raiz do projeto.

## Critério de ativação

`<medida de atrito atual, custo esperado da ferramenta e verificação de que ela responde às perguntas>`

Consulte a especificação vigente do protocolo e da ferramenta cliente antes de implementar MCP. Este molde não define mensagens nem framing de transporte.
