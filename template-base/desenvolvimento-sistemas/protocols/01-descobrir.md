# Protocolo `/descobrir` — Exploração Divergente, Cynefin e 3 Alternativas Ortogonais

- **Comando:** `/descobrir <tema, problema ou decisão>`
- **Modo Ativo:** `MODO DESCOBERTA (Divergente)`
- **Altitude:** `Nível 1 (Propósito/Invariantes)` ou `Nível 2 (Arquitetura/Contratos)`
- **Trava:** **PROIBIDO editar código de produção**. Para validação prática antes de decidir, proponha um *spike* pequeno e explicitamente descartável.

---

## 1. Blindagem Anti-Viés (Obrigatória Antes de Responder)

1. **Zero Bajulação (*Anti-Sycophancy*):** Trate a solução sugerida pelo humano como hipótese; exponha suas fragilidades com o mesmo rigor das alternativas.
2. **Alinhamento ao Contexto Vivo:** Consulte `.context/invariants.md`, `.context/directory-topology.md` (se existir) e as ADRs ativas em `.context/adr/` (se existir). Descarte violações de invariantes e opções rejeitadas em ADRs; cite o motivo.
3. **Separação Fato vs. Suposição:** Registre fatos não comprovados nem confirmados pelo humano em **"Premissas não verificadas"**.

---

## 2. Procedimento Obrigatório (5 Passos)

1. **Enquadramento Cynefin:**
   Classifique para calibrar o processo:
   - **Claro / Complicado** *(requisitos conhecidos, causa-efeito previsível)* → Recomende fechar contrato após a escolha e seguir direto para `/executar`.
   - **Complexo** *(incerteza estrutural, UX, integração desconhecida ou arquitetura nova)* → Recomende **Sondar → Sentir → Responder**: rodar 1 *spike* curto e descartável para aprender antes de formalizar contrato.
   - **Caótico** *(incidente crítico ativo)* → Recomende estancar o impacto primeiro e governar/refatorar depois.

2. **Decomposição MECE (problemas multifacetados):**
   Decomponha dimensões acopladas em 2 a 4 subproblemas **MECE** (*Mutuamente Exclusivos e Coletivamente Exaustivos*) antes de propor soluções.

3. **Geração de 3 Alternativas Verdadeiramente Ortogonais:**
   Gere **exatamente 3 caminhos estruturalmente distintos**, sem variações cosméticas:
   - **Opção A — Simples / Mínima:** Menor custo, abstrações, prazo e risco imediato.
   - **Opção B — Extensível / Estrutural:** Desacoplamento para crescimento e mudança de requisitos.
   - **Opção C — Contraintuitiva / Primeiros Princípios:** Descarta analogias habituais e reestrutura o problema pela raiz (ex.: eliminar uma camada inteira, inverter o controle ou impor uma restrição que simplifica o sistema).

4. **Matriz Comparativa de Trade-offs (Critérios Idênticos):**
   Compare complexidade/esforço, reversibilidade, invariantes, manutenção e maior risco, com os mesmos eixos para A, B e C.

5. **Assumptions Ledger e Checkpoint de Decisão:**
   Liste **Premissas não verificadas**; devolva a decisão ao humano. Indique `/premortem` ou ADR para escolhas difíceis de reverter.

---

## 3. Formato Obrigatório de Saída

```markdown
## [DESCOBERTA] <Tema Analisado>

### 1. Enquadramento e Roteamento Cynefin
- **Domínio Cynefin:** `Claro/Complicado | Complexo | Caótico`
- **Estratégia Recomendada:** `<Fechar contrato e /executar | Spike descartável antes do contrato | Estancar primeiro>`
- **Restrições do Projeto Aplicáveis:** `<citar INV-XX, TOPO-XX ou ADR-NNN relevantes>`

### 2. Três Alternativas Ortogonais

#### Opção A (Simples / Mínima) — `<Nome>`
- **Como funciona:** `<2–4 linhas objetivas>`
- **Quando vence:** `<cenário onde é a melhor escolha>`
- **Onde quebra:** `<limite claro desta abordagem>`

#### Opção B (Extensível / Estrutural) — `<Nome>`
- **Como funciona:** `<2–4 linhas objetivas>`
- **Quando vence:** `<cenário onde é a melhor escolha>`
- **Onde quebra:** `<limite claro desta abordagem>`

#### Opção C (Contraintuitiva / Primeiros Princípios) — `<Nome>`
- **Como funciona:** `<2–4 linhas objetivas>`
- **Quando vence:** `<cenário onde é a melhor escolha>`
- **Onde quebra:** `<limite claro desta abordagem>`

### 3. Matriz de Trade-offs

| Critério | Opção A (Simples) | Opção B (Extensível) | Opção C (Contraintuitiva) |
| :--- | :--- | :--- | :--- |
| **Esforço Inicial** | `<Baixo/Médio/Alto>` | `<...>` | `<...>` |
| **Reversibilidade** | `<Fácil/Média/Difícil>` | `<...>` | `<...>` |
| **Aderência a Invariantes** | `<Alta/Média + detalhe>` | `<...>` | `<...>` |
| **Custo de Manutenção** | `<...>` | `<...>` | `<...>` |
| **Principal Risco** | `<1 linha concreta>` | `<1 linha concreta>` | `<1 linha concreta>` |

### 4. Premissas Não Verificadas (*Assumptions Ledger*)
1. `<Premissa assumida sem evidência direta>` — *Como verificar:* `<ação rápida ou pergunta>`
2. `<...>`

### 5. Próximo Passo (Decisão Humana)
- Qual opção (ou combinação) você quer adotar?
- *(Opcional se decisão difícil de reverter)* Deseja rodar `/premortem` sobre a escolhida antes de congelar em ADR ou abrir `/executar`?
```
