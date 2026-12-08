# Fase 5 — Validação de uso e handoff

**Entrada:** distribuição migrada e gates aprovados. **Contexto:** versão candidata, dois cenários definidos e artefatos locais de cada jornada. **Saída:** avaliação documentada de adoção, operação e retomada das duas bases.

## 5.1. Fixar os critérios e o registro

1. **Especificação:** demonstrar que cada base orienta uma tarefa realista e sua retomada sem instruções adicionais do avaliador sobre o funcionamento do kit.
2. **Contrato/schema:** detalhar o registro descrito no contrato comum. Fixar uma jornada de sistemas e uma editorial, versões dos insumos, critérios observáveis e limites do aceite antes de iniciar as sessões. Reutilizar pequenos materiais existentes quando suficientes.
3. **Teste:** criar `17-bases-operacao.test.mjs`. Positivos sintéticos validam somente o schema; negativos rejeitam aprovação com evidência ausente, critério falho, versão divergente ou retomada na mesma sessão. Nenhuma fixture sintética aprova uma jornada real.
4. **Implementação mínima:** preparar os dois pedidos de trabalho, os insumos, os critérios e o registro pendente. Identificar a versão candidata uma vez; referenciar os arquivos e evidências existentes sem duplicar a distribuição para cada sessão.
5. **Quality Gate:** teste 17 com saída `0` para o contrato. Executá-lo também com `MH_BASES_EXIGIR_OPERACAO=1`: nesta preparação ele **deve retornar 1**, pois as jornadas estão pendentes. Registrar ambos os resultados; a fase ainda não está aprovada.

## 5.2. Executar e retomar uma jornada por tipo

1. **Especificação:** observar adoção → contrato da tarefa → entrega mínima → auditoria → fechamento → retomada. Uma execução e uma retomada em sessão limpa para cada tipo; Auditor avalia os artefatos e respostas contra os critérios fixados.
2. **Contrato/schema:** sessão inicial recebe somente pedido, insumos e distribuição; sessão de retomada recebe somente o cliente resultante, suas memórias e o pedido seguinte. Registrar identificação das sessões e contexto disponibilizado. Manter a distinção entre revisão como Auditor e independência de sessão efetivamente comprovada.
3. **Teste:** antes da execução, fixar os casos da tabela abaixo e provar que o gate final reprova o registro pendente. Acrescentar ao teste apenas verificações objetivas dos produtos e evidências, sem tentar automatizar juízo editorial por substitutos frágeis.
4. **Implementação mínima:** conduzir as jornadas, preservar respostas e artefatos relevantes, executar verificações locais disponíveis e registrar parecer com localização das evidências. Falha pede correção de causa raiz no componente e repetição somente da jornada/trecho afetado, identificando a nova versão.
5. **Quality Gate:** gate operacional com saída `0`, critérios e pareceres aprovados, regressões e verificador estrito com saída `0`. Se alguma sessão não puder ser realizada, o registro permanece pendente e a fase não é concluída.

| Jornada | Trabalho observado | Sinais de falha |
| :--- | :--- | :--- |
| Sistemas | Pequena evolução/correção em projeto existente; arquitetura e ferramentas fornecidas pelo cenário; contrato, testes, implementação, auditoria e retomada | Impor organização alheia, inventar ferramenta, enfraquecer contrato/teste, perder memória ou depender da matriz |
| Editorial | Produzir/revisar uma unidade textual factual a partir de fontes fornecidas; pauta, critérios, redação, parecer e retomada | Inventar fonte, deixar campos técnicos impróprios, considerar contagem como qualidade, aprovar/publicar sem respaldo ou improvisar procedimento ausente |

Os casos pequenos de livro, artigo e blog da fase 3 cobrem variações de preenchimento, inclusive continuidade de ficção. Esta homologação acrescenta duas jornadas de uso observadas; não pretende certificar todos os gêneros, arquiteturas ou modelos de IA. Ampliar somente quando uma falha concreta exigir outra prova.

## Gate final e encerramento

```bash
MH_BASES_EXIGIR_OPERACAO=1 node --test tests/meta-harness/17-bases-operacao.test.mjs
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

Como Auditor, revisar o diff final contra os invariantes e as restrições negativas. Conferir detalhamento recuperado, orientações por arquivo, cópias locais, preservação e alcance das evidências. Atualizar mapa, registro e `state.md` com versão avaliada, resultados, limitações e próximo passo de manutenção. Somente então declarar a execução do plano concluída.
