# Mapa de diretórios e fronteiras — <projeto>

Use este arquivo apenas quando a localização de responsabilidades ou as dependências entre partes gerarem erro ou custo de descoberta. Documente a estrutura observada, não uma arquitetura idealizada. Uma aplicação de uma camada pode dispensar grafo de imports.

## Estrutura relevante

| Caminho existente | Responsabilidade | Fonte da decisão |
| :--- | :--- | :--- |
| `<diretório real>` | `<papel concreto>` | `<manifesto, ADR ou convenção local>` |

## Fronteiras que precisam de fiscalização, se houver

| ID | Origem | Relação permitida/proibida | Motivo | Verificação |
| :--- | :--- | :--- | :--- | :--- |
| `TOPO-01` | `<prefixo real>` | `<import, dependência ou acesso específico>` | `<risco observado>` | `<ferramenta que cobre ou revisão manual>` |

Remova a tabela de fronteiras se ela não se aplicar. Se usar o auditor fornecido pelo kit, configure somente regras respaldadas por esta tabela e confira a cobertura por linguagem. Não presuma domínio puro, adaptadores, UI, daemon ou fluxo unidirecional.
