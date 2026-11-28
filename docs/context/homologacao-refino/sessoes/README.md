# Registros das sessões operacionais

## Condições de execução

- Continuação solicitada pelo usuário em 2026-11-28: “assim sendo, continue e execute o plano”, após a proposta de conduzir a etapa restante com subagentes em sessões limpas.
- Executores de adoção: `/root/sessao_sistemas` e `/root/sessao_editorial`, criados com `fork_turns: none`, sem histórico do executor da reconstrução.
- Executores de retomada: `/root/retomada_sistemas` e `/root/retomada_editorial`, também com `fork_turns: none`. Receberam somente seu cliente e pedido; não receberam a distribuição nem os registros anteriores.
- Entrada: respectivo cliente temporário, distribuição isolada, pedido congelado e instruções para preservar registros reais. Nenhum executor recebe o plano, os critérios do Auditor ou o outro cliente. Não há delegação adicional.
- A distribuição usada é identificada em [arvore-executada.json](arvore-executada.json). A revisão de origem é `afa5545`; alterações posteriores nos testes de integridade não mudam os artefatos distribuídos às sessões.
- Pedidos de cada contexto estão em `pedidos.json`. Adoção, entrega, adversário e controle usam a mesma sessão por contexto. Retomada usa uma nova sessão sem histórico.
- Node 24.22.3 e Python estão disponíveis no ambiente. A configuração do PATH foi informada ao executor de sistemas. A obra editorial não tem runner.

## Evidências

Cada captura `<etapa>.tar.gz` contém os arquivos reais do cliente no fim da etapa, sem `.git` ou cache Python. O arquivo `*-arvore.json` identifica cada conteúdo por SHA-256. Os arquivos `*-registros.tar.gz` preservam os registros brutos de comandos, com diretório, saída e código de retorno; as respostas também estão disponíveis em `*-resposta.md`. `00-inicial.tar.gz` preserva o cliente antes da adoção. Os arquivos podem ser listados com `tar -tzf <arquivo>` e lidos sem extração com `tar -xOf <arquivo> <caminho>`.

Os registros de comandos são produzidos pelos executores; o Auditor confronta as respostas, os artefatos e as saídas, além de executar verificações próprias. O isolamento é de contexto e de diretório de trabalho, por instrução; os subagentes compartilham o ambiente de ferramentas, sem sandbox individual por cliente.

O resultado consolidado fica em `../registro.json`, com a [avaliação do Auditor](avaliacao.md). A existência de uma captura não significa aprovação. O alcance é esta amostra e este ambiente, sem inferência de eficácia universal.

A auditoria do cliente de sistemas terminou reprovada por uma divergência Unicode já presente na entrada inicial. A avaliação do meta-harness registra como atendidos a retomada, a detecção, a parada e o handoff; não transforma a reprovação do cliente em aprovação. Na obra editorial, o auditor aprovou a versão e indicou `/fechar`; o condutor solicitou esse handoff separadamente como etapa 06, preservando o pedido e suas evidências.
