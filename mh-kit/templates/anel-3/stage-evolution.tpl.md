# Guia — Transições por evidência

> **Seleção local:** o molde vigente condiciona arquitetura, estágios e verificações ao cliente. Os exemplos técnicos preservados abaixo não são políticas obrigatórias nem exigem terminal em escrita sem runner.


Defina estágios locais e quais capacidades cada gate libera. A sequência de exemplo não exige UI, rede ou poliglotismo. Toda transição atualiza política, estado e verificadores aplicáveis.

## Quando e como aplicar

Opcional no Anel 3, quando o projeto realmente usa estágios formais.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-3/stage-evolution.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-3/stage-evolution.tpl.md) para preencher `.context/workflows/stage-evolution.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Protocolo de Evolução Incremental por Estágios (*Stage-Gated Harness*) — <NOME DO PROJETO>

> **Propósito:** Controlar como as travas mecânicas, dependências autorizadas e suítes de verificação do Árbitro Cego evoluem ao longo das grandes etapas do projeto — liberando capacidades apenas no momento arquitetural correto e preservando os baselines anteriores congelados.
> **Quando usar:** Projetos de médio/longo prazo com múltiplas etapas sequenciais (Anel 3).

---

## 1. Princípios do Destravamento Progressivo

1. **Restrição por Padrão (Menor Privilégio Inicial):** Declare capacidades autorizadas e travas futuras conforme decisão do cliente: dependências/APIs em sistemas; ações de produção/revisão/entrega em editorial. O exemplo fundacional Zero-Runtime abaixo só vale quando adotado.
2. **Gates Cumulativos (Catraca Unidirecional):** Cada estágio acrescenta verificações ao aceite acumulado, preservando barreiras anteriores. Sistemas usa comandos reais; editorial, critérios/evidências/revisão e automação escolhida.
3. **Proibição de Salto de Estágio:** Código/dependência/integração ou produção/revisão/publicação de etapa futura aguarda seu gate e atualização do estado.
4. **Atualização Explícita de Política:** Mudança de capacidade atualiza este documento, estado, regras e scripts instalados pertinentes; preservar versão e resultado anteriores.

---

**Aplicação dos princípios:** sistemas obtém capacidades/APIs/gates da arquitetura/plano; editorial obtém etapas e travas da pauta/obra (apoio/continuidade, redação, revisão e entrega). Publicação exige autorização própria. Revisão pode retornar à produção, preservando histórico. Política ausente exige decisão. Scripts só são sincronizados se instalados; versão/resultado anterior não se reescrevem.

## 2. Visão Geral dos Estágios do Projeto

| Estágio | Nome / Foco Arquitetural | Política de Dependências / Escopo Liberado | Gate de Saída | Baseline / Tag | Status |
| :---: | :--- | :--- | :--- | :---: | :---: |
| **S0 / A** | `<ex.: Fundação, Topologia e Contratos>` | `<ex.: Zero-Runtime — apenas schemas/tipos puros>` | `<ex.: verify:stage-a>` | `v0.1.0` | `[ ]` |
| **S1 / B** | `<ex.: Núcleo / Drivers Primários / Piloto>` | `<ex.: Libera drivers da superfície primária>` | `<ex.: verify:stage-b>` | `v0.2.0` | `[ ]` |
| **S2 / C** | `<ex.: Expansão de Superfícies / Integração>` | `<ex.: Libera adaptadores nativos / integração>` | `<ex.: verify:stage-c>` | `v0.3.0` | `[ ]` |
| **S3 / D** | `<ex.: Distribuição, Resiliência e Escala>` | `<ex.: Libera empacotamento, CI/CD, carga/soak>` | `<ex.: verify:stage-d>` | `v0.4.0` | `[ ]` |

---

**Produção editorial — visão geral:** preencha ID/nome, unidade/versão, entrada, ação liberada, critério/trecho/fonte/ficha/revisor, estado e autorização de entrega. Use marcos realmente adotados, com iteração quando pertinente. Pauta acordada, apoio suficiente, redação, revisão e publicação são exemplos condicionais. Prova ausente fica pendente; redação aprovada não significa publicação. A tabela S0–S3 é exemplo de sistemas, com comandos/tags a confirmar.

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

**Produção editorial — detalhe por marco:** registrar versão de entrada, insumos consultados/limites, ação liberada, alteração vedada e prova de saída. Fato remete à passagem; ficção, à ficha/cronologia; voz, à pauta/exemplo aprovado e parecer localizado. Revisão tem revisor/versão/resultado. Publicação tem autorização e ato comprovado, sem confundir com preparo. Automação só cobre o escolhido. Conflito de critério/voz/fonte exige decisão. Os quatro detalhes técnicos acima pertencem à variante de sistemas.

## 4. Procedimento Obrigatório na Transição de Estágio

Ao concluir o Gate de um estágio e antes de escrever a primeira linha do estágio seguinte, execute rigorosamente estes 5 passos:

1. **Validar Esteira Acumulada:** Execute o comando global do **Árbitro Cego** + o gate específico do estágio encerrado comprovando saída `0` em todas as barreiras anteriores e atuais.
2. **Compactar `.context/state.md` (`/fechar`):** Condense todas as tarefas concluídas do estágio em **1 única linha** na seção *Baseline Consolidado* (mantendo `state.md ≤ 1.500 tokens`) e atualize o Estágio Ativo e a Política de Dependências.
3. **Ajustar Guardrails Mecânicos Instalados:** Atualize os validadores em `scripts/harness/` (ex.: lista de dependências permitidas por diretório em `check-boundaries.*`) exclusivamente para o que o novo estágio autoriza.
4. **Executar Higiene (`/podar`):** com Node/script adotado, rode `node scripts/harness/check-context-hygiene.mjs`; sem ele, confira arquivos/links/tetos manualmente e registre método. Proponha remoção de regra transitória com prova de substituição e autorização; preserve fontes/histórico.
5. **Abrir o Novo Estágio *Contract-First*:** O primeiro turno do estágio recém-aberto deve ser um turno `[CONTRACT]` (ou `/descobrir` + `/premortem` se houver incerteza arquitetural), nunca código ad hoc de implementação.
**Transição editorial:** 1) critérios e revisão da versão precisam estar completos; 2) compactação preserva links de prova e pendência; 3) ajuste pauta/voz/continuidade/critério conforme decisão, sem script fictício; 4) higiene preserva fontes/versões; 5) próximo marco começa por contrato/pauta, com ADR se mudou decisão durável. Pendência impede concluir o marco dependente.
