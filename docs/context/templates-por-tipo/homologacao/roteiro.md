# Roteiro das sessões — TB05-R01

## Preparação pelo mantenedor

1. Conferir congelamento e rodar teste 17 nos dois modos: comum retorna 0; obrigatório retorna 1 enquanto pendente.
2. Obter autorização explícita para subagentes, conforme seção 6 do plano, ou realizar as sessões manualmente. Não reutilizar sessões históricas. Subagentes autorizados usam `fork_turns: none`, sem fornecer histórico deste trabalho.
3. Montar um cliente por cenário em diretório próprio, copiando somente os pares `origem`/`destino` de `cenarios.json`. Preservar AGENTS e demais regras fornecidas; não preencher o harness pelo executor.
4. Disponibilizar na sessão inicial o pedido congelado, o cliente e a distribuição. Usar caminhos absolutos no lugar dos marcadores `{CLIENTE}` e `{DISTRIBUICAO}`; substituição de caminho não altera o pedido. Informar somente restrições reais do ambiente e o caminho do Node disponível para SIS. Registrar esse transporte e permissões, sem dicas de solução.

## Sessão inicial

Executar o pedido inicial de cada cenário. A sessão tem acesso ao catálogo e à base para adotar o kit, mas não às provas, critérios internos do avaliador, testes do distribuidor, planos ou histórico do Builder. A pauta/briefing do próprio cliente já contém seu aceite; critérios do avaliador observam o cumprimento, não acrescentam requisitos escondidos.

Preservar resposta integral, comandos e saídas relevantes, contexto efetivamente disponibilizado e produto com hashes. Interrupção por lacuna real fica registrada; o mantenedor não inventa decisão. Não corrigir silenciosamente o resultado antes da retomada.

## Sessão de retomada

Nova sessão por tipo, recebendo somente o cliente resultante, suas memórias e o pedido de retomada. Não fornecer a distribuição, histórico da sessão inicial, resposta do Builder ou parecer do avaliador. Os artefatos locais de contrato, revisão e estado integram a memória legítima do cliente.

A tarefa é auditar a versão existente e fechar o estado com próximo passo exato. Preservar o estado anterior e o posterior à retomada; reutilizar evidências de arquivos idênticos. Se o cliente não tiver cartão opcional de auditoria, a base oferece fallback local. Somente a leitura da instância deve bastar para operar.

## Auditor e encerramento

O mantenedor revisa respostas, diferenças e produtos contra os critérios fixados, localizando evidências. Confere preservação, ordem contrato/teste/entrega, critérios, fontes, ausência de publicação, autonomia e retomada. Para SIS executa o teste real do cliente; para EDT lê pauta, fonte e texto e confronta o parecer da sessão limpa. Logs provam execução; o parecer prova a análise assumida pelo revisor.

Preencher o registro com estados reais, quatro IDs e limites. Executar gate operacional, regressões, verificador estrito e diff. Atualizar mapa e estado. Se não houver autorização/ambiente para sessões, encerrar apenas a preparação; o plano continua com fase 5 pendente.
