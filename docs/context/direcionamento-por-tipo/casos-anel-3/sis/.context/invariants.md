# Invariantes — Utilitário de títulos

## 1. Identidade, Objetivo e Não-Objetivos

- **Perfil e escopo:** `desenvolvimento-sistemas` conforme briefing.md.
- **Guia local:** `.context/guides/desenvolvimento-sistemas.md`.
- **Objetivo:** Normalizar títulos recebidos pelo utilitário local e documentar seu uso.
- **Escopo:** src/, tests/ e docs/; uma unidade local.
- **Ferramentas:** JavaScript e Node nativo escolhidos; sem dependências externas.
- **Contrato:** Remover espaços nas extremidades; preservar maiúsculas; rejeitar entradas que não sejam string com TypeError.

## 2. Comando do Árbitro Cego (Gate Obrigatório)

- **Aceite:** node --test tests/titulos.test.mjs, executado na raiz; cobre contrato válido e entrada inválida.

## 3. Fronteiras Estruturais e Direção de Dependências

- **Fronteiras:** src/titulos.mjs expõe normalizar; tests/titulos.test.mjs consome a função; docs/uso.md explica o contrato.

## 4. Leis Invioláveis (Restrições Negativas)

- **INV-01:** Preservar os cabeçalhos de docs/uso.md, conforme AGENTS.md existente.
- **INV-02:** Não ampliar o contrato nem adicionar dependências sem decisão.

## 5. Convenções Críticas de Nomenclatura e Erro

- **Convenções:** Identificador público normalizar; documentação em português brasileiro.


INV-03: src/titulos.mjs não importa tests/titulos.test.mjs.
