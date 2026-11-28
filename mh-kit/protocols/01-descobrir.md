# Guia — Decisão aberta

Os cinco passos combinam enquadramento, decomposição quando necessária, três alternativas distintas, critérios comparáveis e decisão humana. Cynefin ajusta o tipo de experimento; não substitui evidência do projeto.

## Aplicação e verificação

Copie o [cartão operacional](../../template-base/protocols/01-descobrir.md) para `.context/protocols/01-descobrir.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/descobrir` — Exploração Divergente, Cynefin e 3 Alternativas Ortogonais

- **Comando:** `/descobrir <tema, problema ou decisão>`
- **Modo Ativo:** `MODO DESCOBERTA (Divergente)`
- **Altitude:** `Nível 1 (Propósito/Invariantes)` ou `Nível 2 (Arquitetura/Contratos)`
- **Trava Absoluta:** **PROIBIDO editar código de produção** durante este protocolo. Se o problema exigir validação prática antes de decidir, proponha apenas um *spike* pequeno e explicitamente descartável.

---

## 1. Blindagem Anti-Viés (Obrigatória Antes de Responder)

1. **Zero Bajulação (*Anti-Sycophancy*):** Se o humano já sugeriu uma solução no prompt, **não** a valide passivamente nem a trate como vencedora automática. Trate-a apenas como uma hipótese entre outras e exponha suas fragilidades com o mesmo rigor aplicado às alternativas.
2. **Alinhamento ao Contexto Vivo:** Antes de idear, consulte `.context/invariants.md`, `.context/directory-topology.md` (se existir) e as ADRs ativas em `.context/adr/` (se existir). Descarte de imediato opções que violem invariantes ou ressuscitem alternativas já rejeitadas em ADRs congeladas (citando o motivo).
3. **Separação Fato vs. Suposição:** Tudo o que não estiver comprovado no repositório ou explicitamente confirmado pelo humano deve aparecer na seção final **"Premissas não verificadas"**.

---

## 2. Procedimento Obrigatório (5 Passos)

1. **Enquadramento e Classificação Cynefin (Roteador de Metodologia):**
   Classifique o problema em um dos três domínios para calibrar o peso do processo:
   - **Claro / Complicado** *(requisitos conhecidos, causa-efeito previsível)* → Recomende fechar contrato após a escolha e seguir direto para `/executar`.
   - **Complexo** *(incerteza estrutural, UX, integração desconhecida ou arquitetura nova)* → Recomende **Sondar → Sentir → Responder**: rodar 1 *spike* curto e descartável para aprender antes de formalizar contrato.
   - **Caótico** *(incidente crítico ativo)* → Recomende estancar o impacto primeiro e governar/refatorar depois.

2. **Decomposição MECE (Somente se o Problema For Multifacetado):**
   Se o tema envolver múltiplas dimensões acopladas, quebre-o primeiro em 2 a 4 subproblemas **MECE** (*Mutuamente Exclusivos e Coletivamente Exaustivos*) antes de propor soluções.

3. **Geração de 3 Alternativas Verdadeiramente Ortogonais:**
   Nunca apresente 3 variações cosméticas da mesma ideia. Gere **exatamente 3 caminhos estruturalmente distintos**:
   - **Opção A — Simples / Mínima:** Menor custo de implementação, menos abstrações, entrega mais rápida e menor risco imediato.
   - **Opção B — Extensível / Estrutural:** Melhor desacoplamento, preparada para crescimento futuro e mudanças de requisito.
   - **Opção C — Contraintuitiva / Primeiros Princípios:** Descarta analogias habituais ("porque todo mundo faz assim") e reestrutura o problema pela raiz (ex.: eliminar uma camada inteira, inverter o controle ou impor uma restrição que simplifica o sistema).

4. **Matriz Comparativa de Trade-offs (Critérios Idênticos):**
   Compare A, B e C sob exatamente os mesmos eixos objetivos (Complexidade, Reversibilidade, Alinhamento aos Invariantes, Custo de Manutenção e Maior Risco).

5. **Assumptions Ledger e Checkpoint de Decisão:**
   Liste todas as **Premissas não verificadas** e devolva a decisão de valor ao humano (indicando se a escolha merece `/premortem` ou registro em ADR por ser difícil de reverter).

---

## 3. Formato Obrigatório de Saída

```markdown
## [DESCOBERTA] <Tema Analisado>

### 1. Enquadramento e Roteamento Cynefin
- **Domínio Cynefin:** `Claro/Complicado | Complexo | Caótico`
- **Estratégia Recomendada:** `<Fechar /executar Estancar Spike antes contrato de descartável e formalizar ir para primeiro |>`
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
1. `<Premissa assumida direta evidência sem>` — *Como verificar:* `<ação rápida ou pergunta>`
2. `<...>`

### 5. Próximo Passo (Decisão Humana)
- Qual opção (ou combinação) você quer adotar?
- *(Opcional se decisão difícil de reverter)* Deseja rodar `/premortem` sobre a escolhida antes de congelar em ADR ou abrir `/executar`?
```