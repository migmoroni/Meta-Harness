# Protocolo `/extrair`, `/sintetizar` e `/dialetica` — Pensamento Profundo e Grandes Volumes

- **Comandos:** `/extrair <fonte>` | `/sintetizar <dados>` | `/dialetica <tema ou tese>`
- **Modo Ativo:** `MODO DESCOBERTA (Análise Densa e Decisão Estrutural)`
- **Altitude:** `Nível 1–2 (Conhecimento, Estratégia e Arquitetura)`
- **Trava Absoluta:** **PROIBIDO editar código de produção.** Combate o efeito *lost in the middle*, alucinações em textos longos e decisões rasas por primeira impressão.

---

## Parte A — Separação Extração vs. Síntese (*Map-Reduce Cognitivo*)

Para volumes de documentação, código, logs ou pesquisa que não caibam num turno sem omissões, **separe em dois turnos limpos**:

### 1. Comando `/extrair <fonte, arquivos ou escopo>` (Fase MAP — Sessão Descartável)
- **Regra Única:** Extraia **apenas fatos brutos verificáveis**, com citação exata da origem (`arquivo:linha`, seção ou trecho).
- **Estritamente Proibido no `/extrair`:**
  - Emitir opiniões, recomendações ou vereditos;
  - Resumir descartando exceções ou condições de borda;
  - Inferir lacunas ("provavelmente..."). Para dados ausentes ou contraditórios, registre `AUSENTE NA FONTE` ou `CONFLITO ENTRE FONTES`.
- **Formato de Saída:** Tabela ou JSON compacto para sessão limpa.

```markdown
## [EXTRAÇÃO PURA — MAP] <Escopo / Fontes Lidas>

| ID | Categoria / Tema | Fato Literal Extraído | Condições / Exceções | Origem Exata |
| :-: | :--- | :--- | :--- | :--- |
| `F-01` | `<...>` | `<fato objetivo sem interpretação>` | `<restrições citadas>` | `<arquivo:seção/linha>` |

### Lacunas e Contradições Detectadas nas Fontes
- `<ponto ausente ou divergência literal entre F-XX e F-YY>`
```

### 2. Comando `/sintetizar <tabela extraída ou briefing>` (Fase REDUCE — Sessão Limpa)
- **Pré-condição:** Recebe idealmente **apenas** a saída estruturada do `/extrair` (sem o ruído do material bruto).
- **Procedimento:**
  1. Organize os achados por **decomposição MECE** (*Mutuamente Exclusivos e Coletivamente Exaustivos*).
  2. Toda conclusão deve citar os IDs factuais que a sustentam (`[F-01, F-04]`).
  3. Declare lacunas de evidência sem especular.
  4. Encerre com **Decisões / Ações Derivadas** e **Premissas não verificadas**.

```markdown
## [SÍNTESE — REDUCE] <Objetivo da análise>

### 1. Padrões e Conclusões Sustentadas por Evidência (MECE)
- **Eixo 1 — `<Nome>`:** `<conclusão objetiva>` *(Base: `F-01`, `F-03`)*
- **Eixo 2 — `<Nome>`:** `<conclusão objetiva>` *(Base: `F-02`, `F-05`)*

### 2. Lacunas de Evidência (Não Conclusivo)
- `<o que os dados extraídos NÃO provam>`

### 3. Recomendações e Próximo Passo
1. `<ação concreta>`

### 4. Premissas Não Verificadas (*Assumptions Ledger*)
- `<...>`
```

---

## Parte B — Comando `/dialetica <tema, proposta ou decisão>`

Use em decisões estratégicas, arquitetura, documentos críticos ou tensões reais (segurança/ergonomia, velocidade/portabilidade).

### Procedimento Obrigatório (Tese → Antítese → Síntese)
1. **Redução a Primeiros Princípios (2–3 linhas):** Liste limites reais de latência, memória, segurança, lei ou negócio; descarte convenções herdadas sem fundamento.
2. **Tese (*Steelman*):** Defenda a proposta com **máxima força técnica**: melhores argumentos, ganhos e cenários em que domina.
3. **Antítese (Ataque Implacável):** Ataque a Tese usando exclusivamente restrições reais (`.context/invariants.md`, custos ocultos, modos de falha, complexidade operacional e exemplos contrários).
4. **Síntese (Resolução Superior):** Construa solução que **preserve ganhos centrais da Tese** e **neutralize/contenha ataques da Antítese**, sem herdar o pior dos dois lados.
5. **Assumptions Ledger:** Liste as **Premissas não verificadas** e indique se a Síntese deve virar ADR.

### Formato Obrigatório de Saída (`/dialetica`)
```markdown
## [DIALÉTICA] <Tema ou decisão>

### 1. Primeiros Princípios (Verdades Irredutíveis)
- `<restrição física, técnica ou de negócio inviolável>`

### 2. Tese (Defesa Máxima — *Steelman*)
- **Proposta:** `<resumo direto>`
- **Argumentos mais fortes:** `<bullets concretos>`

### 3. Antítese (Ataque Adverso Sob Restrições Reais)
- **Onde a Tese quebra:** `<ataques técnicos diretos sem suavizar>`
- **Conflitos com Invariantes / Custos Ocultos:** `<citar INV-XX / riscos reais>`

### 4. Síntese (Arquitetura / Decisão Resultante)
- **Solução Consolidada:** `<proposta concreta que resolve a tensão>`
- **O que preserva da Tese:** `<...>`
- **Como neutraliza a Antítese:** `<barreira de design, tipo, teste ou escopo>`
- **Trade-off residual aceito conscientemente:** `<...>`

### 5. Premissas Não Verificadas (*Assumptions Ledger*)
1. `<...>`
```
