# Fase 1 — Referências, contratos e preservação

**Entrada:** aprovação do plano. **Contexto:** README, contrato, ADR, inventários existentes e fontes dos componentes examinados. **Saída:** referência recuperável e contratos prontos para construir as duas bases.

## 1.1. Fixar as origens e o conteúdo a recuperar

1. **Especificação:** identificar os 25 documentos de cada base, distinguindo recuperação do commit, adaptação editorial e fontes compartilhadas.
2. **Contrato/schema:** completar a tabela em `docs/context/templates-por-tipo/recuperacao.md` com origem `commit:caminho#seção`, destinos, conteúdo obrigatório e referências aos deltas no mapa. Registrar especialmente os formulários de turno, passos dos protocolos e orçamento do núcleo.
3. **Teste:** criar `13-bases-contrato.test.mjs` para validar origens Git, inventário proposto, destinos únicos e scripts únicos. Casos negativos: origem inexistente, documento obrigatório omitido e destino de uma base apontando para a outra. Destino planejado ainda ausente não é apresentado como implementado.
4. **Implementação mínima:** preencher o registro de recuperação e os ajustes necessários no mapa; consultar os blobs Git em diretório temporário próprio. Preservar a árvore de trabalho.
5. **Quality Gate:** teste 13 com saída `0`, conferência como Auditor dos critérios de recuperação e `git diff --check`.

## 1.2. Desvincular as provas antigas da futura árvore

1. **Especificação:** os testes atuais de conservação, cobertura e congelamento leem caminhos da distribuição em trabalho. A entrada das novas bases não pode alterar o significado das provas anteriores nem exigir uma expansão do registro de cobertura de 719 seções.
2. **Contrato/schema:** manter a prova de `b584505` vinculada ao Git. Preservar uma única referência dos documentos da rodada de direcionamento, suficiente para resolver os caminhos que suas provas leem. Usar revisão Git existente se contiver exatamente esses bytes; caso contrário, snapshot restrito em `docs/context/templates-por-tipo/referencia-direcionamento/`. Registros e fixtures já existentes são referenciados, sem duplicação. A operação antiga continua pendente.
3. **Teste:** acrescentar negativos de adulteração da referência, troca entre prova antiga e corrente e falsa aprovação operacional. Classificar as asserções existentes: históricas continuam testando a referência; regras permanentes de conteúdo, integridade e cópia precisam também de cobertura nas novas bases.
4. **Implementação mínima:** ajustar os leitores históricos e a conservação que exigiam igualdade com a árvore mutável. Manter o manifesto corrente verificando a árvore corrente, com deltas revisados. Criar a correspondência das asserções que serão exercitadas pelos testes 14–16. Preservar casos positivos e negativos existentes; não redirecionar toda a suíte para o histórico.
5. **Quality Gate:** teste 13 e gates comuns do README com saída `0`. Auditor confirma que o histórico permanece íntegro, o manifesto detecta mudança corrente e nenhuma aprovação foi herdada.

## Comando e handoff

```bash
node --test tests/meta-harness/13-bases-contrato.test.mjs
```

Registrar referência preservada, correspondência dos testes, conflitos encontrados e próximo lote 2.1 em `state.md`. Um conflito de recuperação/orçamento deve ser resolvido antes do lote dependente. As bases operacionais começam somente depois desta fase aprovada.
