# Fase 1 — Contrato, cobertura e preservação das evidências

**Dependência:** aprovação do plano. **Fronteira:** documentação de controle e infraestrutura das provas. Fontes operacionais permanecem intactas nesta fase. O verificador da distribuição só muda se necessário para manter o contrato mecânico de inventário, com reprodução prévia.

## Especificação

Transformar a matriz inicial em cobertura verificável de todos os 66 arquivos das duas bases, README e AGENTS da raiz. Separar a homologação histórica da verificação da árvore em evolução, permitindo refinar o conteúdo sem reescrever o que foi observado anteriormente.

## Contrato/Schema

1. `docs/context/direcionamento-por-tipo/cobertura.json`: versão, revisão de partida, arquivos e seções; classificação comum/diferenciada/condicional/exclusiva; insumos, procedimento, saída, verificação e lacuna por tipo ou referência exata à orientação comum; destino local quando aplicável; fase/lote; ajuste; estado e revisão. Rejeitar seção inexistente, cobertura incompleta, ID repetido e `aprovado` sem referência de prova.
2. `docs/context/direcionamento-por-tipo/manifesto-atual.json`: lista exata e hashes da distribuição, testes e contratos de controle selecionados. Não incluir o próprio manifesto nem logs que gerem ciclos. Atualização revisada identifica a árvore corrente; não declara homologação operacional.
3. Evoluir o mapa de refino para versão 2, preservando `baseline`, componentes, ajustes e `faseConcluida: 5` como situação histórica da primeira rodada. Acrescentar `rodadas[]` com ID, plano, revisão de partida, número de fases, fase concluída e estado. Ajustes novos referenciam `rodada`; `fase` é validada contra a rodada. Ajustes sem essa referência continuam pertencendo ao contrato antigo de fases 1–5. Não atribuir fases novas à rodada antiga.
4. O contrato/validador do mapa continua aceitando dados históricos de versão 1 e passa a exigir os novos campos na versão 2. Criar casos inválidos para rodada ausente, fase fora da faixa e tentativa de usar a conclusão histórica como conclusão atual. `conservacao.mjs` continua verificando projeções e IDs de ajustes.
5. O manifesto em `homologacao-refino/arvore.json` passa a ser conferido contra o conteúdo Git de `b58450538bb6b41fdeb55d11f10d98b343f5debb`, após comprovar essa correspondência. Critérios, entradas, logs e evidências históricas continuam com verificação de integridade. A árvore corrente recebe teste próprio e não herda a aprovação anterior.

O arquivo legível de contrato e as amostras válidas/inválidas devem estar fechados antes de alterar validadores. O gate novo deve distinguir `pendente`, `reprovado` e `aprovado`; aprovação operacional pendente não bloqueia trabalho intermediário, mas bloqueia a homologação final.

## Teste

Criar `tests/meta-harness/06-direcionamento-contrato.test.mjs`, reutilizando helpers adequados. Casos mínimos:

- Inventário completo e arquivo adicional sem classificação; omissão de arquivo ou seção material; seção comum sem justificativa.
- Campo editorial remetendo apenas a uma adaptação geral: falha de revisão registrada, sem fingir que busca textual mede compreensão.
- Mapa versão 1 preservado, versão 2 válida, rodada desconhecida e fase impossível.
- Manifesto histórico conferido contra Git; adulteração de evidência, hash ou omissão reprovam.
- Manifesto atual completo; alteração de arquivo corrente reprova mesmo com homologação antiga aprovada.
- Registro atual pendente aceito como pendente; registro que afirma conclusão com pendência reprovado.

Testes de conteúdo estruturado usam mutações temporárias ou em memória. Não editar o histórico real para produzir uma falha. Casos de revisão semântica têm parecer e evidência; não são convertidos em um teste que procura a palavra “editorial”.

## Implementação mínima

### 1.1 Cobertura e contratos

Ler os arquivos por família e registrar seções, evidências e deltas necessários. Completar a matriz sem inventar alterações para componentes suficientes. Consolidar o contrato desta rodada e exemplos de seleção dos dois tipos.

### 1.2 Prova histórica e prova corrente

Observar a limitação do teste atual de manifesto em cópia temporária: um delta legítimo não pode ser aceito regravando a homologação antiga. Implementar a separação e os negativos acima. Preservar testes de conservação, links e registros já existentes; eles continuam cobrindo a árvore ou o histórico correspondente.

### 1.3 Rastreabilidade e handoff

Evoluir o mapa com compatibilidade explícita; registrar ajustes previstos por lote e o primeiro delta executado. Atualizar a instrução de manutenção da raiz para localizar este plano aprovado e definir os dois contextos conforme `DT-02`: desenvolvimento de sistemas e produção editorial, com organização e ferramentas escolhidas pelo cliente. Não mudar os artefatos `template-base/core/AGENTS.md` nesta fase. Registrar manifesto corrente após revisão, sem modificar evidências de novembro.

Cada subetapa segue contrato → prova → implementação → gate. Validadores não serão escritos antes dos formatos e exemplos que validam.

## Quality Gate

```bash
node --test tests/meta-harness/06-direcionamento-contrato.test.mjs
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite:** comandos retornam `0`; todos os caminhos têm classificação por seção; prova histórica preservada; prova corrente detecta deltas não registrados; nenhuma conclusão atual derivada do estado antigo. Auditor revisa a semântica do inventário antes de autorizar o primeiro lote de conteúdo.

## Handoff

Atualizar estado, rodada no mapa e decisão sobre evidências. Próximo passo: invariantes do Anel 1. Se o manifesto não corresponder à revisão histórica indicada, parar e localizar a revisão correta antes de alterar sua associação; não fabricar uma correspondência.
