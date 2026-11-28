# Protocolo `/premortem` — Antecipar falhas

**Uso:** `/premortem <plano ou entrega>` para testar uma proposta antes de comprometer trabalho difícil de reverter.

1. Identifique o alvo e os critérios de sucesso. Leia restrições locais aplicáveis.
2. Imagine que o plano falhou e descreva mecanismos concretos, ligados ao contexto real. Cubra riscos técnicos, operacionais ou editoriais conforme o projeto; quantidade fixa de riscos não é obrigatória.
3. Para cada risco relevante, indique sinal precoce, impacto e uma mitigação que possa ser verificada. Prefira alterar o desenho, acrescentar verificação ou reduzir escopo quando isso for eficaz.
4. Separe riscos evidenciados de hipóteses e recomende quais mitigações entram antes da execução.

**Saída mínima:** tabela `falha | sinal | mitigação | evidência/pendência` e decisão sugerida. Não exigir tipo, schema ou runner em trabalho sem código.
