# Índice de contexto — <projeto>

Ative este arquivo quando a quantidade de documentos justificar busca seletiva. Liste somente arquivos existentes; atualize o índice quando criar, mover ou remover um documento. O roteiro abaixo mostra a forma, não obriga novos artefatos.

## Entrada de sessão

- `.context/invariants.md` — restrições locais.
- `.context/state.md` — estado e próximo passo.

## Roteamento sob demanda

| Caminho ou intenção | Arquivos reais a consultar | Motivo |
| :--- | :--- | :--- |
| `<área ou tarefa>` | `<caminho existente>` | `<qual pergunta responde>` |

## Inventário

| Arquivo existente em `.context/` | Quando ler | Responsável por atualizar |
| :--- | :--- | :--- |
| `.context/invariants.md` | Início de trabalho | `<...>` |
| `.context/state.md` | Início e fechamento | `<...>` |

Inclua no inventário cada arquivo adicional instalado, inclusive protocolos e ADRs quando houver. Não copie linhas de arquivos opcionais que não existem. Para uma auditoria automática de órfãos, instale e ajuste `check-context-hygiene.mjs` somente se Node.js fizer parte da infraestrutura de verificação da instância.
