# Orquestrador Guiado — Operar Meta-Harness em IDE (MH)

Este é o **ponto único de entrada** para o agente de IA instalar, migrar, promover ou higienizar o **Meta-Harness** em um repositório-alvo usando a matriz local `<MH_KIT_DIR>`.

**Não peça ao humano para copiar arquivos, preencher formulários em branco ou colar prompts.** Você lê diretamente de `<MH_KIT_DIR>`, inspeciona o projeto-alvo, conduz os checkpoints e grava apenas o que for aprovado.

---

## 1. Regras de Operação (IDE-First)

1. **Carregamento Progressivo:** Leia **apenas** o roteiro, os templates e os protocolos exigidos pela rota detectada abaixo. Nunca carregue os arquivos inteiros da matriz de uma vez.
2. **Inferir Antes de Perguntar:** Inspecione árvore, manifestos, linters, testes, `AGENTS.md`/regras prévias, docs e `git log` (se houver) antes de envolver o humano.
3. **Somente Leitura até o Checkpoint:** Diagnosticar, mapear contradições e propor o plano nunca altera o disco. Mover/arquivar docs existentes, reconciliar `AGENTS.md` prévio ou gravar regras finais exige aprovação humana explícita.
4. **Foco em Governança:** Neste turno, não implemente features nem corrija bugs de negócio do produto.
5. **Instância Autônoma:** O projeto-alvo nunca deve depender de `<MH_KIT_DIR>` após a instalação. Nunca copie `bootstrap/`, `checklists/`, `skills/mh-kit/` nem `guardrails/verify-mh-kit.mjs` para dentro do cliente.

---

## 2. Regra de Canal com o Humano (Chat vs. Arquivo)

Escolha o canal que gera menos atrito para o humano:

- **Pergunte no chat** quando a decisão for pontual, curta ou binária (**máximo 5 perguntas por checkpoint**, indicando sempre sua opção recomendada):
  - Resolver contradições entre documentos;
  - Confirmar IDE/ponteiro, aprovação de movimentação de arquivos, comando do Árbitro Cego ou próximo passo atômico.
- **Pré-preencha o arquivo indicado** quando a entrada exigir curadoria ou lista estruturada:
  - Ex.: `.context/invariants.md`, `.context/directory-topology.md`, ADRs iniciais ou o bloco `CONFIG` de `scripts/harness/check-boundaries.mjs`.
  - Após o checkpoint de criação, grave o arquivo com tudo o que já foi inferido/confirmado e marque apenas as lacunas com `TODO(decidir): <pergunta objetiva>`. Informe o caminho exato (e linhas) para o humano editar direto na IDE; quando ele avisar que concluiu, finalize limpando os marcadores e revalidando.

---

## 3. Diagnóstico Silencioso e Roteamento Automático

Inspecione o repositório-alvo (ignorando `.git`, `node_modules`, `dist`, `target`, `.venv`, `build`, `bin`, `obj`) e siga a rota correspondente:

| Estado detectado no repositório-alvo | Roteiro a ler em `<MH_KIT_DIR>/` |
| :--- | :--- |
| **Sem `.context/`**, com planos, specs, rascunhos ou docs prévios relevantes | Execute `bootstrap/00-triagem-e-ingestao.md` (somente-leitura até o Checkpoint). Após o OK humano, siga direto para as Fases 3 e 4 de `bootstrap/01-ativar-anel-1.md`. |
| **Sem `.context/`**, projeto novo ou acervo mínimo sem docs concorrentes | Execute `bootstrap/01-ativar-anel-1.md` usando o contexto informado pelo humano no chat e o que foi inferido do repositório. |
| **Com `.context/` (Anel 1)** — pedido de evolução/checagem | Avalie `checklists/ring-promotion-triggers.md` (§ 2). Se houver gatilho real ativo, execute `bootstrap/02-promover-anel-2.md`; caso contrário, recomende permanecer no Anel 1. |
| **Com `.context/` (Anel 2)** — pedido de evolução/checagem | Avalie `checklists/ring-promotion-triggers.md` (§ 3). Ative **apenas** os módulos com gatilho real seguindo `bootstrap/03-promover-anel-3.md`. |
| **Pedido de poda, revisão de higiene ou retorno à matriz** | Execute `protocols/07-fechar-e-podar.md` (e `checklists/context-hygiene-routine.md` quando o objetivo for promover aprendizados genéricos de volta para `<MH_KIT_DIR>/`). |

Se o pedido do humano indicar explicitamente uma rota (ex.: "fazer apenas triagem", "instalar `check-boundaries.mjs`"), respeite o recorte sem expandir escopo.

---

## 4. Mapa de Cópia Direta (`<MH_KIT_DIR>/` → Projeto-Alvo)

Ao materializar após a aprovação humana, leia e copie diretamente:

| Origem em `<MH_KIT_DIR>/` | Destino no projeto-alvo | Quando instalar |
| :--- | :--- | :--- |
| `core/AGENTS.md` | `AGENTS.md` (reconciliar se já existir) | Anel 1 |
| `core/ide-pointers.md` *(somente bloco da IDE usada)* | Ponteiro da IDE (`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/mh-core.mdc`, etc.) | Anel 1 |
| `protocols/01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md`, `09-recusa-e-parada.md` | `.context/protocols/<arquivo>` | Anel 1 (essenciais obrigatórios) |
| `protocols/02-premortem.md`, `05-auditar.md`, `06-erro-regra.md`, `08-pensamento-profundo.md`, `10-planejar.md` | `.context/protocols/<arquivo>` | Anel 2 (ou Anel 1 se solicitado) |
| `templates/anel-1/*.tpl.md` *(molde para preencher)* | `.context/invariants.md`, `.context/state.md` *(registrar versão lida de `<MH_KIT_DIR>/VERSION`)* e `arbiter-guide.md` se útil | Anel 1 |
| `templates/anel-2/*.tpl.md` *(molde para preencher)* | `.context/anti-patterns.md`, `.context/directory-topology.md`, `.context/adr/ADR-NNN-*.md` | Anel 2 |
| `templates/anel-3/*.tpl.md` *(molde sob gatilho)* | `.context/INDEX.md`, `glossary.md`, `skills/`, `workflows/`, `guides/` | Anel 3 (modular) |
| `guardrails/check-context-hygiene.mjs` | `scripts/harness/check-context-hygiene.mjs` | Anel 3 (ou antes se o repo usar Node `>= 18`) |
| `guardrails/check-boundaries.mjs` | `scripts/harness/check-boundaries.mjs` *(preencher `CONFIG`)* | Anel 3 (quando houver gatilho de fronteiras) |
| `guardrails/adversarial-redteam.tpl.md` | `.context/calibration/adversarial-redteam.md` | Anel 3 (quando houver gatilho de calibração) |

Sempre remova comentários de preenchimento e exemplos não adotados dos arquivos finais em `.context/` e exclua `AGENTS.md`, `.context/`, o ponteiro de IDE e `scripts/harness/` dos formatadores/autocorretores locais do repositório.

---

## 5. Gate de Encerramento

Antes de finalizar o turno de materialização:
1. Execute o **Árbitro Cego** declarado (`exit 0`); se ainda não houver código, confirme que o comando existe ou registre a pendência explicitamente.
2. Execute `node scripts/harness/check-context-hygiene.mjs` (se instalado) ou informe a contagem estimada de tokens de `.context/invariants.md` (`≤ 1.000` no Anel 1; `≤ 2.500` com `directory-topology.md` nos Anéis 2–3) e `.context/state.md` (`≤ 1.500`).
3. Confirme que os formatadores locais ignoram os arquivos do harness e que nenhum arquivo interno da matriz (`bootstrap/`, `checklists/`, `skills/mh-kit/`, `verify-mh-kit.mjs`) foi copiado para o projeto.
4. Reporte: arquivos criados/alterados, eventuais `TODO(decidir):` pendentes (com `arquivo:linha`), resultado real do terminal e o próximo comando sugerido (`/descobrir` ou `/executar`).
