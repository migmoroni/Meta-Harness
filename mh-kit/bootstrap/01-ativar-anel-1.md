# Prompt de Bootstrap — Ativar Anel 1 (Minimum Viable Harness — MH v2)

Atue como **Engenheiro de Governança do Meta-Harness v2** e ative o **Anel 1 (MVH)** neste repositório seguindo rigorosamente as 4 fases abaixo. **Não pule etapas. Preserve código e texto do produto durante a adoção; produção da entrega tem escopo próprio.**

---

## Entrada — Projeto com acervo existente

Se houver planos, documentação ou histórico de trabalho com IA relevantes à adoção, use a [Fase 0 — Triagem, Organização e Posicionamento](00-triagem-e-posicionamento.md) e seu [modelo de dossiê](dossie-adocao.tpl.md) antes do preenchimento. Aproveite dossiê suficiente já produzido, conferindo mudanças nas fontes/pedido e seus limites. Diagnóstico anterior pode ser aproveitado para completar o modelo com seus dados rastreáveis, sem repetir a investigação ainda válida. Sem esse acervo, siga a inspeção abaixo.

Receba o dossiê com escopo/cobertura, conhecimento por IDs, posicionamento, organização realizada, mapa de preenchimento e progresso/pendências. Confira caminho, versões, verificações e referências atuais; se houve restrição à persistência ou à escrita, receba essa limitação explícita. Leia as linhas do mapa e os registros pertinentes, consultando as fontes quando uma mudança ou dúvida exigir. Material não examinado ou ainda dependente de validação não vira fato confirmado. Bloqueio material suspende somente o recorte dependente; plano futuro não se torna tarefa autorizada. Se nenhum conteúdo for aproveitável, obtenha os insumos necessários antes de preencher.

Retome nas fases 1 e 2: reutilize decisões e evidências atuais, confira os deltas sem refazer ajustes documentais concluídos e complete lacunas de instalação no mapa. **Disponível** permite uso conforme natureza, autoridade e alcance; **Não aplicável** exige motivo; **Pendente** impede preencher o campo obrigatório dependente. Resolva a decisão que faltar antes dessa escrita e prossiga nas atividades independentes. A Fase 0 não substitui inspeção de ferramentas, reconciliação de instruções, proteção dos arquivos ou checkpoint de escrita.

## Fase 1 — Inspeção Silenciosa do Repositório (Somente Leitura)
Antes de novas perguntas ou de criar arquivos da instalação:
1. Inspecione a árvore de diretórios atual (ignorando `node_modules`, `.git`, `dist`, `target`, `.venv`, `bin`, `obj`).
2. Leia manifestos, configurações de compilador/linter e scripts já existentes (`package.json`, `Cargo.toml`, `pyproject.toml`, `*.csproj`, `Makefile`, `tsconfig.json`, `biome.json`, etc.), se houver.
3. Verifique se já existem arquivos de governança (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `.context/`).
   Inspecione também formatadores, correções automáticas, hooks e ações ao salvar que alcançam esses arquivos, incluindo seus ignores e diretórios de execução. Consulte a [configuração da instalação](../configuracao/guia-instalacao.md).
4. Identifique a entrega principal e o perfil pertinente, usando evidências do repositório/briefing. Leia texto, pauta, fontes e critérios existentes quando editorial; não espere manifestos de software nesse caso.
   - Desenvolvimento de sistemas: `template-base/desenvolvimento-sistemas/perfil.md`.
   - Produção editorial: `template-base/producao-editorial/perfil.md`.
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
   *(Se o briefing já responder, apresente plano de arquivos, seleção de arquivos completos, diff e prova previstos; peça apenas a aprovação que ainda faltar.)*
4. Apresente checkpoint com diferenças, preservação e pendências materiais. Aguarde a aprovação necessária antes de escrever; autorização já dada vale para seu escopo. Conflito de perfil/regra exige decisão e migração revisada, sem sobrescrever a instância.
   Inclua ferramentas de reescrita identificadas, caminhos a proteger, regras a incorporar e conflitos com configurações existentes.

## Política de cópia, preenchimento e reaplicação

Os caminhos de origem abaixo partem da raiz da distribuição. Durante adoção, consulte os guias; após a instalação, a operação depende somente dos arquivos locais.

| Origem | Ação | Destino local |
| :--- | :--- | :--- |
| `template-base/<tipo>/core/AGENTS.md` | Copiar o núcleo completo da base escolhida; reconciliar instruções existentes | `AGENTS.md` |
| `template-base/<tipo>/core/ide-pointers.md` | Escolher somente o trecho da ferramenta usada | Ponteiro local da ferramenta |
| `template-base/<tipo>/perfil.md` | Selecionar perfil, registrar caminho/escopo e condições locais | `.context/guides/<perfil>.md` |
| `template-base/<tipo>/protocols/` | Copiar os cinco cartões essenciais completos; opcionais conforme necessidade | `.context/protocols/` |
| `template-base/<tipo>/templates/anel-1/invariants.tpl.md` | Preencher campos com fatos/origem; retirar exemplos não adotados | `.context/invariants.md` |
| `template-base/<tipo>/templates/anel-1/state.tpl.md` | Preencher campos da base; registrar versão/prova/pendência, sem marco fictício | `.context/state.md` |
| `template-base/<tipo>/templates/anel-1/arbiter-guide.tpl.md` | Instalar e preencher o contrato do aceite real | `.context/arbiter-guide.md` |
| `template-base/configuracao/protecao-dos-arquivos.md` | Identificar os caminhos instalados e excluí-los da reescrita automática | Configurações das ferramentas existentes e registro local da proteção |

**Registro obrigatório de adoção:** anote `base/arquivo e versão → decisão/fato e origem local → destino → verificação/pendência`. Quando houver dossiê, registre o consumo por IDs e campo/destino na parte 6, usando o mapa para localizar a origem; sem dossiê, use o registro local da instalação. Copie arquivos completos da base escolhida; leia suas instruções de preenchimento e preserve leis, ordem, quantidades, rotas e formulários. Não resuma procedimentos nem complete lacunas por suposição. Registre campos inaplicáveis e opcionais não ativados com motivo. O [catálogo](../../template-base/README.md) contém o mapa completo de destinos.

Com o dossiê da Fase 0, preencha os campos a partir das informações disponíveis para o uso previsto. Qualificar uma proposta não a aprova; inferência e decisão são registradas com sua natureza. Preserve identidade, IDs e autoridade dos planos/ADRs existentes; use os caminhos atuais e as relações de origem → destino registradas, em vez de recriar decisões. Restrições temporárias mantêm seu alcance e provas históricas sua versão. O estado local sintetiza a continuidade e aponta às fontes; o dossiê fica fora do núcleo diário. Confira a evidência de preservação e links das alterações realizadas e trate apenas as pendências ainda pertinentes. Instalar Anel 1 não reinicia o estágio do projeto nem promove anéis por quantidade de documentos.

Na reaplicação, apresente diferenças entre distribuição e arquivos locais. Preserve decisões, histórico e personalizações; não substitua silenciosamente AGENTS, invariantes ou estado. Conflitos materiais vão ao checkpoint; conteúdo idêntico não exige nova escrita. Remova placeholders e referências a opcionais não instalados dos documentos preenchidos. Não substitua protocolos por links para a matriz. Compare fonte anterior, fonte nova e personalizações locais; se iguais, não reescreva. Se o tipo mudar, proponha migração por componente preservando decisões, fontes/versões e histórico, e aguarde decisão explícita. Escopos independentes precisam de fronteiras; documentação técnica integrante continua no escopo de sistemas.

## Fase 3 — Materialização do Anel 1 (Mecânico Primeiro)
Após o checkpoint aprovado na Fase 2, crie ou atualize diretamente no disco:

Prepare a proteção contra reescrita automática conforme a [instrução operacional](../../template-base/configuracao/protecao-dos-arquivos.md): exclua núcleo, contexto, ponteiros e scripts do harness instalados, resolvendo seus caminhos reais nas ferramentas existentes. Preserve configurações locais e registre integrações ainda não verificadas como pendentes.

1. **Motor Comportamental e Ponteiro Único:**
   - `AGENTS.md` na raiz com o método de `template-base/<tipo>/core/AGENTS.md` da base escolhida e instruções anteriores reconciliadas; nenhuma personalização é apagada para caber no molde.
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
2. Confira cópia e preservação por arquivo: sem mistura de bases, placeholder, exemplo não adotado, referência obrigatória ausente ou dependência da matriz. Preserve ordem/leis/rotas e instruções pessoais; confronte fatos preenchidos com origem.
3. Estime e informe a contagem aproximada de tokens de `.context/invariants.md` (`≤ 1.000`) e `.context/state.md` (`≤ 1.500`).
   Confira também se as exclusões cobrem os caminhos instalados nas integrações usadas; registre o resultado da verificação local e suas pendências.
4. Reporte: (a) arquivos criados/alterados, (b) resultado real dos comandos ou da revisão e pendências e (c) o comando sugerido para iniciarmos o primeiro trabalho real (`/descobrir` ou `/executar`).
5. Se houver dossiê, confira mapa e consumo por IDs/destinos, registre resultado, pendências e referências à memória corrente e encerre-o como registro da adoção. O estado posterior é mantido nos artefatos locais e fontes canônicas do projeto; a rotina não depende de atualizar o dossiê em paralelo.

---

### Briefing do Projeto (Cole abaixo se aplicável)
<!-- Cole aqui o conteúdo preenchido de bootstrap/briefing-projeto.tpl.md ou descreva o projeto em texto livre -->
