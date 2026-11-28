# Guia — Transições por evidência

> **Seleção local:** o molde vigente condiciona arquitetura, estágios e verificações ao cliente. Os exemplos técnicos preservados abaixo não são políticas obrigatórias nem exigem terminal em escrita sem runner.


Defina estágios locais e quais capacidades cada gate libera. A sequência de exemplo não exige UI, rede ou poliglotismo. Toda transição atualiza política, estado e verificadores aplicáveis.

## Quando e como aplicar

Opcional no Anel 3, quando o projeto realmente usa estágios formais.

Use o [molde operacional](../../../template-base/templates/anel-3/stage-evolution.tpl.md) para preencher `.context/workflows/stage-evolution.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Protocolo de Evolução Incremental por Estágios (*Stage-Gated Harness*) — <NOME DO PROJETO>

> **Propósito:** Controlar como as travas mecânicas, dependências autorizadas e suítes de verificação do Árbitro Cego evoluem ao longo das grandes etapas do projeto — liberando capacidades apenas no momento arquitetural correto e preservando os baselines anteriores congelados.
> **Quando usar:** Projetos de médio/longo prazo com múltiplas etapas sequenciais (Anel 3).

---

## 1. Princípios do Destravamento Progressivo

1. **Restrição por Padrão (Menor Privilégio Inicial):** O projeto inicia no estágio fundacional com travas ativas contra dependências pesadas de runtime/infraestrutura até que contratos e fronteiras estejam homologados.
2. **Gates Cumulativos (Catraca Unidirecional):** Cada novo estágio adiciona suas verificações (`verify:stage-<id>`) ao comando raiz do **Árbitro Cego**, **sem jamais desativar** barreiras de estágios já concluídos.
3. **Proibição de Salto de Estágio:** Código, bibliotecas ou integrações pertencentes a um estágio futuro não podem ser introduzidos antes da aprovação do Gate do estágio atual e da compactação do marco em `.context/state.md`.
4. **Atualização Explícita de Política:** Todo destravamento de dependência ou camada deve ser refletido simultaneamente neste documento, em `.context/state.md` e nos scripts em `scripts/harness/`.

---

## 2. Visão Geral dos Estágios do Projeto

| Estágio | Nome / Foco Arquitetural | Política de Dependências / Escopo Liberado | Gate de Saída | Baseline / Tag | Status |
| :---: | :--- | :--- | :--- | :---: | :---: |
| **S0 / A** | `<ex.: Fundação, Topologia e Contratos>` | `<ex.: Zero-Runtime — apenas schemas/tipos puros>` | `<ex.: verify:stage-a>` | `v0.1.0` | `[ ]` |
| **S1 / B** | `<ex.: Núcleo / Drivers Primários / Piloto>` | `<ex.: Libera drivers da superfície primária>` | `<ex.: verify:stage-b>` | `v0.2.0` | `[ ]` |
| **S2 / C** | `<ex.: Expansão de Superfícies / Integração>` | `<ex.: Libera adaptadores nativos / integração>` | `<ex.: verify:stage-c>` | `v0.3.0` | `[ ]` |
| **S3 / D** | `<ex.: Distribuição, Resiliência e Escala>` | `<ex.: Libera empacotamento, CI/CD, carga/soak>` | `<ex.: verify:stage-d>` | `v0.4.0` | `[ ]` |

---

## 3. Detalhamento das Travas por Estágio

<!-- Adapte a quantidade e os nomes dos estágios (ex.: A..H ou Fase 1..4) à realidade exata do seu projeto. -->

### Estágio `<S0 / A>` — `<Fundação e Contratos>`
- **Escopo Liberado:** `<ex.: scaffolding, configs estritas, contratos/schemas puros, stubs em memória>`
- **Dependências / APIs Bloqueadas (Trava Ativa):** `<ex.: drivers reais de DB, clientes HTTP/P2P, frameworks de UI pesados>`
- **Barreiras Adicionadas ao Árbitro Cego:**
  - `<ex.: typecheck strict + linter sem supressões + testes de contrato/schema + check-boundaries>`
- **Critério de Encerramento (Gate):** `<comando exato retornando exit 0>` → Congela baseline `<v0.1.0>`.

### Estágio `<S1 / B>` — `<Implementação Nuclear e Piloto>`
- **Escopo Liberado:** `<ex.: implementações concretas da camada primária e fluxo piloto ponta a ponta>`
- **Travas Suspensas / Ajustadas:** `<ex.: libera bibliotecas X e Y exclusivamente dentro de src/infra/**; contratos permanecem Zero-Runtime>`
- **Barreiras Adicionadas ao Árbitro Cego:**
  - `<ex.: suíte de conformidade contra os contratos do Estágio S0 + testes E2E básicos>`
- **Critério de Encerramento (Gate):** `<comando acumulado retornando exit 0>` → Congela baseline `<v0.2.0>`.

### Estágio `<S2 / C>` — `<Expansão Multi-Superfície / Poliglotismo / Integração>`
- **Escopo Liberado:** `<ex.: segundos alvos, motores alternativos, isolamento/sandbox ou integrações externas>`
- **Travas Suspensas / Ajustadas:** `<ex.: libera toolchains/SDKs adicionais apenas nos módulos designados>`
- **Barreiras Adicionadas ao Árbitro Cego:**
  - `<ex.: testes de paridade cruzada + auditoria de manifestos/builds + testes negativos de isolamento>`
- **Critério de Encerramento (Gate):** `<comando acumulado retornando exit 0>` → Congela baseline `<v0.3.0>`.

### Estágio `<S3 / D>` — `<Produção, Release e Operação Contínua>`
- **Escopo Liberado:** `<ex.: pipelines de release, empacotamento final, observabilidade, documentação pública>`
- **Barreiras Adicionadas ao Árbitro Cego:**
  - `<ex.: verificação de integridade/hashes de artefatos, testes de caos/estresse e auditoria de docs>`
- **Critério de Encerramento (Gate):** `<comando acumulado retornando exit 0>` → Congela baseline `<v1.0.0>`.

---

## 4. Procedimento Obrigatório na Transição de Estágio

Ao concluir o Gate de um estágio e antes de escrever a primeira linha do estágio seguinte, execute rigorosamente estes 5 passos:

1. **Validar Esteira Acumulada:** Execute o comando global do **Árbitro Cego** + o gate específico do estágio encerrado comprovando saída `0` em todas as barreiras anteriores e atuais.
2. **Compactar `.context/state.md` (`/fechar`):** Condense todas as tarefas concluídas do estágio em **1 única linha** na seção *Baseline Consolidado* (mantendo `state.md ≤ 1.500 tokens`) e atualize o Estágio Ativo e a Política de Dependências.
3. **Ajustar Guardrails Mecânicos:** Atualize os validadores em `scripts/harness/` (ex.: lista de dependências permitidas por diretório em `check-boundaries.*`) exclusivamente para o que o novo estágio autoriza.
4. **Executar Higiene (`/podar`):** Rode `node scripts/harness/check-context-hygiene.mjs`, remova regras transitórias que só faziam sentido no estágio anterior e confirme zero arquivos órfãos ou links mortos.
5. **Abrir o Novo Estágio *Contract-First*:** O primeiro turno do estágio recém-aberto deve ser um turno `[CONTRACT]` (ou `/descobrir` + `/premortem` se houver incerteza arquitetural), nunca código ad hoc de implementação.