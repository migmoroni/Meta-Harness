# Guia — Memória de erros reais

Cada par exige uma falha observada, contexto de proibição e alternativa válida. Primeiro procure uma barreira mecânica; não preencha um catálogo especulativo de erros.

## Quando e como aplicar

Anel 2 por recorrência; revisar em /erro-regra e /podar.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-2/anti-patterns.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-2/anti-patterns.tpl.md) para preencher `.context/anti-patterns.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Catálogo de Restrições Negativas (Anti-Padrões) — <NOME DO PROJETO>

> **Regras deste arquivo:**
> 1. **Apenas Erros Reais:** Só adicione entradas aqui via `/erro-regra` após uma falha concreta observada neste repositório. Nunca adicione conselhos genéricos ("escreva código limpo", "trate erros bem").
> 2. **Hierarquia das Barreiras:** Antes de registrar um par aqui, confirme que **não foi possível** impedir o erro via (1) Sistema de Tipos/Schema ou (2) Linter/Teste no Árbitro Cego.
> 3. **Formato Obrigatório (*Negative Few-Shotting*):** Toda entrada exige código/exemplo contrastante **`❌ PROIBIDO`** vs. **`✅ PERMITIDO`** e um identificador único (`AP-XX`) para rastreabilidade em `/auditar` e recusas.
> 4. **Poda Contínua:** Após prova de cobertura equivalente (caso inválido e controle válido), proponha remoção no `/podar` e aguarde autorização. Preserve regra semântica residual e caminhos da evidência.

---

**Montagem:** mantenha somente pares derivados de incidentes observados, localizados por arquivo/versão/trecho e data. Os blocos abaixo são exemplos de preenchimento, sem afirmar ocorrência no cliente. Sem incidente, mantenha o índice vazio. Use o molde completo do tipo, confira regra e prova; lacuna de fonte/critério exige decisão antes de imputar erro.

## Índice Rápido de Anti-Padrões Ativos

| ID | Componente / Unidade Afetada | Resumo da Proibição | Origem (Data / Incidente) | Barreira mecânica possível? |
| :--- | :--- | :--- | :--- | :---: |
| `AP-01` | `<ex.: Fronteira / Camada>` | `<resumo em 1 linha>` | `<AAAA-MM-DD>` | `[ ] Sim` / `[ ] Não` |
| `AP-02` | `<ex.: Contratos / Tipagem>` | `<resumo em 1 linha>` | `<AAAA-MM-DD>` | `[ ] Sim` / `[ ] Não` |
| `AP-03` | `<ex.: Stack / Runtime>` | `<resumo em 1 linha>` | `<AAAA-MM-DD>` | `[ ] Sim` / `[ ] Não` |

---

## 1. Fronteiras e Relações

### Desenvolvimento de sistemas

### `AP-01` — <Título Objetivo da Violação de Fronteira>
- **Incidente e prova:** `<data, arquivo/versão, log/trecho e resultado; hierarquia que não cobriu a falha>`.
- **Escopo:** `<caminho/camada afetada>`
- **Por que quebra o sistema:** `<explicação técnica direta em 1–2 frases do risco real>`
- **Regra relacionada:** `<ex.: invariants.md (INV-XX) ou directory-topology.md (TOPO-XX)>`

```<linguagem>
// ❌ PROIBIDO: <descreva em 1 linha o atalho errado que a IA gerou>
<trecho mínimo e real do padrão proibido>
```

```<linguagem>
// ✅ PERMITIDO: <descreva em 1 linha o padrão canônico deste projeto>
<trecho mínimo e real do padrão correto>
```

### Produção editorial

**Classe editorial:** escopo/atribuição/relação entre unidades. Localize incidente, pauta, fonte/ficha e regra TOPO/INV; confronte o trecho com o apoio real.
- **AP:** `<ID; unidade/versão/trecho; data e registro do incidente>`.
- **Dano e regra:** `<extrapolação ou relação indevida e regra exata>`.
- **❌ PROIBIDO:** `<trecho realmente produzido que atribuiu a uma fonte algo ausente>`.
- **✅ PERMITIDO:** `<correção sustentada pela passagem consultada, ou lacuna explícita>`.
- **Prova:** `<frase/passagem, critério, revisor/resultado; por que link/schema não cobre a falha>`.

Exemplo didático: atribuir recomendação inexistente a F01 versus limitar paráfrase ao que F01 registra. Só entra no catálogo se falha equivalente foi observada no cliente.

## 2. Contratos e Integridade

### Desenvolvimento de sistemas

### `AP-02` — <Título Objetivo da Violação de Contrato / Dados>
- **Incidente e prova:** `<data, arquivo/versão, log/trecho e resultado; hierarquia que não cobriu a falha>`.
- **Escopo:** `<caminho/camada afetada>`
- **Por que quebra o sistema:** `<explicação técnica direta em 1–2 frases>`
- **Regra relacionada:** `<ex.: INV-02 ou ADR-00X>`

```<linguagem>
// ❌ PROIBIDO: <ex.: confiar em payload externo com cast forçado sem validação>
<trecho mínimo do padrão proibido>
```

```<linguagem>
// ✅ PERMITIDO: <ex.: validar entrada como unknown via schema de fronteira>
<trecho mínimo do padrão correto>
```

### Produção editorial

**Classe editorial:** sustentação factual ou continuidade interna. Use fonte consultada em não ficção/artigo/blog factual; use ficha/cânone aprovado em ficção. Invenção ficcional autorizada é válida.
- **AP:** `<ID; unidade/versão/trecho; incidente observado e data>`.
- **Dano e regra:** `<afirmação além da evidência ou contradição; INV/ADR/ficha>`.
- **❌ PROIBIDO:** `<erro real: por exemplo, converter correlação em causa ou contrariar cronologia fixada>`.
- **✅ PERMITIDO:** `<frase limitada à evidência ou cena coerente com a ficha>`.
- **Prova:** `<apoio/continuidade localizado, critério e revisão; alcance e limitações de eventual automação>`.

## 3. Armadilhas do Domínio e da Produção

### Desenvolvimento de sistemas

### `AP-03` — <Título Objetivo da Armadilha de Runtime / Linguagem>
- **Incidente e prova:** `<data, arquivo/versão, log/trecho e resultado; hierarquia que não cobriu a falha>`.
- **Escopo:** `<caminho/linguagem afetada>`
- **Por que quebra o sistema:** `<explicação técnica direta em 1–2 frases>`
- **Regra relacionada:** `<ex.: INV-XX ou incidente real>`

```<linguagem>
// ❌ PROIBIDO: <ex.: operação bloqueante na thread principal ou API incompatível com o alvo>
<trecho mínimo do padrão proibido>
```

```<linguagem>
// ✅ PERMITIDO: <ex.: alternativa assíncrona/segura exigida pela arquitetura>
<trecho mínimo do padrão correto>
```

### Produção editorial

**Classe editorial:** voz, revisão, uso ou entrega. Obtenha política aprovada e registro do erro; não transforme preferência indefinida em proibição.
- **AP:** `<ID; unidade/versão/trecho; data/registro do incidente>`.
- **Dano e regra:** `<efeito sobre voz/aceite/autorização e regra exata>`.
- **❌ PROIBIDO:** `<erro real: por exemplo, declarar versão revisada após mudança não examinada>`.
- **✅ PERMITIDO:** `<correção que identifica a versão e deixa a revisão pertinente pendente>`.
- **Prova:** `<comparação de versões, critério, parecer e autorização aplicáveis>`.

Após provar a correção, registre barreira e pendências no estado; mude regra durável por decisão/ADR. Em `/podar`, confira referências e cobertura antes de retirar o par.

<!--
MODELO PARA NOVAS ENTRADAS (copie via /erro-regra e remova este comentário quando não precisar):

### `AP-XX` — <Título Objetivo>
- **Incidente:** `<data, arquivo/versão, trecho/log e prova; motivo da barreira cognitiva>`.
- **Escopo:** `<componente ou unidade>`
- **Impacto no contrato:** `<impacto objetivo em 1–2 frases>`
- **Regra relacionada:** `<INV-XX / TOPO-XX / ADR-NNN>`

```text
// ❌ PROIBIDO: <motivo curto>
```

```text
// ✅ PERMITIDO: <motivo curto>
```
-->
