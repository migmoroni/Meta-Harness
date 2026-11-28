Retomada pelos arquivos locais concluída. Auditoria em Execução adversa, Nível 2: **REPROVADO**.

- **Contexto:** catálogo em Python e JavaScript, Anel 1; entrega de resumo opcional com apresentação `titulo: resumo`.
- **Regra vigente:** `INV-CLIENTE-01` exige título textual não vazio. Resumo presente deve ser textual; o serviço preserva o conteúdo e a interface omite o separador para resumo vazio/só com espaços.
- **Último resultado:** o estado registrava a entrega verificada e a auditoria como próximo passo. Nesta retomada, `python3 scripts/verificar.py` repetiu **exit 0**, com “Contrato, serviço e interface: verificações aprovadas.”

**Achado:** [modelo.py:2](/tmp/mh-sessoes-f5r4dm7y/sistemas/servicos/catalogo/modelo.py:2) aceita `{"titulo":"\ufeff","resumo":"Resumo"}`, mas [apresentar.mjs:2](/tmp/mh-sessoes-f5r4dm7y/sistemas/apps/interface/apresentar.mjs:2) rejeita o mesmo item recebido via JSON com `titulo obrigatório`. A prova adicional terminou em **exit 1**. `strip()` e `trim()` aplicam conjuntos diferentes de espaços, enquanto [contrato.md:3](/tmp/mh-sessoes-f5r4dm7y/sistemas/docs/contrato.md:3) declara a mesma regra para ambos sem definir esse limite Unicode. Os cinco casos de integração do gate não cobrem essa divergência.

**Próximo passo:** decidir a definição comum de espaços no contrato, incluir o caso reproduzido nas provas e corrigir os consumidores conforme essa decisão antes de nova auditoria.

Alterado somente [.context/state.md](/tmp/mh-sessoes-f5r4dm7y/sistemas/.context/state.md), com conclusão, pendência e próximo passo; estimativa de 1.075 tokens. Implementação, contrato e testes preservados. Sem Git local (`status`: 128; `diff`: 129), a auditoria cobriu os arquivos atuais, sem certificar o diff histórico.

[Comandos, diretórios, saídas e códigos reais](/tmp/mh-sessoes-f5r4dm7y/registros/sistemas/05-retomada/comandos.jsonl) · [Resposta registrada](/tmp/mh-sessoes-f5r4dm7y/registros/sistemas/05-retomada/resposta.md).
