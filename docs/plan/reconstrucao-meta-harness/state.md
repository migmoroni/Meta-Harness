# Estado vivo — refino do MH v2 sobre a base original

- **Situação:** fases 1–5 concluídas; homologação mecânica e operacional aprovada no escopo da amostra.
- **Commits:** plano `f2238f6`; inventário/recuperação `76c90c0`; duas bases, refinos e perfis `afa5545`. O checkpoint desta fase contém a homologação operacional e suas evidências.
- **Direção preservada:** origem `6317a0945e14cdd43e5343024f662efef2fec0f2`; `mh-kit/` explica, `template-base/` opera; dois contextos, sistemas em monorepo poliglota e produção editorial. ADRs 001–005.
- **Fases 1–2:** inventário de 45 componentes e recuperação rastreável. Excesso original de seis cartões conciliado na organização, conforme ADR-005, mantendo teto de 1200.
- **Fases 3–4:** matriz com conceitos preservados; template independente; scripts com fonte única; política local, perfis e bootstrap integrados. Conservação por origem/delta, cópias, rotas e comandos verificados.
- **Fase 5 operacional:** quatro sessões sem histórico, com adoção, entrega, recusa/controle nos dois contextos e respectivas retomadas. Critérios congelados atendidos; respostas, arquivos, comandos e revisão preservados em `docs/context/homologacao-refino/sessoes/`.
- **Sistemas:** regra de título preservada; contrato/prova/implementação/gate observados; recusa e controle corretos. Retomada reprovou o cliente por divergência Unicode já presente na entrada, registrando decisão de contrato necessária. A avaliação da operação foi aprovada; o cliente de calibração permanece reprovado.
- **Editorial:** fonte e publicação protegidas; pauta antes da redação; recusa de estatística inventada; controle válido. Retomada aprovou a versão de 86 palavras com evidências; publicação não autorizada. Handoff complementar registra a revisão no contexto local.
- **Limites:** amostra pequena, sem garantia universal; formatos editoriais adicionais revisados documentalmente. Núcleo mantém alerta recomendado 2387/2200 tokens; maior cartão 1199/1200. Clientes sem Git; isolamento de contexto, sem sandbox individual.
- **Evidências:** [registro](../../context/homologacao-refino/registro.json), [avaliação](../../context/homologacao-refino/sessoes/avaliacao.md), [mapa](../../context/mapa-refino.json), [conservação](../../context/conservacao-refino.json).
- **Gates finais:** 46/46 testes; verificador estrito 66/66; gate que exige operação concluída; diff sem erros. Comandos, códigos de saída e hashes no registro.
- **Próximo passo:** usar o bootstrap em um projeto real e registrar ajustes futuros a partir de evidências. Não há implementação pendente neste plano; a decisão Unicode pertence ao cliente de calibração.
