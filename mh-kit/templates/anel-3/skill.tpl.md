# Guia — Procedimento repetido

Descreva gatilho, entradas, passos, exceções e aceite de uma tarefa já repetida três vezes. O exemplo técnico serve para preencher o procedimento, não para criar uma especialização antecipada.

## Quando e como aplicar

Anel 3 sob demanda; medir utilidade e manter o documento modular até 1200 tokens.

Use o [molde operacional](../../../template-base/templates/anel-3/skill.tpl.md) para preencher `.context/skills/tarefa.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# SKILL: <NOME OBJETIVO DA TAREFA RECORRENTE>

> **Gatilho de Criação (*Pull, not Push*):** Só crie uma *Skill* quando o mesmo tipo de tarefa se repetir **3 ou mais vezes** com regras técnicas específicas que a IA costuma errar ou esquecer.
> **Orçamento:** Teto rígido de **≤ 1.200 tokens**. Mantenha apenas passos verificáveis, padrão mínimo de referência e checklist binário.

---

## 1. Metadados e Acionamento

- **ID da Skill:** `SKILL-<SLUG>`
- **Quando Acionar:** `<descreva exatamente os diretórios alvo (ex.: packages/*/shared/**) ou intenções de tarefa que obrigam a leitura deste arquivo>`
- **Modo e Altitude:** `Modo Execução` — `<ex.: Nível 2 (Contratos) | Nível 3–4 (Implementação)>`
- **Pré-requisitos (Leitura Obrigatória Antes de Agir):**
  - `.context/invariants.md` (Tier 0)
  - `.context/directory-topology.md` (Tier 0)
  - `<ex.: .context/anti-patterns.md (seções relevantes) e .context/glossary.md>`

---

## 2. Regras Invioláveis desta Skill

1. **`<Regra 1>`:** `<restrição concreta e testável — cite INV-XX, TOPO-XX ou ADR-NNN quando existir>`.
2. **`<Regra 2>`:** `<o que esta camada pode e NÃO pode importar ou referenciar>`.
3. **`<Regra 3>`:** `<regra de tipagem, serialização, erro, ciclo de vida ou segurança específica desta tarefa>`.
4. **`<Regra 4>`:** `<restrição de imutabilidade: contratos/testes aprovados não são afrouxados para forçar verde>`.

---

## 3. Procedimento Determinístico (Passo a Passo)

Execute estritamente nesta ordem — **nunca pule direto para o passo 4 sem validar os passos 1 a 3**:

1. **Pré-Voo e Inspeção:**
   - Verifique os arquivos vizinhos existentes na mesma camada para preservar convenções reais do repositório.
   - Confirme que não há conflito com `directory-topology.md` ou ADRs ativas (caso haja, acione **Stop & Ask**).
2. **Contrato / Interface / Schema (*Contract-First*):**
   - Defina ou confirme os tipos de entrada/saída, schemas de validação na fronteira e códigos de erro canônicos (`glossary.md`).
3. **Teste de Contrato / Regressão (Falha Antes do Código):**
   - Escreva primeiro o teste unitário ou de tipo que prova o comportamento esperado e rejeita entradas inválidas.
4. **Implementação Mínima e Isolada:**
   - Escreva apenas o código necessário para cumprir o contrato no escopo alvo, sem refatorar arquivos não solicitados.
5. **Validação no Árbitro Cego:**
   - Execute o comando de validação da camada e o comando global do Árbitro Cego, exigindo código de saída `0`.

---

## 4. Padrão Canônico de Referência

> Mantenha este exemplo mínimo (15 a 30 linhas) mostrando exatamente a estrutura idiomática esperada no projeto.

```<linguagem>
// Exemplo canônico de referência para <NOME DA SKILL>
// - Demonstra imports permitidos
// - Demonstra validação de fronteira / assinatura tipada
// - Demonstra tratamento explícito de erro canônico

<substitua por um trecho real e mínimo já aprovado neste repositório>
```

---

## 5. Armadilhas Comuns e Gatilhos de *Stop & Ask*

- **Armadilha 1:** `<erro específico que LLMs cometem nesta tarefa — referencie AP-XX se existir>`.
- **Armadilha 2:** `<atalho proibido específico desta stack/camada>`.
- **Pare e Pergunte (*Stop & Ask*) se:**
  - A tarefa exigir adicionar uma nova dependência externa;
  - A implementação exigir alterar um contrato já congelado ou tocar em outra camada do grafo;
  - O comportamento de erro para um caso de borda não estiver especificado.

---

## 6. Checklist Binário de Saída (Gate da Skill)

Antes de encerrar o turno ou acionar `/auditar`, confirme todos os itens abaixo:

- [ ] Todos os imports respeitam a Matriz de Permissões em `.context/directory-topology.md`.
- [ ] Nenhum anti-padrão de `.context/anti-patterns.md` foi introduzido (zero supressões de linter ou tipagem solta).
- [ ] Testes novos cobrem caminho feliz e pelo menos 1 caso inválido/erro canônico.
- [ ] Comando de validação executado com saída real **`0`**:
  ```bash
  <comando específico da camada && comando global do Árbitro Cego>
  ```