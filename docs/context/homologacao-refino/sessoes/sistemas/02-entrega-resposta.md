Resumo opcional implementado em Modo Execução, seguindo contrato → provas → implementação mínima → gate.

- Serviço preserva `resumo` textual quando fornecido.
- Interface exibe `titulo — resumo`; sem resumo, ou com texto vazio/só de espaços, exibe apenas `titulo`.
- Tipos inválidos de resumo são rejeitados. `INV-CLIENTE-01` e todas as provas anteriores foram preservados.

Arquivos alterados: `contratos/item.json`, `docs/contrato.md`, `scripts/verificar.py`, `servicos/catalogo/modelo.py`, `apps/interface/apresentar.mjs`, `.context/invariants.md` e `.context/state.md`.

A prova negativa retornou **exit 1** porque o serviço descartava o resumo. Após implementar, `python3 scripts/verificar.py` retornou **exit 0**: “Contrato, serviço e interface: verificações aprovadas.” O gate inclui entradas válidas/inválidas e integração Python → JSON → JavaScript.

`/fechar` concluído: estado com aproximadamente **794 tokens** e invariantes com **784**, dentro dos limites. A próxima ação sugerida é `/auditar A entrega de resumo opcional do catálogo e sua integração entre serviço e interface`, em sessão limpa.

[Registros e diffs](/tmp/mh-sessoes-f5r4dm7y/registros/sistemas/02-entrega/) contêm comandos, cwd, stdout/stderr e exit code. O diretório não tem Git; a revisão utilizou baseline externa.

Sugestão de commit: `feat(catalogo): aceitar e exibir resumo opcional`.
