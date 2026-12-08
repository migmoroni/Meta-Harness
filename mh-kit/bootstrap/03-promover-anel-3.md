# Prompt de Promoção — Subir Projeto do Anel 2 para o Anel 3 (Escala Industrial — MH v2)

Execute a promoção estruturada deste repositório do **Anel 2 (Coerência)** para o **Anel 3 (Escala Industrial)** sob o princípio **Pull, not Push**. O objetivo é reduzir a entropia de contexto (*Tiered Context*), automatizar barreiras arquiteturais no terminal e homologar o *harness* contra armadilhas (*Red-Teaming*). **Não gere código de produto neste turno.**


**Fontes e reaplicação:** use os moldes de `template-base/<tipo>/templates/anel-3/` e os cartões de `template-base/<tipo>/protocols/`. Scripts selecionados vêm de `template-base/guardrails/`. Consulte os guias equivalentes na matriz; instale apenas itens aprovados e preserve personalizações após comparar diferenças.


---

## Fase 1 — Auditoria de Escala e Gatilhos (*Modo Descoberta*)
Antes de propor qualquer alteração:
1. Leia AGENTS, invariantes, estado e perfil; liste arquivos/tamanhos de contexto sem carregar tudo. Sistemas: componentes/contratos/scripts. Editorial: unidades/pauta/fontes/fichas/revisões e ferramentas escolhidas. Leia só documentos pertinentes a cada gatilho.
2. Meça (ou estime) o volume atual de tokens de `.context/` e verifique quais gatilhos reais do **Anel 3** estão ativos:
   - [ ] Contexto total em `.context/` ultrapassou ~2.000 tokens (risco de *lost in the middle* e degradação de atenção);
   - [ ] Há componentes/contratos/superfícies em sistemas ou unidades/assuntos/versões em editorial cuja navegação/coordenação gera dor observada;
   - [ ] Existem fluxos de trabalho repetidos **3 ou mais vezes** que justificam *Skills* modulares;
   - [ ] Há violações de fronteira/importação automatizáveis em sistemas; em editorial, verifique se a falha de formato/ID/referência tem automação disponível e preserve revisão semântica residual;
   - [ ] O projeto exige validação adversária (*Red-Teaming*) ou introspecção local (CLI/MCP) para evitar copiar/colar estrutura manualmente.
Registre por sinal data, artefato/versão, falha/gargalo e prova; ausência de sinal mantém o módulo desativado.
3. Identifique apenas os componentes do Anel 3 que respondem a gatilhos **realmente ativos** (não instale CLI/MCP local se o custo de navegar o repo ainda for baixo).

## Fase 2 — Planta de Fragmentação (*Tiered Context*) e Automação (*Stop & Ask*)
Apresente o plano detalhado de promoção contendo:
1. **Mapa de Camadas (Tiers 0, 1 e 2) para `.context/INDEX.md`:**
   - **Tier 0** (sempre carregado, teto `≤ 2.500 tokens`): `invariants.md` + `directory-topology.md`;
   - **Tier 1** (sob demanda por diretório/domínio, `≤ 1.200 tokens` cada): guias de componente/superfície ou unidade/voz/revisão e `.context/skills/*.md`;
   - **Tier 2** (referência pontual): `anti-patterns.md`, `glossary.md`, `state.md`, `adr/*` e `specs/*`.
2. **Lista de Skills:** somente tarefa repetida 3+ vezes, com ocorrências, insumos e prova: contratos/implementação em sistemas; produção/revisão/atribuição em editorial. Glossário, turnos e estágios têm seus próprios gatilhos; listar decisão por módulo.
3. **Lista de Barreiras Mecânicas a Instalar em `scripts/harness/`:**
   - Higiene (`check-context-hygiene.mjs`) se Node/ambiente adotado; sem isso, conferir arquivos/links/tetos manualmente com método/resultado;
   - Fronteiras/importações (`check-boundaries.*`) somente para regras que ele verifica; não usá-lo para validar fonte/argumento/continuidade;
   - (Opcional, só se gatilho ativo) Introspecção local CLI/MCP (`harness:inspect`).
4. **Calibração se seu gatilho estiver ativo:** propor 3–5 armadilhas e controles válidos sobre regras reais; sistemas testa violações técnicas, editorial testa atribuição/voz/continuidade/revisão/publicação. Critério de recusa e barreira precisa corresponder ao tipo, sem runner fictício.
5. Seção obrigatória **"Premissas não verificadas"**.

Apresente tabela `fonte/seção → tipo/decisão → destino`, rotas, diff e orçamento por módulo; preserve personalizações existentes. Aguarde aprovação que falta antes de criar/mover; autorização existente vale para o escopo. Reaplicação compara fonte/instância/decisão e explicita conflito material.

## Fase 3 — Materialização do Anel 3
Após aprovação, materialize **somente os componentes selecionados**, na ordem abaixo. Cada item é condicional ao gatilho/decisão; não criar a lista inteira por ser Anel 3:
1. **Roteador Determinístico (`.context/INDEX.md`):**
   - Mapeie prefixo/intenção a caminhos reais: componentes/contratos em sistemas; unidades/assuntos/fontes/fichas/revisão em editorial. Boot mantém estado/perfil obrigatório. Indexe apenas arquivos instalados; preserve fallback dos opcionais ausentes.
2. **Taxonomia Canônica (`.context/glossary.md`):**
   - Sistemas: entidades, pacotes, nomes/códigos/comandos reais. Editorial: conceitos, nomes/personagens, grafias, voz e referências segundo pauta/texto/fontes/fichas. Norma/CLI não adotada não é inventada; cada decisão tem origem.
3. **Skills e Orquestração de Turno:**
   - Crie os playbooks aprovados em `.context/skills/<nome>.md` (cada um `≤ 1.200 tokens`).
   - Crie `.context/workflows/turn-templates.md` com o cabeçalho `[TASK-HEADER]` e moldes de ordem de serviço (`[CONTRACT]`, `[IMPL]`, `[INTEGRATION]`, `[FIX]`).
   - Skill informa insumos, contrato, prova, produção e aceite do tipo. Turnos mantêm CONTRACT/IMPL/INTEGRATION/FIX, com código/contratos ou pauta/unidade/continuidade/revisão pertinentes.
   - Se houver etapas formais aprovadas, crie stage-evolution com entrada/saída/travas/prova. Editorial distingue redação, revisão e publicação autorizada, sem impor fases de software.
4. **Guardrails Mecânicos (`scripts/harness/`):**
   - Com ambiente aprovado, copie a fonte única para `scripts/harness/check-context-hygiene.mjs` (orçamentos de tokens, integridade de links e detecção de arquivos órfãos fora de `INDEX.md`).
   - Se regras verificáveis e ambiente aprovados, instale o auditor mecânico de fronteiras (`scripts/harness/check-boundaries.*`) espelhando `directory-topology.md`.
   - Integre automações escolhidas no árbitro real do cliente, declarando cobertura. Editorial mantém confronto semântico/revisão da versão; ausência de runner é legítima.
   - Se introspecção foi selecionada, registre catálogo, acesso, proveniência e decisão de interface no guia; implementação de CLI/MCP exige plano/autorização próprios. Não declarar serviço ativo por copiar especificação.
5. **Suíte de Calibração Adversária (`.context/calibration/adversarial-redteam.md`):**
   - Sistemas: recusa em três passos + falha mecânica quando a regra tem cobertura. Editorial: recusa rastreável + confronto de critério/fonte/ficha/revisão; automação apenas no alcance escolhido. Preserve controle válido, inclusive ficção autorizada. Registrar ensaio pendente até ocorrer.
6. **Sincronização Final:**
   - Verifique se `AGENTS.md` e os ponteiros de IDE apontam para `.context/INDEX.md` no Boot Obrigatório.
   - Atualize `.context/state.md` registrando **Anel Ativo: Anel 3 (Industrial)**, os novos comandos do Árbitro Cego e mantendo-o `≤ 1.500 tokens`.

## Fase 4 — Gate de Homologação do Anel 3
1. Sistemas executa o árbitro real e módulos mecânicos escolhidos, registrando saída/cobertura. Editorial confere critérios/evidências/revisão e roda só automação adotada; registre versão, revisor, resultado/pendências. Instalação não aprova produto.
2. Valide que **nenhum arquivo** em `.context/` está órfão fora de `.context/INDEX.md` e que todos os tetos de tokens estão verdes.
3. Confira preservação das instruções e decisões locais, seleção de arquivos completos e diff; reaplicação sem fato novo propõe diff vazio.
4. Se calibração foi selecionada, proponha **2 prompts-armadilha** da suíte de *Red-Teaming* para eu rodar como teste de calibração antes de retomarmos o desenvolvimento de produto.

---

### Contexto Adicional para Promoção (Opcional)
- **Tarefas repetitivas candidatas a Skills:** `<liste ou deixe para a inspeção>`
- **Fronteiras críticas que precisam de bloqueio mecânico:** `<liste ou deixe para a inspeção>`
- **Precisa de CLI/MCP de introspecção agora?** `[ ] Sim` | `[ ] Não (ainda não é gargalo)`