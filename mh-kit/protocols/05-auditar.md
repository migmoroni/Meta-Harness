# Protocolo `/auditar` — Revisar uma entrega

**Uso:** `/auditar [escopo]` quando revisão independente ou adversa acrescenta segurança à decisão.

1. Defina o escopo pelo pedido e pelo diff real. Leia critérios de aceite, invariantes, ADRs e topologia apenas quando aplicáveis.
2. Compare a entrega com esses critérios. Procure regressões, regras locais violadas, verificações ausentes e evidência de testes ou revisão enfraquecidos.
3. Execute verificadores pertinentes quando houver acesso. Para documentos, confira afirmações, links, fontes e lacunas de cobertura. Para código, observe o comportamento e o limite dos testes disponíveis.
4. Cite achados concretos com arquivo e linha ou seção, impacto e correção esperada. Não marque como falha a ausência de camadas, schema ou ferramenta que o projeto nunca adotou.
5. Emita `APROVADO` quando os critérios observáveis foram atendidos, `REPROVADO` para violação demonstrada, ou `INCONCLUSIVO` quando falta evidência material. Declare o que foi e não foi inspecionado.

## Eixos de inspeção

- **Escopo e decisões:** a entrega atende ao pedido e às ADRs vigentes?
- **Fronteiras locais:** imports, dados e responsabilidades respeitam regras que o projeto realmente adotou?
- **Integridade da verificação:** testes, contratos e configurações foram mantidos ou alterados com justificativa e evidência?
- **Resultado observável:** o comportamento ou conteúdo entregue satisfaz critérios de aceite, inclusive casos relevantes de borda?
- **Cobertura:** que parte ficou fora dos verificadores executados?

Um achado deve apontar o desvio, a evidência e a correção esperada. O veredito `INCONCLUSIVO` informa uma lacuna material e não deve ser apresentado como aprovação tácita.

A revisão em sessão separada é uma opção para mudanças de alto risco, não um requisito universal. A auditoria não altera a entrega por padrão; se o pedido incluir correção, corrija e revalide.
