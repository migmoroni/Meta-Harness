# Estado Vivo — <NOME DO PROJETO>

> **Regra deste arquivo:** Teto rígido de **1.500 tokens**. Atualizado via `/fechar` com fatos comprovados pelo aceite declarado: comandos e revisão técnica registrada. Etapas concluídas devem ser compactadas em 1 linha na seção **Baseline Consolidado**.

---

## 1. Cabeçalho de Controle

- **Fase / Marco Atual:** `<ex.: Etapa 1 — Contratos do Módulo de Autenticação>`
- **Anel MH Ativo:** `Anel 1 (MVH)` <!-- Anel 1 (MVH) | Anel 2 (Coerência) | Anel 3 (Industrial) -->
- **Modo Recomendado na Próxima Sessão:** `Modo Descoberta (/descobrir)` <!-- Modo Descoberta | Modo Execução (/executar) -->
- **Altitude Recomendada:** `Nível 2 (Arquitetura e Contratos)` <!-- N1 Propósito | N2 Arquitetura/Contratos | N3 Fluxo/Algoritmo | N4 Implementação -->
- **Último Aceite:** `<comando e saída real ou critérios/evidências/revisor>` em `<AAAA-MM-DD>` (`<versão/commit ou working tree; pendente se não realizado>`)

---

## 2. Baseline Consolidado (O que Já Está Pronto e Validado)

<!-- Mantenha apenas 1 linha por marco fechado. Nunca acumule histórico verboso de turnos antigos aqui. -->

- `[AAAA-MM-DD]` **Bootstrap Anel 1:** `AGENTS.md`, `.context/invariants.md`, `.context/state.md` e Árbitro Cego `<pendente; preencher data e evidência somente após aceite>`.
- `[AAAA-MM-DD]` `<Marco concluído>`: `<resumo factual de 1 linha do que está entregue e estável>`.

---

## 3. Próximo Passo Atômico (Alvo Imediato)

- **Tarefa:** `<1 entrega pequena, indivisível e verificável em um único turno>`
- **Escopo / Arquivos Alvo:**
  - `<caminho/exato/arquivo-ou-pasta-1>`
  - `<caminho/exato/arquivo-ou-pasta-2>`
- **Pré-condição / Contrato de Entrada:** `<ex.: Schema Zod definido em src/contracts/auth.ts ou "A definir antes do código">`
- **Critério Objetivo de Pronto:** `<teste específico, comportamento observável e comando do Árbitro Cego que provam conclusão>`
- **Comando de Abertura Sugerido:** `<ex.: /executar Implementar schema e testes unitários de validação de token>`

---

## 4. Bloqueios, Riscos e Premissas Abertas

<!-- Remova itens assim que forem resolvidos. Se não houver nenhum, escreva "Nenhum bloqueio ativo." -->

| ID | Tipo | Descrição Curta | Ação Necessária / Dono |
| :--- | :--- | :--- | :--- |
| `BLK-01` | `Bloqueio \| Risco \| Premissa` | `<descrição objetiva em 1 linha>` | `<decisão humana ou spike necessário>` |

---

## 5. Decisões Congeladas (Resumo Vivo)

<!-- No Anel 1, registre decisões estruturais em 1 linha aqui. No Anel 2+, aponte para .context/adr/ADR-NNN-*.md -->

- **`D-01` (`AAAA-MM-DD`):** `<Decisão tomada>` — *Motivo:* `<justificativa curta>`. *(Ref.: `inline` ou `.context/adr/ADR-001-*.md`)*

---

## 6. Nota do Último Handoff (ou *2-Strike Reset*)

<!-- Máximo 5 linhas. Registre apenas o essencial para o próximo chat começar sem contexto contaminado. -->

- **Última ação validada:** `<o que foi efetivamente entregue e testado no turno anterior>`
- **Caminhos descartados (se houve erro ou reset):** `<nenhum — ou liste brevemente as 2 hipóteses já testadas que falharam>`
- **Atenção imediata ao retomar:** `<qualquer detalhe de estado local, variável de ambiente ou dependência pendente>`
