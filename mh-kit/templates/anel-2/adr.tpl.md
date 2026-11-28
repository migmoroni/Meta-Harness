# Guia — Porquê das decisões

Registre contexto, alternativas descartadas e consequências de uma escolha difícil de reverter. Numere as decisões; nova decisão substitui explicitamente a anterior sem reescrever sua história.

## Quando e como aplicar

Anel 2 quando decisões precisam sobreviver à sessão.

Use o [molde operacional](../../../template-base/templates/anel-2/adr.tpl.md) para preencher `.context/adr/0001-decisao.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# ADR-<NNN>: <Título Curto e Afirmativo da Decisão>

> **Regra de Imutabilidade:** Uma ADR com status `Aceita` **nunca** é reescrita silenciosamente. Para mudar de direção, crie uma nova `ADR-<MMM>` referenciando esta, altere apenas o campo `Status` abaixo para `Superseded by ADR-<MMM>` e remova de `.context/` as instruções antigas que entrarem em conflito.

| Campo | Valor |
| :--- | :--- |
| **ID** | `ADR-<NNN>` |
| **Data** | `<AAAA-MM-DD>` |
| **Status** | `Proposta` <!-- Proposta | Aceita | Superseded by ADR-XXX | Depreciada --> |
| **Decisores** | `<Humano responsável + sessão de apoio>` |
| **Escopo / Impacto** | `<camadas, módulos, linguagens ou superfícies afetadas>` |
| **ADRs Relacionadas** | `<Nenhuma | Substitui ADR-XXX | Complementa ADR-YYY>` |

---

## 1. Contexto e Forças em Jogo

Descreva de forma factual o problema arquitetural enfrentado, as restrições reais (desempenho, segurança, custo, prazo, compatibilidade, equipe) e por que a decisão é difícil de reverter.

- **Problema central:** `<o que precisava ser resolvido>`
- **Restrições inegociáveis:** `<limites técnicos ou de negócio que restringem as opções>`
- **Diagnóstico prévio:** `<opcional: referência a resultados de /descobrir, /premortem ou spike descartável>`

---

## 2. Decisão

Declare a escolha de forma direta, verificável e sem ambiguidade. Comece com **"Decidimos..."**.

> Decidimos `<ação concreta adotada>`, aplicando-a em `<escopo exato>`, em detrimento de `<resumo do que foi rejeitado>`.

### Regras Operacionais Derivadas
1. `<consequência prática obrigatória 1 para toda implementação futura>`
2. `<consequência prática obrigatória 2>`

---

## 3. Alternativas Descartadas

> **Por que esta seção é obrigatória:** Impede que futuras sessões de IA (sem memória do chat original) percam tempo re-propondo opções que já foram analisadas e rejeitadas.

| Alternativa | Descrição Curta | Motivo Objetivo da Rejeição |
| :--- | :--- | :--- |
| **Opção A (Simples)** | `<resumo>` | `<qual restrição ou risco a invalidou>` |
| **Opção B (Extensível)** | `<resumo>` | `<qual custo, complexidade ou conflito a invalidou>` |
| **Opção C (Contraintuitiva)** | `<resumo>` | `<por que não se aplica ao estágio atual>` |

---

## 4. Consequências e Trade-offs Aceitos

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

Marque e registre o que precisa ser sincronizado no repositório para que esta decisão seja respeitada automaticamente:

- [ ] **Árbitro Cego / Trava Mecânica:** `<ex.: nova regra de linter, teste de contrato ou verificação de fronteira>`
- [ ] **`.context/invariants.md`:** `<nenhuma alteração | adicionar/atualizar INV-XX>`
- [ ] **`.context/directory-topology.md`:** `<nenhuma alteração | atualizar camada/grafo>`
- [ ] **`.context/anti-patterns.md`:** `<nenhuma alteração | adicionar/remover AP-XX>`
- [ ] **`.context/state.md`:** `<adicionar resumo de 1 linha na seção Decisões Congeladas>`

---

## 6. Condições de Reavaliação (Gatilhos de Substituição)

Esta ADR permanece congelada e válida **até que** uma das condições abaixo ocorra na prática:
1. `<ex.: volume de dados/usuários ultrapassar X>`
2. `<ex.: surgir requisito real de suportar plataforma/runtime Y>`