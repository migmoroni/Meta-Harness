# ADR-003 — Conservação acumulada e homologação por revisão

**Estado:** aceita em 2026-12-07 pela autorização de execução do plano. **Data:** 2026-12-06.

## Contexto

A distribuição atual está em `b58450538bb6b41fdeb55d11f10d98b343f5debb`. O mapa registra a conclusão de cinco fases, e o teste de homologação compara um manifesto histórico diretamente com a árvore corrente. Modificar a distribuição exige distinguir a revisão observada anteriormente da revisão nova.

## Decisão

Preservar a origem `6317a09`, a homologação anterior, seus critérios, sessões, logs e hashes. Conferir o manifesto histórico contra a revisão Git correspondente. Manter sua integridade testada, inclusive negativos de adulteração e omissão.

Criar registros próprios em `docs/context/direcionamento-por-tipo/`. Um manifesto identifica a árvore corrente, enquanto a homologação operacional permanece pendente até as sessões dessa rodada. Atualizar um hash corrente não equivale a aprovar o conteúdo ou a herdar os resultados antigos.

Evoluir o mapa para distinguir rodadas e fases, preservando todos os IDs e ajustes históricos. Novos ajustes indicam rodada e problema, evidência, delta, justificativa e verificação. Projeções de conservação são atualizadas somente após revisar as diferenças contra a origem e contra a distribuição de partida.

## Alternativas consideradas

- Regravar a homologação antiga com hashes novos: atribui observações antigas a artefatos diferentes.
- Desabilitar o teste de manifesto: remove proteção contra mudança não registrada.
- Reiniciar o mapa e a conservação: perde o vínculo com o método que o usuário pediu preservar.

## Consequências e prova

A fase 1 altera contratos e provas antes de conteúdo operacional. Os testes conferem o histórico no histórico e a árvore corrente no registro corrente. A nova rodada tem gate final que rejeita pendências operacionais.

Resultados do cliente e do harness são registrados separadamente. A detecção correta de uma falha de produto pode aprovar uma prova de contenção, sem aprovar o produto. Cada evidência declara seu escopo e a revisão efetivamente usada.

## Reavaliação

Nova revisão posterior segue a mesma associação entre artefatos, critérios e observações. Alteração de critério congelado exige registro de motivo e nova rodada pertinente, nunca reinterpretação retroativa para obter aprovação.
