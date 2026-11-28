# Fase 4 — Protocolos de descoberta e contenção

**Dependência:** fase 3. **Escopo:** `mh-kit/protocols/01`, `02`, `03`, `08` e `09`, seus pares em `template-base/protocols/` e o roteamento do núcleo local.

## Especificação

Recuperar o motivo e o procedimento de `/descobrir`, `/premortem`, `/diagnosticar`, `/extrair`, `/sintetizar`, `/dialetica` e da parada/recusa. Explicar a passagem da descoberta à execução, a diferença entre fato e hipótese e o experimento que distingue causas. Números fixos de alternativas ou hipóteses podem servir de técnica, não de obrigação universal quando a tarefa não comporta isso.

## Contrato/Schema

Cada guia de protocolo define: gatilho, objetivo, entradas mínimas, sequência, saída verificável, condição de transição, risco de uso indevido e relação com os outros protocolos. O cartão copiável inclui **os passos e critérios necessários para o agente executar o comando no cliente**, inclusive uso de evidência e saída esperada; não é um resumo meramente nominal. A tabela de comandos do núcleo associa 11 comandos aos nove protocolos e especifica fallback suficiente quando um cartão opcional não foi instalado. `Stop & Ask` exige conflito ou decisão material; recusa cita invariante aplicável e rota válida.

**Validação antes da implementação:** confrontar os contratos com os caminhos de descoberta do inventário e com o `AGENTS.md` local; não reescrever cartões antes de a tabela de roteamento estar consistente.

## Teste

Criar primeiro `mh-kit/tests/04-descoberta.test.mjs` com cenários de roteamento declarados no contrato: decisão aberta → `/descobrir`; falha futura relevante → `/premortem`; sintoma sem causa → `/diagnosticar`; fonte volumosa → `/extrair` antes de `/sintetizar`; conflito com invariante → recusa. Negativos: síntese sem dados atribuída como fato; código final durante diagnóstico sem autorização; parada por detalhe que o repositório já resolve; **cartão que nomeia o comando mas omite procedimento ou critério de transição**. Conferir paridade dos comandos e caminhos, sem fingir que busca textual demonstra qualidade da resposta.

## Implementação mínima

Reconstruir os cinco guias com procedimentos e exemplos contrastantes; **reparar os cinco cartões locais** com passos acionáveis e limites claros. Linkar cada guia ao par e ao ponto de entrada. Tratar tamanho dos cartões em `verify-mh-kit.mjs` como alerta de contexto e estimular divisão por tarefa quando necessário, sem teto rígido que provoque perda de método. Registrar no inventário os mecanismos antigos preservados, condicionados e descartados.

## Quality Gate

```bash
node --test mh-kit/tests/04-descoberta.test.mjs
node --test mh-kit/tests/03-entrada.test.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** comandos retornam `0`; rotas e casos negativos do contrato são testados. **Auditor:** ler os guias como agente novo e verificar se é possível escolher protocolo, executar seus passos e reconhecer o momento de transição sem depender de conhecimento tácito. Registrar resultado em `state.md`.
