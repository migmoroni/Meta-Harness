# Homologação da Matriz Global (`mh-kit/`) e Roteiro dos Primeiros 15 Minutos

> **Propósito:** Certificar que o repositório `mh-kit/` está completo, consistente e livre de vazamentos específicos de projeto antes de ser usado como matriz — e fornecer o roteiro operacional exato para iniciar qualquer repositório real sob o **MH**.

---

## 1. Inventário Oficial do `mh-kit/` (41 Arquivos)

O repositório `mh-kit/` está íntegro quando contém todos os 41 arquivos abaixo, validados automaticamente por `node guardrails/verify-mh-kit.mjs`:

| Pasta | Arquivos Obrigatórios | Qtd. |
| :--- | :--- | :---: |
| **Raiz** | `README.md`, `VERSION` | 2 |
| **`skills/`** | `mh-kit/SKILL.md`, `mh-planejar/SKILL.md`, `mh-executar-plano/SKILL.md` | 3 |
| **`core/`** | `AGENTS.md`, `ide-pointers.md` | 2 |
| **`bootstrap/`** | `00-operar-harness.md`, `01-ativar-anel-1.md`, `02-promover-anel-2.md`, `03-promover-anel-3.md` | 4 |
| **`templates/anel-1/`** | `invariants.tpl.md`, `state.tpl.md`, `arbiter-guide.tpl.md` | 3 |
| **`templates/anel-2/`** | `anti-patterns.tpl.md`, `adr.tpl.md`, `directory-topology.tpl.md` | 3 |
| **`templates/anel-3/`** | `INDEX.tpl.md`, `glossary.tpl.md`, `skill.tpl.md`, `turn-templates.tpl.md`, `stage-evolution.tpl.md`, `introspection-mcp.tpl.md` | 6 |
| **`protocols/`** | `01-descobrir.md`, `02-premortem.md`, `03-diagnosticar.md`, `04-executar.md`, `05-auditar.md`, `06-erro-regra.md`, `07-fechar-e-podar.md`, `08-pensamento-profundo.md`, `09-recusa-e-parada.md` | 9 |
| **`guardrails/`** | `verify-harness-presets.md`, `check-context-hygiene.mjs`, `check-boundaries.mjs`, `boundary-audit-spec.md`, `adversarial-redteam.tpl.md`, `verify-mh-kit.mjs` | 6 |
| **`checklists/`** | `ring-promotion-triggers.md`, `context-hygiene-routine.md`, `kit-homologation.md` | 3 |

---

## 2. Gate de Homologação do Próprio `mh-kit/`

Execute os 4 passos abaixo na raiz do repositório `mh-kit/` sempre que finalizar a montagem ou incorporar melhorias vindas de algum projeto:

1. **Execução do Árbitro Cego da Matriz Global:**
   ```bash
   node guardrails/verify-mh-kit.mjs
   ```
   *(Use `--strict` para reprovar também qualquer protocolo acima de 1.400 tokens.)*
2. **Critérios Obrigatórios Validados pelo Script (`exit 0`):**
   - [ ] `41 / 41` arquivos presentes e não vazios (incluindo `VERSION` em formato SemVer);
   - [ ] `skills/` com as 3 skills (`mh-kit`, `mh-planejar`, `mh-executar-plano`), frontmatter YAML válido e referências obrigatórias íntegras;
   - [ ] Todos os 11 comandos (`mh:descobrir` até `mh:dialetica`) e os 9 protocolos em paridade exata entre `core/AGENTS.md`, `protocols/` e `templates/anel-3/INDEX.tpl.md`;
   - [ ] Todos os blocos de IDE em `core/ide-pointers.md` obedecendo ao padrão **Ponteiro Único** (`AGENTS.md`);
   - [ ] Zero vazamentos de projetos privados (caminhos absolutos locais, segredos ou resíduos de citação);
   - [ ] Sintaxe válida (`node --check`) de `check-context-hygiene.mjs`, `check-boundaries.mjs` e `verify-mh-kit.mjs`;
   - [ ] `--self-test` de `guardrails/check-boundaries.mjs` aprovado (`100%` detecção negativa / `0%` falsos positivos) e falha determinística quando executado sem política local configurada.
3. **Versionamento Limpo no Git:**
   - [ ] Repositório versionado com commit de homologação e tag correspondente a `VERSION` (ex.: `v<versão>`).
   - [ ] Repositório mantido privado (se for seu cofre pessoal) ou público sem nenhum dado sensível.

---

## 3. Roteiro Operacional: Primeiros 15 Minutos em um Projeto Real

Sempre que abrir um projeto novo (ou adotar o MH em um projeto existente), deixe o agente conduzir via skill `mh-kit` ou `bootstrap/00-operar-harness.md` — **nunca copie todos os 41 arquivos do kit para o projeto-alvo**:

### Minutos 0–3: Acionar o Agente no Projeto-Alvo
1. Com o symlink de `mh-kit/skills/mh-kit` configurado na sua IDE/CLI (ou informando o caminho de `mh-kit/bootstrap/00-operar-harness.md`), peça no chat do projeto: **"Ative o meta-harness aqui"** (em projeto novo, acrescente 2–3 frases com o objetivo).
2. O agente executa `bootstrap/01-ativar-anel-1.md` em modo somente-leitura: a **Etapa 1 (Triagem)** encaminha automaticamente para o **Ramo 2A** (projeto novo) ou **Ramo 2B** (projeto existente com código/docs).

### Minutos 3–8: Checkpoint + Materialização pela IA
3. Responda no chat às decisões pontuais apresentadas pelo agente (máximo 5 perguntas) — em projetos existentes, aprove também a proposta de organização documental antes de qualquer movimentação.
4. Após seu "OK", o agente copia direto da matriz e gera no projeto-alvo:
   - `AGENTS.md` (reconciliado se já existir) e o ponteiro mínimo da sua IDE;
   - `.context/protocols/` com os 5 protocolos essenciais (`01`, `03`, `04`, `07`, `09`) — ou todos os 9 se solicitado;
   - `.context/invariants.md` (`≤ 1.000 tokens`) e `.context/state.md` (`≤ 1.500 tokens`), marcando eventuais lacunas estruturadas com `TODO(decidir):`;
   - Exclusão de `AGENTS.md`, `.context/`, ponteiro da IDE e `scripts/harness/` nos formatadores/linters automáticos do projeto;
   - Configuração inicial do **Árbitro Cego** (usando as receitas de `mh-kit/guardrails/verify-harness-presets.md` para TS/Node/Rust).

### Minutos 8–12: Curadoria Humana + Prova de Verde
5. Revise `.context/invariants.md` (resolvendo qualquer `TODO(decidir):` e apagando qualquer frase genérica).
6. Confirme no terminal que o comando único do **Árbitro Cego** (`verify:harness`) retorna **`exit 0`**.
7. Faça o commit fundacional: `chore(harness): activate MH ring 1`.

### Minutos 12–15: Primeiro Turno Real
8. Se a arquitetura ou contratos ainda estiverem abertos, digite:
    ```text
    mh:descobrir <problema central ou arquitetura da primeira entrega>
    ```
9. Se o contrato já estiver claro, digite:
    ```text
    mh:executar <próximo passo atômico listado em .context/state.md>
    ```
10. Ao encerrar o bloco de trabalho, digite `mh:fechar`, revise o *diff* curto de `.context/state.md` e faça `git commit`.

---

## 4. Mapa Rápido de Evolução (Quando Voltar ao `mh-kit/`)

| Situação no Projeto | Arquivo do `mh-kit/` a Usar (via skill `mh-kit` ou direto) |
| :--- | :--- |
| Instalar ou migrar projeto (novo ou existente com docs) | `skills/mh-kit/SKILL.md` → `bootstrap/00-operar-harness.md` |
| Planejar e fatiar entrega multi-etapa em `docs/plans/<slug>/` | `skills/mh-planejar/SKILL.md` (compõe `08`, `01`, `02`, `09`) |
| Executar plano aprovado em lote controlado | `skills/mh-executar-plano/SKILL.md` (compõe `04`, `05`, `07`, `09`) |
| IA começou a repetir erros ou esquecer decisões (> 1 semana / > 10 arquivos) | `bootstrap/02-promover-anel-2.md` + `templates/anel-2/*` |
| `.context/` passou de ~2.000 tokens ou tarefa repetiu 3+ vezes | `bootstrap/03-promover-anel-3.md` + `templates/anel-3/*` |
| Precisa bloquear imports entre camadas ou evasão de linter no terminal | `guardrails/check-boundaries.mjs` + `guardrails/boundary-audit-spec.md` + `guardrails/check-context-hygiene.mjs` |
| Precisa homologar dupla contenção antes de fase crítica | `guardrails/adversarial-redteam.tpl.md` |
| Fim de mês / encerramento de projeto (evoluir a Matriz Global) | `checklists/context-hygiene-routine.md` (Rito 3) + `node guardrails/verify-mh-kit.mjs` |