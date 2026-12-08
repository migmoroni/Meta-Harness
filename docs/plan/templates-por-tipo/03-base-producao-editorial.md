# Fase 3 — Base de produção editorial

**Entrada:** fases 1 e 2 aprovadas. **Contexto:** contrato, método do commit, lote editorial ativo e orientações editoriais atuais daquele componente. **Destino:** `template-base/producao-editorial/`.

## Lotes e contratos específicos

| Lote | Arquivos | Aceite específico |
| :--- | :--- | :--- |
| 3.1 | Perfil, núcleo, ponteiros e três moldes do Anel 1 | Finalidade, leitor, formato, voz, escopo, fontes pertinentes, critérios e pendências com instruções próprias. Memória distingue trabalho produzido, revisão e autorização de publicação. |
| 3.2 | Nove protocolos, um cartão por ciclo | Descoberta de abordagem; risco editorial; diagnóstico com evidência no texto e material de referência; contrato antes de redigir; revisão adversa, correção, fechamento e recusa aplicáveis ao contexto. |
| 3.3 | Três moldes do Anel 2 | Organização de materiais e responsabilidades, sustentação e rastreabilidade, decisões editoriais, anti-padrões demonstrados; distinguir essas relações de imports de software. |
| 3.4 | Seis moldes do Anel 3 e calibração | Quatro formulários completos de turno editorial, com campos e exemplos próprios; módulos de vocabulário, especialidade, evolução e introspecção aplicáveis, ativados pelos gatilhos correspondentes. |

Os lotes seguem a mesma granularidade da fase 2. Conteúdo comum do método pode se repetir nas bases; seus procedimentos precisam estar disponíveis dentro de cada uma.

## Ciclo obrigatório de cada lote

1. **Especificação:** identificar a tarefa editorial concreta, o material de entrada e a decisão que a IA poderia improvisar se a orientação faltasse. Reaproveitar os deltas editoriais úteis por seção.
2. **Contrato/schema:** definir campos, instruções de preenchimento, procedimentos, exemplos, saída, verificação e tratamento de lacunas. Para revisão sem runner, definir critério observável, evidência e parecer; ausência de automação não vira comando fictício.
3. **Teste:** acrescentar casos ao futuro `15-base-editorial.test.mjs`. Usar pequenos materiais de livro, artigo e blog para verificar os diferentes preenchimentos e as recusas pertinentes. Negativos: fonte inventada, aprovação sem evidência, inconsistência de continuidade, rota externa obrigatória e exigência universal de ferramentas de software. Não tentar provar qualidade de escrita por palavras-chave.
4. **Implementação mínima:** escrever a variante editorial completa. Preservar os mecanismos do commit e os direcionamentos úteis já produzidos, organizando-os em campos e procedimentos próprios. Explicitar de onde vêm as informações do cliente; marcar pendências reais.
5. **Quality Gate:** executar o teste 15; como Auditor, percorrer cada instrução com uma entrada editorial, conferir a correspondência de método e revisar o preenchimento resultante. Registrar suficiência e lacunas em `recuperacao.md` antes do próximo lote.

## Gate da fase

```bash
node --test tests/meta-harness/15-base-editorial.test.mjs
```

Acrescentar os gates comuns do README. Ao final, conferir os 25 documentos, limites e rotas locais. Uma instância editorial com revisão manual deve continuar utilizável sem Node ou Git; os testes do repositório podem usar Node para verificar seus artefatos e registros.

**Aceite:** a IA recebe instruções concretas para preencher e operar cada componente editorial. Material factual exige sustentação pertinente; ficção respeita suas decisões de continuidade; livro, artigo e blog permanecem variações do mesmo tipo. Registrar resultados e próximo lote no estado.
