# Protocolo `/diagnosticar` — Descobrir a causa

**Uso:** `/diagnosticar <sintoma>` para falha de código, ferramenta, processo ou documento.

1. Registre o sintoma observado, o passo de reprodução e a saída literal disponível. Se faltar informação, inspecione o ambiente antes de pedir ao usuário o que pode ser encontrado localmente.
2. Formule hipóteses concorrentes que expliquem o sintoma. Use o número necessário; evite fixar três quando a evidência já elimina opções.
3. Escolha o menor teste que distingue as hipóteses. Pode ser comando, leitura de configuração, reprodução controlada ou inspeção de documento. Registre resultado e interpretação separadamente.
4. Se a causa estiver suficientemente sustentada, corrija no escopo autorizado e verifique a correção. Se a tarefa pediu somente diagnóstico, entregue o plano de correção sem editar.
5. Quando duas tentativas no mesmo erro não produzirem informação nova, revise o diagnóstico e registre hipóteses descartadas antes de tentar de novo.

## Registro de hipótese

| Hipótese | Fato que explica | Resultado que a descartaria | Menor experimento |
| :--- | :--- | :--- | :--- |
| `<mecanismo causal>` | `<evidência observada>` | `<sinal contrário>` | `<comando ou inspeção>` |

Essa tabela é útil quando há várias explicações plausíveis. Se a falha já tiver causa direta e reproduzível, registre a evidência e corrija sem inventar hipóteses concorrentes. Um teste de regressão é valioso quando captura o bug real; não precisa reproduzir apenas detalhes da implementação.

**Saída mínima:** fatos, hipótese mais provável, experimento, resultado e próximo passo. Não mascarar a falha para obter verde.
