# Guia — Porquê das decisões

Registre contexto, alternativas descartadas e consequências de uma escolha difícil de reverter. Numere as decisões; nova decisão substitui explicitamente a anterior sem reescrever sua história.

## Quando e como aplicar

Anel 2 quando decisões precisam sobreviver à sessão.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-2/adr.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-2/adr.tpl.md) para preencher `.context/adr/0001-decisao.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# ADR-<NNN>: <Título Curto e Afirmativo da Decisão>

> **Regra de Imutabilidade:** Uma ADR com status `Aceita` **nunca** é reescrita silenciosamente. Para mudar de direção, crie uma nova `ADR-<MMM>` referenciando esta, altere apenas o campo `Status` abaixo para `Superseded by ADR-<MMM>` e apresente o diff de atualização das instruções conflitantes para decisão. Preserve corpo, evidência e referências da decisão anterior.

| Campo | Valor |
| :--- | :--- |
| **ID** | `ADR-<NNN>` |
| **Data** | `<AAAA-MM-DD>` |
| **Status** | `Proposta` <!-- Proposta | Aceita | Superseded by ADR-XXX | Depreciada --> |
| **Decisores** | `<Humano responsável + sessão de apoio>` |
| **Escopo / Impacto** | `<sistemas: componentes/contratos/superfícies; editorial: unidades, pauta/voz, fontes ou entrega afetadas>` |
| **ADRs Relacionadas** | `<Nenhuma | Substitui ADR-XXX | Complementa ADR-YYY>` |

**Preenchimento:** obtenha decisão e decisor no briefing, invariantes, proposta aprovada ou conversa registrada. Proposta permanece proposta até aceite. Sistemas registra escolha durável de arquitetura/contrato; editorial registra pauta, voz, estrutura, fontes ou entrega difíceis de reverter. Preferência rotineira fica no estado/guia pertinente. Não invente alternativas avaliadas: identifique ausência e peça o que altera a decisão.

---

## 1. Contexto e Forças em Jogo

**Desenvolvimento de sistemas:** localize requisitos, contratos, incidentes e medições; os limites técnicos abaixo pertencem ao cliente.

**Produção editorial:** localize pauta, leitor, unidade/versão, texto e fontes/fichas pertinentes; registre tensão entre objetivos, voz, argumento, continuidade ou condição de entrega. Restrição editorial é um requisito aprovado, não gosto atribuído ao cliente. Evidência ausente fica declarada.

Descreva de forma factual o problema de decisão enfrentado, as restrições reais (desempenho, segurança, custo, prazo, compatibilidade, equipe) e por que a decisão é difícil de reverter.

- **Problema central:** `<o que precisava ser resolvido>`
- **Restrições inegociáveis:** `<limites técnicos/de negócio ou de pauta/leitor/fontes/continuidade>`
- **Diagnóstico prévio:** `<opcional: referência a resultados de /descobrir, /premortem ou spike descartável>`

---

## 2. Decisão

**Desenvolvimento de sistemas:** indique componentes/contratos afetados e comportamento verificável.

**Produção editorial:** indique unidade/edição e escolha operacional (ex.: narrador, organização do argumento ou regra de atribuição), com critério e como confrontá-lo no texto/fonte/ficha. Localize autorização; voz/escopo ainda incertos exigem decisão antes da redação. As regras derivadas valem para a produção futura do escopo.

Declare a escolha de forma direta, verificável e sem ambiguidade. Comece com **"Decidimos..."**.

> Decidimos `<ação concreta adotada>`, aplicando-a em `<escopo exato>`, em detrimento de `<resumo do que foi rejeitado>`.

### Regras Operacionais Derivadas
1. `<consequência prática obrigatória 1 para toda produção futura>`
2. `<consequência prática obrigatória 2>`

---

## 3. Alternativas Descartadas

**Desenvolvimento de sistemas:** compare mecanismos e custos das alternativas realmente avaliadas.

**Produção editorial:** compare estruturas, vozes, políticas de fontes ou entregas consideradas, explicitando efeito no leitor, sustentação e manutenção. Use evidência do estudo/decisão; não preencha três opções fictícias para completar o modelo. Alternativa não estudada recebe essa condição.

> **Por que esta seção é obrigatória:** Impede que futuras sessões de IA (sem memória do chat original) percam tempo re-propondo opções que já foram analisadas e rejeitadas.

| Alternativa | Descrição Curta | Motivo Objetivo da Rejeição |
| :--- | :--- | :--- |
| **Opção A (Simples)** | `<resumo>` | `<qual restrição ou risco a invalidou>` |
| **Opção B (Extensível)** | `<resumo>` | `<qual custo, complexidade ou conflito a invalidou>` |
| **Opção C (Contraintuitiva)** | `<resumo>` | `<por que não se aplica ao estágio atual>` |

---

## 4. Consequências e Trade-offs Aceitos

**Desenvolvimento de sistemas:** descreva efeito em desempenho, compatibilidade, segurança, operação e custo pertinentes.

**Produção editorial:** descreva efeito no leitor, coerência, clareza, evidência, esforço de revisão e entrega. Mitigação informa ação, responsável quando definido, critério e material para verificar. Consequência presumida permanece premissa; confirme após aplicar a decisão.

- **Ganhos (Positivas):**
  - `<benefício concreto 1>`
  - `<benefício concreto 2>`
- **Custos / Limitações Aceitas (Negativas):**
  - `<trade-off assumido conscientemente 1>`
  - `<trade-off assumido conscientemente 2>`
- **Mitigações Obrigatórias:**
  - `<ação concreta para conter os riscos aceitos>`

---

## 5. Impacto no Harness e Guardrails

**Desenvolvimento de sistemas:** sincronize contratos, gates, regras e consumidores afetados; comprove comandos reais.

**Produção editorial:** sincronize pauta/voz, relações de fontes/continuidade, critérios/revisão, versão e estado. Automação só se escolhida, com alcance; a revisão informa critério, passagem/ficha, revisor e resultado. Não crie AP sem incidente real. Marque item feito somente após a atualização e sua prova; inaplicável exige motivo.

Marque e registre o que precisa ser sincronizado no repositório para que esta decisão seja respeitada e verificável:

- [ ] **Árbitro Cego / Trava Mecânica:** `<ex.: nova regra de linter, teste de contrato ou verificação de fronteira>`
- [ ] **`.context/invariants.md`:** `<nenhuma alteração | adicionar/atualizar INV-XX>`
- [ ] **`.context/directory-topology.md`:** `<nenhuma alteração | atualizar componentes/relações>`
- [ ] **`.context/anti-patterns.md`:** `<nenhuma alteração | adicionar/remover AP-XX>`
- [ ] **`.context/state.md`:** `<adicionar resumo de 1 linha na seção Decisões Congeladas>`

---

## 6. Condições de Reavaliação (Gatilhos de Substituição)

**Desenvolvimento de sistemas:** fixe limiar observável a partir de demanda e métricas do cliente.

**Produção editorial:** registre condição verificável, como leitor/edição/objetivo alterado, nova fonte relevante ou incoerência demonstrada; não invente prazo/limiar. Ao ocorrer, proponha substituição, vincule nova ADR à antiga, atualize o status da anterior e revise regras/rotas/estado. O gatilho não revoga sozinho a decisão.

Esta ADR permanece congelada e válida **até que** uma das condições abaixo ocorra na prática:
1. `<ex.: volume de dados/usuários ultrapassar X>`
2. `<ex.: surgir requisito real de suportar plataforma/runtime Y>`
