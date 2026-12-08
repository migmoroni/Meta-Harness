# Protocolo `/diagnosticar` — Método Científico / OODA

- **Comando:** `/diagnosticar <sintoma ou divergência observada>`
- **Modo:** DESCOBERTA, N3 (fluxo, estado e causa).
- **Trava:** não editar código de produção nem texto final. Proibido corrigir no chute ou mascarar falha com `catch` vazio, `any`, supressão ou omissão da passagem problemática.

## 1. Contenção Prévia — 2-Strike Reset

Se duas tentativas consecutivas falharam em corrigir o mesmo erro/critério neste chat, interrompa a investigação. Entregue até cinco linhas com sintoma/trecho, evidência, duas hipóteses descartadas e arquivos tocados; solicite sessão limpa para evitar contexto contaminado.

## 2. Ciclo OODA — 4 Passos Obrigatórios

### Passo 1 — OBSERVAR

Separe fato observado de interpretação. Inspecione apenas insumos pertinentes:
- **Sistemas:** comando/passos de reprodução, erro literal/stack trace/saída e camada/fronteira afetada; leia contrato e estado local.
Se o relato não permitir conferir a falha, obtenha evidência por leitura ou peça o dado/critério ausente via Stop & Ask. Não reescreva para “ver se melhora”.

### Passo 2 — ORIENTAR — Exatamente 3 Hipóteses

Liste três mecanismos concorrentes que expliquem os fatos; evite apostar na primeira causa. Para cada um, declare o que explica e o que o falsifica.
- **Sistemas:** distribua entre entrada/contrato/serialização, estado/lógica/concorrência e ambiente/configuração/dependência quando pertinentes.

### Passo 3 — TESTAR PARA FALSIFICAR

Defina o menor experimento capaz de distinguir hipóteses. Declare antes a interpretação: “resultado X descarta H1 e favorece H2; resultado Y descarta H2”.
- **Sistemas:** comando somente leitura, inspeção de estado, teste isolado ou log temporário cirúrgico. Instrumentação exige autorização antes de editar.
Execute a inspeção disponível e preserve saída/trecho observado. Resultado inconclusivo mantém hipóteses abertas; não declare causa por palpite.

### Passo 4 — DECIDIR A TRANSIÇÃO PARA `/executar`

Só com causa comprovada por evidência direta:
1. Proponha prova de regressão: teste que falhe antes da correção.
2. Descreva correção mínima no arquivo/unidade, sem refatoração ou reestruturação fora do escopo.
3. Avalie `/erro-regra` após correção para impedir recorrência. O fechamento registra evidência, hipóteses descartadas e próximo passo; decisão estrutural aberta exige decisão humana.

## 3. Formato Obrigatório de Saída

````markdown
## [DIAGNÓSTICO OODA] <sintoma e escopo>

### 1. Fatos Observados
- Reprodução/inspeção: <comando ou confronto exato>.
- Evidência bruta: <log/saída ou trecho/fonte/critério, com localização>.
- Alvo e versão: <componente/contrato ou unidade/pauta/continuidade>.

### 2. Três Hipóteses Concorrentes
| ID | Mecanismo causal | Camada/unidade | Evidência a favor | O que falsifica |
| :--- | :--- | :--- | :--- | :--- |
| H1 | <...> | <...> | <...> | <...> |
| H2 | <...> | <...> | <...> | <...> |
| H3 | <...> | <...> | <...> | <...> |

### 3. Menor Experimento Falsificador
- Experimento somente leitura: <comando ou confronto localizado>.
- Interpretação prevista: <X → elimina H1; Y → elimina H2>.
- Resultado observado: <saída/trecho real ou execução pendente>.

### 4. Premissas Não Verificadas
- <ambiente/estado ou fonte/versão/critério ainda não conferido>.

### 5. Próxima Ação
- Estado: aguardando experimento | inconclusivo | causa comprovada.
- Prova de regressão e correção mínima para /executar [FIX]: <alvo e evidência>.
````
