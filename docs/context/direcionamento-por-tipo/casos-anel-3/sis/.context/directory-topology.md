# Topologia — Utilitário de títulos
## 1. Árvore Física Canônica
src/titulos.mjs: função pública; tests/titulos.test.mjs: prova do contrato; docs/uso.md: uso; .context/: governança.
## 2. Anatomia Interna das Unidades
Uma unidade simples, sem estrutura modular adicional. normalizar é a entrada pública.
## 3. Relações e Direção de Dependências
tests/titulos.test.mjs → src/titulos.mjs; docs/uso.md descreve o contrato. src não importa testes.
## 4. Matriz de Permissões
TOPO-01: testes consomem src; src não importa testes, por INV-03 e entrada-anel-2.md.
## 5. Fronteiras Especiais de Isolamento
Preservar os cabeçalhos de docs/uso.md e contrato público; nenhuma camada/ambiente adicional foi adotada.
## 6. Mapa de Fiscalização
TOPO-01: inspeção dos imports e node --test tests/titulos.test.mjs na raiz. Testes cobrem comportamento; inspeção cobre direção. Mudança de fronteira exige decisão/ADR e atualização do estado. Não há auditor de imports instalado.
