# Homologação da Matriz Global (`mh-kit/`) e Roteiro dos Primeiros 15 Minutos

> **Propósito:** Certificar que o repositório `mh-kit/` está completo, consistente e livre de vazamentos específicos de projeto antes de ser usado como matriz — e fornecer o roteiro operacional exato para iniciar qualquer repositório real sob o **MH v2**.

---

## 1. Inventário das duas bases

A distribuição contém uma matriz explicativa em `mh-kit/` e fontes operacionais em `template-base/`. O inventário explícito de `mh-kit/guardrails/verify-mh-kit.mjs` confere ambas. Da raiz da distribuição, execute `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)`.

| Grupo | Matriz explicativa | Fonte operacional |
| :--- | :--- | :--- |
| Entrada | README, bootstrap e checklists | Núcleo em `template-base/core/AGENTS.md` |
| Ferramentas | `mh-kit/core/ide-pointers.md` | Trechos em `template-base/core/ide-pointers.md` |
| Protocolos | Nove guias em `mh-kit/protocols/` | Nove cartões em `template-base/protocols/` |
| Anéis | Guias em `mh-kit/templates/anel-{1,2,3}/` | Moldes em `template-base/templates/anel-{1,2,3}/` |
| Barreiras | Especificações e exemplos em `mh-kit/guardrails/` | Scripts únicos e calibração em `template-base/guardrails/` |

A completude mecânica não prova que a IA opera bem: aplique também os cenários de calibração e retomada em sessões limpas. Preserve registros e revise os resultados antes de afirmar homologação operacional.

---

## 2. Gate de Homologação do Próprio `mh-kit/`

Execute os 4 passos abaixo na raiz do repositório `mh-kit/` sempre que finalizar a montagem ou incorporar melhorias vindas de algum projeto:

1. **Execução do Árbitro Cego da Matriz Global:**
   ```bash
   node guardrails/verify-mh-kit.mjs
   ```
   *(Use `--strict` para reprovar também qualquer protocolo acima de 1.200 tokens.)*
2. **Critérios Obrigatórios Validados pelo Script (`exit 0`):**
   - [ ] Todos os arquivos catalogados presentes e não vazios;
   - [ ] Todos os 11 comandos (`/descobrir` até `/dialetica`) e os 9 protocolos em paridade exata entre núcleo, cartões e índice de `template-base/`;
   - [ ] Todos os blocos de IDE em `core/ide-pointers.md` obedecendo ao padrão **Ponteiro Único** (`AGENTS.md`);
   - [ ] Nenhuma ocorrência dos padrões conhecidos de caminhos privados, segredos e citações; revisar o conteúdo também;
   - [ ] Sintaxe válida (`node --check`) de `check-context-hygiene.mjs` e `verify-mh-kit.mjs`;
   - [ ] Checagem sintática e `--self-test` da fonte `template-base/guardrails/check-boundaries.mjs`, aprovados para os casos da suíte.
3. **Versionamento Limpo no Git:**
   - [ ] Repositório inicializado (`git init`) com commit inicial de homologação (ex.: `chore: initialize mh-kit v2.0.0`) e tag `v2.0.0`.
   - [ ] Repositório mantido privado (se for seu cofre pessoal) ou público sem nenhum dado sensível.

---

## 3. Roteiro Operacional: Primeiros 15 Minutos em um Projeto Real

Sempre que abrir um projeto novo (ou adotar o MH v2 em um projeto existente), siga exatamente esta sequência — **nunca copie toda a distribuição para o projeto-alvo**:

### Minutos 0–3: Preparar o Terreno (Anel 1 — MVH)
1. Copie `template-base/core/AGENTS.md` para `<projeto>/AGENTS.md`.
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
8. Confirme o aceite declarado: comando real com **`exit 0`** ou critérios/evidências/revisão editorial; registre pendências sem inventar aprovação.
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
| Precisa bloquear imports entre camadas ou evasão de linter no terminal | `guardrails/boundary-audit-spec.md` + `template-base/guardrails/check-context-hygiene.mjs` |
| Precisa homologar dupla contenção antes de fase crítica | `guardrails/adversarial-redteam.tpl.md` |
| Fim de mês / encerramento de projeto (evoluir a Matriz Global) | `checklists/context-hygiene-routine.md` (Rito 3) + `node guardrails/verify-mh-kit.mjs` |