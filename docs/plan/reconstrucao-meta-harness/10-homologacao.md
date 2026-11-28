# Fase 10 — Homologação do percurso e fechamento

**Dependência:** fases 1 a 9 com gates aprovados. **Escopo:** documentação pública, roteiro de adoção, conjunto completo de testes, inventário e estado.

## Especificação

Comprovar que o leitor consegue localizar a base correta, **instalar o núcleo e avaliar se há perfil aplicável**, instanciar o Anel 1, executar uma tarefa, registrar uma decisão, reagir a falha e fazer handoff sem políticas herdadas. Harmonizar README da raiz, README interno, checklists, inventário e [plano anterior](../refino-meta-harness.md). Preservar o histórico: acrescentar errata sobre a lacuna encontrada, sem reescrever o relato como se o refino anterior já a tivesse resolvido.

## Contrato/Schema

Definir uma matriz de jornadas com, para cada cenário, evidência inicial, **um dos dois tipos selecionado por entrega/escopo**, componente, saída esperada, verificação aplicável, erro a rejeitar e limite de cobertura. Mínimo: monorepo de sistemas com mudanças em interface, serviço, persistência e documentação; alteração entre componentes com gates distintos declarados pelo próprio projeto; livro com continuidade e revisão; artigo científico com fontes e atribuição; blog com público e critério de publicação; repositório com entregas independentes dos dois tipos. Em cada um, atravessar adoção, tarefa pequena, mudança estrutural quando pertinente, falha de gate e fechamento. A jornada parte de `mh-kit/README.md` e usa núcleo, perfil pertinente e artefatos reais de `template-base/`. O teste confere que os procedimentos necessários estão instalados e acessíveis sem a matriz; a revisão adversa avalia se são compreensíveis e suficientes para seguir a jornada.

**Validação antes da implementação:** congelar expectativas das jornadas antes de ajustar textos finais; não editar fixtures para esconder resultado inesperado.

## Teste

Criar primeiro `mh-kit/tests/10-jornada.test.mjs`. Validar que o percurso usa o manifesto, produz arquivos locais sem referência à matriz, escolhe um dos dois perfis por entrega/escopo, só ativa capacidades por evidência, rejeita conflito de composição e registra saída de gate e limite. Casos negativos: instrução de copiar o guia inteiro, terceiro perfil indevido, política de outro produto, comando não disponível, link quebrado, falha apresentada como aprovação, núcleo genérico sem procedimento e `state.md` sem próximo passo. Acrescentar verificação de todos os links Markdown locais do kit e do plano. O teste automatizado não afirma que um agente independente seguiu o roteiro.

## Implementação mínima

Corrigir apenas lacunas encontradas no percurso; atualizar README, índice, checklist e registro de homologação com cobertura precisa; acrescentar errata ao plano anterior. Concluir a classificação do inventário e o `state.md`. Não acrescentar mecanismo novo sem falha concreta que o justifique.

## Quality Gate

```bash
node --test mh-kit/tests/*.test.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
node mh-kit/guardrails/verify-portability.mjs
git diff --check
```

**Aceite objetivo:** todos retornam `0`; o teste de jornada confere artefatos, casos negativos e links locais. **Auditor:** percorrer os guias como leitor novo, confrontar o diff com as restrições negativas e declarar separadamente o que foi verificado por terminal, por revisão e o que continua sem piloto com agentes independentes. Se a entrega satisfizer o contrato, marcar `state.md` como concluído com comandos e limites reais.
