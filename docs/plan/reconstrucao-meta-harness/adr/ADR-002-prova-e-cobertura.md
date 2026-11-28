# ADR-002 — Separar gate mecânico de avaliação operacional

**Estado:** regra de prova do planejamento revisado; execução pendente.

## Contexto

O original já distinguia contenção mecânica de contenção cognitiva e orientava calibração em sessão limpa. O refino anterior produziu provas estruturais que não demonstram conservação do método nem uso correto por um agente. A revisão deve reaproveitar o procedimento original e declarar o alcance de cada evidência.

## Decisão de planejamento

Cada fase termina com gate de terminal e revisão adversa do diff. Reutilizar os verificadores existentes e acrescentar regressões para alterações concretas. Testes usam os arquivos reais e verificam conservação rastreável, pares, isolamento, configuração e integridade dos registros; não inferem compreensão pela presença de palavras.

Na homologação, adaptar a calibração original para sessões limpas dos dois contextos, com tarefa, falha, caso-controle e retomada por handoff. Fixar critérios antes da aplicação e guardar respostas e artefatos. Sessões podem ser conduzidas manualmente; este plano não introduz serviço de avaliações, biblioteca ou delegação automática. O script confere integridade e consistência dos registros, enquanto a postura de Auditor avalia os resultados contra os critérios.

## Alternativas consideradas

- **Somente verificador estrutural:** não detecta a perda de procedimento.
- **Somente revisão subjetiva:** não detecta regressões mecânicas e não produz um gate reproduzível.

## Consequências e prova

O aceite exige evidências mecânicas e operacionais. Gate aprovado com calibração ausente não conclui a homologação. Não prometer eficácia universal, qualidade editorial ou cobertura de todas as linguagens a partir da amostra. Os registros identificam ambiente, entradas, resultado esperado, observado e limitações. Sem acesso a sessões limpas, a pendência fica explícita.

**Reavaliação:** automatizar a condução das sessões somente se surgir necessidade demonstrada, mantendo os critérios e a distinção entre integridade do registro e avaliação do conteúdo.
