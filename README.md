# `mh-kit` — Meta-Harness v2

**Governança cognitiva e mecânica para desenvolvimento assistido por IA.**

O `mh-kit` é um repositório-matriz reutilizável que implementa o **Meta-Harness v2 (MH v2)**: um sistema operacional de colaboração humano–IA projetado para tirar modelos de linguagem do improviso e fazê-los operar com rigor de engenharia — **divergentes e críticos** na descoberta; **submetidos a contratos e verificação** na execução.

Não é uma biblioteca de runtime nem um plugin preso a uma única IDE. É um conjunto coeso de constituições operacionais, protocolos cognitivos, templates evolutivos e scripts de validação sem dependências que você instancia de forma progressiva em qualquer repositório.

## Como a matriz e as bases se encaixam

- **[Matriz explicativa](mh-kit/README.md):** ensina conceitos, escolhas, aplicação, verificação e manutenção. Seus guias conservam o método original e apontam para os moldes correspondentes.
- **[Bases operacionais](template-base/README.md):** cada tipo contém o núcleo, cartões, moldes e scripts que dão origem à instância do cliente. Preencha com fatos locais; exemplos não se tornam regras automaticamente.
- **[Configuração da instalação](mh-kit/configuracao/guia-instalacao.md):** delimita os arquivos do Meta-Harness que as ferramentas devem ignorar na reescrita automática, nos dois tipos de projeto.
- **Instância local:** `AGENTS.md`, `.context/` e scripts selecionados. Opera sem depender deste repositório. O `AGENTS.md` da raiz deste kit orienta sua manutenção; o copiável é `template-base/<tipo>/core/AGENTS.md`.

A adoção segue inspeção → decisões → cópia/preenchimento → verificação → operação → manutenção. Em repositório existente, compare instruções, preserve personalizações e apresente conflitos antes de alterar regras locais. Não copie árvores inteiras indiscriminadamente.

Para projetos com planos, documentação ou histórico de trabalho com IA, comece pela [Fase 0 — Triagem, Organização e Posicionamento](mh-kit/bootstrap/00-triagem-e-posicionamento.md). Ela avalia o acervo, executa os ajustes documentais necessários e preenche progressivamente um [dossiê de adoção](mh-kit/bootstrap/dossie-adocao.tpl.md). O dossiê liga informações qualificadas e suas fontes aos campos do harness, com prontidão e coordenadas de retomada; após a instalação, permanece como registro da adoção.

## Dois contextos, um método comum

| Entrega principal | Orientação |
| :--- | :--- |
| Desenvolvimento de sistemas, incluindo sua documentação técnica | [Desenvolvimento de sistemas](mh-kit/tipos/desenvolvimento-sistemas.md) |
| Livro, artigo científico, blog ou outra obra textual independente | [Produção editorial](mh-kit/tipos/producao-editorial.md) |

O bootstrap inspeciona o projeto, escolhe uma base por escopo e instala arquivos completos, incluindo `.context/guides/<tipo>.md`. Cada arquivo já contém os procedimentos do contexto escolhido. Registre base/arquivo/versão → decisão ou fato local → destino. Organização, arquitetura, ferramentas e critérios particulares vêm do cliente; escopos independentes exigem decisão explícita.

---

## Por que o `mh-kit` existe?

Usar IA para gerar código no Dia 1 é fácil. Manter qualidade arquitetural, coerência e velocidade no Dia 30 é onde quase todo fluxo ad hoc quebra. O `mh-kit` foi desenhado para atacar diretamente **cinco falhas estruturais** dos LLMs em projetos reais:

1. **Amnésia e Deriva entre Sessões (*Context Drift*):** A cada novo chat, a IA perde o *porquê* das decisões passadas, reabre discussões já encerradas ou reintroduz padrões descartados.
2. **Erosão Silenciosa de Arquitetura:** Sob pressão para "fazer passar", modelos recorrem a atalhos — tipagens soltas (`any`), casts inseguros, `.unwrap()` em I/O, diretivas que silenciam linters, testes enfraquecidos ou imports ilegais entre camadas. Em editorial, o desvio pode alterar pauta/voz, enfraquecer critério, extrapolar fonte ou inventar revisão.
3. **Viés de Convergência e Bajulação (*Sycophancy*):** Sem protocolo, a IA valida premissas frágeis do humano, pula direto para implementação sem contrato e tenta corrigir bugs no chute (*shotgun debugging*), envenenando o histórico do chat. Em editorial, pauta e critérios precisam preceder redação; diagnóstico localiza trecho, fonte/ficha e causa.
4. **Degradação de Contexto (*Context Rot* & *Lost in the Middle*):** Despejar manuais enormes no prompt não gera mais disciplina — satura a atenção do modelo e faz com que regras críticas no meio do texto sejam ignoradas.
5. **Burocracia Antecipada (*Over-Engineering* de Processo):** Frameworks pesados demais exigem dias de documentação antes da primeira entrega de código ou texto, geram fadiga de manutenção e acabam abandonados.

---

## O que é um *Meta-Harness*?

Um **Harness** (superfície de direcionamento) parte de uma premissa pragmática: **você não tenta convencer a IA a ser rigorosa por força de vontade no prompt — você projeta o ambiente ao redor dela para que o caminho arquitetural correto seja o caminho de menor resistência.**

O **Meta-Harness (`mh-kit`)** é a matriz agnóstica que gera, calibra e mantém esses ambientes em múltiplos projetos, apoiada em cinco princípios:

### 1. Matriz Global vs. Instância Local
Este repositório (`mh-kit/`) nunca guarda regras ou detalhes privados de um produto. Ele é a sua **Matriz Global**. Cada projeto real recebe apenas uma **Instância Local** enxuta (`AGENTS.md` + `.context/`), versionada junto à entrega, com Git quando adotado.

### 2. Hierarquia das Barreiras (Mecânico Primeiro)
Nunca gaste tokens de contexto para impedir algo que a máquina bloqueia sozinha:
```text
1º Sistema de Tipos / Schema          ──► 0 tokens em .context/ (estado inválido irrepresentável)
2º Linter / Teste / Árbitro Cego      ──► 0 tokens em .context/ (falha determinística: exit != 0)
3º Regra ou Anti-Padrão em .context/  ──► Último recurso (apenas nuances que a máquina não checa)
```

Em produção editorial, schema/ferramenta só cobre formato ou estrutura que realmente consegue verificar; sustentação, voz e continuidade exigem confronto/revisão. A hierarquia conserva essa cobertura residual, sem criar runner fictício.

### 3. Evolução Concêntrica em 3 Anéis (*Pull, not Push*)
Nenhum projeto começa pesado. Você inicia leve e só puxa mais estrutura quando um gatilho real dispara:

* **Anel 1 — Núcleo Mínimo Viável (MVH, ~15–25 min):** `AGENTS.md`, ponteiro da IDE, `.context/invariants.md` (`≤ 1.000 tokens`), `.context/state.md` (`≤ 1.500 tokens`), perfil, protocolos essenciais e aceite declarado no **Árbitro Cego**.
* **Anel 2 — Coerência (dois sinais ou erro crítico recorrente):** Adiciona `.context/anti-patterns.md` (alimentado só por erros reais), `.context/adr/` (decisões imutáveis), `.context/directory-topology.md` e segregação **Builder vs. Auditor**.
* **Anel 3 — Escala Industrial (`.context/` > 2.000 tokens / múltiplos componentes ou unidades editoriais):** Seleciona por gatilho cada módulo: *Tiered Context* (`.context/INDEX.md`), `glossary.md`, `skills/` modulares, templates de turno, auditoria mecânica de fronteiras, higiene automática de tokens, especificação opcional de introspecção e calibração adversária (*Red-Teaming*).

### 4. Dois Modos + Controle de Altitude + Cartões Cognitivos
O kit proíbe misturar exploração aberta com edição de produção, e substitui prompts longos por **11 comandos de barra** respaldados por playbooks em `protocols/`:

* **Modo Descoberta (Divergente):** `/descobrir` (Cynefin + 3 opções ortogonais + *Assumptions Ledger*), `/premortem` (Inversão), `/diagnosticar` (Ciclo OODA antes de editar), `/extrair` + `/sintetizar` (*Map-Reduce* cognitivo) e `/dialetica` (Tese → Antítese → Síntese).
* **Modo Execução (Convergente):** `/executar` (*Contract-First* em 5 passos), `/auditar` (revisão adversa *Builder vs. Auditor* com veredito binário), `/erro-regra` (loop contínuo de imunização), `/fechar` (handoff compacto) e `/podar` (limpeza anti-*context rot*).

### 5. Proteções Estruturais de Sessão
* **Árbitro Cego:** Aceite da versão exige prova real: comando/saída/cobertura em sistemas; critério, trecho/fonte/ficha e revisão em editorial. Pendência não é aprovação; redação não autoriza publicação.
* **Imutabilidade Assimétrica:** No turno de implementação, é proibido alterar contratos aprovados, relaxar tipos ou silenciar linters/testes para forçar verde; em editorial, preservar pauta, fonte, continuidade e critérios sem inventar dado/consulta/revisão.
* **Fusível Cognitivo (*Stop & Ask*) & Recusa em 3 Passos:** Diante de ambiguidade, a IA para e pergunta; diante de violação de invariante, bloqueia, cita a regra exata e propõe a rota canônica.
* **Regra do *2-Strike Reset*:** Duas falhas seguidas no mesmo erro/critério encerram o turno e exigem sessão limpa antes que o histórico contaminado degenere o raciocínio.

---

## O Papel do Humano

O `mh-kit` não existe para transformar o desenvolvedor em redator de Markdown. Em uma IDE/CLI agêntica, a IA redige `state.md`, ADRs, configurações de linter, scripts e anti-padrões; o humano atua como arquiteto, decisor e revisor de diffs, concentrando energia nos três pontos intransferíveis:

1. **Curadoria editorial de `invariants.md`** (cortar conselhos vagos e manter apenas restrições reais).
2. **Decisão de trade-offs e valor de negócio** durante o Modo Descoberta.
3. **Veto sobre atalhos em testes/contratos** e disciplina para disparar o *2-Strike Reset*.

---

## Compatibilidade e Escopo

* **Ambientes Agênticos (Padrão *Ponteiro Único* via `AGENTS.md`):** Claude Code, Cursor, GitHub Copilot / VS Code Agent, Windsurf, Gemini CLI, Cline e Roo Code — além de fluxo adaptado para Chat Web.
* **Guardrails Mecânicos Prontos:** Presets aprofundados para **TypeScript**, **Node.js**, **Rust** e monorepos híbridos (TS + Rust), além de adaptação formal para projetos não-código (pesquisa, estratégia, escrita).
* **Zero Dependências nos Scripts:** Todos os auditores executáveis (`guardrails/*.mjs`) rodam em **Node.js `>= 18`** puro (ESM).

---

## Estrutura do Repositório

| Pasta / Arquivo | Papel na Matriz Global |
| :--- | :--- |
| `README.md` | Visão geral, problema resolvido, filosofia e início rápido *(este arquivo)*. |
| `mh-kit/README.md` | Manual operacional completo, árvore integral dos arquivos e tetos de contexto. |
| `mh-kit/core/` | Guias do núcleo e dos ponteiros; conteúdo copiável em `template-base/<tipo>/core/`. |
| `mh-kit/bootstrap/` | Fase 0, molde do dossiê de adoção, briefing e ativação/promoção dos Anéis. |
| `mh-kit/configuracao/` + `template-base/configuracao/` | Explicação da proteção e instrução para a IA excluir os arquivos do Meta-Harness da reescrita automática. |
| `template-base/<tipo>/templates/` | Moldes limpos e versionáveis para instanciar os artefatos de `.context/` em cada Anel (`anel-1/`, `anel-2/`, `anel-3/`). |
| `template-base/<tipo>/protocols/` | Os 9 Cartões Cognitivos que definem o comportamento exato dos comandos `/...` e dos freios automáticos. |
| `mh-kit/guardrails/` + `template-base/guardrails/` | Presets TS/Node/Rust, auditor de higiene de contexto, esqueleto de auditoria de fronteiras, suíte *Red-Teaming* e validador deste kit. |
| `mh-kit/checklists/` | Gatilhos de promoção de Anel, rotina de higiene contra *context rot* e guia de homologação. |

---

## Início Rápido

### 1. Homologue sua cópia do `mh-kit/`
Na raiz deste repositório (requer Node.js `>= 18`):

```bash
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
```

O comando valida a presença de todos os arquivos, a paridade entre `template-base/<tipo>/core/AGENTS.md` e os cartões de `template-base/<tipo>/protocols/`, varredura de padrões conhecidos de literais privados, sintaxe dos scripts e o `--self-test` do auditor de fronteiras (`exit 0`).

### 2. Instancie o Anel 1
Se houver acervo prévio relevante, conclua a [Fase 0](mh-kit/bootstrap/00-triagem-e-posicionamento.md) ou confira um dossiê anterior suficiente. Leve seu mapa de preenchimento à inspeção abaixo; o estágio do projeto é preservado.

1. Inicie pela **inspeção** do cliente e de suas instruções; use [briefing](mh-kit/bootstrap/briefing-projeto.tpl.md) e [bootstrap](mh-kit/bootstrap/01-ativar-anel-1.md). Escolha desenvolvimento de sistemas ou produção editorial por escopo.
2. Revise o **checkpoint**: fatos, lacunas, diferenças e plano de arquivos. Preserve AGENTS, decisões, fontes e personalizações; autorizações existentes valem para seu escopo.
3. Prepare a [configuração da instalação](mh-kit/configuracao/guia-instalacao.md) e copie os arquivos completos da base escolhida conforme o [catálogo](template-base/README.md). Instale núcleo, perfil, cinco essenciais e os três artefatos do Anel 1; preencha decisões reais e preserve procedimentos, rotas e formulários. Opcionais seguem seus gatilhos.
4. Confira caminhos, seleção, tetos e aceite real do tipo. Estado distingue instalação, produto e revisão pendente. Reaplicação compara diferenças sem sobrescrever personalizações; mudança de tipo exige migração aprovada.

### 3. Opere no dia a dia
* **Diante de arquitetura ou pauta aberta:** `/descobrir <tema>` e, se for crítico, `/premortem`.
* **Para construir:** `/executar <próximo passo do state.md>`.
* **Diante de falha difícil:** `/diagnosticar <log ou trecho/critério>`.
* **Antes de commitar algo sensível:** `/auditar` (em sessão limpa).
* **Quando a IA errar:** `/erro-regra` para blindar o repositório.
* **Ao encerrar o turno:** `/fechar`; commit quando adotado e autorizado.

---

## Para Onde Ir Agora

* **[Manual Operacional Completo (`mh-kit/README.md`)](mh-kit/README.md):** Referência completa dos 4 pilares, mapa integral de arquivos e orçamentos de tokens.
* **[Roteiro dos Primeiros 15 Minutos (`checklists/kit-homologation.md`)](mh-kit/checklists/kit-homologation.md):** Passo a passo prático de bootstrap e critérios de homologação.
* **[Quando Subir de Anel (`checklists/ring-promotion-triggers.md`)](mh-kit/checklists/ring-promotion-triggers.md):** Gatilhos objetivos para evoluir (ou simplificar) a governança do projeto.
* **[Rotina de Higiene (`checklists/context-hygiene-routine.md`)](mh-kit/checklists/context-hygiene-routine.md):** Como manter `.context/` enxuto e promover aprendizados de volta para o `mh-kit/`.

## Estado desta revisão e alcance das provas

O método foi recuperado de `6317a09`, organizado em matriz e template e refinado para os dois contextos. A rodada corrente está em [estado de execução](docs/plan/templates-por-tipo/state.md), com [registros atuais](docs/context/templates-por-tipo/recuperacao.md). Os [registros anteriores](docs/context/homologacao-refino/README.md) preservam evidência histórica e não aprovam esta rodada.

Os testes verificam conservação, integridade de caminhos, cópias reais, exemplos e comandos controlados. A operação da IA exige também calibração e retomada em sessões limpas; uma etapa pendente não é uma aprovação. Tempos de adoção e proporções de trabalho citados no método são estimativas, não garantias.
