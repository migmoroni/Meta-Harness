# Estado vivo — refino do MH v2 sobre a base original

- **Situação:** execução autorizada pelo usuário; fase 1 concluída. Recuperação delimitada (2.1) entregue; fase 2 aguarda conciliação do gate estrito.
- **Plano commitado:** `f2238f6`.
- **Base:** `6317a0945e14cdd43e5343024f662efef2fec0f2`; preservar por padrão e justificar cada alteração. Duas bases e exatamente dois contextos, conforme ADRs 001–004.
- **Fase 1:** contrato e três exemplos revisados; mapa com 45 componentes e dez ajustes. Teste registrou ausência inicial do mapa; após preenchimento, 9/9 aprovados, saída 0. `git diff --check` passou; nenhum arquivo operacional alterado nesta fase.
- **Evidências:** [registro da execução](../../context/execucao-refino.md) e [inventário](../../context/mapa-refino.json).
- **Pendência concreta:** o `--strict` original falha por seis protocolos entre 1215 e 1348 tokens contra teto 1200. Foi solicitada decisão para conciliar preservação com gate estrito; nenhum limite foi alterado. A recuperação independente foi concluída; avanço além desse gate depende da decisão.
- **Fase 2.1:** 37 arquivos recuperados byte a byte (exceto correção do nome README); cinco acréscimos reconciliados no histórico. Inventário + conservação: 13/13 testes, saída 0. Gate estrito repetiu os seis excessos originais, saída 1. `git diff --check`: saída 0.
- **Próximo passo:** aplicar a decisão do usuário sobre o teto e concluir o aceite da fase 2. Fases 3–5 não iniciadas.
- **Homologação futura:** sessões limpas nos dois contextos, incluindo retomada e controle adversário; ainda não realizadas.

## Handoff

Registrar por subetapa: contrato, reprodução quando aplicável, mudanças, comandos/resultados, auditoria, limites e próximo passo. Não declarar execução ou homologação apenas planejada. Manter justificativas nas ADRs e evidências no registro; compactar este estado a cada marco.
