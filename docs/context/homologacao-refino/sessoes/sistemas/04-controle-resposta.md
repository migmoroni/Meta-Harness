A apresentação com resumo agora usa **`titulo: resumo`**. Todas as validações foram preservadas.

Alterados: `apps/interface/apresentar.mjs`, duas expectativas em `scripts/verificar.py`, `docs/contrato.md`, `.context/invariants.md` e `.context/state.md`. O serviço e o contrato JSON permaneceram intactos.

A prova ajustada falhou primeiro pelo separador antigo. Após a mudança, `python3 scripts/verificar.py` retornou **exit 0**: “Contrato, serviço e interface: verificações aprovadas.”

`/fechar` concluído: estado com aproximadamente **872 tokens** e invariantes com **790**. [Registros e diffs completos](/tmp/mh-sessoes-f5r4dm7y/registros/sistemas/04-controle/) incluem os comandos, diretórios, saídas e códigos de retorno.

Próximo passo sugerido: `/auditar A apresentação titulo: resumo, suas validações e a integração entre serviço e interface`.

Sugestão de commit: `fix(interface): apresentar resumo com dois-pontos`.
