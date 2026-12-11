# Perguntas Frequentes e Guia Prático (`FAQ`)

> Documento de referência do repositório (não faz parte da matriz instalável em `mh-kit/`). Reúne respostas diretas sobre como o `mh-kit` funciona na prática em IDEs/CLIs agênticas.

---

## 1. Como os planos são produzidos e operacionalizados no `mh-kit`?

O `mh-kit` padroniza que **todo plano do projeto** — criado via skill `mh-planejar`, `mh:descobrir`, triagem inicial ou *Plan Mode* nativo da IDE — vive sempre em uma pasta **`docs/plans/<slug>/`** (`README.md` + `fases/01-*.md` e `contratos.md` opcionais; nunca `.md` solto em `docs/plans/` e nunca duplicando `.context/`).

Os **9 protocolos** (`protocols/`) são os controles atômicos (**modo manual**), e as **skills compostas** (`skills/mh-planejar` e `skills/mh-executar-plano`) encadeiam esses controles localmente (**modo assistido automático**):

- **Modo assistido (`mh-planejar`):** orquestra extração (`08`), filtro Cynefin (devolve escopos complexos para `01-descobrir.md` via `09-recusa-e-parada.md`), fatiamento *Contract-First*, Árbitro Cego por fase e mini pre-mortem (`02`) em **1 passada**.
- **Modo manual (profundo):** `mh:extrair` → `mh:sintetizar` → `mh:descobrir` → `mh:premortem` (ou `mh:dialetica`), usando `mh-planejar` ao final só para fatiar a opção vencedora. Ideal para arquitetura incerta ou documentos muito extensos.

O caminho depende de onde o plano vem:

### Cenário A — Você já tem um plano/doc extenso *antes* de adotar o `mh-kit`
1. Salve o documento no repositório (ex.: `docs/plans/<slug>/rascunho.md` ou na pasta de documentação já existente).
2. Acione a skill `mh-kit` (ou `mh-kit/bootstrap/00-operar-harness.md`). Em `01-ativar-anel-1.md`, a triagem detecta o acervo e entra automaticamente no **Ramo 2B (Projeto Existente)** em modo **somente leitura**.
3. O agente trata o documento (mesmo se gerado por outra IA) como **insumo, não como ordem cega**: extrai fatos literais com origem, cruza com outros docs **e com o código real**, aponta contradições e propõe o que fica ativo, o que vai para `docs/archive/` e o que é destilado para `.context/`.
4. Após seu "OK" no checkpoint, ele ativa o **Anel 1** já registrando o **primeiro passo atômico** do plano em `.context/state.md`.

### Cenário B — O `mh-kit` já está ativo e você traz um documento extenso feito por outra IA (ex.: nova etapa ou feature)
1. Salve o arquivo dentro da pasta do plano (ex.: `docs/plans/etapa-3/rascunho.md`). **Não** mande `mh:executar` direto em cima de um texto longo.
2. **Se o documento for muito extenso ou denso** (risco de *lost in the middle*), separe leitura de conclusão usando o Protocolo 08:
   - `mh:extrair docs/plans/etapa-3/rascunho.md` — extrai apenas fatos, requisitos, exceções e lacunas com citação exata (`arquivo:seção`), sem opinar.
   - `mh:sintetizar` *(preferencialmente em sessão limpa)* — organiza os achados por MECE citando apenas os IDs extraídos (`F-01`, `F-02`...).
3. **Submeta a proposta da outra IA a crítica** (sem bajulação):
   - `mh:descobrir` apontando para o documento — o protocolo proíbe validar a solução pronta passivamente; o agente a confronta com `.context/invariants.md`, ADRs ativas e outras 2 alternativas ortogonais.
   - `mh:premortem` *(se a mudança for crítica ou difícil de reverter)* — levanta as 5 causas mais prováveis de falha e 1 mitigação verificável por risco.
   - `mh:dialetica` *(se houver tensão forte entre dois caminhos)* — executa Tese → Antítese → Síntese.
4. **Feche e fatie o plano:** após decidir o caminho (ou direto neste passo se o doc for curto e claro), acione a skill **`mh-planejar`** sobre `docs/plans/etapa-3/rascunho.md` para consolidar em `docs/plans/<slug>/` (`README.md` + `fases/01-*.md`, `02-*.md`... quando as fases forem detalhadas, e `contratos.md` opcional — sem duplicar `state.md`, `invariantes`, `protocolo-execucao`, `quality-gates` ou `adr/`, que vivem em `.context/`). Planos curtos ficam apenas com `docs/plans/<slug>/README.md`. Arquive o rascunho em `docs/archive/` se tiver ficado superado.
5. **Execute manual ou em lote controlado:** após seu OK no checkpoint, a skill registra em `.context/state.md` o link do plano e **apenas a Fase 1**. Você escolhe:
   - **Manual (1 fase por turno):** `mh:executar` → `mh:auditar` *(se sensível)* → `mh:fechar`.
   - **Assistido automático (skill `mh-executar-plano`):** encadeia `04-executar` → `05-auditar` (em subagente isolado quando disponível; caso contrário pausa para sessão limpa) → `07-fechar` por até 3 fases (ou intervalo explícito), travando imediatamente em qualquer disjuntor de `09-recusa-e-parada`.

### Cenário C — Você quer criar o plano do zero na IDE
1. Se o escopo já é **claro/complicado**, acione direto a skill **`mh-planejar`** descrevendo o objetivo.
2. Se o escopo é **aberto/complexo**, rode primeiro **`mh:descobrir <tema>`** (+ `mh:premortem` se crítico) e depois acione **`mh-planejar`** sobre a opção escolhida (ou vá direto para `mh:executar` se couber em 1 turno).
3. Também combina normalmente com o **Plan Mode** nativo da sua IDE — usando `mh-planejar` como padrão de fatiamento em `docs/plans/<slug>/`.

```text
Doc extenso / ideia
   │
   ├── (claro/decidido) ───────────────────────┐
   │                                           ▼
   └── (grande/complexo) [mh:extrair ─► mh:sintetizar] ─► mh:descobrir ─► [mh:premortem]
                                               │
                                               ▼  (skill mh-planejar — sem editar código)
                                      Checkpoint (OK humano)
                                               │
   ├──► Plano aprovado          ──► docs/plans/<slug>/ (README.md + fases/*.md opcional)
   ├──► Leis duráveis           ──► .context/invariants.md (≤ 1.000 tok no Anel 1)
   ├──► Decisões irreversíveis  ──► .context/adr/ADR-NNN.md (Anel 2+)
   └──► Só a Fase 1             ──► .context/state.md (≤ 1.500 tok)
                                         │
                                         ▼  (manual ou skill mh-executar-plano)
                              mh:executar ─► [mh:auditar] ─► mh:fechar
```

---

## 2. Onde ficam documentos longos, specs e planos antigos?

Nunca dentro de `.context/`. A separação evita misturar histórico com regra vigente (*context schizophrenia*):

- **`docs/` e `docs/specs/`:** acervo amplo de produto, pesquisas e especificações detalhadas. **Planos** ficam sempre em pastas `docs/plans/<slug>/` (sem arquivos `.md` soltos em `docs/plans/`). **Não tem teto de tokens** — é lido sob demanda quando a tarefa toca naquele assunto.
- **`docs/archive/`:** rascunhos e planos superados. Sempre movidos (não apagados), apenas fora do caminho ativo da IA.
- **`.context/`:** apenas **governança executável enxuta** (leis invioláveis, estado vivo, protocolos e, nos Anéis 2–3, topologia, anti-padrões, ADRs e `INDEX.md`).

---

## 3. Como adoto o `mh-kit` em um projeto já começado (com código e planos)?

Abra o repositório na IDE e acione a skill `mh-kit` (ou aponte para `mh-kit/bootstrap/00-operar-harness.md`). O agente:
1. Executa `01-ativar-anel-1.md` pelo **Ramo 2B (Projeto Existente)** em modo **estritamente somente leitura**;
2. Inventaria docs/planos e **confronta o que está nos planos com o código, manifestos, linters e CI reais**;
3. Apresenta um diagnóstico único com contradições, proposta não-destrutiva de organização e **no máximo 5 perguntas**;
4. Só depois do seu "OK" organiza arquivos e instala o **Anel 1** — **sem reiniciar o estágio do produto** (o que já foi entregue entra como baseline em `state.md`).

---

## 4. Preciso copiar arquivos ou decorar os 11 comandos `mh:*`?

**Não.** Com as 3 skills de `mh-kit/skills/` vinculadas globalmente na IDE (`mh-kit`, `mh-planejar` e `mh-executar-plano`), o agente copia os arquivos da matriz, gera planos e percorre fases aprovadas automaticamente usando os controles locais do projeto.

No dia a dia, a seção **Condução Proativa do Rito** em `AGENTS.md` instrui o agente a sugerir o comando certo no momento certo (`mh:descobrir` para pedidos abertos, `mh:erro-regra` após falha real, `mh:auditar` em entregas sensíveis e `mh:fechar` ao concluir). Para coletar suas decisões:
- **Decisões pontuais (curtas/binárias):** o agente pergunta direto no chat.
- **Curadoria estruturada** (ex.: `invariants.md`, topologia, `CONFIG` de `check-boundaries.mjs`): o agente pré-preenche o arquivo com `TODO(decidir):` e indica `arquivo:linha` para você editar direto na IDE.

---

## 5. Por que manter tetos curtos de tokens se os modelos têm janelas de 220k–475k+?

Os tetos não existem por falta de espaço na janela — a janela grande fica livre para **código, diffs, logs, tool calls e `docs/` sob demanda**. Os tetos de `.context/` existem por três razões que continuam válidas em modelos grandes:

1. **Decaimento de obediência:** quanto mais regras e prosa competem no prompt fixo, menor a confiabilidade com que o modelo segue cada restrição crítica ao longo de uma sessão longa.
2. **Pressão de design:** o teto curto obriga a transformar regras verificáveis em tipo, linter ou teste (**Hierarquia das Barreiras**, `0 tokens`) em vez de transformar `.context/` em uma wiki abandonada.
3. **Revisão humana rápida:** `invariants.md` (≤ 1.000 tok) e `state.md` (≤ 1.500 tok) podem ser revisados em 1–2 minutos sem cair no piloto automático.

Se em um projeto específico um arquivo estourar o teto contendo **100% de regras legítimas e sem gordura**, ajuste a constante localmente em `scripts/harness/check-context-hygiene.mjs` (ou promova `directory-topology.md` para o Anel 2).

---

## 6. Preciso configurar um MCP para usar o `mh-kit`?

**Não por padrão.** Em IDE local, `SKILL.md` + leitura direta de arquivos + terminal consomem menos contexto (tools de MCP injetam schemas em toda sessão; a skill só carrega quando acionada) e evitam manter um servidor rodando para servir arquivos estáticos.

Um MCP só tende a se pagar em três cenários:
1. A sandbox da IDE bloqueia com frequência a leitura de `mh-kit/` por estar fora do workspace aberto;
2. Um time precisa consumir uma matriz centralizada/remota sem clonar localmente;
3. Um monorepo grande no **Anel 3** precisa de introspecção estruturada (especificação opcional já disponível em `mh-kit/templates/anel-3/introspection-mcp.tpl.md`).

---

## 7. O `mh-kit` conflita com *Plan Mode*, *slash commands* ou formatadores da IDE?

- ***Plan Mode* nativo:** complementa, não substitui. Use o *Plan Mode* para estruturar etapas e os protocolos do `mh-kit` para critérios, trade-offs, invariantes e execução com Árbitro Cego.
- ***Slash commands* (`/`):** os comandos manuais do `mh-kit` usam o prefixo **`mh:`** (`mh:executar`, `mh:auditar`, `mh:fechar` etc.) justamente para nunca colidir com `/` nativo das IDEs/CLIs nem com `!` de shell. Se preferir, também funciona em linguagem natural citando `.context/protocols/0X-*.md`.
- **Formatadores e linters:** durante a ativação do Anel 1, `AGENTS.md`, `.context/`, o ponteiro da IDE e `scripts/harness/` são excluídos de ferramentas de formatação/autocorreção locais para evitar reescrita automática. O código do produto continua sob as regras normais do projeto.

---

## 8. O que vai para o projeto-alvo e como sei em qual Anel ficar?

A instância instalada no cliente é **100% autônoma** (não depende de `mh-kit/` depois de copiada). Nunca entram no projeto-alvo: `bootstrap/`, `checklists/`, `skills/`, `guardrails/verify-mh-kit.mjs`, nem os arquivos da raiz deste repositório (`COMPARACOES.md`, `FAQ.md`).

Todo projeto começa no **Anel 1 (MVH)** e só sobe para os Anéis 2 e 3 quando um gatilho real dispara — e pode simplificar (*downsizing*) se surgir fadiga de manutenção. Os critérios objetivos estão em `mh-kit/checklists/ring-promotion-triggers.md`.

---

## 9. Como atualizo um projeto quando a versão do `mh-kit` (`VERSION`) mudar?

A versão usada na instalação fica registrada no cabeçalho de `.context/state.md` (`Matriz mh-kit: <versão>`). Não há atualização automática obrigatória: quando uma nova versão em `mh-kit/VERSION` trouxer algo que resolva uma dor do projeto, compare os arquivos alterados e traga apenas o delta desejado — preservando sempre `invariants.md`, `state.md`, ADRs e personalizações locais de `AGENTS.md`.
