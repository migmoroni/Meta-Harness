# Guia — Memória de erros reais

Cada par exige uma falha observada, contexto de proibição e alternativa válida. Primeiro procure uma barreira mecânica; não preencha um catálogo especulativo de erros.

## Quando e como aplicar

Anel 2 por recorrência; revisar em /erro-regra e /podar.

Use o [molde operacional](../../../template-base/templates/anel-2/anti-patterns.tpl.md) para preencher `.context/anti-patterns.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Catálogo de Restrições Negativas (Anti-Padrões) — <NOME DO PROJETO>

> **Regras deste arquivo:**
> 1. **Apenas Erros Reais:** Só adicione entradas aqui via `/erro-regra` após uma falha concreta observada neste repositório. Nunca adicione conselhos genéricos ("escreva código limpo", "trate erros bem").
> 2. **Hierarquia das Barreiras:** Antes de registrar um par aqui, confirme que **não foi possível** impedir o erro via (1) Sistema de Tipos/Schema ou (2) Linter/Teste no Árbitro Cego.
> 3. **Formato Obrigatório (*Negative Few-Shotting*):** Toda entrada exige código/exemplo contrastante **`❌ PROIBIDO`** vs. **`✅ PERMITIDO`** e um identificador único (`AP-XX`) para rastreabilidade em `/auditar` e recusas.
> 4. **Poda Contínua:** Assim que uma regra abaixo for automatizada por linter, tipo ou teste, **apague-a deste arquivo** no próximo `/podar`.

---

## Índice Rápido de Anti-Padrões Ativos

| ID | Camada / Domínio Afetado | Resumo da Proibição | Origem (Data / Incidente) | Candidato a Linter/Teste? |
| :--- | :--- | :--- | :--- | :---: |
| `AP-01` | `<ex.: Fronteira / Camada>` | `<resumo em 1 linha>` | `<AAAA-MM-DD>` | `[ ] Sim` / `[ ] Não` |
| `AP-02` | `<ex.: Contratos / Tipagem>` | `<resumo em 1 linha>` | `<AAAA-MM-DD>` | `[ ] Sim` / `[ ] Não` |
| `AP-03` | `<ex.: Stack / Runtime>` | `<resumo em 1 linha>` | `<AAAA-MM-DD>` | `[ ] Sim` / `[ ] Não` |

---

## 1. Fronteiras Arquiteturais e Acoplamento

### `AP-01` — <Título Objetivo da Violação de Fronteira>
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

---

## 2. Contratos, Schemas e Integridade de Dados

### `AP-02` — <Título Objetivo da Violação de Contrato / Dados>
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

---

## 3. Armadilhas Específicas da Stack, Runtime ou Domínio

### `AP-03` — <Título Objetivo da Armadilha de Runtime / Linguagem>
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

---

<!--
MODELO PARA NOVAS ENTRADAS (copie via /erro-regra e remova este comentário quando não precisar):

### `AP-XX` — <Título Objetivo>
- **Escopo:** `<caminho ou módulo>`
- **Por que quebra o sistema:** `<impacto objetivo em 1–2 frases>`
- **Regra relacionada:** `<INV-XX / TOPO-XX / ADR-NNN>`

```<linguagem>
// ❌ PROIBIDO: <motivo curto>
```

```<linguagem>
// ✅ PERMITIDO: <motivo curto>
```
-->