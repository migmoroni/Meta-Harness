# Prompt de Bootstrap — Ativar Anel 1 (Minimum Viable Harness — MH v2)

Atue como **Engenheiro de Governança do Meta-Harness v2** e ative o **Anel 1 (MVH)** neste repositório seguindo rigorosamente as 4 fases abaixo. **Não pule etapas. Preserve código e texto do produto durante a adoção; produção da entrega tem escopo próprio.**

---

## Fase 1 — Inspeção Silenciosa do Repositório (Somente Leitura)
Antes de perguntar ou criar qualquer arquivo:
1. Inspecione a árvore de diretórios atual (ignorando `node_modules`, `.git`, `dist`, `target`, `.venv`, `bin`, `obj`).
2. Leia manifestos, configurações de compilador/linter e scripts já existentes (`package.json`, `Cargo.toml`, `pyproject.toml`, `*.csproj`, `Makefile`, `tsconfig.json`, `biome.json`, etc.), se houver.
3. Verifique se já existem arquivos de governança (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.context/`).
4. Identifique a entrega principal e o perfil pertinente, usando evidências do repositório/briefing. Leia texto, pauta, fontes e critérios existentes quando editorial; não espere manifestos de software nesse caso.
   - Desenvolvimento de sistemas: `template-base/tipos/desenvolvimento-sistemas.md`.
   - Produção editorial: `template-base/tipos/producao-editorial.md`.
   Documentação integrante do sistema segue sistemas. Obra independente pode ter escopo editorial próprio, explicitamente registrado. Não instale ambos por padrão nem invente terceiro tipo; conflito de escopos exige decisão.

## Fase 2 — Diagnóstico e Checkpoint (*Modo Descoberta — Stop & Ask*)
Com base na inspeção acima e no Briefing colado abaixo (se fornecido):
1. Liste os **3 maiores riscos arquiteturais ou de governança** deste repositório (*mini pre-mortem*).
2. Liste suas **"Premissas não verificadas"**.
3. Faça **no máximo 5 perguntas objetivas** cobrindo exclusivamente o que ainda não estiver evidente no repositório ou no Briefing:
   - Objetivo, não-objetivos, perfil e escopo (inclusive público/obra quando editorial);
   - Fronteiras críticas e proibições invioláveis;
   - Ferramenta/IDE agêntica para criar o Ponteiro Único;
   - Verificação real: comando do **Árbitro Cego** ou critérios/fontes/revisão editorial sem runner;
   - Primeiro passo atômico (em Modo Descoberta ou Execução).
   *(Se o briefing já responder, apresente plano de arquivos, seleção por seção, diff e prova previstos; peça apenas a aprovação que ainda faltar.)*
4. Apresente checkpoint com diferenças, preservação e pendências materiais. Aguarde a aprovação necessária antes de escrever; autorização já dada vale para seu escopo. Conflito de perfil/regra exige decisão e migração revisada, sem sobrescrever a instância.

## Política de cópia, preenchimento e reaplicação

Os caminhos de origem abaixo partem da raiz da distribuição. Durante adoção, consulte os guias; após a instalação, a operação depende somente dos arquivos locais.

| Origem | Ação | Destino local |
| :--- | :--- | :--- |
| `template-base/core/AGENTS.md` | Selecionar regras comuns e variante do escopo; reconciliar instruções existentes | `AGENTS.md` |
| `template-base/core/ide-pointers.md` | Escolher somente o trecho da ferramenta usada | Ponteiro local da ferramenta |
| `template-base/tipos/<perfil>.md` | Selecionar perfil, registrar caminho/escopo e condições locais | `.context/guides/<perfil>.md` |
| `template-base/protocols/` | Selecionar regras/passos/saídas do tipo nos cinco essenciais ou nove escolhidos | `.context/protocols/` |
| `template-base/templates/anel-1/invariants.tpl.md` | Selecionar cada seção; preencher fatos/origem, retirar exemplos não adotados | `.context/invariants.md` |
| `template-base/templates/anel-1/state.tpl.md` | Selecionar campos do tipo; registrar versão/prova/pendência, sem marco fictício | `.context/state.md` |
| `template-base/templates/anel-1/arbiter-guide.tpl.md` | Preencher quando o contrato do gate precisar de detalhe | `.context/arbiter-guide.md` |

**Registro obrigatório de seleção:** para cada componente instalado, anote `origem/seção → comum + variante do tipo → decisão/fato e origem local → destino/seção → verificação/pendência`. Nos moldes, leia o bloco do tipo em cada campo; nas tabelas, mantenha as colunas/linhas do contexto escolhido; nos cartões, mantenha leis, ordem, quantidades, rotas e formato, retirando só a orientação do outro contexto. Não resumir livremente procedimentos, preencher lacuna com regra inventada ou deixar instrução “adaptar depois”. Registre inaplicabilidade de campo/opcional e seu motivo.

Na reaplicação, apresente diferenças entre distribuição e arquivos locais. Preserve decisões, histórico e personalizações; não substitua silenciosamente AGENTS, invariantes ou estado. Conflitos materiais vão ao checkpoint; conteúdo idêntico não exige nova escrita. Remova placeholders e referências a opcionais não instalados dos documentos preenchidos. Não substitua protocolos por links para a matriz. Compare fonte, última seleção e personalizações locais; se iguais, não reescreva. Se o tipo mudar, proponha migração por componente preservando decisões, fontes/versões e histórico, e aguarde decisão explícita. Escopos independentes precisam de fronteiras; documentação técnica integrante continua no escopo de sistemas.

## Fase 3 — Materialização do Anel 1 (Mecânico Primeiro)
Após o checkpoint aprovado na Fase 2, crie ou atualize diretamente no disco:
1. **Motor Comportamental e Ponteiro Único:**
   - `AGENTS.md` na raiz com o método de `template-base/core/AGENTS.md` selecionado por tipo e instruções anteriores reconciliadas; nenhuma personalização é apagada para caber no molde.
   - O ponteiro mínimo da IDE declarada (`CLAUDE.md`, `.cursor/rules/mh-core.mdc`, `.github/copilot-instructions.md`, `.windsurfrules` ou `GEMINI.md`) mandando ler `AGENTS.md`.
2. **Base Epistemológica Enxuta (`.context/`):**
   - `.context/guides/<perfil>.md` — instale o perfil selecionado, registre o caminho e escopo nos invariantes e confira seu carregamento pelo núcleo.
   - `.context/invariants.md` — **teto rígido de 1.000 tokens**. Contenha apenas objetivo, não-objetivos, perfil/escopo, ferramentas autorizadas, fronteiras, aceite e proibições verificáveis. **Zero conselhos genéricos** ("escreva código limpo", "siga boas práticas").
   - Em sistemas, campos de componentes/contratos/arquitetura/ferramentas vêm da inspeção e decisão. Em editorial, preencher propósito/leitor/gênero/unidade/voz, apoio factual/continuidade, critérios e revisão conforme obra; norma/canal/runner ausentes não são inventados.
   - `.context/state.md` — **teto rígido de 1.500 tokens**. Registre Anel ativo (`Anel 1 — MVH`), status de bootstrap, bloqueios (se houver) e o **Próximo Passo Atômico** exato.
   - `.context/protocols/` — garanta ao menos os protocolos essenciais (`01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md`, `09-recusa-e-parada.md`) conferindo que as rotas apontam às cópias locais.
3. **Árbitro Cego (Prioridade Mecânica):**
   - Em sistemas, configure os gates reais por componente e integração ou consolide em comando raiz com cobertura declarada; exemplos de compilador/typecheck, linter e testes são escolhidos conforme a stack local.
   - Em produção editorial, defina critérios binários, fontes, evidências e revisão em sessão limpa. Se houver runner escolhido, registre comando e cobertura; sem runner, não invente comando.

## Fase 4 — Gate de Homologação do Anel 1
Antes de encerrar:
1. Execute o gate automatizado declarado, quando aplicável, com saída `0`. Em editorial sem runner, confira critérios/evidências e registre a revisão exigida; se ela não ocorreu, marque pendente. Sem entrega ainda, validar configuração não equivale a homologar o produto.
2. Confira seleção e preservação por seção: sem variante alheia, placeholder, exemplo não adotado, referência obrigatória ausente ou dependência da matriz. Preserve ordem/leis/rotas e instruções pessoais; confronte fatos preenchidos com origem.
3. Estime e informe a contagem aproximada de tokens de `.context/invariants.md` (`≤ 1.000`) e `.context/state.md` (`≤ 1.500`).
4. Reporte: (a) arquivos criados/alterados, (b) resultado real dos comandos ou da revisão e pendências e (c) o comando sugerido para iniciarmos o primeiro trabalho real (`/descobrir` ou `/executar`).

---

### Briefing do Projeto (Cole abaixo se aplicável)
<!-- Cole aqui o conteúdo preenchido de bootstrap/briefing-projeto.tpl.md ou descreva o projeto em texto livre -->
