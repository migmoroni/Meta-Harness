# Protocolo `/erro-regra` — Prevenir recorrência

**Uso:** `/erro-regra <falha observada>` após erro real, recorrente ou de alto custo.

1. Descreva o erro, sua causa provável, o impacto e a evidência. Diferencie falha do produto de falha nas instruções do harness.
2. Verifique se uma mudança no desenho ou no fluxo elimina a causa. Se houver automação apropriada, prefira teste, linter, validação de dados ou script que detecte a regressão. Tipos e schemas entram apenas quando a stack e o problema pedirem.
3. Quando a automação não for viável, registre uma instrução local curta com exemplo negativo e positivo em `.context/anti-patterns.md` ou no arquivo mais pertinente. Não crie esse arquivo só para cumprir ritual.
4. Demonstre que a barreira detectaria o erro e aceita um caso válido, quando a verificação for executável. Registre limites e custo de manutenção.
5. Revise periodicamente a regra; remova-a quando se tornar redundante ou obsoleta. Proponha retorno ao kit apenas se a lição for transferível sem política de produto.

## Escolher a barreira

| Possibilidade | Quando usar | Prova mínima |
| :--- | :--- | :--- |
| Desenho, tipo ou schema | A causa pode ser eliminada pela estrutura do produto | Entrada ou estado inválido deixa de passar |
| Teste, linter ou script | Há um sinal automatizável com baixo falso positivo | Caso errado falha; caso válido passa |
| Instrução local curta | O julgamento depende de contexto não mecanizável | Exemplo errado e aceito são distinguíveis por revisor |

A ordem é uma heurística de custo e confiabilidade, não uma exigência de criar tipos em projetos sem tipagem. Se uma regra nova gerar falsos positivos, corrija-a antes de colocá-la no gate.

**Saída mínima:** erro observado, barreira escolhida, arquivos, prova de detecção e cobertura restante.
