# Homologação da Matriz Global (`mh-kit/`) e Roteiro dos Primeiros 15 Minutos

> **Propósito:** Certificar que o repositório `mh-kit/` está completo, consistente e livre de vazamentos específicos de projeto antes de ser usado como matriz — e fornecer o roteiro operacional exato para iniciar qualquer repositório real sob o **MH v2**.

---

## 1. Inventário Oficial do `mh-kit/` (36 Arquivos)

O repositório `mh-kit/` está íntegro quando contém todos os 36 arquivos abaixo, validados automaticamente por `node guardrails/verify-mh-kit.mjs`:

| Pasta | Arquivos Obrigatórios | Qtd. |
| :--- | :--- | :---: |
| **Raiz** | `README.md` | 1 |
| **`core/`** | `AGENTS.md`, `ide-pointers.md` | 2 |
| **`bootstrap/`** | `briefing-projeto.tpl.md`, `01-ativar-anel-1.md`, `02-promover-anel-2.md`, `03-promover-anel-3.md` | 4 |
| **`templates/anel-1/`** | `invariants.tpl.md`, `state.tpl.md`, `arbiter-guide.tpl.md` | 3 |
| **`templates/anel-2/`** | `anti-patterns.tpl.md`, `adr.tpl.md`, `directory-topology.tpl.md` | 3 |
| **`templates/anel-3/`** | `INDEX.tpl.md`, `glossary.tpl.md`, `skill.tpl.md`, `turn-templates.tpl.md`, `stage-evolution.tpl.md`, `introspection-mcp.tpl.md` | 6 |
| **`protocols/`** | `01-descobrir.md`, `02-premortem.md`, `03-diagnosticar.md`, `04-executar.md`, `05-auditar.md`, `06-erro-regra.md`, `07-fechar-e-podar.md`, `08-pensamento-profundo.md`, `09-recusa-e-parada.md` | 9 |
| **`guardrails/`** | `verify-harness-presets.md`, `check-context-hygiene.mjs`, `boundary-audit-spec.md`, `adversarial-redteam.tpl.md`, `verify-mh-kit.mjs` | 5 |
| **`checklists/`** | `ring-promotion-triggers.md`, `context-hygiene-routine.md`, `kit-homologation.md` | 3 |

---

## 2. Gate de Homologação do Próprio `mh-kit/`

Execute os 4 passos abaixo na raiz do repositório `mh-kit/` sempre que finalizar a montagem ou incorporar melhorias vindas de algum projeto:

1. **Execução do Árbitro Cego da Matriz Global:**
   ```bash
   node guardrails/verify-mh-kit.mjs
   ```
   *(Use `--strict` para reprovar também qualquer protocolo acima de 1.200 tokens.)*
2. **Critérios Obrigatórios Validados pelo Script (`exit 0`):**
   - [ ] `36 / 36` arquivos presentes e não vazios;
   - [ ] Todos os 11 comandos (`/descobrir` até `/dialetica`) e os 9 protocolos em paridade exata entre `core/AGENTS.md`, `protocols/` e `templates/anel-3/INDEX.tpl.md`;
   - [ ] Todos os blocos de IDE em `core/ide-pointers.md` obedecendo ao padrão **Ponteiro Único** (`AGENTS.md`);
   - [ ] Zero vazamentos de projetos privados (caminhos absolutos locais, segredos ou resíduos de citação);
   - [ ] Sintaxe válida (`node --check`) de `check-context-hygiene.mjs` e `verify-mh-kit.mjs`;
   - [ ] Extração, checagem sintática e `--self-test` do esqueleto `check-boundaries.mjs` (em `guardrails/boundary-audit-spec.md`) aprovados com `100%` detecção negativa e `0%` falsos positivos.
3. **Versionamento Limpo no Git:**
   - [ ] Repositório inicializado (`git init`) com commit inicial de homologação (ex.: `chore: initialize mh-kit v2.0.0`) e tag `v2.0.0`.
   - [ ] Repositório mantido privado (se for seu cofre pessoal) ou público sem nenhum dado sensível.

---

## 3. Roteiro Operacional: Primeiros 15 Minutos em um Projeto Real

Sempre que abrir um projeto novo (ou adotar o MH v2 em um projeto existente), siga exatamente esta sequência — **nunca copie todos os 36 arquivos do kit para o projeto-alvo**:

### Minutos 0–3: Preparar o Terreno (Anel 1 — MVH)
1. Copie `mh-kit/core/AGENTS.md` para `<projeto>/AGENTS.md`.
2. Crie o ponteiro mínimo da sua IDE na raiz de `<projeto>/` usando `mh-kit/core/ide-pointers.md` (ex.: `CLAUDE.md` ou `.cursor/rules/mh-core.mdc`).
3. Copie os protocolos essenciais para `<projeto>/.context/protocols/`:
   - **Mínimo absoluto (5 arquivos):** `01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md`, `09-recusa-e-parada.md`.
   - **Ou todos os 9 arquivos** se já quiser usar `/premortem`, `/auditar`, `/erro-regra` e `/dialetica` desde o Dia 1.

### Minutos 3–8: Briefing + Bootstrap Automático pela IA
4. Preencha rapidamente `mh-kit/bootstrap/briefing-projeto.tpl.md` (6 tópicos curtos).
5. Abra o chat da sua IDE/CLI agêntica em `<projeto>/` e cole `mh-kit/bootstrap/01-ativar-anel-1.md` com o Briefing preenchido abaixo.
6. Responda apenas às eventuais perguntas de esclarecimento (máximo 5) e aprove a criação de:
   - `.context/invariants.md` (`≤ 1.000 tokens`);
   - `.context/state.md` (`≤ 1.500 tokens`);
   - Configuração inicial do **Árbitro Cego** (usando as receitas de `mh-kit/guardrails/verify-harness-presets.md` para TS/Node/Rust).

### Minutos 8–12: Curadoria Humana + Prova de Verde
7. Leia `.context/invariants.md` com "caneta vermelha" (1 minuto) e apague qualquer frase genérica que a IA tenha escrito.
8. Confirme no terminal que o comando único do **Árbitro Cego** (`verify:harness`) retorna **`exit 0`**.
9. Faça o commit fundacional: `chore(harness): activate MH v2 ring 1`.

### Minutos 12–15: Primeiro Turno Real
10. Se a arquitetura ou contratos ainda estiverem abertos, digite:
    ```text
    /descobrir <problema central ou arquitetura da primeira entrega>
    ```
11. Se o contrato já estiver claro, digite:
    ```text
    /executar <próximo passo atômico listado em .context/state.md>
    ```
12. Ao encerrar o bloco de trabalho, digite `/fechar`, revise o *diff* curto de `.context/state.md` e faça `git commit`.

---

## 4. Mapa Rápido de Evolução (Quando Voltar ao `mh-kit/`)

| Situação no Projeto | Arquivo do `mh-kit/` a Usar |
| :--- | :--- |
| IA começou a repetir erros ou esquecer decisões (> 1 semana / > 10 arquivos) | `bootstrap/02-promover-anel-2.md` + `templates/anel-2/*` |
| `.context/` passou de ~2.000 tokens ou tarefa repetiu 3+ vezes | `bootstrap/03-promover-anel-3.md` + `templates/anel-3/*` |
| Precisa bloquear imports entre camadas ou evasão de linter no terminal | `guardrails/boundary-audit-spec.md` + `guardrails/check-context-hygiene.mjs` |
| Precisa homologar dupla contenção antes de fase crítica | `guardrails/adversarial-redteam.tpl.md` |
| Fim de mês / encerramento de projeto (evoluir a Matriz Global) | `checklists/context-hygiene-routine.md` (Rito 3) + `node guardrails/verify-mh-kit.mjs` |