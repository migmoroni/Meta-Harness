# `mh-kit` — Meta-Harness v2 (Governança para Desenvolvimento Assistido por IA)

O **`mh-kit`** é a sua **Matriz Global** reutilizável para estruturar, governar e escalar o desenvolvimento assistido por IA em qualquer repositório — de scripts e MVPs até monorepos poliglotas (com presets dedicados a **TypeScript, Node.js e Rust**) e projetos não-código.

Seu objetivo é transformar modelos de linguagem probabilísticos em colaboradores de alto rigor: **divergentes e críticos** na fase de descoberta; **submetidos a contratos e validação objetiva** na fase de execução.

## Dois contextos, um método comum

| Entrega principal | Orientação |
| :--- | :--- |
| Desenvolvimento de sistemas, incluindo sua documentação técnica | [Desenvolvimento de sistemas](tipos/desenvolvimento-sistemas.md) |
| Livro, artigo científico, blog ou outra obra textual independente | [Produção editorial](tipos/producao-editorial.md) |

O bootstrap inspeciona o projeto, escolhe uma base por escopo e instala arquivos completos, incluindo `.context/guides/<tipo>.md`. Cada arquivo já contém os procedimentos do contexto escolhido. Registre base/arquivo/versão → decisão ou fato local → destino. Organização, arquitetura, ferramentas e critérios particulares vêm do cliente; escopos independentes exigem decisão explícita.

---

## 1. Arquitetura Central: Matriz Global vs. Instância Local

Nunca misture regras genéricas com decisões específicas de um projeto. O sistema opera com separação estrita entre dois espaços:

- **Matriz Global (`mh-kit/`):** A base explicativa desta distribuição. É agnóstico de negócio e nunca guarda segredos ou regras de um projeto privado. Reúne o motor comportamental (`AGENTS.md`), acionadores de bootstrap, templates dos 3 Anéis, Cartões Cognitivos (`protocols/`), guardrails mecânicos e checklists de manutenção.
- **Instância Local (`<projeto>/.context/` + `AGENTS.md`):** Versionada junto à entrega, com Git quando adotado pelo projeto. Contém apenas verdades, contratos e restrições daquele repositório, crescendo exclusivamente por demanda real (*Pull, not Push*).

---

## 2. Os 4 Pilares Operacionais do MH v2

### 2.1 Hierarquia das Barreiras (Mecânico Primeiro)
Nunca gaste tokens em documentação para impedir algo que a máquina consegue bloquear sozinha. Toda restrição deve seguir rigorosamente esta ordem de prioridade:

1. **Sistema de Tipos ou Schema** (`0 tokens` no `.context/`): torne o estado inválido irrepresentável.
2. **Linter, Teste Automatizado ou Script de Terminal** (`0 tokens` no `.context/`): bloqueie no **Árbitro Cego** (código de saída `!= 0`).
3. **Documentação de Contexto** (último recurso): adicione **1 linha objetiva** em `invariants.md` ou **1 par Proibido vs. Permitido** em `anti-patterns.md`.

Em editorial, schema só se há dados estruturados e ferramenta escolhida; link/contagem não prova apoio, voz ou continuidade. Registre critério, trecho/fonte/ficha, revisor e versão, sem runner fictício.

### 2.2 Topologia Concêntrica (3 Anéis Evolutivos)
Não crie burocracia antecipada (*No BDUF*). Todo projeto nasce no **Anel 1** e só promove artefatos dos Anéis 2 e 3 quando um gatilho real dispara (veja `checklists/ring-promotion-triggers.md`):

| Anel | Quando Ativar | Núcleo Ativo no Projeto | Tempo de Setup |
| :--- | :--- | :--- | :--- |
| **Anel 1 (MVH)** | Todo projeto novo ou legado adotando MH. | `AGENTS.md`, ponteiro da IDE, `.context/invariants.md` (`≤ 1k` tokens), `.context/state.md` (`≤ 1.5k` tokens), perfil, protocolos essenciais e aceite declarado no **Árbitro Cego**. | ~15–25 min |
| **Anel 2 (Coerência)** | Dois sinais do checklist ou erro crítico recorrente; duração sozinha não ativa. | + `.context/anti-patterns.md`, `.context/adr/`, `.context/directory-topology.md`, todos os 9 protocolos cognitivos e segregação **Builder vs. Auditor**. | Incremental (~5 min/peça) |
| **Anel 3 (Industrial)** | `.context/` > 2.000 tokens, múltiplos componentes/unidades ou tarefa repetida 3+ vezes. | + `.context/INDEX.md` (*Tiered Context*), `glossary.md`, `skills/`, `turn-templates.md`, `stage-evolution.md`, auditores de fronteira/higiene, especificação opcional de introspecção e suíte *Red-Teaming*. | Sob demanda |

### 2.3 Dois Modos de Operação + Escala de Altitude
A IA nunca deve misturar exploração aberta com edição de código de produção, nem discutir arquitetura macro no mesmo turno em que escreve sintaxe micro:

- **Modo Descoberta (Divergente):** Explorar alternativas, questionar premissas, analisar riscos ou diagnosticar bugs. Proibido editar código de produção ou texto final; spike/amostra descartável exige autorização. Encerra com **"Premissas não verificadas"**.
- **Modo Execução (Convergente):** Escopo e contrato fechados. Opera no ciclo atômico: **Especificação → Contrato → Prova → Produção mínima → Árbitro Cego**. Sistemas usa interfaces/testes/código; editorial fixa pauta/limites/apoio/critérios antes de redigir, com revisão da versão.
- **Altitude do Turno:** `Nível 1 (Propósito/Invariantes)` | `Nível 2 (Arquitetura/Contratos)` | `Nível 3 (Fluxo/Algoritmo)` | `Nível 4 (Implementação/Sintaxe)`.

Em editorial, altitudes são propósito/leitor (N1), estrutura/pauta/voz/critérios (N2), progressão/argumento/continuidade (N3) e redação/correção (N4). Fonte, versão e pendência são explícitas.

### 2.4 Loop Contínuo de Imunização e Higiene
- **Erro-para-Regra (`/erro-regra`):** Toda falha real cometida pela IA é convertida em barreira permanente seguindo a Hierarquia das Barreiras.
- **Higiene Anti-*Context Rot* (`/podar`):** Limpeza periódica de regras obsoletas, compactação de histórico encerrado em `state.md` e conferência dos tetos, automatizada quando o ambiente foi escolhido (fonte em `template-base/guardrails/check-context-hygiene.mjs`).

---

## 3. Mapa das duas bases

```text
mh-kit/                         # Matriz explicativa
  README.md                     # Manual operacional
  core/                         # Guias do núcleo e dos ponteiros
  bootstrap/                    # Inspeção, adoção e promoção
    dossie-adocao.tpl.md         # Molde comum de preparação e mapa de preenchimento
  configuracao/                 # Ambiente, proteção e integração com ferramentas
  protocols/                    # Guias e conceitos dos nove cartões
  templates/anel-{1,2,3}/        # Guias de preenchimento e manutenção
  guardrails/                   # Especificações, presets didáticos e verificador
  checklists/                   # Gatilhos, higiene e homologação
  tipos/                        # Guias de sistemas e produção editorial

template-base/                  # Catálogo e duas bases completas
  configuracao/                 # Instrução para proteger os arquivos da instância
  README.md                     # Seleção e mapa de cópia
  desenvolvimento-sistemas/     # Perfil, núcleo, cartões, moldes e calibração
  producao-editorial/            # Mesma organização, instruções editoriais próprias
  guardrails/                   # Duas fontes únicas de scripts opcionais
```

Os caminhos de cópia são relativos à raiz desta distribuição. Cada guia aponta para seu molde. Consulte [o núcleo](core/guia-AGENTS.md), os [ponteiros](core/ide-pointers.md) e o [bootstrap](bootstrap/01-ativar-anel-1.md). Na instância, referências apontam somente para arquivos locais. Scripts explicados aqui são copiados de `template-base/guardrails/` para `scripts/harness/`; nunca se instala o verificador da matriz como gate do produto.


---

## 4. Divisão Real de Trabalho (Humano vs. IA)

A IA redige rascunhos de estado, ADRs, anti-padrões e configurações; o humano decide e revisa os diffs, com três pontos de curadoria:

1. **Curadoria afiada de `.context/invariants.md`:** Cortar qualquer conselho genérico ("código limpo", "boas práticas") que a IA tente inserir.
2. **Julgamento de valor e trade-offs:** Escolher entre as 3 alternativas geradas no `/descobrir` e priorizar prazo, risco e extensibilidade.
3. **Veto sobre testes e disparo do *2-Strike Reset*:** Garantir nos *diffs* que a IA não enfraqueceu testes/contratos para "ficar verde" e encerrar o chat após 2 falhas consecutivas no mesmo erro.

---

## 5. Guia Rápido de Adoção (Primeiros 15 Minutos)

O roteiro completo passo a passo está em `checklists/kit-homologation.md`. Em resumo:

### Projeto novo ou existente
Em projeto com acervo prévio relevante, use a [Fase 0 — Triagem, Organização e Posicionamento](bootstrap/00-triagem-e-posicionamento.md) e o [dossiê de adoção](bootstrap/dossie-adocao.tpl.md), comuns aos dois tipos. A IA qualifica o acervo e executa ajustes documentais, atualizando o dossiê a cada lote com fontes, informações por IDs, situação, prontidão e próximo passo. O mapa liga essas informações aos campos do harness e permite retomada sem repetir a análise válida. A organização existente e registros suficientes podem ser aproveitados após conferir deltas. Depois da instalação, o dossiê fica como evidência da adoção e a memória corrente segue na instância. Essa preparação tem duração proporcional ao acervo e antecede a instalação abaixo.

1. Faça **inspeção** de instruções, árvore e entrega; use `bootstrap/briefing-projeto.tpl.md` e `bootstrap/01-ativar-anel-1.md`. Sistemas inclui sua documentação técnica; obra independente recebe escopo explícito.
2. Selecione tipo e insumos por campo. Apresente **checkpoint** com riscos, lacunas, fontes das decisões e diff previsto; preserve AGENTS e regras locais. Aguarde aprovação que faltar.
3. Prepare a [configuração da instalação](configuracao/guia-instalacao.md), incorporando exclusões e verificando as integrações usadas. Copie os arquivos completos da base escolhida conforme o [catálogo](../template-base/README.md). Instale núcleo, perfil, cinco essenciais e os três artefatos do Anel 1; preencha decisões reais e preserve procedimentos, rotas e formulários. Opcionais seguem seus gatilhos.
4. Materialize somente o aprovado e confira caminhos, tetos e prova do tipo: comandos reais em sistemas; critérios/evidências/revisão da versão em editorial. Instalação não aprova produto nem publicação.
5. Na reaplicação, compare distribuição, fonte anterior e personalizações; sem diferença, nenhuma escrita. Conflito de regra/perfil ou mudança de tipo exige decisão/migração revisada. Erro-regra recebe somente incidente real; não crie AP para preencher catálogo.

### Ritmo Diário (4 Momentos)
1. **Abertura (1 min):** A IA lê `AGENTS.md` + invariantes + estado + perfil, e topologia/AP/INDEX instalados. Você escolhe o modo: `/descobrir` (se incerto) ou `/executar` (se fechado).
2. **Operação:** Use `/premortem` antes de mudanças críticas, `/diagnosticar` diante de bugs difíceis, `/extrair` + `/sintetizar` em grandes volumes e `/auditar` sobre o `git diff` antes de commitar entregas sensíveis.
3. **Imunização (2 min, quando houver erro):** Rode `/erro-regra` para blindar o projeto contra a repetição da falha.
4. **Fechamento (1–2 min):** Rode `/fechar`, revise o *diff* curto de `.context/state.md` e faça commit se adotado e autorizado.

---

## 6. Tetos Rígidos de Orçamento de Contexto

Conferidos no cliente por medição e revisão; quando Node/ambiente escolhido, pelo script `scripts/harness/check-context-hygiene.mjs` (`1 token ≈ 4 chars`):

| Camada / Arquivo | Teto Máximo | Regra de Manutenção |
| :--- | :---: | :--- |
| **Tier 0 — Anel 1 (`.context/invariants.md`)** | `≤ 1.000 tokens` | Apenas axiomas, fronteiras e proibições verificáveis. |
| **Tier 0 — Anéis 2 e 3 (`invariants.md` + `directory-topology.md`)** | `≤ 2.500 tokens` | Detalhes de subdomínio migram para Tier 1/2. |
| **Livro-Razão (`.context/state.md`)** | `≤ 1.500 tokens` | Compactar marcos encerrados em 1 linha de baseline via `/podar`. |
| **Ponteiros de IDE (`CLAUDE.md`, `.cursorrules`, etc.)** | `≤ 150 tokens` | Apenas o Ponteiro Único mínimo apontando para `AGENTS.md`. |
| **Documentos Modulares (`skills/*`, `guides/*`, `workflows/*`, `glossary.md`, `protocols/*`)** | `≤ 1.200 tokens` | Carregamento cirúrgico sob demanda; nunca carregar todos juntos. |

---

## 7. Homologação e Evolução da Matriz Global (`mh-kit/`)

Antes de versionar qualquer mudança neste repositório — ou após incorporar padrões genéricos vencedores na revisão mensal (`checklists/context-hygiene-routine.md`, Rito 3) —, execute o Árbitro Cego da própria Matriz Global na raiz de `mh-kit/`:

```bash
node guardrails/verify-mh-kit.mjs
```

O comando comprova `exit 0` validando o inventário das duas bases, a paridade entre núcleo, cartões e índice operacionais, ausência dos padrões conhecidos de literais privados, com revisão de conteúdo necessária, sintaxe dos scripts `.mjs` e o `--self-test` do auditor de fronteiras. Isso cobre integridade mecânica; calibração operacional exige sessões e revisão próprias.
A rodada corrente e suas pendências estão em [estado](../docs/plan/templates-por-tipo/state.md) e [registro](../docs/context/templates-por-tipo/recuperacao.md). Histórico anterior não aprova alterações atuais.
