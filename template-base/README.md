# Bases Operacionais do Meta-Harness

Escolha pelo produto principal do escopo. Cada base contém **25 documentos completos**, com procedimentos, campos e exemplos próprios. A adoção seleciona **arquivos completos**; as decisões particulares vêm do projeto cliente.

| Tipo | Núcleo | Perfil |
| :--- | :--- | :--- |
| Desenvolvimento de sistemas | [AGENTS](desenvolvimento-sistemas/core/AGENTS.md) | [Perfil](desenvolvimento-sistemas/perfil.md) |
| Produção editorial | [AGENTS](producao-editorial/core/AGENTS.md) | [Perfil](producao-editorial/perfil.md) |

Sistemas abrange construção, evolução, documentação e manutenção de sistemas, conforme organização e ferramentas locais. Editorial abrange criação, pesquisa, redação e revisão de livros, artigos, blogs e outras obras. Documentação integrante de um sistema segue seu escopo; um texto técnico independente pode ser editorial.

## Adoção

Em projeto com acervo prévio relevante, use a [Fase 0](../mh-kit/bootstrap/00-triagem-e-posicionamento.md) e o [modelo comum do dossiê](../mh-kit/bootstrap/dossie-adocao.tpl.md). Qualifique as informações, organize o necessário e atualize o dossiê por lote, com fontes, IDs, mapa de preenchimento e pendências. Use o mapa para preencher os campos da base escolhida, preservando seus procedimentos completos. O dossiê registra a adoção fora do núcleo diário; a memória corrente segue nos artefatos locais após a instalação.

1. Inspecione instruções, arquivos, decisões e aceite existentes. Use o [bootstrap](../mh-kit/bootstrap/01-ativar-anel-1.md) e a [matriz explicativa](../mh-kit/README.md) durante a adoção.
2. Fixe tipo e escopo, lacunas, plano de arquivos e diferenças. Conflitos estruturais exigem decisão; autorização já dada vale para seu escopo.
3. Aplique a [proteção dos arquivos da instância](configuracao/protecao-dos-arquivos.md) às ferramentas existentes. Copie núcleo, perfil, cinco cartões essenciais e três artefatos do Anel 1 da base escolhida. Preencha campos com fatos e decisões rastreáveis. Preserve os procedimentos; remova comentários de preenchimento e exemplos não adotados depois da conferência.
4. Valide rotas, limites e aceite real. A cópia local opera com seus arquivos; não depende da matriz, dos testes ou da outra base.

## Mapa de Cópia

Origem relativa à base escolhida (`desenvolvimento-sistemas/` ou `producao-editorial/`):

| Origem | Destino no cliente | Ativação |
| :--- | :--- | :--- |
| `core/AGENTS.md` | `AGENTS.md` | Anel 1; reconciliar instruções existentes |
| `perfil.md` | `.context/guides/<tipo>.md` | Anel 1 |
| `core/ide-pointers.md` | Ponteiro do ambiente escolhido | Somente o bloco do ambiente usado |
| `protocols/01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md`, `09-recusa-e-parada.md` | Mesmos nomes em `.context/protocols/` | Essenciais do Anel 1 |
| Demais quatro arquivos em `protocols/` | `.context/protocols/` | Quando necessários; fallback no núcleo |
| `templates/anel-1/invariants.tpl.md` | `.context/invariants.md` | Anel 1; ≤1.000 tokens preenchido |
| `templates/anel-1/arbiter-guide.tpl.md` | `.context/arbiter-guide.md` | Anel 1; contrato real do aceite |
| `templates/anel-1/state.tpl.md` | `.context/state.md` | Anel 1; ≤1.500 tokens |
| `templates/anel-2/directory-topology.tpl.md` | `.context/directory-topology.md` | Anel 2; soma com invariantes ≤2.500 |
| `templates/anel-2/adr.tpl.md` | `.context/adr/<numero>-<decisao>.md` | Decisão estrutural |
| `templates/anel-2/anti-patterns.tpl.md` | `.context/anti-patterns.md` | Incidentes observados |
| `templates/anel-3/INDEX.tpl.md` | `.context/INDEX.md` | Navegação por contexto necessária |
| `templates/anel-3/glossary.tpl.md` | `.context/glossary.md` | Deriva de termos demonstrada |
| `templates/anel-3/skill.tpl.md` | `.context/skills/<nome>.md` | Tarefa recorrente 3+x |
| `templates/anel-3/turn-templates.tpl.md` | `.context/workflows/turn-templates.md` | Coordenação de turnos necessária |
| `templates/anel-3/stage-evolution.tpl.md` | `.context/workflows/stage-evolution.md` | Estágios com permissões/aceites distintos |
| `templates/anel-3/introspection-mcp.tpl.md` | `.context/guides/introspection-mcp.md` | Gargalo comprovado; não instala ferramenta |
| `guardrails/adversarial-redteam.tpl.md` | `.context/calibration/adversarial-redteam.md` | Calibração pertinente |

Anel 2 exige dois sinais de complexidade ou erro crítico recorrente. No Anel 3, cada módulo tem gatilho próprio; não copie todos por conveniência. INDEX lista somente arquivos instalados.

## Scripts Compartilhados

Fonte única: [fronteiras](guardrails/check-boundaries.mjs) e [higiene](guardrails/check-context-hygiene.mjs). Quando aplicáveis e escolhidos, copie para `scripts/harness/`. Requerem Node ≥18; a instância editorial pode usar revisão manual sem adotá-los. Configure políticas locais e confira cobertura; script sem política não prova a arquitetura do cliente. O verificador da distribuição não é gate do produto.

## Preservação e Reaplicação

Registre `base/arquivo e versão → decisão/fato e origem local → destino → prova/pendência`. Compare fonte anterior, fonte nova e cópia personalizada. Sem delta necessário, não escreva. Conflito entre regra nova e decisão local exige checkpoint; não substitua AGENTS, estado, fontes, ADRs ou personalizações indiscriminadamente.

Mudança de tipo exige migração explícita por componente. Escopos independentes precisam de fronteiras e roteamento próprios. Aprovação de instalação não prova o produto, e texto aprovado não autoriza publicação.
