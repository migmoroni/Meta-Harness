Quando um repositório já nasce com planos, especificações, rascunhos e documentos espalhados, rodar 01-ativar-anel-1.md direto costuma produzir três falhas clássicas: a IA satura a janela lendo tudo sem critério (lost in the middle)
, mistura regras de planos antigos com decisões novas ("esquizofrenia de contexto")
 e copia prosa longa para dentro de .context/invariants.md, estourando o orçamento de tokens logo no primeiro turno.

Para resolver isso, a peça que fecha a entrada do mh-kit/ é um processo de Fase 0 — Triagem, Organização e Ingestão (mh-kit/bootstrap/00-triagem-e-ingestao.md). Ele separa rigorosamente o acervo documental amplo (docs/ / plans/) da governança executável enxuta (.context/), resolve contradições antes de gerar qualquer regra e posiciona a IA com precisão sobre qual Anel, Modo e primeiro passo atômico assumir.
Plaintext

┌──────────────────────────────────────────────────────────────────────────┐
│ FASE 0: TRIAGEM E INGESTÃO DE REPOSITÓRIO COM PLANOS E DOCS EXISTENTES   │
├──────────────────────────────────────────────────────────────────────────┤
│ [1] Inventário Silencioso   ──► Mapa do acervo (Progressive Disclosure)  │
│              │                                                           │
│              ▼                                                           │
│ [2] Extração & Contradições ──► Fatos literais + conflitos entre docs    │
│              │                                                           │
│              ▼                                                           │
│ [3] Proposta de Organização ──► Ativo (`docs/`) vs. Arquivo (`archive/`) │
│              │                  vs. Destilação cirúrgica (`.context/`)   │
│              ▼                                                           │
│ [4] Posicionamento no MH    ──► Anel inicial + Modo + 1º Passo Atômico   │
│              │                                                           │
│              ▼                                                           │
│ [5] Checkpoint (Stop & Ask) ──► Aprovação humana ──► Ativar Anel 1       │
└──────────────────────────────────────────────────────────────────────────┘

mh-kit/bootstrap/00-triagem-e-ingestao.md

Salve em mh-kit/bootstrap/00-triagem-e-ingestao.md. Ele atua como pré-requisito opcional antes de 01-ativar-anel-1.md sempre que o repositório-alvo já possuir documentação ou planejamento prévio.
Markdown

# Prompt de Fase 0 — Triagem, Organização e Posicionamento de Repositório com Planos e Documentação (MH v2)

Atue como **Arquiteto de Contexto e Governança do Meta-Harness v2**. Este repositório já possui planos, rascunhos ou documentações prévias (com ou sem código).

Sua missão neste turno **NÃO é escrever código de produto e NÃO é mover, editar ou apagar nenhum arquivo ainda**. Execute estritamente as 5 etapas abaixo em **Modo Descoberta (Somente Leitura)** para mapear o acervo, expor contradições, propor a organização limpa e posicionar exatamente como iniciaremos o uso do Meta-Harness.

---

## Leis Invioláveis desta Fase 0

1. **Estritamente Somente Leitura até o Checkpoint:** Não mova, renomeie, resuma sobrescrevendo nem apague nenhum documento existente antes da aprovação humana na Etapa 5.
2. **Desdobramento Progressivo (*Progressive Disclosure*):** Se houver muitos documentos ou arquivos muito extensos, mapeie primeiro títulos, estrutura e metadados antes de mergulhar em detalhes, evitando omissões silenciosas.
3. **Zero Resolução Silenciosa de Conflitos:** Se o Documento A contradizer o Documento B (ex.: stack diferente, limite antigo vs. novo, escopo divergente), **nunca adivinhe qual vale**. Registre a contradição explicitamente para decisão humana.
4. **Separação Estrita entre Acervo e Governança (`.context/`):**
   - **Acervo amplo (`docs/`, `plans/`, `specs/`):** Guarda visão de produto, pesquisa, roadmaps longos e especificações detalhadas.
   - **Arquivo histórico (`docs/archive/`):** Isola planos antigos ou substituídos para que nunca contaminem a leitura automática da IA (*anti-context-schizophrenia*).
   - **Governança executável (`.context/`):** Recebe **apenas destilação cirúrgica** (leis invioláveis ≤ 1.000 tokens no Anel 1; estado vivo ≤ 1.500 tokens). É **proibido** copiar planos inteiros para dentro de `.context/`.
5. **Hierarquia das Barreiras & *Pull, not Push*:** Recomende começar pelo menor Anel viável e identifique desde já quais regras presentes nos planos devem virar trava mecânica (tipo/linter/teste) em vez de texto.

---

## Etapa 1 — Inventário do Acervo Existente (Mapa Sem Interpretação)

Inspecione toda a árvore do repositório (ignorando `.git`, `node_modules`, `dist`, `target`, `.venv`, `build`) e classifique todos os documentos, planos, manifestos e eventuais diretórios de código encontrados em uma tabela objetiva:

- **Caminho do arquivo**
- **Tamanho aproximado** (linhas ou tokens estimados)
- **Papel aparente:** `Visão/Conceito` | `Arquitetura` | `Roadmap/Plano` | `Especificação/Contrato` | `Decisão/Nota` | `Manifesto/Código`
- **Hipótese de estado:** `Vigente` | `Parcial/Rascunho` | `Conflitante` | `Possivelmente Obsoleto`

---

## Etapa 2 — Extração Factual e Detector de Contradições (*Map-Reduce Cognitivo*)

A partir dos documentos classificados como vigentes ou conflitantes, extraia **apenas fatos literais** com citação exata (`arquivo:seção`), cobrindo:

1. **Objetivo central e Não-Objetivos explícitos**
2. **Stack, linguagens, runtimes e ferramentas declaradas**
3. **Fronteiras arquiteturais, camadas e proibições já definidas**
4. **Decisões estruturais já tomadas** (candidatas a congelar em `state.md` ou `adr/`)
5. **Estrutura do plano/roadmap existente** (etapas, fases, marcos e dependências entre eles)
6. **Critérios de aceite / Quality Gates já mencionados** (ou ausência explícita deles)

Em seguida, preencha obrigatoriamente o **Detector de Esquizofrenia de Contexto**:
- **Contradições diretas entre documentos** (citando os dois arquivos/trechos em conflito);
- **Lacunas críticas ausentes nos planos** (ex.: falta stack fechada, falta comando de Árbitro Cego, falta critério de pronto da Fase 1);
- **Trechos obsoletos / remendos históricos** que precisam ser isolados para não confundir futuras sessões.

---

## Etapa 3 — Proposta de Organização Documental (Não-Destrutiva)

Proponha a reorganização mínima necessária para transformar o repositório em uma **fonte única da verdade** sem perda de histórico:

- **Manter como referência ativa (`docs/` ou `plans/`):** Quais arquivos continuam como documentação de produto/roadmap (e como serão referenciados sem poluir o Tier 0).
- **Consolidar (se houver fragmentação crítica):** Apenas se dois ou mais documentos tratarem do mesmo plano com remendos sobrepostos.
- **Arquivar (`docs/archive/`):** Quais rascunhos/versões superadas devem sair do caminho ativo da IA (sempre movendo, nunca deletando sem autorização).
- **Destilar para `.context/` (Governança MH):** Mapa exato do que será extraído dos planos para cada peça do harness:
  - O que vira regra em `.context/invariants.md` (≤ 1.000 tokens);
  - O que vira trava mecânica no **Árbitro Cego** (0 tokens em `.context/`);
  - O que vira baseline/próximo passo em `.context/state.md` (≤ 1.500 tokens);
  - *(Se gatilho ativo)* O que merece virar ADR em `.context/adr/` ou mapa em `.context/directory-topology.md`.

---

## Etapa 4 — Diagnóstico de Posicionamento no Meta-Harness

Com base nas evidências reais do repositório, declare objetivamente:

1. **Estado de Maturidade do Repositório:**
   - `Pré-código (apenas planos/docs)` | `Scaffolding inicial` | `Código ativo em andamento`
2. **Anel de Entrada Recomendado (*Pull, not Push*):**
   - Recomende **Anel 1 (MVH)** como padrão;
   - Indique se alguma peça específica do **Anel 2** (ex.: `.context/adr/` para decisões já congeladas nos docs ou `.context/directory-topology.md` para monorepo já especificado) já tem gatilho real justificado — ou explique por que **não** subir ainda.
3. **Roteamento Cynefin do Ponto de Partida (Primeiro Turno Pós-Bootstrap):**
   - **Se há contradições ou decisões abertas nos planos** $\rightarrow$ Começar em **Modo Descoberta** (`/descobrir` ou `/premortem`, Altitude N1–N2) para fechar lacunas antes de gerar código.
   - **Se os planos estão coesos e o primeiro marco está claro** $\rightarrow$ Começar em **Modo Execução** (`/executar`, Altitude N2) pelo primeiro passo atômico do plano (ex.: scaffolding + contratos iniciais + Árbitro Cego verde).
4. **Tradução do Plano Existente para o Próximo Passo Atômico:**
   - Indique exatamente qual etapa/fase do plano existente será o **Alvo Imediato** em `.context/state.md`, qual o recorte indivisível do primeiro turno e qual comando de **Árbitro Cego** validará esse início.

---

## Etapa 5 — Formato Obrigatório de Saída e Checkpoint (*Stop & Ask*)

Entregue o diagnóstico usando exatamente esta estrutura e **PARE aguardando minha aprovação**:

```markdown
## [TRIAGEM FASE 0] Posicionamento e Organização — <Nome Repositório do>

### 1. Inventário do Acervo Encontrado
| Arquivo | Tamanho Aprox. | Papel | Estado Aparente | Destino Proposto |
| :--- | :---: | :--- | :--- | :--- |
| `<caminho>` | `<~N linhas>` | `<papel>` | `Vigente \| Rascunho \| Conflitante \| Obsoleto` | `Manter \| Consolidar \| Arquivar \| Destilar p/ .context/` |

### 2. Extração Factual Consolidada (Com Origem)
- **Objetivo / Não-Objetivos:** `<resumo factual>` *(Origem: `arquivo:seção`)*
- **Stack / Alvos:** `<resumo factual>` *(Origem: `...`)*
- **Fronteiras / Proibições Identificadas:** `<resumo factual>` *(Origem: `...`)*
- **Estrutura do Plano Atual:** `<etapas/fases mapeadas>` *(Origem: `...`)*
- **Traváveis Mecanicamente (0 tokens no `.context/`):** `<quais regras dos docs vão direto para tsconfig/biome/clippy/testes>`

### 3. Contradições, Lacunas e Riscos de Contexto
- **Contradições entre documentos:** `<Doc "Nenhuma A B Doc detectada" ou vs. —>`
- **Lacunas críticas antes de codar:** `<o que falta definir>`
- **Risco de *Context Rot* / *Schizophrenia*:** `<arquivos que precisam ir para docs/archive/>`

### 4. Proposta de Organização e Mapa de Destilação
- **Movimentações propostas (não-destrutivas):** `<lista exata origem -> destino, ou "Nenhuma movimentação necessária">`
- **O que entra em `.context/invariants.md` (alvo ≤ 1.000 tokens):** `<tópicos cirúrgicos>`
- **O que entra em `.context/state.md` (alvo ≤ 1.500 tokens):** `<fase atual + próximo passo atômico>`

### 5. Posicionamento Recomendado no Meta-Harness
- **Estado do repo:** `Pré-código | Scaffolding | Em andamento`
- **Anel inicial recomendado:** `Anel 1 (MVH)` *(+ eventual peça do Anel 2 justificada por gatilho real)*
- **Primeiro turno real pós-bootstrap:** `Modo Descoberta (/descobrir ou /premortem)` | `Modo Execução (/executar)`
- **Altitude inicial:** `N1 | N2 | N3 | N4`
- **Primeiro Passo Atômico proposto:** `<1 entrega concreta vinculada à etapa X do plano>`
- **Árbitro Cego inicial proposto:** `<comando único de validação>`

### 6. Premissas Não Verificadas (*Assumptions Ledger*)
1. `<suposição feita a partir dos docs que precisa confirmação humana>`

### 7. Decisões Necessárias para Avançar (Máximo 5 Perguntas)
1. `<resolução de contradição ou escolha de destino de arquivo>`
2. `<confirmação da recomendação de organização e Anel inicial>`
3. `<confirmação da IDE/CLI para Ponteiro Único e do Árbitro Cego>`
```

---

## Etapa 6 — Execução Pós-Aprovação (Somente Após Meu "OK")

Assim que eu aprovar o relatório da Etapa 5 e responder às perguntas:
1. Execute primeiro a **organização documental aprovada** (criando `docs/archive/` se aplicável e movendo arquivos superados sem apagar conteúdo histórico);
2. Acione imediatamente a materialização do **`bootstrap/01-ativar-anel-1.md` (Fases 3 e 4)** usando diretamente os fatos já extraídos e validados aqui — **sem repetir perguntas já respondidas**;
3. Se peças do Anel 2 (como ADRs iniciais ou `directory-topology.md`) tiverem sido aprovadas na Etapa 5, materialize-as já respeitando o teto do Tier 0 (`≤ 2.500 tokens`) e entregue o repositório com o **Árbitro Cego validado (`exit 0`)** e pronto para o primeiro turno real (`/descobrir` ou `/executar`).

Como Encaixar no Seu Repositório mh-kit e Usar na Prática
1. Como acionar em um projeto existente que já tem planos e docs

    Copie mh-kit/core/AGENTS.md, o ponteiro da sua IDE (mh-kit/core/ide-pointers.md) e mh-kit/protocols/ para o repositório-alvo (onde seus planos e documentações já estão).

    Abra a sessão na sua IDE/CLI agêntica e cole o conteúdo de mh-kit/bootstrap/00-triagem-e-ingestao.md.

    Leia o diagnóstico da Etapa 5, resolva eventuais contradições entre seus planos antigos/novos e dê o "OK" para a IA organizar docs/ vs. docs/archive/, destilar .context/invariants.md + .context/state.md e validar o Árbitro Cego.

    A partir daí, o repositório já entra no fluxo normal (/descobrir, /premortem, /executar, /auditar, /fechar).

2. Sincronização opcional de 1 linha no mh-kit

Se quiser que o auto-validador do seu kit passe a exigir este arquivo como parte do inventário oficial (subindo de 36 para 37 arquivos):

    Em mh-kit/guardrails/verify-mh-kit.mjs, adicione 'bootstrap/00-triagem-e-ingestao.md' logo após 'bootstrap/briefing-projeto.tpl.md' em EXPECTED_FILES.

    Em mh-kit/README.md e mh-kit/checklists/kit-homologation.md, liste 00-triagem-e-ingestao.md na seção bootstrap/.

Quer que eu ajuste agora o pequeno trecho de bootstrap/01-ativar-anel-1.md para ele apontar explicitamente para 00-triagem-e-ingestao.md caso detecte um volume grande de planos/docs no repositório?