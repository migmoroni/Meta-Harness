# Estado — Duas bases operacionais por tipo

- **Data:** 2026-12-08.
- **Situação:** fases 1–4 aprovadas; lote 5.1 concluído; lote 5.2 aguarda autorização explícita para quatro sessões independentes.
- **Origem:** `b58450538bb6b41fdeb55d11f10d98b343f5debb`; método `6317a0945e14cdd43e5343024f662efef2fec0f2`.
- **Distribuição:** 25 documentos completos em cada base, catálogo e dois scripts compartilhados. Configuração transversal CF01 delimita os caminhos protegidos e instrui a IA a aplicar exclusões nas ferramentas existentes; procedimentos das bases preservados. Matriz com rotas atualizadas; documentos mistos retirados após preservação.
- **Decisão:** [ADR-001](adr/ADR-001-bases-completas.md), aceita pelo pedido de execução.
- **Registros:** `docs/context/templates-por-tipo/recuperacao.md`, `recuperacao.json`, `contrato-recuperacao.md`, `homologacao/` e mapa de refino TB01–TB05.

## Fases e evidências

| Fase | Estado | Prova |
| :--- | :--- | :--- |
| 1 — Referências e contratos | Concluída | 97 testes; snapshot único de 68 arquivos; histórico isolado e manifesto corrente mantido |
| 2 — Desenvolvimento de sistemas | Concluída | 25 documentos; 120 testes; núcleo 2.171, turnos 1.148, maior cartão 1.198 tokens |
| 3 — Produção editorial | Concluída | 25 documentos; 142 testes; núcleo 1.971, turnos 1.167, invariantes 948 tokens; três amostras controladas |
| 4 — Adoção e distribuição | Concluída | 147 testes; verificador estrito 91/91; negativos de arquivo, rota e script; diff sem erros |
| 5 — Validação e handoff | Preparação concluída; operação pendente | Duas jornadas congeladas, dez testes do contrato; gate operacional rejeita pendência |

Todos os ciclos de cartões e módulos tiveram contrato/teste anterior à escrita e gate posterior. Revisão como Auditor comparou procedimentos ao commit, limites, formulários e suficiência editorial; detalhes na recuperação. Nenhum teste foi ignorado, nenhum teto ampliado e os scripts copiáveis permanecem iguais ao commit.

## Próximo passo

Obter resposta à autorização de quatro sessões já solicitada, conforme seção 6 do plano. Se autorizadas, seguir `docs/context/templates-por-tipo/homologacao/roteiro.md`: inicial SIS, inicial EDT e retomada limpa de cada cliente. Subagentes usam `fork_turns: none`; sessões manuais são alternativa. Não reaproveitar sessões históricas, não fornecer o histórico do Builder e não inserir positivos sintéticos no registro real.

Rodada `TB05-R02`, distribuição `a3a6bc9e54657320a5ea63b28eb93e2928862726dc3a9e3e9ca812246a84fcb2`: 95 arquivos, três documentos de avaliação e nove insumos congelados. Sistemas corrige utilitário existente; editorial revisa discussão factual com fonte sintética fornecida. Pedidos, insumos e critérios permanecem iguais. A rodada R01 sem sessões está preservada no commit `4b5ceba`, referenciada no novo congelamento. Mudança da distribuição invalida a versão avaliada até revisão do impacto.

O pedido de execução autorizou implementar o plano; sua seção 6 reserva autorização separada para delegação. Nenhum subagente foi iniciado nesta execução. A fase 5 permanece aberta até observação, parecer e gate operacional aprovados.

## Gates comuns

Em 2026-12-08, CF01 simplificado conforme decisão do usuário: escopo dos arquivos a ignorar e instrução autônoma para a IA; receitas, exemplos e prova por formatador retirados. 163 testes aprovados (saída 0), verificador estrito 94/94 e diff sem erros. Os gates verificam documentação e integridade; a proteção efetiva depende das configurações e verificações locais do cliente. Contrato, ciclo e evidências em [configuracao-instalacao.md](../../context/templates-por-tipo/configuracao-instalacao.md). CF01 não encerra a fase 5 nem aprova operação por agentes.

Nomenclatura CF01 conferida nos gates acima: `mh-kit/configuracao/guia-instalacao.md` e `template-base/configuracao/protecao-dos-arquivos.md`, com referências e inventários atualizados.

### Resultados anteriores

Em 2026-12-07, saídas `0`:

- `node --test tests/meta-harness/*.test.mjs`: 158 aprovados, zero falhas/ignorados.
- `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)`: 91/91, duas bases, onze comandos/nove protocolos cada, scripts e self-test aprovados.
- `git diff --check`: aprovado.

Lote 5.1: `node --test tests/meta-harness/17-bases-operacao.test.mjs` retorna `0` (dez testes). O mesmo comando com `MH_BASES_EXIGIR_OPERACAO=1` retorna `1` exclusivamente pela operação pendente (nove controles aprovados). Essa reprovação é o resultado esperado da preparação e impede declarar o plano concluído.

Revisão final corrigiu o fallback de sistemas para distinguir os cartões essenciais dos opcionais. Teste 16 reproduziu o defeito antes da correção; 14+16 passaram depois. Núcleo atual: 2.169 tokens, dentro do teto original de 2.200.

Node local: `/home/miguel/.local/share/mise/installs/node/24.22.3/bin/node`. Subprocessos Node/Git exigem execução autorizada fora da restrição do sandbox; validadores preservados.

## Limites e preservação

Testes e amostras não provam comportamento em sessão limpa. Homologação nova permanece pendente. A rodada anterior de blocos mistos mantém suas provas históricas e operação não realizada; não transfere aprovação às novas bases. Protocolo do usuário `docs/plan/meta-harness-simple.md` preservado. O usuário autorizou commits separados de planos, evidências históricas, implementação e preparação da homologação; a distribuição é candidata ao piloto real.

Ao versionar os arquivos históricos antes não rastreados, `git diff --cached --check` apontou espaços finais e linhas vazias em amostras/logs. Esses bytes foram preservados por integridade das evidências; a ressalva consta no commit histórico. A verificação do conteúdo ativo preparado para o commit de implementação retornou 0; sua cópia isolada passou em 148 testes e no verificador estrito 91/91. O pacote final acrescenta os dez testes da preparação operacional.
