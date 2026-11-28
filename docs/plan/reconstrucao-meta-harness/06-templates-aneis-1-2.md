# Fase 6 — Artefatos dos Anéis 1 e 2

**Dependência:** fase 5. **Escopo:** seis guias e seis moldes em `templates/anel-1/` e `templates/anel-2/`.

## Especificação

Explicar como invariantes, estado e critérios de verificação formam o Anel 1; como anti-padrões, ADR e topologia entram separadamente no Anel 2. O guia precisa ensinar a preencher e manter cada artefato com evidências do cliente. **Reparar os moldes atuais, hoje amplos demais e pouco orientadores:** cada um deve orientar a seleção de conteúdo e a atualização do arquivo instanciado, sem carregar decisões tomadas para um produto anterior.

## Contrato/Schema

Para cada artefato, registrar: origem dos dados, campos exigidos quando instalado, campos opcionais, exemplo preenchido por tipo de projeto quando a diferença for material, verificação aplicável, critérios de qualidade e momento de atualizar/remover. O **molde também contém instruções curtas de preenchimento e manutenção**, suficientes para o agente local usar o artefato sem a matriz. `invariants.md` guarda restrições locais verificáveis; `state.md` é livro-razão compacto; o guia de árbitro descreve alcance do gate. Uma ADR não obriga `directory-topology.md`; este só aparece quando há fronteira real. Anti-padrões vêm de falhas observadas e incluem caminho permitido.

**Validação antes da implementação:** revisar os seis contratos de artefato e sua relação com o manifesto. Resolver qualquer conflito entre campo obrigatório do molde e os cenários de monorepo ou produção editorial antes de editar os arquivos alvo.

## Teste

Criar primeiro `mh-kit/tests/06-artefatos-base.test.mjs`. Um monorepo de sistemas precisa gerar Anel 1, registrar escopos e poder acrescentar ADR sem impor topologia em camadas; o gate deve apontar apenas para verificações locais existentes e partes afetadas. Uma obra editorial precisa registrar objetivo, fontes, revisão e verificação mesmo sem runner. Negativos: link ou campo obrigatório inválido, política de ferramenta ou serviço herdada, requisito de compilação para texto e molde que deixa sem orientação a verificação ou o próximo passo. A fixture deve partir dos moldes reais de `template-base/`, não de Markdown fabricado pelo teste.

## Implementação mínima

Reconstituir os seis guias explicativos e **reparar os seis moldes instanciáveis** até satisfazerem o contrato de orientação e preenchimento. Exemplos específicos ficam em perfis de tipo ou capacidades selecionadas, não como política universal. Atualizar manifesto e inventário com os pares finais.

## Quality Gate

```bash
node --test mh-kit/tests/06-artefatos-base.test.mjs
node mh-kit/guardrails/verify-portability.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** todos retornam `0`; as fixtures usam os moldes reais, rejeitam regras herdadas e aceitam ADR modular. **Auditor:** seguir os guias para preencher cada artefato sem presumir uma topologia de cliente. Registrar cobertura e lacunas em `state.md`.
