# Proteção dos arquivos do Meta-Harness

A formatação dos arquivos de contexto é deliberada. Reescritas automáticas podem expandir tabelas e espaços, aumentar o consumo de contexto ou alterar evidências preservadas. A proteção consiste em excluir os arquivos do Meta-Harness dessas operações.

## Caminhos a proteger

| Escopo | Caminhos a ignorar na reescrita automática |
| :--- | :--- |
| Distribuição deste kit | `AGENTS.md`, `README.md`, `.context/`, `mh-kit/`, `template-base/`, `docs/context/` e `docs/plan/` |
| Instância no cliente | `AGENTS.md`, `.context/` com todo seu conteúdo, ponteiros instalados e scripts do Meta-Harness copiados para o cliente, usualmente em `scripts/harness/` |

Os caminhos são relativos à raiz de cada escopo. A IA deve identificar os destinos reais da instalação. Em diretórios compartilhados com o produto, a exclusão alcança somente os arquivos pertencentes ao Meta-Harness. Ponteiros e scripts entram na proteção quando efetivamente instalados.

## Alcance

A exclusão vale para formatação, correções automáticas e outras reescritas feitas por ferramentas, incluindo ações ao salvar e hooks. Código, documentação e textos do produto continuam sujeitos às regras locais.

Edições intencionais dos arquivos do Meta-Harness permanecem permitidas. Os gates e as verificações de leitura continuam ativos. Ao mudar ferramentas ou caminhos, a IA confere a cobertura e preserva configurações existentes.

A [instrução para a IA](../../template-base/configuracao/protecao-dos-arquivos.md) define esse escopo na adoção. Configuração escrita precisa de verificação local; resultado não verificado fica pendente.
