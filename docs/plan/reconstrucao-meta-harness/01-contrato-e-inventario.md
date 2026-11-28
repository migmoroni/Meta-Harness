# Fase 1 — Contrato, inventário e rastreabilidade

**Dependência:** aprovação do [plano](README.md). **Escopo:** contratos e testes do kit; nenhuma transferência de arquivo copiável nesta fase.

## Especificação

Comparar a versão anterior (`476a6254bee6858b363a2956b22b9330dd43645e`) com o estado atual, inclusive alterações não commitadas. Identificar os conceitos que explicavam o funcionamento do MH v2 e decidir seu destino sem usar quantidade de linhas como critério. Registrar explicitamente as decisões herdadas de produto, linguagem ou ferramenta e os procedimentos gerais perdidos. A classificação respeita os dois tipos definidos pelo usuário.

## Contrato/Schema

1. Criar `docs/context/inventario-recuperacao.md` com, para cada arquivo conceitual alterado: conceitos originais, estado atual, destino proposto, motivo e fase responsável. Categorias permitidas: `metodo-geral`, `condicional`, `perfil-de-tipo`, `capacidade-opcional`, `exemplo`, `descartar-com-motivo`. Registrar também **instruções operacionais ausentes nos moldes atuais**, não só explicações ausentes no guia.
2. Criar `mh-kit/manifesto-componentes.json`. Cada entrada terá `id` único, `categoria`, `guia`, `molde` (`null` para componente não instalável), `anel`, `perfil`, `condicaoDeAtivacao`, `requer`, `conflitos` e `origem`. Paths são relativos à raiz, não podem sair do repositório; `perfil` admite apenas `comum`, `desenvolvimento-sistemas` ou `producao-editorial`. Capacidades opcionais são componentes, não novos tipos. `condicaoDeAtivacao` distingue núcleo, seleção de um dos dois contextos, gatilho observado e decisão local.
   Nesta fase, caminhos futuros são validados como contrato e podem ainda não existir; sua existência física será verificada nas fases de migração correspondentes.
3. Fixar no contrato editorial as oito perguntas do [plano mestre](README.md#4-contrato-editorial-e-de-componentes). Fixar também a suficiência mínima do molde local: entrada de trabalho, roteamento de contexto, escolha de procedimento, critério de aceite, verificação, resposta a falha e handoff. Mudança nesse contrato durante implementação exige revisão da fase, nunca ajuste silencioso para fazer o teste passar.
4. Registrar aceite ou substituição das [ADRs propostas](adr/ADR-001-duas-bases.md), [ADR-002](adr/ADR-002-prova-e-cobertura.md) e [ADR-003](adr/ADR-003-composicao-por-tipo.md) após a aprovação do plano. O [state.md](state.md) inicia o handoff real.

**Validação antes da implementação:** revisar schema e categorias contra um componente de cada tipo; executar o teste de contrato assim que criado. Não mover nem reescrever guia/molde enquanto o contrato falhar.

## Teste

Criar primeiro `mh-kit/tests/01-contrato.test.mjs` com Node nativo. O teste deve demonstrar falha inicial para: ID duplicado, categoria inválida, caminho que escapa do repositório, componente copiável sem par, perfil sem condição de seleção, terceiro tipo não aprovado e arquivo antigo relevante sem classificação. Um caso válido com componente somente do kit deve passar. O inventário deve ser conferido também por auditoria humana dos conceitos, pois nomes de seções não provam que seu sentido foi preservado. Registrar fronteiras entre os dois perfis e os contextos internos de cada um, sem criar subtipos.

## Implementação mínima

Preencher o inventário e o manifesto; tornar `verify-mh-kit.mjs` executável a partir da raiz por resolução do próprio caminho, sem alterar sua cobertura declarada. Manter o conteúdo operacional atual intocado até a fase 2.

## Quality Gate

Da raiz do repositório, com Node.js disponível no `PATH`:

```bash
node --test mh-kit/tests/01-contrato.test.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** todos retornam código `0`; os casos negativos do teste são detectados e a lista de classificação cobre todos os arquivos conceituais alterados. **Auditor:** confrontar ao menos os conceitos de anéis, modos, contratos, barreiras, diagnóstico, auditoria e higiene com a versão anterior e verificar as justificativas. Registrar no `state.md` lacunas não resolvidas antes de seguir.
