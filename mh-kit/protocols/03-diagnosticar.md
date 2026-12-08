# Guia — Falha sem causa conhecida

O ciclo de observação e hipóteses separa diagnóstico de edição. Um experimento que distingue causas vale mais que várias correções simultâneas; registre hipóteses descartadas para o handoff.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/03-diagnosticar.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/03-diagnosticar.md) para `.context/protocols/03-diagnosticar.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/diagnosticar` — Método Científico / Ciclo OODA (*Root-Cause First*)

- **Comando:** `/diagnosticar <sintoma, log bruto de erro ou regressão>`
- **Modo Ativo:** `MODO DESCOBERTA (Diagnóstico Científico)`
- **Altitude:** `Nível 3 (Fluxo, Estado e Causa Raiz)`
- **Trava Absoluta:** **PROIBIDO editar código de produção ou texto final** durante este protocolo. Proibido corrigir no chute (*shotgun debugging*) ou mascarar o sintoma com `try/catch` vazio, `any`, supressões ou omissão da passagem problemática.

---

## 1. Regra de Contenção Prévia (*2-Strike Reset*)

Antes de diagnosticar, verifique o histórico desta sessão:
- Se já ocorreram **2 tentativas consecutivas falhas** tentando corrigir este mesmo erro neste chat, **INTERROMPA a investigação aqui** e acione a **Regra do 2-Strike Reset**:
  1. Entregue um resumo de no máximo **5 linhas** (sintoma bruto + as 2 hipóteses já descartadas + arquivos tocados).
  2. Solicite ao humano encerrar esta sessão e abrir um chat limpo para evitar envenenamento de contexto (*Context Poisoning*).

Em produção editorial, conte tentativas sobre o mesmo critério reprovado, preservando trecho, versão e evidência. Discordância de preferência sem critério definido exige esclarecer o contrato; não invente uma reprovação determinística.

---

## 2. Ciclo OODA de Diagnóstico (4 Passos Obrigatórios)

### Passo 1 — OBSERVAR (Fatos Brutos Sem Interpretação)
- Separe rigorosamente **o que foi observado** do que foi **interpretado**.
- Colete: (a) comando ou passo exato de reprodução, (b) mensagem literal de erro / *stack trace* / código de saída e (c) fronteira ou camada onde o sintoma se manifesta.
- Se o relato humano estiver vago (sem log bruto ou sem como reproduzir), **PARE (Stop & Ask)** e peça o log literal ou execute apenas comandos **somente-leitura** no terminal para coletá-lo.

**Produção editorial:** leia a unidade/versão, critério da pauta, trecho divergente e fonte/ficha de continuidade. Identifique falha factual, estrutural ou de convenção acordada. Colete por leitura ou peça a evidência/critério ausente; não reescreva para experimentar. **Sistemas:** use a coleta técnica acima e os contratos/estado pertinentes.

### Passo 2 — ORIENTAR (Mínimo de 3 Hipóteses Concorrentes)
- Liste **exatamente 3 hipóteses distintas e concorrentes** que expliquem todos os fatos observados.
- Evite viés de túnel (apostar na primeira causa plausível): distribua as hipóteses por camadas distintas quando aplicável (ex.: **H1** entrada/contrato/serialização, **H2** estado/lógica interna/concorrência, **H3** ambiente/configuração/dependência/fronteira).
- Para cada hipótese, declare o que ela **explica** e o que **contradiria** se ela fosse falsa.

**Editorial:** distribua hipóteses entre leitura/atribuição da fonte, estrutura/continuidade e aplicação de critério/versão incorretos, conforme os fatos. Nenhuma hipótese autoriza criar fonte inexistente. **Sistemas:** mantenha a distribuição pelas camadas técnicas pertinentes.

### Passo 3 — TESTAR PARA FALSIFICAR (Menor Experimento Discriminador)
- Projete o **menor experimento determinístico** (comando somente-leitura, inspeção de estado, teste isolado ou 1 log temporário cirúrgico) capaz de **eliminar (falsificar)** o maior número de hipóteses simultaneamente.
- Declare **antes de rodar** a tabela de interpretação: *"Se o resultado for X → elimina H1 e aponta para H2; se for Y → elimina H2."*
- Se tiver acesso ao terminal para comando somente-leitura, execute e reporte a saída bruta. Caso exija instrumentação temporária, aguarde autorização antes de alterar qualquer arquivo.

**Editorial:** confronte passagem com fonte/ficha e critério, compare versões ou examine a transição entre unidades, preservando o texto. Declare também antes o resultado que falsifica cada hipótese; registre o trecho observado. Acesso a resumo não equivale a leitura integral. Resultado inconclusivo mantém hipóteses abertas.

### Passo 4 — CRITÉRIO DE TRANSIÇÃO PARA AÇÃO (`/executar`)
- Somente quando a causa raiz estiver **comprovada por evidência direta** (não por palpite):
  1. Proponha o **teste de regressão mínimo** que reproduz o bug (deve falhar antes da correção);
  2. Descreva a **correção cirúrgica** (sem refatorações oportunistas);
  3. Indique se o erro deverá disparar `/erro-regra` ao final para imunizar o repositório.

**Editorial:** a prova de regressão é o critério e confronto que mostram a violação da versão atual e o resultado exigido; não exige teste de software artificial. Corrija somente a unidade/trecho após comprovar a causa. Nos dois tipos, o fechamento guarda evidências, hipóteses descartadas e próximo passo; escolha estrutural aberta exige decisão.

---

## 3. Formato Obrigatório de Saída

```markdown
## [DIAGNÓSTICO OODA] <Resumo Objetivo Sintoma do>

### 1. Fatos Observados (Sem Interpretação)
- **Reprodução:** `<comando ou sequência exata>`
- **Evidência Bruta:** `<mensagem/saída ou trecho/fonte/critério, com localização>`
- **Camada / Unidade e Versão:** `<componente/contrato ou unidade/pauta/continuidade pertinentes>`

### 2. Três Hipóteses Concorrentes

| ID | Hipótese (Mecanismo Causal) | Camada | Evidência a Favor | O que a Falsifica |
| :-: | :--- | :--- | :--- | :--- |
| **H1** | `<causa proposta 1>` | `<camada>` | `<fato observado>` | `<condição que prova H1 falsa>` |
| **H2** | `<causa proposta 2>` | `<camada>` | `<fato observado>` | `<condição que prova H2 falsa>` |
| **H3** | `<causa proposta 3>` | `<camada>` | `<fato observado>` | `<condição que prova H3 falsa>` |

### 3. Menor Experimento Falsificador
- **Experimento / Comando (Somente Leitura):**
  ```bash
  <comando exato ou confronto localizado; somente leitura>
  ```
- **Critério de Leitura do Resultado:**
  - Se sair `<A>` → descarta `<H...>` e reforça `<H...>`.
  - Se sair `<B>` → descarta `<H...>` e reforça `<H...>`.

### 4. Premissas Não Verificadas
- `<o que ainda não foi inspecionado: runtime/ambiente/cache em sistemas; fonte/versão/critério em editorial>`

### 5. Próxima Ação Autorizada
- **Estado atual:** `Aguardando execução do experimento` | `Causa raiz comprovada — pronto para /executar [FIX] com teste de regressão`
```
