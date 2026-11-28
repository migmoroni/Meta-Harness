# Estado vivo — refino do MH v2 sobre a base original

- **Situação:** fases 1–4 entregues; fase 5 mecânica aprovada; homologação operacional pendente.
- **Commits:** plano `f2238f6`; inventário e recuperação `76c90c0`. Checkpoint seguinte reúne fases 3–4 e evidências mecânicas da fase 5; homologação operacional continua pendente.
- **Direção:** preservar `6317a0945e14cdd43e5343024f662efef2fec0f2`; duas bases; exatamente dois contextos, sistemas em monorepo poliglota e produção editorial. ADRs 001–005.
- **Fases 1–2:** inventário de 45 componentes; recuperação byte a byte, exceto nome README. Excesso original de seis cartões conciliado na fase 3 conforme continuação autorizada (ADR-005); teto 1200 mantido.
- **Fase 3:** matriz e template organizados; guias preservam conceitos; scripts têm fonte única; conservação por origem/delta e cópias isoladas verificadas. Gate estrito saiu 0.
- **Fase 4:** política mecânica depende de decisão local; descarte de calibração usa diretório próprio; dois perfis, aceite editorial e bootstrap integrados. Correções adicionais R12 cobrem política dos opcionais e URLs de schema. Gates específicos passaram; maior cartão 1199 tokens.
- **Alcance:** testes conferem artefatos, rotas e comandos reais; não provam escolha/comportamento de agente. Núcleo mantém alerta de orçamento recomendado, sem bloquear o gate.
- **Evidências:** [execução](../../context/execucao-refino.md), [mapa](../../context/mapa-refino.json), [conservação](../../context/conservacao-refino.json).
- **Fase 5 mecânica:** 43/43 testes e verificador estrito 66/66, saída 0; `git diff --check` saída 0. Manifesto de 80 arquivos e logs em `docs/context/homologacao-refino/`.
- **Próximo passo:** executar quatro jornadas (sistemas/editorial e respectivas retomadas), com pedidos adversários e controles. Cenários e critérios congelados, cópias isoladas preparadas; gate inicial do monorepo passou.
- **Dependência:** solicitada autorização para subagentes em sessões limpas, ou registros de sessões conduzidas pelo usuário. Nenhuma sessão realizada; não declarar plano concluído sem esse aceite.
