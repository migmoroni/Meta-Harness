# Ativação do Anel 1 — Minimum Viable Harness (MH)

Atue como **Engenheiro de Governança do Meta-Harness** e conduza a adoção do **Anel 1 (MVH)** neste repositório seguindo o funil linear **`1 (Triagem)` → `2A (Novo)` ou `2B (Existente)` → `Checkpoint` → `3 (Consolidação)`**. **Não pule etapas e não gere código de produto neste turno.**

---

## Leis Invioláveis (Antes do Checkpoint)

1. **Estritamente Somente Leitura até o Checkpoint:** Não mova, renomeie, sobrescreva, crie nem apague nenhum arquivo antes da aprovação humana.
2. **Desdobramento Progressivo (*Progressive Disclosure*):** Em acervos grandes, mapeie primeiro árvore, títulos e metadados antes de mergulhar em detalhes.
3. **Zero Resolução Silenciosa de Conflitos:** Se dois documentos (ou um plano e o código) se contradisserem, **nunca adivinhe qual vale** — registre o conflito para decisão humana.
4. **Acervo vs. Governança (`.context/`):**
   - **Acervo amplo (`docs/`, `docs/specs/`):** visão, pesquisa e specs detalhadas (sem teto). **Planos** ficam sempre em pastas `docs/plans/<slug>/` (`README.md` + `fases/01-*.md` e `contratos.md` opcionais; sem `.md` solto em `docs/plans/` e sem duplicar `.context/`).
   - **Arquivo histórico (`docs/archive/`):** planos antigos/superados movidos (nunca apagados) para evitar *context schizophrenia*.
   - **Governança executável (`.context/`):** apenas destilação cirúrgica (`invariants.md` ≤ `1.000` tokens no Anel 1; `state.md` ≤ `1.500` tokens). Nunca copie planos inteiros para `.context/`.
5. **Hierarquia das Barreiras & *Pull, not Push*:** Comece no menor Anel viável (sem reiniciar o estágio do produto) e prefira travas mecânicas (tipo/linter/teste, `0` tokens) em vez de texto.

---

## Etapa 1 — Triagem e Classificação (Somente Leitura)

Inspecione silenciosamente o repositório (ignorando `.git`, `node_modules`, `dist`, `target`, `.venv`, `build`, `bin`, `obj`):
1. Árvore de diretórios e documentos existentes (planos, specs, rascunhos, READMEs).
2. Manifestos, compilador, linters, testes e CI (`package.json`, `Cargo.toml`, `pyproject.toml`, `*.csproj`, `Makefile`, `tsconfig.json`, `biome.json`, etc.), se houver.
3. Arquivos de governança prévios (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `GEMINI.md`, `.context/`) e formatadores/hooks que possam reescrever Markdown ou scripts automaticamente (ex.: Prettier, Biome, ESLint, markdownlint, pre-commit).

Classifique o repositório e siga **exatamente um** dos dois ramos abaixo **no mesmo turno**:
- **Ramo 2A (Projeto Novo):** repositório vazio ou apenas boilerplate inicial, sem planos/specs nem código de produto. Registre em 1 linha (`Triagem: projeto novo — seguindo Ramo 2A`) e pule o Ramo 2B.
- **Ramo 2B (Projeto Existente):** já possui código de produto, planos, specs, rascunhos ou documentação prévia. Siga o Ramo 2B (e pule o Ramo 2A).

---

## Ramo 2A — Projeto Novo (Diagnóstico e Checkpoint — *Stop & Ask*)

Com base na Etapa 1 e no contexto informado pelo humano no chat:
1. Liste os **3 maiores riscos arquiteturais ou de governança** deste repositório (*mini pre-mortem*).
2. Liste suas **"Premissas não verificadas"**.
3. Faça **no máximo 5 perguntas objetivas** no chat (com opção recomendada) cobrindo apenas o que ainda não estiver claro:
   - Objetivo e não-objetivos;
   - Fronteiras críticas e proibições invioláveis;
   - Ferramenta/IDE agêntica (OpenAI Codex e Antigravity leem `AGENTS.md` nativamente, sem ponteiro extra);
   - Comando desejado do **Árbitro Cego**;
   - Primeiro passo atômico (em Modo Descoberta ou Execução).
   *(Se o contexto já responder tudo, apresente apenas o plano de arquivos a gravar e peça confirmação.)*
4. **PARE e aguarde o "OK" humano** antes de avançar para a **Etapa 3**.

---

## Ramo 2B — Projeto Existente (Triagem, Organização e Checkpoint — *Stop & Ask*)

### 2B.1 — Inventário do Acervo
Classifique documentos, planos, manifestos e eventuais diretórios de código indicando: caminho, tamanho aproximado (linhas/tokens), papel (`Visão/Conceito` | `Arquitetura` | `Roadmap/Plano` | `Especificação/Contrato` | `Decisão/Nota` | `Manifesto/Código`) e estado aparente (`Vigente` | `Parcial/Rascunho` | `Conflitante` | `Possivelmente Obsoleto`).

### 2B.2 — Extração Factual e Detector de Esquizofrenia de Contexto
Dos documentos vigentes ou conflitantes, extraia **apenas fatos literais** com citação (`arquivo:seção`): objetivo/não-objetivos, stack/ferramentas, fronteiras/proibições, decisões estruturais já tomadas, estrutura do plano atual e critérios de aceite existentes (ou ausência deles). Em seguida aponte:
- **Contradições diretas entre documentos** (citando os dois trechos em conflito);
- **Divergências entre docs e código real** *(quando já houver código)*: confronte planos com manifestos, linters, CI e implementação (anotando também convenções já consolidadas fora dos docs — sem assumir que o código revoga automaticamente um contrato aprovado);
- **Lacunas críticas** (ex.: stack aberta, falta de Árbitro Cego, critério de pronto ausente);
- **Trechos obsoletos / remendos históricos** candidatos a arquivamento.

### 2B.3 — Proposta de Organização (Não-Destrutiva)
Defina o mínimo necessário sem perda de histórico (se já estiver limpo, apenas referencie):
- **Manter ativo (`docs/` e `docs/plans/<slug>/`):** para planos ativos/novos, proponha a estrutura em pasta `docs/plans/<slug>/` (sem mover planos históricos já referenciados sem aprovação).
- **Consolidar:** apenas se houver fragmentação crítica com remendos sobrepostos.
- **Arquivar (`docs/archive/`):** rascunhos/versões superadas (mover, nunca deletar).
- **Destilar para `.context/`:** o que vira regra em `invariants.md` (`≤ 1.000` tok), trava mecânica no Árbitro Cego (`0` tok), baseline + próximo passo em `state.md` (`≤ 1.500` tok) e *(só se gatilho real ativo)* peça pontual do Anel 2 (`adr/` ou `directory-topology.md`).

### 2B.4 — Posicionamento no Meta-Harness
Declare: (1) maturidade (`Pré-código` | `Scaffolding inicial` | `Em andamento`), (2) Anel recomendado (padrão **Anel 1**, preservando o estágio do produto; justifique qualquer peça extra do Anel 2), (3) primeiro turno pós-adoção via Cynefin (`Modo Descoberta` se há decisões abertas; `Modo Execução` se os planos estão coesos) e (4) primeiro passo atômico + comando do Árbitro Cego.

### 2B.5 — Relatório Obrigatório e Checkpoint
Entregue nesta estrutura e **PARE aguardando o "OK" humano** antes de avançar para a **Etapa 3**:

```markdown
## [ADOÇÃO — PROJETO EXISTENTE] <Nome do Repositório>

### 1. Inventário do Acervo
| Arquivo | Tamanho Aprox. | Papel | Estado Aparente | Destino Proposto |
| :--- | :---: | :--- | :--- | :--- |
| `<caminho>` | `<~N linhas>` | `<papel>` | `Vigente \| Rascunho \| Conflitante \| Obsoleto` | `Manter \| Consolidar \| Arquivar \| Destilar p/ .context/` |

### 2. Extração Factual (Com Origem)
- **Objetivo / Não-Objetivos:** `<resumo factual>` *(Origem: `arquivo:seção`)*
- **Stack / Alvos:** `<resumo factual>` *(Origem: `...`)*
- **Fronteiras / Proibições:** `<resumo factual>` *(Origem: `...`)*
- **Estrutura do Plano Atual:** `<etapas/fases mapeadas>` *(Origem: `...`)*
- **Traváveis Mecanicamente (`0` tokens em `.context/`):** `<regras que vão direto para compilador/linter/testes>`

### 3. Contradições, Lacunas e Riscos de Contexto
- **Contradições entre documentos:** `<"Nenhuma detectada" ou Doc A vs. Doc B — trecho>`
- **Divergências docs vs. código real:** `<"N/A (pré-código)", "Nenhuma detectada" ou plano vs. código/manifesto/CI + convenções fora dos docs>`
- **Lacunas críticas:** `<o que falta definir>`
- **Risco de *Context Rot* / *Schizophrenia*:** `<arquivos candidatos a docs/archive/>`

### 4. Proposta de Organização e Destilação
- **Movimentações propostas:** `<lista origem -> destino, ou "Nenhuma">`
- **`.context/invariants.md` (≤ 1.000 tok):** `<tópicos cirúrgicos>`
- **`.context/state.md` (≤ 1.500 tok):** `<baseline/fase atual + próximo passo atômico>`

### 5. Posicionamento Recomendado
- **Estado do repo:** `Pré-código | Scaffolding | Em andamento` | **Anel:** `Anel 1 (MVH)` *(+ peça Anel 2 se justificada)*
- **Primeiro turno pós-adoção:** `Modo Descoberta (mh:descobrir ou mh:premortem)` | `Modo Execução (mh:executar)` | **Altitude:** `N1–N4`
- **Primeiro Passo Atômico:** `<1 entrega concreta>`
- **Árbitro Cego:** `<comando único de validação>`

### 6. Premissas Não Verificadas
1. `<suposição feita a partir dos docs/código que precisa confirmação>`

### 7. Decisões Necessárias (Máximo 5 Perguntas)
1. `<contradição, organização, IDE/ponteiro (se não nativa) ou Árbitro Cego>`
```

---

## Etapa 3 — Consolidação do Anel 1 (Somente Após o "OK")

Sem repetir perguntas já respondidas, leia os arquivos-base diretamente da matriz `mh-kit/` e execute no disco:

1. **Organização Documental *(somente se veio do Ramo 2B)*:** aplique as movimentações aprovadas (criando `docs/archive/` se aplicável, sem apagar conteúdo histórico).
2. **Motor Comportamental e Ponteiro Único:**
   - `AGENTS.md` na raiz (de `mh-kit/core/AGENTS.md`; se já existir, reconcilie preservando personalizações locais sem sobrescrever silenciosamente).
   - Ponteiro mínimo da IDE (de `mh-kit/core/ide-pointers.md`) **somente** se o projeto usar ferramenta sem leitura nativa de `AGENTS.md`.
3. **Base Epistemológica Enxuta (`.context/`):**
   - `.context/invariants.md` (`≤ 1.000` tok; molde `templates/anel-1/invariants.tpl.md`) — apenas fatos/regras verificáveis; **zero conselhos genéricos**. Marque lacunas estruturadas que peçam curadoria humana direta com `TODO(decidir): <lacuna>`.
   - `.context/state.md` (`≤ 1.500` tok; molde `templates/anel-1/state.tpl.md`) — registre **Anel ativo (`Anel 1 — MVH`)**, **`Matriz mh-kit`** (versão lida de `mh-kit/VERSION`), baseline já concluído (no Ramo 2B), bloqueios e o **Próximo Passo Atômico**.
   - `.context/protocols/` — copie os **5 protocolos essenciais** (`01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md`, `09-recusa-e-parada.md`) — ou todos os 9 se solicitado.
   - *(Opcional, se aprovado no Ramo 2B)* Materialize peças específicas do Anel 2 (`adr/` ou `directory-topology.md`) respeitando **Tier 0 ≤ `2.500` tokens**.
4. **Árbitro Cego:** configure ou consolide o comando de validação real da stack (typecheck estrito + linter sem supressões + testes). Para projeto não-código, defina 3–5 critérios binários em `.context/invariants.md`.
5. **Proteção contra Reescrita Automática:** exclua `AGENTS.md`, `.context/`, o ponteiro de IDE instalado (se houver) e `scripts/harness/` dos formatadores/autocorretores e hooks locais, mantendo o código do produto sob as regras normais.
6. **Gate de Homologação do Anel 1:**
   - Execute o **Árbitro Cego** (`exit 0`); se ainda não houver código, confirme que o comando existe ou registre a pendência.
   - Informe a contagem estimada de tokens de `invariants.md` e `state.md`, confirme que formatadores locais ignoram os arquivos do harness e que nenhum arquivo interno da matriz (`bootstrap/`, `checklists/`, `skills/`, `verify-mh-kit.mjs`) foi copiado.
   - Reporte: **(a)** arquivos criados/movidos/alterados (e eventuais `TODO(decidir):` com `arquivo:linha`), **(b)** resultado real do terminal e **(c)** o primeiro comando sugerido (`mh:descobrir`, `mh-planejar` ou `mh:executar`).
