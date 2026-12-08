# Estado — Direcionamento por tipo

- **Data:** 2026-12-07. **Situação:** rodada anterior com fases 1–6 executadas e homologação operacional pendente. A continuidade foi redirecionada para o [plano de duas bases](../templates-por-tipo/README.md), em execução autorizada, com fases 1–4 aprovadas.
- **Origem preservada:** `6317a0945e14cdd43e5343024f662efef2fec0f2`; partida desta rodada `b58450538bb6b41fdeb55d11f10d98b343f5debb`.
- **Direção histórica desta rodada:** orientação dos dois tipos em blocos por seção. O pedido atual é recuperar o detalhamento de `b584505` em duas bases com arquivos completos próprios.
- **Decisões históricas:** ADRs 001–003 deste plano. A seleção de blocos foi substituída pela direção da [nova ADR-001](../templates-por-tipo/adr/ADR-001-bases-completas.md); preservação, independência local, tetos e duas falhas continuam exigidos.
- **Fase 1:** inventário de 68 arquivos e 604 seções; mapa v2 com sete ajustes da nova rodada; histórico conferido contra 80 blobs Git; manifesto corrente independente. AGENTS de manutenção aponta para este plano e define os dois contextos.
- **Fase 2:** três pares do Anel 1 com direção por seção; quatro fixtures rastreáveis (SIS/LIV/ART/BLOG), invariantes 317–358 tokens e estado 336–360; conservação incremental sem reescrever projeções antigas.
- **Fase 3:** núcleo 2.196/2.200, perfis e nove cartões ≤ 1.200; onze rotas e métodos preservados. Direção por passo, eixo e saída; guias conservam explicações extensas. Cobertura, projeções e manifesto atualizados.
- **Fase 4:** seis seções de topologia, seis de ADR e três categorias AP por contexto; promoção mantém dois sinais ou erro crítico recorrente. Fixtures SIS/LIV preservam instruções anteriores, decisões, relações e evidências identificadas.
- **Fase 5:** seis pares do Anel 3, promoção modular e higiene revisados; SIS/LIV com módulos selecionados, rotas, exemplos e estados pendentes. Fontes técnicas extensas continuam nos guias; cópias selecionadas respeitam tetos. Nenhum CLI/MCP novo.
- **Fase 6:** quatro entradas, briefing, barreiras/calibração e ponteiros revisados; quatro fixtures de adoção/preservação/reaplicação. Cobertura documental aprovada: 68 arquivos, 719 seções.
- **Prova atual:** 94/94 testes e verificador estrito 66/66; diff limpo. Scripts preservados, árvore histórica intacta. Reaplicação manual comprovada; operação independente pendente.
- **Ambiente:** Node 24 disponível fora do PATH padrão. Sandbox bloqueia subprocessos Node/Git com EPERM; gates executados com permissão. Não alterar validadores para contornar a restrição.
- **Limites:** cobertura inventariada não é suficiência aprovada. Homologação operacional nova pendente. Histórico anterior intacto.

## Fases

| Fase | Estado | Próxima evidência |
| :--- | :--- | :--- |
| 1 — Contrato, cobertura e evidências | Concluída | Registros e logs da fase |
| 2 — Anel 1 | Concluída | Parecer, seleções e logs da fase |
| 3 — Núcleo, perfis e protocolos | Concluída | Pareceres e gates da fase |
| 4 — Anel 2 | Concluída | Parecer e gates da fase |
| 5 — Anel 3 | Concluída | Parecer e gates da fase |
| 6 — Adoção e manutenção | Concluída | Parecer, quatro árvores e gates da fase |
| 7 — Homologação | Preparação preservada; operação não realizada | Histórico da rodada; continuidade no novo plano |

## Próximo passo atômico

Consultar [o estado do novo plano](../templates-por-tipo/state.md). As duas bases já foram construídas e a distribuição migrada; a tarefa corrente é sua homologação na nova fase 5. O pacote da fase 7.1 permanece em `docs/context/direcionamento-por-tipo/homologacao/`, com candidato `d7e77135…`, 31 entradas congeladas e 12 tentativas pendentes. Ele não constitui aprovação operacional e suas sessões não são mais o próximo trabalho.

Arquivo `docs/plan/meta-harness-simple.md` do usuário preservado. Delegação não foi autorizada. O novo plano define a validação das novas bases e preserva os resultados anteriores como histórico.
