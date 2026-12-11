# Como Usar o `mh-kit` no Dia a Dia (Guia Prático)

> Documento de apoio do repositório (não faz parte da matriz instalável em `mh-kit/`).
> Para visão conceitual, veja [README.md](README.md). Para dúvidas pontuais e porquês, veja [FAQ.md](FAQ.md).

Este guia mostra **o que digitar no chat da IDE**, **em qual ordem** e **quando usar skill vs. comando**.

---

## 0. Preparação única (faça 1 vez na máquina)

Substitua `<CAMINHO_DO_REPO>` pelo caminho absoluto onde este repositório foi clonado:

```bash
# Antigravity
mkdir -p ~/.gemini/config/skills
ln -sfn <CAMINHO_DO_REPO>/mh-kit/skills/mh-kit ~/.gemini/config/skills/mh-kit
ln -sfn <CAMINHO_DO_REPO>/mh-kit/skills/mh-planejar ~/.gemini/config/skills/mh-planejar
ln -sfn <CAMINHO_DO_REPO>/mh-kit/skills/mh-executar-plano ~/.gemini/config/skills/mh-executar-plano

# OpenAI Codex (ou $CODEX_HOME/skills se sua instalação usar esse caminho; não duplique nos dois)
mkdir -p ~/.agents/skills
ln -sfn <CAMINHO_DO_REPO>/mh-kit/skills/mh-kit ~/.agents/skills/mh-kit
ln -sfn <CAMINHO_DO_REPO>/mh-kit/skills/mh-planejar ~/.agents/skills/mh-planejar
ln -sfn <CAMINHO_DO_REPO>/mh-kit/skills/mh-executar-plano ~/.agents/skills/mh-executar-plano
```

*(Também funciona em `~/.claude/skills/` e `~/.cursor/skills/`.)*
Depois de criar os links, **abra uma nova conversa** na IDE.

> **Como invocar:** no **Antigravity** e em outras IDEs, peça em linguagem natural (*"Use a skill `mh-kit`..."*). No **OpenAI Codex**, você também pode usar `$mh-kit`, `$mh-planejar` e `$mh-executar-plano`.
> Os 11 comandos manuais usam o prefixo **`mh:`** (ex.: `mh:executar`, `mh:auditar`, `mh:fechar`) exatamente para **não colidir** com os *slash commands* (`/`) nativos das IDEs/CLIs nem com atalhos de shell (`!`).

---

## Entenda em 10 segundos: Skills vs. Comandos

| Tipo | O que é | Quando usar |
| :--- | :--- | :--- |
| **3 Skills** (`mh-kit`, `mh-planejar`, `mh-executar-plano`) | **Piloto assistido** — encadeia vários passos automaticamente usando os arquivos locais do projeto. | Para instalar/migrar/evoluir o harness, gerar um plano completo ou percorrer várias fases aprovadas. |
| **11 Comandos** (`mh:descobrir`, `mh:executar`, `mh:auditar`, `mh:fechar`...) | **Controle manual** — executa **1 protocolo** específico de `.context/protocols/`. | Para decisões abertas, bugs difíceis, entregas sensíveis (1 fase por vez) ou ajustes pontuais. |

**Regra de ouro do ciclo completo:**
```text
Instalar (mh-kit) ─► Entender (mh:descobrir, se aberto) ─► Planejar (mh-planejar)
     ─► Executar (mh:executar ou mh-executar-plano) ─► Auditar (mh:auditar) ─► Fechar (mh:fechar)
```

---

## 1. Adotar em um projeto **já existente** (com código, planos ou docs)

Você **não** precisa copiar nenhum arquivo manualmente nem apagar docs antigos.

1. Abra o repositório do projeto na IDE.
2. Envie no chat:
   ```text
   Use a skill mh-kit para adotar o Meta-Harness neste repositório.
   ```
   *(Se a ferramenta pedir permissão de leitura para acessar a pasta `mh-kit/` fora do workspace, autorize — isso só ocorre na instalação/promoção.)*
3. **O que a IA vai fazer (somente leitura):** ela faz a triagem em `01-ativar-anel-1.md`, entra automaticamente no **Ramo 2B (Projeto Existente)**, inventaria seus docs, cruza os planos com o código/manifestos/CI reais e entrega um diagnóstico com:
   - tabela de arquivos (vigente, rascunho, conflitante, obsoleto);
   - contradições entre docs e divergências docs vs. código;
   - proposta não-destrutiva de organização (ex.: mover antigos para `docs/archive/`);
   - **no máximo 5 perguntas** pontuais.
4. **O que você faz:** responda às perguntas no chat e diga se aprova a organização e a criação do **Anel 1**. Exemplo:
   ```text
   Sobre as perguntas:
   1. Vale a stack do package.json.
   2. Pode mover os rascunhos antigos para docs/archive/.
   3. Uso OpenAI Codex e Antigravity (não precisa criar ponteiro extra além de AGENTS.md).
   4. Árbitro Cego: pnpm typecheck && pnpm lint && pnpm test.
   Pode aplicar a organização e instalar o Anel 1.
   ```
5. **Curadoria rápida (1–2 min):** abra `.context/invariants.md`. Se a IA tiver deixado marcadores `TODO(decidir):`, edite direto no arquivo, apague qualquer frase genérica ("código limpo") e avise no chat:
   ```text
   Resolvi os TODO(decidir) em .context/invariants.md. Remova os marcadores restantes e finalize a verificação.
   ```
6. **Commit fundacional** (quando estiver satisfeito com o `git diff`):
   ```text
   Faça commit apenas dos arquivos do Meta-Harness com a mensagem "chore(harness): activate MH ring 1".
   ```

---

## 2. Adotar em um projeto **novo do zero**

1. Abra a pasta do novo projeto na IDE.
2. Envie no chat explicando a ideia em 2–4 frases:
   ```text
   Use a skill mh-kit para ativar o Anel 1 aqui.
   É uma CLI em Node/TypeScript para validar arquivos CSV de cobrança e gerar resumo JSON.
   Não-objetivo inicial: interface web e banco de dados.
   ```
3. Responda no chat às eventuais perguntas do checkpoint (máx. 5) e aprove a gravação.
4. Revise `.context/invariants.md` (1 min) e siga para o próximo passo sugerido pela IA.

---

## 3. Planejar uma etapa ou feature nova

Todo plano salvo no projeto fica sempre em **`docs/plans/<slug>/`** (`README.md` sozinho se for curto; `fases/01-*.md`, `02-*.md`... e `contratos.md` se for detalhado).

### Opção A — Escopo claro ou direção já decidida (piloto assistido)
- **A partir de uma descrição direta:**
  ```text
  Use a skill mh-planejar para planejar a adição de autenticação por token API em docs/plans/auth-token/.
  ```
- **A partir de um rascunho/spec feito por outra IA:** primeiro salve o arquivo em `docs/plans/<slug>/rascunho.md` e depois envie:
  ```text
  Use a skill mh-planejar usando docs/plans/etapa-3/rascunho.md como insumo.
  Confronte com o código atual e com .context/invariants.md antes de propor as fases.
  ```
- Revise a tabela de fases e os 3 riscos no checkpoint. Se aprovar, responda:
  ```text
  Aprovado. Pode gravar docs/plans/etapa-3/ e colocar a Fase 1 em .context/state.md.
  ```
  *(Se a IA detectar que o escopo está aberto ou complexo demais, ela vai parar sozinha e sugerir a Opção B.)*

### Opção B — Escopo aberto, incerto ou documento **muito extenso** (controle manual profundo)
Siga esta ordem (um turno por passo; se o doc for enorme, abra sessão limpa no `mh:sintetizar`):

1. *(Só se o doc for muito grande)* Extrair fatos brutos sem opinião:
   ```text
   mh:extrair docs/plans/etapa-3/rascunho.md
   ```
2. *(Só se rodou `mh:extrair`)* Em **nova conversa**, consolidar a tabela extraída:
   ```text
   mh:sintetizar
   <cole ou aponte a tabela extraída>
   ```
3. Explorar 3 alternativas ortogonais e trade-offs (sem editar código):
   ```text
   mh:descobrir Como estruturar a fila de sincronização offline da etapa 3?
   ```
4. *(Opcional, se a decisão for cara de reverter)* Atacar a opção escolhida antes de comprometer código:
   ```text
   mh:premortem sobre a Opção B escolhida acima.
   ```
   *(Se houver conflito forte entre dois caminhos igualmente bons, use `mh:dialetica <tema>`.)*
5. Com a opção decidida, fatie o plano usando a skill:
   ```text
   Vamos com a Opção B (incluindo as mitigações 1 e 3 do pre-mortem).
   Use a skill mh-planejar para gravar o plano em docs/plans/etapa-3/.
   ```

---

## 4. Executar o trabalho

### Opção A — 1 fase por vez (controle manual — recomendado para código sensível)
1. **Implementar a fase atual:**
   ```text
   mh:executar Fase 1 de docs/plans/etapa-3/
   ```
2. **Auditar** *(recomendado para contratos, segurança, persistência ou mudanças grandes)* — de preferência em **nova conversa (sessão limpa)**:
   ```text
   mh:auditar
   ```
   - Se voltar **`REPROVADO`**: corrija apenas os achados bloqueantes listados e rode `mh:auditar` de novo.
   - Se voltar **`APROVADO`**: avance para o fechamento.
3. **Registrar progresso e preparar a próxima sessão:**
   ```text
   mh:fechar
   ```
4. Revise o `git diff` e peça/faça o commit da fase.

### Opção B — Várias fases seguidas em lote controlado (piloto assistido)
Só use sobre um **plano já aprovado** com comando de Árbitro Cego real em cada fase.

- **Lote padrão (até 3 fases, sem fazer commit):**
  ```text
  Use a skill mh-executar-plano em docs/plans/etapa-3/.
  ```
- **Intervalo explícito (e opcionalmente autorizando commit por fase verde):**
  ```text
  Use a skill mh-executar-plano em docs/plans/etapa-3/, fases 2 a 4.
  Pode fazer 1 commit atômico por fase após o Árbitro Cego passar.
  ```
- **Quando a skill pausa sozinha (é o comportamento esperado):**
  - Ambiguidade ou necessidade de nova dependência (*Stop & Ask*) → responda a decisão e mande retomar.
  - Fase marcada com `mh:auditar: Sim` sem subagente isolado disponível → abra **nova conversa**, rode `mh:auditar`; estando `APROVADO`, retome o lote na fase seguinte.
  - 2 falhas consecutivas no mesmo erro (*2-Strike Reset*) → veja o item 5 abaixo.

---

## 5. Quando algo dá errado

- **Bug ou comportamento estranho** (impede a IA de sair chutando correção):
  ```text
  mh:diagnosticar <cole o erro bruto do terminal ou descreva o sintoma>
  ```
  Só depois de confirmar a hipótese com evidência, rode `mh:executar Corrigir <causa raiz comprovada>`.

- **Duas falhas seguidas no mesmo erro (*2-Strike Reset*):**
  Pare a conversa atual (não insista no mesmo chat contaminado), pegue o resumo de até 5 linhas que a IA emitiu e abra uma **nova conversa**:
  ```text
  Retomando após 2-Strike Reset. Leia AGENTS.md e .context/state.md.
  Contexto do reset:
  <cole as 5 linhas>
  Rode mh:diagnosticar antes de editar qualquer arquivo.
  ```

- **A IA cometeu um erro evitável ou recorrente** (logo após corrigir):
  ```text
  mh:erro-regra A IA importou o cliente SQLite direto dentro de src/domain/order.ts.
  ```
  A IA vai tentar bloquear primeiro via **tipo/schema**, depois **linter/teste/script** e, só em último caso, adicionar 1 par `Proibido vs. Permitido` em `.context/anti-patterns.md`.

---

## 6. Retomar no dia seguinte (nova sessão)

Sempre prefira **abrir uma conversa nova** ao trocar de fase ou retomar em outro dia. Basta enviar:

```text
Leia AGENTS.md e .context/state.md e me diga o próximo passo atômico.
```
Ou ir direto para a ação se você já sabe qual é:
```text
mh:executar o próximo passo atômico de .context/state.md.
```

---

## 7. Manter, evoluir ou enxugar o harness

- **`.context/` está crescendo ou `state.md` acumulou histórico velho:**
  ```text
  mh:podar
  ```
- **Acha que já vale subir para o Anel 2** (erros repetidos, ADRs, mapa de camadas) **ou Anel 3** (`INDEX.md`, `glossary.md`, `skills/`, `check-boundaries.mjs`):
  ```text
  Use a skill mh-kit para avaliar se este repositório já tem gatilhos reais para o próximo Anel.
  ```
  *(Se não houver gatilho real, a IA deve te recomendar ficar no Anel atual.)*
- **Levar uma regra boa descoberta num projeto de volta para a matriz `mh-kit/`:** abra o repositório `mh-kit` e peça:
  ```text
  Consulte mh-kit/checklists/context-hygiene-routine.md (Rito 3) e avalie incorporar este padrão genérico na matriz: <descreva o padrão>.
  ```

---

## Cola rápida — "Quero X → digite Y"

| O que você quer | O que enviar no chat |
| :--- | :--- |
| Instalar ou migrar projeto | `Use a skill mh-kit para adotar o Meta-Harness aqui.` |
| Explorar ideia / arquitetura aberta | `mh:descobrir <tema>` |
| Extrair fatos de doc gigante | `mh:extrair <caminho-do-arquivo>` → *(chat novo)* `mh:sintetizar` |
| Testar fraquezas de uma decisão | `mh:premortem` *(ou `mh:dialetica <tema>`)* |
| Gerar plano fatiado em `docs/plans/<slug>/` | `Use a skill mh-planejar para planejar <objetivo ou arquivo>.` |
| Executar 1 tarefa / fase atômica | `mh:executar <tarefa ou fase>` |
| Executar fases de um plano aprovado em lote | `Use a skill mh-executar-plano em docs/plans/<slug>/ [fases X a Y].` |
| Investigar bug sem editar no chute | `mh:diagnosticar <log bruto ou sintoma>` |
| Revisão fria antes de commitar | *(sessão limpa)* `mh:auditar` |
| Blindar contra um erro real da IA | `mh:erro-regra <descrição do erro>` |
| Encerrar turno e atualizar `state.md` | `mh:fechar` |
| Limpar excesso / histórico em `.context/` | `mh:podar` |
| Checar subida (ou simplificação) de Anel | `Use a skill mh-kit para avaliar os gatilhos do próximo Anel.` |
| Validar a própria matriz `mh-kit/` *(terminal)* | `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)` |
