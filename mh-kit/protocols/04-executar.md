# Protocolo `/executar` — Produzir e verificar

**Uso:** `/executar <tarefa>` para uma entrega com escopo suficientemente claro.

1. Leia as regras locais pertinentes e confira o estado do repositório. Defina o resultado observável e o limite do escopo.
2. Escolha o caminho mais simples que preserve decisões locais. Em mudanças de interface ou contrato, explicite o comportamento esperado antes de implementá-lo. Para correções, reproduza a falha quando possível.
3. Implemente a entrega. Acrescente ou atualize testes quando demonstrarem comportamento relevante ou prevenirem regressão; evite testes que apenas repitam a implementação. Para texto, verifique cobertura, fontes, links e coerência conforme o caso.
4. Execute os verificadores disponíveis e pertinentes. Registre comando, código de saída e o que cada verificador cobre. Quando não houver runner, confira critérios observáveis e indique itens que dependem de revisão humana.
5. Se uma verificação falhar, investigue e corrija a causa. Não afrouxe testes, contratos ou regras apenas para ocultar a falha. Reavalie a hipótese após duas tentativas sem progresso.
6. Relate arquivos alterados, resultado, evidências e limitações. Atualize `.context/state.md` quando o fluxo local pedir ou quando necessário ao handoff.

## Ajustar a sequência à entrega

| Entrega | Antes de editar | Verificação principal |
| :--- | :--- | :--- |
| Correção pequena | Reproduzir a falha ou localizar evidência equivalente | Regressão específica e checks afetados |
| Interface ou contrato | Identificar consumidores e compatibilidade esperada | Teste de contrato, tipos ou revisão de consumidores, conforme a stack |
| Integração | Identificar pontos de ligação e efeitos observáveis | Fluxo integrado e logs/saída relevantes |
| Documento ou pesquisa | Definir público, fontes e cobertura | Referências, links, coerência e revisão editorial pertinente |

Quando a instância usa TDD, escreva o teste antes do código. Em outras instâncias, a ordem pode variar, desde que o critério de aceite seja claro e a verificação real. Escopo pode crescer para arquivos necessários à entrega autorizada; registre a razão.

**Exemplos de critério:** correção pequena → reprodução e teste/comando relevante; mudança de API → consumidores e compatibilidade; documento → conteúdo, referências e links. Nenhum comando inexistente é obrigatório.
