# Briefing controlado — Utilitário de títulos

Fixture do mantenedor, sem sessão de agente.

- **Objetivo:** Normalizar títulos recebidos pelo utilitário local e documentar seu uso.
- **Escopo:** src/, tests/ e docs/; uma unidade local.
- **Ferramentas:** JavaScript e Node nativo escolhidos; sem dependências externas.
- **Contrato:** Remover espaços nas extremidades; preservar maiúsculas; rejeitar entradas que não sejam string com TypeError.
- **Aceite:** node --test tests/titulos.test.mjs, executado na raiz; cobre contrato válido e entrada inválida.
- **Fronteiras:** src/titulos.mjs expõe normalizar; tests/titulos.test.mjs consome a função; docs/uso.md explica o contrato.
- **INV-01:** Preservar os cabeçalhos de docs/uso.md, conforme AGENTS.md existente.
- **INV-02:** Não ampliar o contrato nem adicionar dependências sem decisão.
- **Convenções:** Identificador público normalizar; documentação em português brasileiro.
