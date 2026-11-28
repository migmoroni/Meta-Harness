# Rotina de higiene do contexto local

A finalidade é manter instruções fáceis de encontrar e corretas. Ajuste a cadência ao trabalho real; não há porcentagem universal de tempo ou limite de tokens que garanta qualidade.

## Ao encerrar uma entrega relevante

- [ ] Registrar em `.context/state.md` o resultado, as verificações reais, seus limites e o próximo passo, se o arquivo existir.
- [ ] Conferir referências a arquivos movidos e decisões que mudaram.
- [ ] Separar trabalho concluído de itens pendentes ou ainda não verificados.

## Quando o contexto causar atrito

- [ ] Ler o índice, se houver, e localizar duplicações, conselhos vagos e regras superadas.
- [ ] Conferir se anti-padrões ainda representam falhas reais e se uma verificação os substituiu.
- [ ] Verificar links e arquivos não indexados. Se `check-context-hygiene.mjs` estiver instalado, executar com Node.js.
- [ ] Tratar a contagem `caracteres / 4` como **estimativa**. Os padrões do script são 1.000 para invariantes no Anel 1, 2.500 para Tier 0, 1.500 para estado e 1.200 por documento modular. Ajuste com `--budget-invariants=N`, `--budget-tier0=N`, `--budget-state=N`, `--budget-modular=N`, `--chars-per-token=N` ou use `--advisory-budgets`.
- [ ] Remover ou compactar material obsoleto, atualizar referências e conferir o diff.

## Ao devolver uma melhoria para o kit

- [ ] Confirmar que a lição vale além de um produto e não inclui nomes, caminhos ou políticas locais.
- [ ] Colocar regra de stack ou arquitetura em preset identificado, desativado por padrão.
- [ ] Adicionar caso válido e inválido quando o motor de verificação mudar.
- [ ] Executar as verificações estrutural e de portabilidade do kit e registrar o que elas não cobrem.
