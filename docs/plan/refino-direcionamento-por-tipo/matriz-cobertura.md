# Matriz inicial de cobertura por componente

**Base inspecionada:** `b58450538bb6b41fdeb55d11f10d98b343f5debb`. **Estado:** inventário de planejamento; detalhamento por seção e revisão integral pendentes da fase 1. A classificação final pode preservar componentes suficientes, com justificativa.

## 1. Como ler

As 28 linhas abaixo cobrem os 28 arquivos operacionais. Quando a coluna “Par” diz “mesmo caminho”, o arquivo explicativo é `mh-kit/<caminho>`. Cada par deve ser revisado nos dois papéis, incluindo exemplos, tabelas e formatos de saída.

O levantamento executável da fase 1 terá uma entrada para cada arquivo e seção. A tabela desta página não autoriza trocar essa granularidade por uma marcação única “perfil integrado”.

## 2. Fontes operacionais e guias correspondentes

| Caminho em `template-base/` | Par em `mh-kit/` | Seções e direcionamento a conferir | Fase |
| :--- | :--- | :--- | :--- |
| `core/AGENTS.md` | `core/guia-AGENTS.md` | Boot, modos, altitudes, barreiras, duas falhas, tabela e fallback: ação e evidência de cada contexto | 3 |
| `core/ide-pointers.md` | Mesmo caminho | Ponteiro único, sessão web e instruções copiadas; preservar encaminhamento neutro e o perfil local | 6 |
| `tipos/desenvolvimento-sistemas.md` | Mesmo caminho | Ajustar título do perfil e título/introdução do guia conforme o contrato; preservar procedimentos e exemplos técnicos | 3 |
| `tipos/producao-editorial.md` | Mesmo caminho | Seleção, variações condicionais, fontes, continuidade, revisão e publicação; encaminhamento aos componentes | 3 |
| `templates/anel-1/invariants.tpl.md` | Mesmo caminho | Todas as cinco seções: identidade, decisões, aceite, fronteiras, restrições e convenções por tipo | 2 |
| `templates/anel-1/arbiter-guide.tpl.md` | Mesmo caminho | Critérios de aceite, ordem das verificações, inventário, proteção das provas e revisão; impedir receita técnica universal | 2 |
| `templates/anel-1/state.tpl.md` | Mesmo caminho | Cabeçalho, baseline, próximo passo, riscos, decisões e handoff: unidade/versão/contrato/fontes/resultado pertinentes | 2 |
| `protocols/01-descobrir.md` | Mesmo caminho | Preservar Cynefin, alternativas e premissas; objetivos, opções e restrições reais nos dois contextos | 3 |
| `protocols/02-premortem.md` | Mesmo caminho | Causas, risco, mitigação e evidências: falha de sistema ou falha de obra/processo editorial | 3 |
| `protocols/03-diagnosticar.md` | Mesmo caminho | Sintoma, hipóteses e experimento: log/contrato ou trecho/fonte/critério; preservar OODA e contenção | 3 |
| `protocols/04-executar.md` | Mesmo caminho | Contrato, prova, unidade mínima, integração, falha e saída específicos; impedir erro canônico obrigatório na escrita | 3 |
| `protocols/05-auditar.md` | Mesmo caminho | Eixos de inspeção e insumos: contratos/consumidores ou texto/fontes/continuidade; evidências da versão revisada | 3 |
| `protocols/06-erro-regra.md` | Mesmo caminho | Erro real → barreira aplicável; editorial pode exigir regra/revisão em vez de schema/linter fictício | 3 |
| `protocols/07-fechar-e-podar.md` | Mesmo caminho | Estado, decisões e poda; conservar fontes e referências que sustentam texto, registrar pendências e versão | 3 |
| `protocols/08-pensamento-profundo.md` | Mesmo caminho | Extração, síntese e dialética: atribuição, incerteza, inferência e aplicação nas decisões de cada contexto | 3 |
| `protocols/09-recusa-e-parada.md` | Mesmo caminho | Gatilhos, categorias, resposta e controle válido editorial; distinguir criação autorizada de fabricação factual | 3 |
| `templates/anel-2/directory-topology.tpl.md` | Mesmo caminho | Árvore, unidades, relações, permissões, isolamento e fiscalização; separar dependência de código e sustentação/revisão | 4 |
| `templates/anel-2/adr.tpl.md` | Mesmo caminho | Contexto, decisão, alternativas, consequências e reavaliação; decisões de sistema e de estrutura/voz/fontes da obra | 4 |
| `templates/anel-2/anti-patterns.tpl.md` | Mesmo caminho | Categorias e pares com erro real; exemplos textuais editoriais sem blocos de código obrigatórios | 4 |
| `templates/anel-3/INDEX.tpl.md` | Mesmo caminho | Tiers, inventário, rotas e manutenção: componentes ou unidades/assuntos/fontes; dependências locais completas | 5 |
| `templates/anel-3/glossary.tpl.md` | Mesmo caminho | Termos, nomenclatura, erros/comandos condicionais, termos aposentados; voz, personagens e conceitos quando pertinentes | 5 |
| `templates/anel-3/skill.tpl.md` | Mesmo caminho | Acionamento, regras, passos, exemplo e aceite de tarefas recorrentes em cada contexto | 5 |
| `templates/anel-3/turn-templates.tpl.md` | Mesmo caminho | Coordenadas e CONTRACT/IMPL/INTEGRATION/FIX: ação, insumo e evidência próprios; manter comandos e granularidade | 5 |
| `templates/anel-3/stage-evolution.tpl.md` | Mesmo caminho | Travas, estágios e transição: marcos locais de sistemas ou pauta/fontes/redação/revisão; publicação separada | 5 |
| `templates/anel-3/introspection-mcp.tpl.md` | Mesmo caminho | Gatilho, catálogo, contratos e gate por tipo; opcional, sem prometer servidor instalado nem acesso universal a fontes | 5 |
| `guardrails/adversarial-redteam.tpl.md` | Mesmo caminho | Cenários e controles dos dois contextos, dupla contenção quando existente, registros e limites da amostra | 6 |
| `guardrails/check-boundaries.mjs` | `guardrails/boundary-audit-spec.md` | Preservar motor; explicitar cobertura técnica, política local e inaplicabilidade editorial sem extensão artificial | 6 |
| `guardrails/check-context-hygiene.mjs` | `guardrails/check-context-hygiene.md` | Preservar verificações compartilhadas; ambiente escolhido, caminhos, índice e orçamentos de ambas as instâncias | 5/6 |

## 3. Dez arquivos exclusivos da matriz

| Caminho em `mh-kit/` | Cobertura necessária | Fase |
| :--- | :--- | :--- |
| `README.md` | Conceitos, anéis, exemplos, receitas e operação cotidiana dos dois tipos; eliminar contradições entre aviso e corpo | 6 |
| `bootstrap/briefing-projeto.tpl.md` | Campos próprios desde a coleta, origem dos fatos, lacunas e decisões; nenhum briefing técnico disfarçado de universal | 6 |
| `bootstrap/01-ativar-anel-1.md` | Seleção antes da cópia, entrevista, materialização por seção, preservação e aceite real | 6 |
| `bootstrap/02-promover-anel-2.md` | Gatilhos, perguntas, artefatos e prova da promoção em cada contexto | 4 |
| `bootstrap/03-promover-anel-3.md` | Seleção modular, rotas, habilidades e ferramentas somente quando necessárias | 5 |
| `checklists/kit-homologation.md` | Preparação preserva AGENTS; todas as rotas escolhem tipo e aplicam mesmo contrato de adoção | 6 |
| `checklists/ring-promotion-triggers.md` | Gatilhos e contraexemplos editoriais e de sistemas; mesmos limiares vigentes, promoção e simplificação | 4/5/6 |
| `checklists/context-hygiene-routine.md` | Rotinas, atualização de memória e retorno ao kit; preservar sustentação editorial durante poda | 6 |
| `guardrails/verify-harness-presets.md` | Presets técnicos condicionais preservados; orientar seleção, cobertura e ausência de runner no outro contexto | 6 |
| `guardrails/verify-mh-kit.mjs` | Conferir inventário, rotas, paridade e orçamento das fontes; integrar checks pertinentes sem fingir avaliação semântica | 1/6 |

## 4. Entradas de raiz e suporte da prova

| Caminho | Tratamento |
| :--- | :--- |
| `README.md` | Fase 6: primeiro contato e início rápido dos dois tipos; preservar instruções existentes antes de instalar. |
| `AGENTS.md` | Fase 1: apontar estado novo aprovado e definir os contextos como desenvolvimento de sistemas e produção editorial, com organização e ferramentas do cliente; distinguir artefatos de cliente e regras de manutenção. |
| `docs/context/mapa-refino.json` e contrato | Fase 1: acomodar nova rodada preservando registros anteriores; cada delta posterior registrado antes de concluir o lote. |
| `docs/context/conservacao-refino.json` | A cada lote: revisar projeções contra a origem e a distribuição anterior, mantendo justificativas. |
| `docs/context/homologacao-refino/` | Preservar como histórico da árvore testada, sem regravar evidências. |
| `tests/meta-harness/` | Reusar provas; separar manifesto histórico/atual; adicionar testes 06–12 e casos negativos realmente necessários. |

## 5. Registros futuros de cobertura

`docs/context/direcionamento-por-tipo/cobertura.json` registrará, no mínimo: caminho, papel, seção, classe de aplicabilidade, orientação por tipo, destino local, fase/lote, ajuste rastreável, prova planejada, revisão e estado. Seção comum ou exclusiva também recebe justificativa e revisão.

O contrato da fase 1 deve rejeitar caminhos omitidos/duplicados, seção inexistente, tipo desconhecido, exclusão sem motivo e conclusão sem prova. Divergência entre arquivos atuais e inventário deve reprovar, inclusive arquivo novo sem classificação.

Somente registros da nova rodada mudam de pendente para aprovados. A matriz não converte os resultados de novembro em evidência do refino de dezembro.
