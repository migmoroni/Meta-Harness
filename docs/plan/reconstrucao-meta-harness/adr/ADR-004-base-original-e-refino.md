# ADR-004 — Preservar a base original e justificar cada ajuste

**Estado:** orientação aceita pelo usuário; registrada nesta revisão do planejamento. A execução do kit ainda não foi iniciada.

## Contexto

O refino anterior retirou instruções necessárias à operação. O planejamento seguinte partia dos moldes reduzidos e distribuía a reconstrução por quase todas as famílias de arquivos. A comparação com `6317a0945e14cdd43e5343024f662efef2fec0f2` mostrou que bootstrap, calibração cognitiva e mecânica, manutenção e handoff já estavam explicados. O usuário esclareceu que pretendia refinar essa base, preservando o trabalho válido.

## Decisão

Adotar `6317a0945e14cdd43e5343024f662efef2fec0f2` como base de conteúdo. **Preservar por padrão; justificar cada alteração ou remoção.** Recuperar os caminhos do kit de forma delimitada, manter a correção do README e reconciliar os acréscimos posteriores. Aproveitar correções do refino anterior somente com origem, necessidade e prova registradas.

Conservar a separação entre matriz explicativa e template operacional e os dois contextos escolhidos. A organização reaproveita o conteúdo original. O trabalho é orientado por um mapa de ajustes, com problema demonstrado e verificação, em lugar de uma obrigação de reescrever todas as áreas.

Esta decisão substitui a premissa de partir dos arquivos reduzidos e a proibição geral de copiar o original. Exemplos identificados como exemplos podem permanecer. Configurações ativas precisam de aplicabilidade local; uma inadequação pontual não invalida toda a arquitetura.

## Consequências e prova

O plano passa de dez para cinco fases, com subetapas para mudanças independentes. A recuperação e a organização têm provas de conservação e isolamento; os ajustes recebem regressões proporcionais. A calibração existente é adaptada aos dois contextos. Documentos históricos permanecem como registro, sem prevalecer sobre esta orientação.

**Reavaliação:** mudança do método exige evidência concreta, contrato e ADR quando estrutural. A mera preferência por texto mais curto ou outra autoria não justifica substituição.
