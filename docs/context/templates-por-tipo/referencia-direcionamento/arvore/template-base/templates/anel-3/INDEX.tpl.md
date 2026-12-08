# Índice e Roteador de Contexto — <PROJETO>

> Carregue contexto por tarefa; não leia toda a pasta. Todo arquivo de `.context/` deve estar indexado (ADRs individuais podem ser cobertas por `.context/adr/`). Criação/renomeação/remoção atualiza o índice na mesma mudança.

**Montagem:** use árvore, invariantes, perfil, estado e gatilhos aprovados. Registre só caminhos instalados, completos e relativos à raiz. Remova exemplos/opcionais não adotados; registre a razão na seleção. Rota necessária ausente ou conflitante exige decisão antes da tarefa. Não copie fontes/manuscritos inteiros para o contexto de governança.

## 1. Camadas de Contexto

| Camada | Conteúdo | Carregamento e limite |
| :--- | :--- | :--- |
| Tier 0 | invariantes e topologia, quando instalada | Boot; soma ≤ 2.500 tokens nos Anéis 2–3. |
| Tier 1 | Skills de tarefas repetidas 3+ vezes e guias específicos | Somente tarefa/escopo pertinente; ≤ 1.200 por arquivo. |
| Tier 2 | estado, anti-padrões, glossário, ADRs, protocolos, workflows, especificações e calibração instalados | Conforme boot/comando/intenção; estado ≤ 1.500. |

A classificação não substitui o boot do AGENTS: estado e perfil escolhido são obrigatórios; topologia, anti-padrões e INDEX são lidos quando instalados. Carregue depois só o complemento da tarefa.

- **Desenvolvimento de sistemas:** componentes, contratos, superfície, linguagem e ambiente vêm da árvore/decisões. Skill pertence à tarefa, não a uma stack presumida.
- **Produção editorial:** unidades, assuntos, pauta, fontes/fichas e revisão vêm da obra. Fonte extensa permanece no material do produto e é consultada na passagem necessária; não vira guia sempre carregado.

## 2. Inventário de Arquivos Instalados

Liste caminhos exatos, incluindo este índice, árbitro, perfil escolhido e todos os cartões instalados. No Anel 3, a conferência de órfãos considera os arquivos reais. A lista abaixo é modelo de campos, não ordem de criar arquivos:

- `.context/INDEX.md`
- `.context/invariants.md`
- `.context/state.md`
- `.context/arbiter-guide.md`
- `<.context/guides/perfil-escolhido.md>`
- `<topologia e anti-padrões instalados>`
- `.context/protocols/01-descobrir.md`
- `.context/protocols/02-premortem.md`
- `.context/protocols/03-diagnosticar.md`
- `.context/protocols/04-executar.md`
- `.context/protocols/05-auditar.md`
- `.context/protocols/06-erro-regra.md`
- `.context/protocols/07-fechar-e-podar.md`
- `.context/protocols/08-pensamento-profundo.md`
- `.context/protocols/09-recusa-e-parada.md`
- `<cada Skill/guia/workflow/glossário/calibração instalado>`
- `<.context/adr/ quando existente>`

**Desenvolvimento de sistemas:** inclua contratos detalhados em `.context/specs/` somente se realmente adotados. **Produção editorial:** inclua guias de voz, termos e critérios que existam; referências ao texto/fonte indicam caminhos reais fora do índice de governança. Em ambos, compare inventário com disco, sem afirmar instalação por haver exemplo no kit.

## 3. Rotas por Caminho e Intenção

Para cada tarefa, registre prefixo/intenção → arquivos locais necessários → comando/turno. As referências obrigatórias precisam existir. Sem módulo opcional, mantenha procedimento/fallback do AGENTS, sem criar rota quebrada.

### Desenvolvimento de sistemas

| Alvo/intenção do cliente | Contexto pertinente instalado | Turno/comando |
| :--- | :--- | :--- |
| `<contratos/shared>` | `<Skill contrato, glossário, AP>` | CONTRACT / executar |
| `<domínio>` | `<Skill domínio, AP, glossário>` | IMPL / executar |
| `<infra/adaptadores>` | `<Skill infra, AP, schema>` | IMPL / executar |
| `<UI/integração>` | `<Skill UI/build, AP, contratos>` | INTEGRATION / executar |
| `<erro/regressão>` | `<diagnóstico, AP, Skill>` | FIX / diagnosticar |

### Produção editorial

| Alvo/intenção da obra | Contexto e material necessários | Turno/comando |
| :--- | :--- | :--- |
| `<pauta/critério da unidade>` | `<briefing, limites, voz, fontes/ficha>` | CONTRACT / executar |
| `<redação/revisão localizada>` | `<unidade/versão, contrato, Skill pertinente>` | IMPL / executar |
| `<continuidade/referências entre unidades>` | `<unidades, pauta/ficha, termos e critérios>` | INTEGRATION / executar |
| `<afirmação/trecho reprovado>` | `<diagnóstico, critério, trecho e fonte/ficha>` | FIX / diagnosticar |

**Rotas comuns:** decisão aberta → descobrir/premortem + ADR pertinente; revisão adversa → auditar + regras/provas; conflito → recusa + regra exata; manutenção → fechar/podar + documentos afetados. Preencha os caminhos dos cartões instalados e os opcionais ativados; guia de estágios/calibração só entra quando pertinente.

## 4. Manutenção e Verificação

1. Turno típico: boot + uma Skill pertinente + regras aplicáveis; não carregar toda referência por estar indexada.
2. Criar, renomear ou retirar contexto exige atualizar inventário/rotas e conferir referências; preservar evidências e personalizações. Mudança durável vai a ADR/estado.
3. Com Node/script escolhido, execute `node scripts/harness/check-context-hygiene.mjs --strict-tier1`, registre saída e alcance. Sem ambiente, confira caminhos, órfãos e tetos manualmente, registrando método/resultado; não invente comando executado. Nenhuma dessas provas valida conteúdo da obra.
