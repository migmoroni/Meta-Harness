# Fase 2 — Base de desenvolvimento de sistemas

**Entrada:** fase 1 aprovada. **Contexto:** contratos comuns, lote ativo, respectivos blobs de `b584505` e guias necessários. **Destino:** `template-base/desenvolvimento-sistemas/`.

## Lotes e contratos específicos

| Lote | Arquivos | Aceite específico |
| :--- | :--- | :--- |
| 2.1 | Perfil, núcleo, ponteiros e três moldes do Anel 1 | Identidade ampla de desenvolvimento de sistemas; campos técnicos preenchíveis; gates e fronteiras do cliente; modos, leis, rotas, memória e fallback preservados; dívida de orçamento do núcleo resolvida conforme contrato. |
| 2.2 | Nove protocolos, um cartão por ciclo | Recuperar gatilhos, entradas, passos, quantidades, saídas e falhas do commit. Contexto de programação, documentação, interfaces, dados e operação conforme o escopo concreto; exemplos identificados. |
| 2.3 | Três moldes do Anel 2 | Responsabilidades e dependências decididas no cliente; ADRs com histórico; anti-padrões derivados de incidentes e provas; gatilhos de promoção preservados. |
| 2.4 | Seis moldes do Anel 3 e calibração | Primeiro recuperar os quatro formulários de turno; depois revisar cada módulo opcional em seu próprio ciclo. Rotas, pré-condições, exemplos e testes de calibração completos. |

Um lote pode conter vários ciclos. Fixar um entregável por ciclo e respeitar o limite de superfície do método; não alterar todos os cartões ou módulos em uma só operação.

## Ciclo obrigatório de cada lote

1. **Especificação:** registrar o trecho de origem, o problema concreto e as operações a preservar. A cópia do commit é a referência para recuperação.
2. **Contrato/schema:** aprovar os campos, condições e resultados do lote conforme a tabela acima; resolver o destino local de cada referência obrigatória.
3. **Teste:** acrescentar casos ao futuro `14-base-sistemas.test.mjs` antes de criar/alterar os respectivos arquivos. Verificar inventário entregue, rotas, orçamento, cópia independente e estrutura dos formulários. Negativos devem detectar procedimento/saída ausente, referência à outra base e política de exemplo aplicada como decisão universal, conforme o aspecto mecanicamente verificável.
4. **Implementação mínima:** criar os arquivos do lote a partir do commit, aplicando somente ajustes de tipo, rotas e defeitos documentados. Manter explicações, campos e exemplos úteis. O molde de sistemas fica completo e sem seleção de trechos editoriais.
5. **Quality Gate:** executar o teste 14; como Auditor, comparar integralmente os procedimentos do lote com a origem e registrar os resultados em `recuperacao.md`. Somente então passar ao lote seguinte.

## Gate da fase

```bash
node --test tests/meta-harness/14-base-sistemas.test.mjs
```

Acrescentar os gates comuns do README. O teste 14 deve verificar os 25 documentos ao final, além dos cenários de cópia mínima e módulos ativados. Os exemplos de cliente exercitam duas organizações diferentes escolhidas para os testes, sem transformar qualquer uma em requisito do perfil.

**Aceite:** base com procedimentos e formulários completos, campos próprios do contexto, orientação suficiente para obter as decisões do cliente e nenhuma dependência da matriz na operação local. Registrar diferenças justificadas em relação ao commit e próxima fase no estado.
