# Quando ativar componentes dos anéis

O Anel 1 orienta a adoção mínima. Anel 2 e Anel 3 são conjuntos de componentes opcionais. Ative cada peça para resolver um problema observado; não espere uma idade ou quantidade de arquivos específica.

| Sinal observado | Peça candidata | Evidência antes de criar |
| :--- | :--- | :--- |
| Decisão importante volta a ser debatida sem contexto | ADR | Histórico da decisão e seus motivos |
| Erro do agente se repete e escapa aos verificadores | Anti-padrão ou nova verificação | Incidente real e limite do mecanismo existente |
| Responsabilidades entre diretórios geram conflito | Mapa de topologia | Estrutura atual e fronteira decidida |
| Entrega crítica precisa de olhar independente | `/auditar` | Critérios, escopo e risco concreto |
| Documentos ficam difíceis de localizar | `INDEX.md` | Tempo perdido, omissão ou leitura excessiva |
| Nomes ambíguos causam erros | Glossário | Exemplos de deriva semântica |
| Procedimento recorrente gera retrabalho | Skill ou molde de turno | Ocorrências e passos estáveis |
| Violação de import ou estrutura precisa falhar no CI | Auditor de fronteiras | Regra local, linguagem coberta e casos de controle |
| Regras de contexto se tornam difíceis de manter | Auditor de higiene | Links quebrados, órfãos ou volume problemático |
| Navegação manual virou gargalo | CLI/MCP local | Perguntas frequentes e custo medido |
| Fases sequenciais têm gates próprios | Evolução por estágios | Critérios de passagem aprovados |

Duração, número de arquivos, repetições e estimativas de tokens são sinais para **inspecionar**; isoladamente não exigem promoção. Um projeto pode ter uma ADR e continuar sem topologia ou índice. Se uma peça não ajuda mais, remova-a com suas referências após revisar o histórico útil.
