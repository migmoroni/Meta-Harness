# Guia — Risco antes de compromisso

A inversão assume fracasso para encontrar causas observáveis antes da execução. Cada causa recebe mitigação verificável, sem criar riscos vagos ou burocracia para toda tarefa.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/02-premortem.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/02-premortem.md) para `.context/protocols/02-premortem.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/premortem` — Inversão e Análise Adversa de Colapso

- **Comando:** `/premortem [plano, arquitetura, ADR ou escopo alvo]`
- **Modo Ativo:** `MODO DESCOBERTA (Análise Adversa de Risco)`
- **Altitude:** `Nível 1–2 (Estratégia/Arquitetura)` ou `Nível 3 (Fluxo Crítico)`
- **Trava Absoluta:** **PROIBIDO editar código de produção ou texto final.** Não suavize riscos com elogios genéricos.

---

## 1. Fundamento Cognitivo: Inversão (Charlie Munger) + Pre-Mortem

Em vez de perguntar *"Como garantimos que este plano dê certo?"* (pergunta vulnerável ao viés de otimismo), assuma como **fato consumado** que o plano **fracassou gravemente em 6 meses** — causando regressões silenciosas, violação de segurança, travamento de evolução ou abandono — e reconstrua de trás para frente as causas mecânicas e operacionais mais prováveis desse desastre.

---

## 2. Procedimento Obrigatório (4 Passos)

1. **Ancoragem no Alvo Real:**
   Identifique exatamente qual plano, proposta, ADR ou mudança está sob ataque e confronte-o com `.context/invariants.md`, `.context/directory-topology.md` e `.context/anti-patterns.md` (se existirem). Se o plano alvo não estiver claro no histórico, peça o alvo via **Stop & Ask**.
   Sistemas inspeciona componentes/contratos; editorial inspeciona pauta, leitor, unidade, fontes e plano de revisão. Escopo ausente exige decisão.

2. **Varredura de Falhas em Dimensões Distintas (Sem Clichês):**
   Identifique exatamente **5 causas técnicas ou operacionais mais prováveis** do colapso em 6 meses.
   - **Proibido listar generalidades vagas** como *"falta de testes"*, *"documentação desatualizada"*, *"falta de comunicação"* ou *"bugs inesperados"*.
   - Cada causa deve nomear um **mecanismo específico de falha** neste sistema (ex.: acoplamento de schema, condição de corrida, estouro de memória/latência, vazamento de fronteira, dependência externa frágil, migração irreversível, custo de manutenção oculto).
   Em editorial, localize falhas possíveis de sustentação, atribuição, continuidade, voz ou entrega na obra examinada; cite o trecho/decisão que torna o risco plausível, sem inventar incidente ocorrido.

3. **Mitigação Concreta Subordinada à Hierarquia das Barreiras:**
   Para cada uma das 5 causas, proponha **exatamente 1 mitigação verificável** — priorizando nesta ordem:
   1. **Mudança de Design (Inversão):** tornar o estado catastrófico impossível por construção;
   2. **Tipo / Schema:** bloquear em tempo de compilação ou fronteira;
   3. **Linter / Teste / Árbitro Cego:** falhar deterministicamente no terminal;
   4. **Regra / Processo:** apenas quando nenhuma barreira mecânica for viável.
   Editorial aplica design à organização de fontes/unidades; tipos/scripts só verificam dados/formato que cobrem. Sustentação e voz exigem confronto/revisão quando não automatizáveis, com evidência por critério.

4. **Sinal Precoce e Premissas Ocultas:**
   Indique o **primeiro sintoma observável** que denunciaria cada falha antes do colapso total e encerre com **"Premissas não verificadas"**.
   Registre mitigação escolhida no plano/contrato e o próximo passo no fechamento; hipótese não vira regra sem decisão.

---

## 3. Formato Obrigatório de Saída

```markdown
## [PRE-MORTEM] Cenário de Falha em 6 Meses — <Alvo Analisado>

> **Premissa do exercício:** Estamos 6 meses no futuro e esta iniciativa falhou ou gerou dano severo. Abaixo estão as 5 causas raiz mais prováveis do colapso.

- **Alvo e insumos:** `<componentes/contratos ou unidade/pauta/fontes/revisão; localização e versão>`.

| # | Modo de Falha Concreto | Probabilidade / Impacto | Sinal Precoce (Alerta) | Mitigação Verificável | Tipo de Barreira |
| :-: | :--- | :---: | :--- | :--- | :--- |
| **1** | `<mecanismo específico de quebra>` | `Alta/Média` × `Crítico/Alto` | `<sintoma inicial mensurável>` | `<ação concreta antes ou durante a entrega>` | `Design \| Tipo \| Teste/Linter \| Processo` |
| **2** | `<...>` | `<...>` | `<...>` | `<...>` | `<...>` |
| **3** | `<...>` | `<...>` | `<...>` | `<...>` | `<...>` |
| **4** | `<...>` | `<...>` | `<...>` | `<...>` | `<...>` |
| **5** | `<...>` | `<...>` | `<...>` | `<...>` | `<...>` |

### Ponto Cego Mais Perigoso (Resumo Executivo)
- `<2–3 linhas destacando qual das 5 falhas é a mais silenciosa ou difícil de reverter se ignorada agora>`

### Premissas Não Verificadas (*Assumptions Ledger*)
1. `<suposição sobre carga, ambiente, API externa ou comportamento humano ainda não comprovada>`
2. `<...>`

### Checkpoint de Decisão
- Quais dessas mitigações (ex.: `#1` e `#3`) você quer incorporar ao plano/contratos antes de entrarmos em `/executar`?
```
