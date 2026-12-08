# Guia — Ordens de serviço

Resolva as coordenadas com os fatos do cliente; escolha contrato, implementação, integração ou correção. Preserve entradas e gate de cada ordem. Não use o cabeçalho como substituto do contrato.

## Quando e como aplicar

Anel 3 para fluxos repetidos; corrigir deriva entre coordenadas e topologia.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-3/turn-templates.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-3/turn-templates.tpl.md) para preencher `.context/workflows/turn-templates.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Templates Estruturados de Turno e Ordens de Serviço — <NOME DO PROJETO>

> **Propósito:** Eliminar instruções ambíguas, impedir que o agente adivinhe camadas, alvos de build ou critérios de aceite e manter cada turno atômico e verificável.
> **Orçamento:** Teto recomendado de **≤ 1.200 tokens** após remoção dos comentários de preenchimento.

---

**Montagem:** use os formulários completos da base escolhida; coordenadas vêm de árvore/INDEX/estado/perfil/contrato ou pauta. Preserve os quatro tipos de turno, a ordem contrato/prova/produção e os formatos. Cada base contém os quatro formulários completos; os exemplos abaixo explicam o método.

## 1. Cabeçalho Obrigatório de Coordenadas (`[TASK-HEADER]`)

Todo turno em **Modo Execução** deve iniciar com coordenadas explícitas. Se a solicitação humana omitir este bloco, o agente deve inferi-lo via `.context/INDEX.md` e exibi-lo resolvido no topo da resposta **antes de editar qualquer arquivo**. Se qualquer coordenada permanecer ambígua, acione **Stop & Ask**.

```yaml
# [TASK-HEADER]
tipo_turno: "CONTRACT | IMPL | INTEGRATION | FIX"
altitude: "N2 (Arquitetura/Contratos) | N3 (Fluxo/Algoritmo) | N4 (Implementação)"
camada_alvo: "<caminho/modulo exato conforme directory-topology.md>"
alvo_execucao: "<ex.: web | native | server | cli | universal>"
skills_carregadas: ["<ex.: .context/skills/contratos.md>"]
quality_gate: "<comando exato do Árbitro Cego ou teste específico que valida o turno>"
```

**Produção editorial — coordenadas:** `camada_alvo` identifica unidade/versão e caminhos; `alvo_execucao`, entrega acordada; `quality_gate`, critérios/evidências/revisão e ferramenta escolhida, se houver. Skills devem existir. Pauta/texto/fontes/fichas dão as entradas; não invente runtime.

### Regras de Consistência do Cabeçalho
1. **Camada × Permissão:** A `camada_alvo` deve existir em `.context/directory-topology.md` e respeitar o estágio liberado em `.context/workflows/stage-evolution.md` (se ativo).
2. **Altitude × Tipo de Turno:** Turnos `[CONTRACT]` operam em **N2** (proibido implementar lógica pesada de runtime). Turnos `[IMPL]` e `[FIX]` operam em **N3–N4** sob **Imutabilidade Assimétrica** (proibido alterar contratos ou enfraquecer testes aprovados).
3. **Escopo Fechado:** Arquivos fora de `camada_alvo` (e seus testes diretos) não podem ser modificados sem aprovação explícita via **Stop & Ask**.

---

## 2. Os 4 Templates Canônicos de Operação

### Template 1: `[CONTRACT]` — Contratos, Interfaces, Schemas e Erros (*Contract-First*)
Use para definir ou evoluir portas, DTOs, schemas de fronteira, tipos públicos e códigos de erro **antes** de qualquer implementação executável.

```markdown
## [CONTRACT] <Nome Contrato Domínio Objetivo do ou>

- **Camada Alvo:** `<ex.: src/contracts/<dominio> ou packages/core-<dominio>/shared>`
- **Altitude:** `N2 (Arquitetura e Contratos)`
- **Skills / Referências:** `<ex.: skills/contratos.md, glossary.md>`

### 1. Escopo do Contrato
- **Interfaces / Assinaturas Públicas:** `<listar operações, parâmetros e retornos tipados>`
- **Schemas de Fronteira:** `<regras de validação de entrada externa (unknown -> tipo estrito)>`
- **Códigos de Erro Canônicos:** `<códigos registrados em glossary.md>`
- **Espelhamento Multi-Linguagem (se aplicável):** `<ex.: structs/headers/DTOs a manter em paridade>`

### 2. Restrições
- Zero I/O, zero dependências de runtime ou framework, zero `any`.

### 3. Quality Gate de Saída
- `<comando de typecheck estrito + linter + testes unitários de schema + testes de tipo>`
```

---

**Produção editorial — CONTRACT:** cabeçalho com objetivo, unidade/versão, N2 e referências; escopo com propósito/leitor, pauta/estrutura, extensão, voz, fontes/ficha e critérios; restrições de alteração/atribuição/continuidade/revisão/entrega; prova por exemplo conforme/violador e conferência do contrato. Localize origem/decisor; encerre sem redação final. Zero I/O/runtime acima pertence ao exemplo de contrato puro de sistemas, quando aprovado.

### Template 2: `[IMPL]` — Implementação Isolada de Módulo, Camada ou Driver
Use somente após o contrato correspondente estar aprovado e verde.

```markdown
## [IMPL] <Nome / Caso Driver Unidade Uso da de>

- **Camada Alvo:** `<ex.: src/domain/<modulo> ou src/infra/<driver>>`
- **Contrato de Referência (Imutável):** `<caminho do contrato e testes de contrato>`
- **Altitude:** `N3–N4 (Fluxo e Implementação)`
- **Skills / Referências:** `<ex.: skills/<camada>.md, anti-patterns.md>`

### 1. Escopo Mínimo
- **Comportamento a Implementar:** `<lista objetiva de requisitos cobertos neste turno>`
- **Casos de Borda e Erros:** `<como cada erro canônico deve ser tratado/propagado>`
- **Fora de Escopo (Não Tocar):** `<módulos ou refatorações que ficam de fora>`

### 2. Regras de Execução
- Escrever/confirmar testes antes da implementação mínima.
- **Imutabilidade Assimétrica:** proibido alterar o contrato de referência ou relaxar linter/tipos.

### 3. Quality Gate de Saída
- `<comando de testes da camada && comando global do Árbitro Cego (exit 0)>`
```

---

**Produção editorial — IMPL:** cabeçalho identifica contrato imutável e provas, unidade/versão, N3–N4 e referências. Escopo mínimo define comunicação, progressão/voz/apoio/continuidade; fora do escopo lista outras unidades/reestruturação. Critério/exemplo vem antes da redação. Gate registra trecho/fonte/ficha, revisor, versão, resultado e alcance da automação; revisão ausente fica pendente, sem afrouxar pauta/critério.

### Template 3: `[INTEGRATION]` — Composição de Camadas, UI, Empacotamento ou E2E
Use para conectar módulos já testados isoladamente (ex.: wiring de adaptadores, telas consumindo fachada pública, pipelines de build).

```markdown
## [INTEGRATION] <Nome Fluxo Integração Ponta a da ou>

- **Camada Alvo:** `<ex.: src/ui/<feature>, apps/<app> ou wiring de adapters>`
- **Contratos / Módulos Consumidos:** `<apenas fachadas/portas permitidas em directory-topology.md>`
- **Altitude:** `N3–N4 (Integração)`
- **Skills / Referências:** `<ex.: skills/<ui-ou-build>.md, anti-patterns.md>`

### 1. Fluxo Integrado
- **Entrada → Processamento → Saída Observável:** `<caminho ponta a ponta esperado>`
- **Fronteiras a Preservar:** `<citar TOPO-XX / INV-XX que não podem vazar nesta integração>`

### 2. Quality Gate de Saída
- `<testes de integração/E2E + auditoria de fronteiras + comando global do Árbitro Cego>`
- Revisão adversa obrigatória via `/auditar` em entregas críticas.
```

---

**Produção editorial — INTEGRATION:** cabeçalho identifica unidades/versões previamente revistas, contratos e referências. Fluxo registra sequência/argumento, transições, termos e referências; fronteiras vêm de pauta/fonte/ficha/continuidade. Gate confronta a versão integrada, localiza trechos e revisão; alteração que invalida parecer exige nova conferência. Entrega crítica exige auditoria; publicação tem autorização própria.

### Template 4: `[FIX]` — Correção de Bug ou Regressão (*Root-Cause First*)
Use para corrigir falhas comprovadas. **Proibido** sair editando código antes de isolar a causa raiz via `/diagnosticar`.

```markdown
## [FIX] <Título / Curto Incidente Sintoma do>

- **Camada Alvo:** `<arquivo(s) isolado(s) após diagnóstico>`
- **Altitude:** `N3 (Diagnóstico) -> N4 (Correção Mínima)`
- **Protocolo Obrigatório:** `.context/protocols/03-diagnosticar.md` + `06-erro-regra.md`

### 1. Evidência Bruta (Sem Interpretação)
- **Comando / Passo de Reprodução:** `<comando exato>`
- **Log Bruto do Erro:** `<trecho literal da falha>`
- **Causa Raiz Comprovada:** `<preenchido apenas após falsificar hipóteses em /diagnosticar>`

### 2. Plano de Correção e Imunização
- **Teste de Regressão (deve falhar antes da correção):** `<arquivo de teste>`
- **Correção Mínima:** `<mudança cirúrgica sem refatorações oportunistas>`
- **Fechamento:** Ao ficar verde, avaliar `/erro-regra` para blindar contra recorrência.

### 3. Quality Gate de Saída
- `<teste de regressão passando + comando global do Árbitro Cego (exit 0)>`
- **2-Strike Reset:** falhou 2 vezes no mesmo erro? Pare imediatamente e solicite sessão limpa.
```

---

**Produção editorial — FIX:** unidade/versão, critério violado, trecho e fonte/ficha substituem comando/log. Diagnosticar faz três hipóteses e confronto discriminador; causa antes da correção. Plano contém exemplo violador, correção mínima e prova de critério/continuidade/referências na nova versão. Avalie erro-regra; duas falhas no mesmo critério exigem sessão limpa. Preferência sem critério pede esclarecimento.

## 3. Regras de Granularidade de Turno

- **Atomicidade:** 1 turno = 1 entregável verificável. Se a tarefa exigir criar contrato + driver + tela + migração, fatie em turnos sequenciais (`[CONTRACT]` → `[IMPL]` → `[INTEGRATION]`).
- **Teto de Superfície:** Se um turno exigir tocar em mais de **5–8 arquivos** ou cruzar mais de **2 camadas/unidades de escopo**, pare e pergunte se deve fatiar antes de editar.
- **Zero Refatoração Carona:** Melhorias estéticas ou limpezas em arquivos não listados no turno devem ser anotadas como pendência em `state.md`, nunca misturadas ao *diff* atual.
Em editorial, fatie contrato/pauta, produção da unidade e integração quando necessário. Saída de qualquer turno identifica arquivos/versão, prova real/cobertura, pendências e próximo passo; mantenha estado e referências sem reconstruir conversa.
