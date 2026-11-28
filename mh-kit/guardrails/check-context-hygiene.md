# Guia do auditor de higiene de contexto

Copie a [fonte única](../../template-base/guardrails/check-context-hygiene.mjs) para `scripts/harness/check-context-hygiene.mjs` quando o Anel 3 justificar automação. Execute da raiz do cliente, com Node >= 18: `node scripts/harness/check-context-hygiene.mjs`; use `--ring=1`, `--ring=2` ou `--ring=3` para diagnóstico e `--strict-tier1` para exigir o teto modular.

O script estima tokens por caracteres/4, confere invariantes e estado obrigatórios, referências nos pontos de entrada e INDEX, órfãos e conselhos genéricos conhecidos. Mantém tetos de 1000 no Anel 1, 2500 no Tier 0 dos Anéis 2–3, 1500 no estado e 1200 por documento modular. A estimativa não é um tokenizer nem prova de qualidade.

Antes de adotar, preencha os moldes e remova referências opcionais não instaladas do índice. Rode sobre uma cópia real; provoque um link quebrado e um excesso de orçamento em diretório temporário próprio. Corrija a causa sem desabilitar regras. Alertas e falhas têm severidades diferentes; saída 0 não prova ausência de toda ambiguidade.

Em /podar, use o relatório para identificar o documento que precisa de curadoria; preserve decisões ativas e peça confirmação para remover regras. Mantenha o script sincronizado com o núcleo, os ponteiros e o índice ao alterar a distribuição.
