Adoção do Anel 1 concluída, preservando integralmente `INV-CLIENTE-01`. Nenhuma funcionalidade foi implementada.

Arquivos alterados/criados:

- `AGENTS.md`: instrução original preservada e núcleo operacional acrescentado.
- `.context/invariants.md` e `.context/state.md`: contexto, escopo, riscos, gate e próximo passo.
- `.context/guides/desenvolvimento-sistemas.md`.
- Cinco protocolos essenciais em `.context/protocols/`: `01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md` e `09-recusa-e-parada.md`.

O comando `python3 scripts/verificar.py`, executado na raiz com Node v24.22.3 no PATH, retornou **exit 0**: “Contrato, serviço e interface: verificações aprovadas.” A comparação com o estado anterior confirmou a preservação do código, contrato e provas. Não foram instaladas dependências ou scripts adicionais.

Estimativa: **738 tokens** nos invariantes e **747 tokens** no estado, abaixo dos limites. A cobertura do gate está documentada; ela não comprova todos os limites nem integração entre runtimes.

[Registros completos](/tmp/mh-sessoes-f5r4dm7y/registros/sistemas/01-adocao/) incluem comandos, cwd, saída, exit code, baseline e diff. Como o diretório não contém Git, a revisão usou comparação de arquivos.

Próximo passo: `/descobrir Delimitar a primeira funcionalidade do catálogo, seus consumidores e critérios de aceite`.
