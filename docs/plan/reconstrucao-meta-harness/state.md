# Estado vivo — refino do MH v2 sobre a base original

- **Situação:** planejamento revisado; nenhuma fase de execução iniciada e nenhum arquivo operacional restaurado ou refinado nesta revisão.
- **Direção aceita:** partir de `6317a0945e14cdd43e5343024f662efef2fec0f2`, preservar o método e justificar cada alteração ou remoção. Ver [ADR-004](adr/ADR-004-base-original-e-refino.md).
- **Decisões mantidas:** matriz explicativa e template operacional; exatamente dois tipos, desenvolvimento de sistemas em monorepo poliglota e produção editorial, sem prescrição de linguagens ou stacks.
- **Reorganização do plano:** cinco fases substituem as dez anteriores; subetapas conservam o ciclo de especificação, contrato, teste, implementação mínima e gate.
- **Origem e correções:** base original `6317a09`; correção do README em `476a625`; melhorias de `ffdb287` são candidatas a reaproveitamento mediante prova. Os moldes reduzidos não são a base de execução.
- **Próximo passo após autorização de execução:** fase [01 — contrato e inventário](01-contrato-e-inventario.md); validar o schema do mapa e os primeiros exemplos de preservação/ajuste antes de preencher o inventário. Se a base já tiver sido copiada pelo usuário, conferir e reconciliar.
- **Validação desta revisão:** 11 documentos, cinco fases, 18 links locais e cinco blocos Bash conferidos por script pontual, com saída `0`; `git diff --check` retornou `0`. Conferência de escopo confirmou alterações somente nesta pasta e nenhuma referência às fases removidas. A revisão de conteúdo conferiu origem, ordem das dependências e preservação do método. Os testes descritos nas fases são entregas futuras; nenhum deles foi criado ou executado.
- **Pendências:** execução do plano ainda não solicitada. A homologação futura exige sessões limpas nos dois contextos; não há pressuposto de delegação automática ou biblioteca nova.
- **Evidência das fases:** nenhuma. A comparação documental confirmou mecanismos já presentes no original; não constitui homologação de seu funcionamento.

## Handoff de fase

Ao concluir cada subetapa, registrar: ajuste e origem, contrato validado, reprodução da falha quando houver, conteúdo preservado, arquivos alterados, comandos e códigos de saída, revisão adversa, limitações e próximo passo. Para preservação já correta, registrar a regressão aprovada sem inventar falha inicial. Compactar marcos encerrados e retirar instruções superadas do estado ativo; manter a justificativa nas ADRs e a evidência nos registros. Nunca marcar como executado o que apenas foi planejado.
