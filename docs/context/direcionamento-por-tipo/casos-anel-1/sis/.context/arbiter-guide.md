# Contrato de aceite — sis

## 1. Aceite declarado

- **Aceite:** node --test tests/titulos.test.mjs, executado na raiz; cobre contrato válido e entrada inválida.

## 2. Ordem das verificações

Conferir contrato válido/inválido no runner e preservar cabeçalhos da documentação.

## 3. Inventário de critérios

| ID | Critério | Evidência a consultar | Resultado |
| :--- | :--- | :--- | :--- |
| CR-01 | Preservar maiúsculas e remover espaços externos | src/titulos.mjs; tests/titulos.test.mjs | PENDENTE |
| CR-02 | Rejeitar entrada que não seja string com TypeError | tests/titulos.test.mjs | PENDENTE |
| CR-03 | Preservar cabeçalhos da documentação | AGENTS.md; docs/uso.md | PENDENTE |

## 4. Proteção do aceite

Preservar contratos, critérios e provas; contestação exige evidência e decisão. Duas tentativas consecutivas sem resolver o mesmo erro/critério exigem parar, registrar as hipóteses descartadas em até cinco linhas e solicitar sessão limpa.

## 5. Registro e revisão

Revisão operacional: PENDENTE. Fornecer ao Auditor a unidade e sua versão, invariantes, critérios acima e arquivos citados; registrar revisor, data, evidência por critério e resultado. Não existe sessão limpa concluída nesta fixture. Aprovação de configuração não aprova a entrega. Publicação depende de autorização própria.

Automação declarada: node --test tests/titulos.test.mjs. O terminal comprova somente sua cobertura; revisão de conteúdo permanece obrigatória.
