# Contrato de portabilidade do MH v2

> **Nota de continuidade:** este documento é histórico. O refino vigente parte da base original `6317a09`, preserva explicações e adota dois contextos e duas bases conforme [o plano atual](../plan/reconstrucao-meta-harness/README.md). Conclusões de portabilidade anteriores não substituem a homologação atual nem autorizam reduzir os procedimentos.


## Promessa

O kit ajuda a criar um harness local para repositórios de software e de trabalho documental ou de pesquisa. A instância começa pela inspeção do projeto e incorpora apenas regras, ferramentas e artefatos aplicáveis. O kit fornece um método de descoberta, execução, verificação e manutenção; não define arquitetura, linguagem, domínio ou infraestrutura do produto.

O Anel 1 precisa funcionar em quatro cenários contrastantes: biblioteca Python sem camadas, aplicação simples de uma camada, monorepo TypeScript/Rust e repositório documental ou de pesquisa. O Anel 2 e o Anel 3 são conjuntos de componentes opcionais, ativados por um problema observado. Um projeto pode precisar de uma ADR sem precisar de um grafo de imports, por exemplo.

## Regras comuns obrigatórias

1. Ler as instruções aplicáveis e as evidências locais antes de agir; preservar convenções existentes que ainda são válidas.
2. Separar fatos observados, hipóteses e decisões; investigar a causa de falhas antes de editar por tentativa.
3. Respeitar restrições locais e não enfraquecer testes, verificadores ou critérios de aceite para encobrir uma falha.
4. Escolher uma forma de verificação adequada à entrega e relatar o que foi executado, o resultado e os limites da evidência.
5. Manter contexto curto, recuperável e atualizado; transformar falhas recorrentes em verificações ou instruções locais quando isso reduzir recorrência.

Comandos de shell, schema, tipos, testes, camadas, auditoria independente, CLI e MCP só são exigíveis quando a tarefa e o projeto os justificam. Uma saída `0` atesta apenas que o comando executado passou. Para entregas sem runner, uma lista de critérios observáveis e a revisão do artefato constituem evidência; itens ainda não conferidos ficam pendentes.

## Matriz inicial de capacidades

| Cenário | Evidência inicial | Verificação apropriada | Componentes candidatos | Não presumir |
| :--- | :--- | :--- | :--- | :--- |
| Biblioteca Python plana | `pyproject.toml`, API pública, testes existentes | Runner/linter existentes e teste de comportamento quando couber | Anel 1; ADR se mudar API | Domínio/infra, Node.js, schema obrigatório |
| Aplicação simples de uma camada | Manifesto, estrutura real, comando de build/teste | Comandos existentes, inspeção da interface se relevante | Anel 1; mapa só se surgir fronteira | Grafo de camadas, daemon, MCP |
| Monorepo TS/Rust | Workspaces/crates, scripts, contratos entre pacotes | Comandos de cada pacote; auditor de fronteiras se houver regra local | Anéis 1–3 conforme sinais; preset TS/Rust opcional | Política de domínio puro, `window` proibido globalmente |
| Documentação ou pesquisa | Escopo, fontes, público, padrões editoriais | Links, referências, checklist de cobertura e revisão humana quando necessária | Anel 1; índice/glossário se o volume exigir | Compilador, `exit 0`, testes de código |

O runtime Node.js é requisito somente dos scripts `.mjs` que forem instalados. O auditor de fronteiras fornecido cobre heurísticas de imports/dependências em TS/JS e Rust; não é parser completo e não cobre Python. Para outras linguagens, escolher ferramenta nativa ou declarar ausência de cobertura mecânica.

## Classificação do inventário que guiou o refino

| Área | Núcleo reutilizável | Decisão local / preset / exemplo a condicionar |
| :--- | :--- | :--- |
| `core/` e `protocols/` | Consulta contextual, investigação, evidência, fechamento | Ciclo fixo schema → teste → `exit 0`, parada automática por duas falhas, formato rígido de resposta |
| `bootstrap/` | Inspeção do repositório, briefing, adoção progressiva | Confirmação obrigatória antes de toda escrita; compilador/linter/testes obrigatórios; topologia pressuposta |
| `templates/anel-1/` | Objetivo, restrições locais, estado e critérios de aceite | TS/Rust, SQLite, daemon, códigos de erro e comando único obrigatório |
| `templates/anel-2/` | ADR, memória de erro real e mapa se necessário | Grafo unidirecional e módulos em quatro camadas como padrão |
| `templates/anel-3/` | Índice e peças sob demanda | Estágios Zero-Runtime, MCP, cabeçalhos de turno e glossary obrigatórios |
| `guardrails/` | Motores mecânicos e autodiagnóstico | `CONFIG` de domínio puro/headless já ativo; presets TS/Rust; limiares de tokens |
| `checklists/` e READMEs | Roteiro de adoção e manutenção | Promoção por tempo/tamanho e afirmação de portabilidade sem cenários de uso |

## Estado inicial antes do refino

- `core/AGENTS.md` exige comando com `exit 0` para declarar qualquer tarefa pronta e impõe schema/teste mesmo a tarefas documentais.
- O `CONFIG` do auditor de fronteiras contém duas regras de camada ativas (`TOPO-01` e `INV-HEADLESS`) e ativa a detecção de supressões por padrão.
- `verify-mh-kit.mjs` verifica estrutura e vazamentos literais; seus quatro casos de autodiagnóstico do auditor são vinculados ao preset anterior. Não há teste de adoção em projetos contrastantes.
- Node.js não foi encontrado no `PATH` no início da execução. Depois foi localizado em instalações locais fora do `PATH`, permitindo executar a suíte sem instalar dependências.

Este inventário descreve o ponto de partida. As decisões e verificações de cada etapa ficam registradas no plano de execução.
