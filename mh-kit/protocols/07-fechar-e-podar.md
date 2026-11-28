# Protocolos `/fechar` e `/podar` — Estado e higiene

## `/fechar`

1. Confira o estado real dos arquivos e as verificações feitas. Separe o que passou, o que falhou e o que não foi conferido.
2. Se `.context/state.md` existir, registre marco atual, decisões relevantes, bloqueios e próximo passo concreto. Resuma entregas concluídas sem apagar limitações importantes.
3. Não atribua `exit 0` a trabalho sem comando executado. Uma entrega documental pode ser marcada como concluída quando os critérios documentais foram conferidos, com indicação de revisão humana pendente quando houver.
4. Informe ao usuário o que mudou e o que ainda precisa ser feito. Não crie commit sem pedido ou prática autorizada do projeto.

## `/podar`

1. Inspecione `.context/` e as instruções que apontam para ele. Rode `check-context-hygiene.mjs` apenas se instalado e Node.js estiver disponível; caso contrário, use inspeção equivalente.
2. Encontre duplicações, regras substituídas, links inválidos, exemplos que viraram política e documentos pouco consultados.
3. Remova ou compacte o material obsoleto dentro do escopo autorizado, atualizando índices e referências. Para uma exclusão de alto impacto ou decisão ambígua, apresente evidência e peça orientação.
4. Use limites de tamanho como sinal de revisão; ajuste orçamentos ao projeto antes de tratar um número como falha.

**Saída mínima:** estado/verificações para `/fechar`; achados, alterações e links conferidos para `/podar`.
