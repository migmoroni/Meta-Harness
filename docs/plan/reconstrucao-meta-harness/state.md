# Estado vivo — reconstrução do MH v2

- **Situação:** planejamento documentado; nenhuma fase de execução iniciada.
- **Decisão fixada pelo usuário:** dois tipos de projeto, `desenvolvimento-sistemas` em monorepo poliglota e `producao-editorial` para textos; exemplos internos não criam novos tipos nem fixam ferramentas.
- **Decisão pendente:** aprovação da topologia `mh-kit/` explicativo + `template-base/` operacional e das dez fases revisadas.
- **Base de comparação:** commit `476a6254bee6858b363a2956b22b9330dd43645e` para os conceitos anteriores; preservar alterações atuais não commitadas.
- **Fase ativa após aprovação:** [01 — contrato e inventário](01-contrato-e-inventario.md).
- **Próximo passo atômico:** validar o contrato editorial e o schema do manifesto; somente depois criar o inventário e o teste da fase 1.
- **Bloqueios:** nenhum identificado no planejamento. Dependências novas não previstas.
- **Validação do planejamento:** dez fases e 15 arquivos Markdown conferidos; ordem contratual, gates, links locais, formatação e ausência dos perfis antigos verificados com saída `0`. `git diff --check` retornou `0`; arquivos novos foram conferidos pelo validador do plano. Nenhum gate de execução das fases foi rodado.
- **Evidência das fases:** ainda não há gates de execução realizados.

## Handoff de fase

Ao concluir uma fase, substituir o estado acima por: fase concluída; contrato validado; teste criado e falha inicial observada; arquivos alterados; comandos do gate e respectivos códigos de saída; limites da prova; ADR criada ou atualizada; próximo passo atômico. Compactar marcos encerrados em uma linha. Não registrar como validado o que não foi executado.
