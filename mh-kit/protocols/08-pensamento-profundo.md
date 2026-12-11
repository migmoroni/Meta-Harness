# Protocolo `mh:extrair`, `mh:sintetizar` e `mh:dialetica` — Pensamento Profundo e Grandes Volumes

- **Comandos:** `mh:extrair <fonte>` | `mh:sintetizar <dados>` | `mh:dialetica <tema ou tese>`
- **Modo Ativo:** `MODO DESCOBERTA (Análise Densa e Decisão Estrutural)`
- **Altitude:** `Nível 1–2 (Conhecimento, Estratégia e Arquitetura)`
- **Trava Absoluta:** **PROIBIDO editar código de produção.** Combate o efeito *lost in the middle*, alucinações em textos longos e decisões rasas por primeira impressão.

---

## Parte A — Separação Extração vs. Síntese (*Map-Reduce Cognitivo*)

Quando o volume de documentação, código, logs ou pesquisa for grande demais para analisar e decidir em um único turno sem omissões silenciosas, **separe obrigatoriamente em dois turnos limpos**:

### 1. Comando `mh:extrair <fonte, arquivos ou escopo>` (Fase MAP — Sessão Descartável)
- **Regra Única:** Extraia **apenas fatos brutos verificáveis**, com citação exata da origem (`arquivo:linha`, seção ou trecho).
- **Estritamente Proibido no `mh:extrair`:**
  - Emitir opiniões, recomendações ou vereditos;
  - Resumir descartando exceções ou condições de borda;
  - Preencher lacunas por inferência ("provavelmente significa..."). Se um dado estiver ausente ou contraditório na fonte, registre literalmente `AUSENTE NA FONTE` ou `CONFLITO ENTRE FONTES`.
- **Formato de Saída:** Tabela estruturada (ou JSON compacto quando houver muitos campos) otimizada para ser colada em uma sessão limpa.

```markdown
## [EXTRAÇÃO PURA — MAP] <Escopo / Fontes Lidas>

| ID | Categoria / Tema | Fato Literal Extraído | Condições / Exceções | Origem Exata |
| :-: | :--- | :--- | :--- | :--- |
| `F-01` | `<...>` | `<fato objetivo sem interpretação>` | `<restrições citadas>` | `<arquivo:seção/linha>` |

### Lacunas e Contradições Detectadas nas Fontes
- `<ponto ausente ou divergência literal entre F-XX e F-YY>`
```

### 2. Comando `mh:sintetizar <tabela extraída ou briefing>` (Fase REDUCE — Sessão Limpa)
- **Pré-condição:** Recebe idealmente **apenas** a saída estruturada do `mh:extrair` (sem o ruído do material bruto).
- **Procedimento:**
  1. Organize os achados por **decomposição MECE** (*Mutuamente Exclusivos e Coletivamente Exaustivos*).
  2. Toda afirmação ou conclusão da síntese deve referenciar explicitamente os IDs factuais (`[F-01, F-04]`) que a sustentam.
  3. Onde a evidência extraída for insuficiente para concluir, declare a lacuna abertamente em vez de especular.
  4. Encerre com **Decisões / Ações Derivadas** e **Premissas não verificadas**.

```markdown
## [SÍNTESE — REDUCE] <Objetivo da Análise>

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

## Parte B — Comando `mh:dialetica <tema, proposta ou decisão>`

Ideal para decisões estratégicas, arquitetura complexa, redação de documentos críticos ou quando há tensão real entre dois valores (ex.: segurança vs. ergonomia, velocidade vs. portabilidade).

### Procedimento Obrigatório (Tese → Antítese → Síntese)
1. **Redução a Primeiros Princípios (2–3 linhas):** Liste as verdades irredutíveis do problema (limites reais de latência, memória, segurança, lei ou negócio) descartando convenções herdadas ("porque o mercado faz assim").
2. **Tese (*Steelman*):** Defenda a posição/abordagem principal com **máxima força técnica**, mostrando os melhores argumentos, ganhos estruturais e cenários em que ela domina.
3. **Antítese (Ataque Implacável):** Ataque a Tese sem piedade usando exclusivamente as restrições reais do projeto (`.context/invariants.md`, custos ocultos, modos de falha, complexidade operacional e exemplos contrários).
4. **Síntese (Resolução Superior):** Construa uma solução concreta que **preserve os ganhos centrais da Tese** e **neutralize (ou contenha por design) os ataques da Antítese** — sem produzir um "meio-termo frouxo" que herda o pior dos dois lados.
5. **Assumptions Ledger:** Liste as **Premissas não verificadas** e indique se a Síntese deve virar ADR.

### Formato Obrigatório de Saída (`mh:dialetica`)
```markdown
## [DIALÉTICA] <Tema ou Decisão>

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