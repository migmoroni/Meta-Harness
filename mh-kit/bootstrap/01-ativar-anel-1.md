# Prompt de Bootstrap — Ativar Anel 1 (Minimum Viable Harness — MH v2)

Atue como **Engenheiro de Governança do Meta-Harness v2** e ative o **Anel 1 (MVH)** neste repositório seguindo rigorosamente as 4 fases abaixo. **Não pule etapas e não gere código de produto neste turno.**

> **Pré-requisito para repositórios existentes com planos/docs:** se o repositório já tiver documentação espalhada, rascunhos ou planos concorrentes, execute primeiro **`bootstrap/00-triagem-e-ingestao.md`** (somente-leitura até o Checkpoint) e retome este fluxo diretamente nas Fases 3 e 4 após a aprovação.

---

## Fase 1 — Inspeção Silenciosa do Repositório (Somente Leitura)
Antes de perguntar ou criar qualquer arquivo:
1. Inspecione a árvore de diretórios atual (ignorando `node_modules`, `.git`, `dist`, `target`, `.venv`, `bin`, `obj`).
2. Leia manifestos, configurações de compilador/linter e scripts já existentes (`package.json`, `Cargo.toml`, `pyproject.toml`, `*.csproj`, `Makefile`, `tsconfig.json`, `biome.json`, etc.), se houver.
3. Verifique se já existem arquivos de governança (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.context/`) e formatadores/linters/hooks que possam reescrever Markdown ou scripts automaticamente (ex.: Prettier, Biome, ESLint, markdownlint, pre-commit).

## Fase 2 — Diagnóstico e Checkpoint (*Modo Descoberta — Stop & Ask*)
Com base na inspeção acima e no Briefing colado abaixo (se fornecido):
1. Liste os **3 maiores riscos arquiteturais ou de governança** deste repositório (*mini pre-mortem*).
2. Liste suas **"Premissas não verificadas"**.
3. Faça **no máximo 5 perguntas objetivas** cobrindo exclusivamente o que ainda não estiver evidente no repositório ou no Briefing:
   - Objetivo e não-objetivos;
   - Fronteiras críticas e proibições invioláveis;
   - Ferramenta/IDE agêntica para criar o Ponteiro Único;
   - Comando desejado do **Árbitro Cego**;
   - Primeiro passo atômico (em Modo Descoberta ou Execução).
   *(Se o Briefing abaixo já responder todas com clareza, apresente apenas o plano de arquivos a criar e peça confirmação.)*
4. **PARE e aguarde minha aprovação** antes de escrever qualquer arquivo no disco.

## Fase 3 — Materialização do Anel 1 (Mecânico Primeiro)
Somente após minha confirmação na Fase 2, crie ou atualize diretamente no disco:
1. **Motor Comportamental e Ponteiro Único:**
   - `AGENTS.md` na raiz (seguindo integralmente o padrão `mh-kit/core/AGENTS.md`; se já existir um `AGENTS.md`, reconcilie preservando personalizações locais sem sobrescrever silenciosamente).
   - O ponteiro mínimo da IDE declarada (`CLAUDE.md`, `.cursor/rules/mh-core.mdc`, `.github/copilot-instructions.md`, `.windsurfrules` ou `GEMINI.md`) mandando ler `AGENTS.md`.
2. **Base Epistemológica Enxuta (`.context/`):**
   - `.context/invariants.md` — **teto rígido de 1.000 tokens**. Contenha apenas objetivo, não-objetivos, stack autorizada, fronteiras críticas, comando do Árbitro Cego e proibições verificáveis. **Zero conselhos genéricos** ("escreva código limpo", "siga boas práticas").
   - `.context/state.md` — **teto rígido de 1.500 tokens**. Registre Anel ativo (`Anel 1 — MVH`), status de bootstrap, bloqueios (se houver) e o **Próximo Passo Atômico** exato.
   - `.context/protocols/` — garanta ao menos os protocolos essenciais (`01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md`, `09-recusa-e-parada.md`) ou referencie explicitamente os arquivos já copiados do `mh-kit/`.
3. **Árbitro Cego (Prioridade Mecânica):**
   - Configure (ou consolide em um único comando raiz, ex.: `verify:harness` / `make check`) a verificação determinística da stack: compilador/typecheck estrito + linter sem supressões + runner de testes.
   - Se for projeto não-código, defina em `.context/invariants.md` o checklist binário de aceite que substitui o Árbitro Cego.

4. **Proteção contra Reescrita Automática:**
   - Exclua `AGENTS.md`, `.context/`, o ponteiro de IDE instalado e `scripts/harness/` das regras de formatação/autocorreção dos formatadores e hooks existentes no repositório (ex.: `.prettierignore`, `biome.json`, `eslint.config.*`, ações ao salvar), mantendo o código do produto sujeito às regras normais do projeto.

## Fase 4 — Gate de Homologação do Anel 1
Antes de encerrar:
1. Execute o comando do **Árbitro Cego** no terminal e comprove código de saída `0` (se o projeto ainda não tiver código-fonte, valide ao menos que o comando existe e executa sem erro de configuração).
2. Estime e informe a contagem aproximada de tokens de `.context/invariants.md` (`≤ 1.000`) e `.context/state.md` (`≤ 1.500`), e confirme que os formatadores do projeto ignoram os arquivos do harness.
3. Reporte: (a) arquivos criados/alterados, (b) resultado real do terminal e (c) o comando sugerido para iniciarmos o primeiro trabalho real (`/descobrir` ou `/executar`).

---

### Briefing do Projeto (Cole abaixo se aplicável)
<!-- Cole aqui o conteúdo preenchido de bootstrap/briefing-projeto.tpl.md ou descreva o projeto em texto livre -->