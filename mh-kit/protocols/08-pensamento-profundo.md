# Guia — Grandes volumes ou tensão entre decisões

Extração mantém fatos e exceções rastreáveis; síntese deriva conclusões desses registros. Dialética exige restrições reais, defesa forte e ataque verificável, não encenação de debate.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/08-pensamento-profundo.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/08-pensamento-profundo.md) para `.context/protocols/08-pensamento-profundo.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/extrair`, `/sintetizar` e `/dialetica` — Pensamento Profundo e Grandes Volumes

- **Comandos:** `/extrair <fonte>` | `/sintetizar <dados>` | `/dialetica <tema ou tese>`
- **Modo Ativo:** `MODO DESCOBERTA (Análise Densa e Decisão Estrutural)`
- **Altitude:** `Nível 1–2 (Conhecimento, Estratégia e Arquitetura)`
- **Trava Absoluta:** **PROIBIDO editar código de produção ou redação final.** Combate o efeito *lost in the middle*, alucinações em textos longos e decisões rasas por primeira impressão.

---

## Parte A — Separação Extração vs. Síntese (*Map-Reduce Cognitivo*)

Quando o volume de documentação, código, logs ou pesquisa for grande demais para analisar e decidir em um único turno sem omissões silenciosas, **separe obrigatoriamente em dois turnos limpos**:

### 1. Comando `/extrair <fonte, arquivos ou escopo>` (Fase MAP — Sessão Descartável)
- **Regra Única:** Extraia **apenas fatos brutos verificáveis**, com citação exata da origem (`arquivo:linha`, seção ou trecho).
- **Estritamente Proibido no `/extrair`:**
  - Emitir opiniões, recomendações ou vereditos;
  - Resumir descartando exceções ou condições de borda;
  - Preencher lacunas por inferência ("provavelmente significa..."). Se um dado estiver ausente ou contraditório na fonte, registre literalmente `AUSENTE NA FONTE` ou `CONFLITO ENTRE FONTES`.
- **Sistemas:** localize contratos, código, documentação e logs na versão/ambiente inspecionados; registre divergência entre documentação e execução.
- **Editorial:** localize pauta/texto, fontes consultadas e fichas, autoria, passagem e limites. A fonte afirmar algo não prova sua veracidade. Acesso ao resumo não equivale à obra inteira. Ficção usa cânone interno identificado.
- **Formato de Saída:** Tabela estruturada (ou JSON compacto quando houver muitos campos) para sessão limpa, com escopo lido/não lido, IDs estáveis, origem consultável e limite de acesso. Sem material necessário, peça acesso/delimitação; não invente fonte.

```markdown
## [EXTRAÇÃO PURA — MAP] <Escopo / Fontes e versões lidas e não lidas>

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
  2. Toda afirmação ou conclusão da síntese deve referenciar explicitamente os IDs factuais (`[F-01, F-04]`) que a sustentam, distinguindo inferência dos dados. Sistemas relaciona contrato/comportamento/restrição; editorial relaciona argumento, apoio e limite, ou continuidade interna em ficção.
  3. Onde a evidência extraída for insuficiente para concluir, declare a lacuna. Apoio decisivo ausente exige consulta localizada e nova extração; síntese não verifica automaticamente veracidade das fontes nem autoriza generalização causal.
  4. Encerre com **Decisões / Ações Derivadas** e **Premissas não verificadas**. Identifique proposta versus decisão aprovada; redação final e publicação dependem de autorização.

```markdown
## [SÍNTESE — REDUCE] <Objetivo Análise da>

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

Ideal para decisões estratégicas, arquitetura complexa, redação de documentos críticos ou quando há tensão real entre dois valores (ex.: segurança vs. ergonomia, velocidade vs. portabilidade).

### Procedimento Obrigatório (Tese → Antítese → Síntese)
1. **Redução a Primeiros Princípios (2–3 linhas):** Liste as verdades irredutíveis do problema (limites reais de latência, memória, segurança, lei ou negócio) descartando convenções herdadas ("porque o mercado faz assim").
   - **Editorial:** propósito, leitor, evidência disponível, continuidade, voz e condição de entrega fixados, com origem.
2. **Tese (*Steelman*):** Defenda a posição/abordagem principal com **máxima força técnica**, mostrando os melhores argumentos, ganhos estruturais e cenários em que ela domina.
3. **Antítese (Ataque Implacável):** Ataque a Tese sem piedade usando exclusivamente as restrições reais do projeto (`.context/invariants.md`, custos ocultos, modos de falha, complexidade operacional e exemplos contrários).
   - **Editorial:** confronte inferência excessiva, estrutura que perde leitor, voz/continuidade incompatível e fonte insuficiente; gosto pessoal não substitui critério.
4. **Síntese (Resolução Superior):** Construa uma solução concreta que **preserve os ganhos centrais da Tese** e **neutralize (ou contenha por design) os ataques da Antítese** — sem produzir um "meio-termo frouxo" que herda o pior dos dois lados.
   - Declare trade-off residual e prova/critério que distinguirá resultado aceitável em cada contexto.
5. **Assumptions Ledger:** Liste as **Premissas não verificadas** e indique se a Síntese deve virar ADR.

Após decisão, preserve IDs/fontes e registre estado/ADR, versão e próximo passo. Premissa material ausente exige dado/decisão antes de conclusão; não invente certeza.

### Formato Obrigatório de Saída (`/dialetica`)
```markdown
## [DIALÉTICA] <Tema ou decisão; unidade/componente e insumos/versões>

### 1. Primeiros Princípios (Verdades Irredutíveis)
- `<restrição técnica/de negócio ou de propósito/leitor/voz/continuidade, com origem>`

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
