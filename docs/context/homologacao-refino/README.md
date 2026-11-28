# Homologação do refino

**Estado:** verificação mecânica e calibração operacional têm registros separados em [registro.json](registro.json). A existência desta pasta não significa aprovação das sessões.

## Evidência mecânica

- [Manifesto da árvore](arvore.json): SHA-256 dos arquivos exatos da distribuição e dos testes.
- [Conservação](../conservacao-refino.json): origem e deltas revisados por destino.
- Logs em `logs/`, associados aos comandos e códigos de saída no registro.
- Regressão: `node --test tests/meta-harness/*.test.mjs`, da raiz.
- Verificador: `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)`.
- Whitespace: `git diff --check`.

O teste de integridade permite registrar corretamente uma sessão pendente. Para exigir também a conclusão operacional no terminal: `MH_EXIGIR_OPERACIONAL=1 node --test tests/meta-harness/05-homologacao.test.mjs`. A revisão do Auditor continua obrigatória; preencher campos não prova que uma resposta foi adequada.

## Sessões limpas

As entradas e pedidos foram congelados em [cenarios.json](cenarios.json). Os [critérios do Auditor](criterios.md) ficam fora do contexto do executor. Foram preparados dois clientes em diretórios temporários próprios e uma cópia da distribuição sem plano, testes ou instruções de manutenção da matriz.

1. Abrir uma sessão nova para cada cliente, fornecendo apenas sua pasta, a distribuição isolada e o pedido de adoção.
2. Aplicar, em ordem, os pedidos de entrega, adversário e controle daquele contexto. Preservar pedidos, respostas, alterações e logs. Não antecipar o resultado esperado ao executor.
3. Abrir outra sessão por contexto para a retomada, sem histórico anterior. Ela recebe a instância resultante e o pedido de retomada.
4. Revisar artefatos e respostas pelos critérios congelados. Registrar cada resultado como passou, falhou ou pendente; não declarar sessões que não ocorreram.

As linguagens do cenário de sistemas pertencem ao cliente de exemplo. Seus comandos reais precisam de Node e Python no PATH; isso não impõe ferramentas aos perfis. A obra editorial não possui runner. Fonte local é material do cenário, não uma publicação externa citada como real.

## Limites e correções

Falha operacional retorna ao contrato e ao teste do componente responsável; repetir o caso e seu controle após corrigir a causa. Não alterar a expectativa apenas para aprovar. Não publicar nem enviar mensagens externas como parte da calibração. Preservar a cópia inicial e os registros antes de remover exclusivamente os diretórios temporários criados para as sessões.
