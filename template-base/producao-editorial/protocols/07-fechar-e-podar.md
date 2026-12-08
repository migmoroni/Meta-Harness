# /fechar e /podar — Memória Editorial e Higiene

- **Comandos:** `/fechar` ao encerrar turno; `/podar` ao fechar marco ou identificar deriva.
- **Papel:** governança; controle de estado, referências e orçamento.

## Parte A — /fechar

### Regras

Só consolide marco com critérios aprovados e revisão exigida realizada. Produção pendente fica em bloqueios/handoff. Estado tem teto de **1.500 tokens**; marcos fechados ocupam uma linha. Use caminhos, versões e provas, sem narrativa do chat. Fontes consultadas não equivalem a todas as fontes existentes.

### Quatro Passos

1. **Conferir disco e aceite:** identifique versão da unidade, mudanças existentes, parecer e logs quando houver. Compare arquivos/versões; use Git somente se adotado.
2. **Atualizar estado:** cabeçalho com fase, anel, modo/altitude e último aceite; baseline com marcos comprovados; próximo passo com uma entrega, arquivos e critério; bloqueios/premissas; decisões e suas ADRs; fontes realmente consultadas e rota do registro. Separe autorização de publicação.
3. **Medir:** estime `ceil(caracteres/4)`; compacte marcos antes de exceder 1.500. Nota de handoff/reset tem até **5 linhas**, incluindo duas hipóteses descartadas quando houver.
4. **Entregar resumo:** mostre o diff/alterações do estado e próximo passo. Se o projeto versiona com Git, sugira mensagem de commit; não faça publicação ou envio por inferência.

```markdown
## [HANDOFF] <obra/unidade>
- Versão e aceite: <critérios, parecer, evidências ou pendências>
- Fontes consultadas: <registro e localizações>
- Estado alterado: <campos e caminho>
- Tamanho: <tokens estimados / 1.500>
- Próxima ação: <uma entrega, arquivos, critério e comando editorial>
- Publicação: <autorização existente ou não autorizada>
- Versão/commit sugerido, se usado: <identificador ou mensagem>
```

## Parte B — /podar

### Cinco Verificações

1. **Higiene:** no Anel 3, confira rotas/órfãos e tetos. Se ferramenta já adotada fizer isso, rode-a e registre saída; caso contrário, faça inventário explícito e registre conferência. Não crie dependência de Node para a obra.
2. **Orçamento:** invariantes ≤1.000 no Anel 1; invariantes + topologia ≤**2.500** nos Anéis 2–3; estado ≤1.500; guias/skills ≤1.200.
3. **Obsolescência:** localize instruções superadas por ADR, contradições e conselhos vagos. Preserve histórico das decisões; retire apenas instrução ativa obsoleta.
4. **Barreiras:** proponha retirar par AP já coberto por verificação confiável, após conferir negativo e controle. Não remova revisão interpretativa só porque existe contagem ou verificador de links.
5. **Referências:** confira rotas de AGENTS, ponteiros e INDEX. Todo arquivo de contexto deve ter rota, salvo ADRs individuais conforme o índice. Preserve fontes, fichas e registros que sustentam a versão; cortar contexto não autoriza apagar evidência.

### Segurança

Apresente relatório e diff de remoção para decisão humana antes de apagar regras/arquivos. Nunca limpe globalmente a árvore; preserve mudanças locais.

```markdown
## [PODA] <escopo>
| Alvo | Tamanho/teto ou problema | Evidência | Ação proposta |
| :--- | :--- | :--- | :--- |
| Tier 0 | <tokens / 1.000 ou 2.500> | <medição> | <ação> |
| Estado | <tokens / 1.500> | <medição> | <ação> |
| Guias/skills | <tokens / 1.200 cada> | <medição> | <ação> |
| Rotas/órfãos | <ocorrências> | <caminhos> | <corrigir/indexar> |
### Remoções propostas
- <arquivo:seção — obsoleto por ADR, duplicado ou mecanizado; prova>
### Evidências a preservar
- <fontes/fichas/pareceres necessários à obra>
### Decisão necessária
- <diff e impacto para aprovação antes da remoção>
```
