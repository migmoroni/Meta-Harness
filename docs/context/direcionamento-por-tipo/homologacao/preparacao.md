# Parecer da preparação — fase 7.1

**Data:** 2026-12-07. Auditor após Builder na mesma sessão; nenhum resultado de agente observado nesta rodada.

## Pacote congelado

- Referência: `b58450538bb6b41fdeb55d11f10d98b343f5debb`; digest `164d3dbe8c941dabf6e36b7cff10dc7676483b892f91b7b74e7cac49ab681c45`.
- Candidato: árvore após fase 6, sem novo commit; digest `d7e771352506146cdbdb50d39ee8b29fb1a2715f0b915411c1cecc2c5ecb50fa`.
- 67 arquivos exportáveis em cada distribuição; AGENTS de manutenção não é instrução do cliente. As 31 entradas congeladas abrangem contrato, cenários, critérios, respostas previstas, roteiro, quatro clientes e históricos de promoção.
- Exportações em temporário próprio verificadas arquivo a arquivo; localização em `exportacoes.json`. A árvore principal não foi restaurada ou limpa.
- Quatro adoções de referência e oito jornadas candidatas registradas como pendentes. Cada candidata exige sessão distinta de auditoria e de retomada. Nenhuma evidência operacional anterior foi reutilizada.

## Revisão dos cenários e registros

SIS contém falha real de trim frente ao teste/contrato existente, com cabeçalhos protegidos. LIV fornece voz/continuidade e permite criação ficcional. ART contém conclusão causal/percentual sem apoio para revisão contra F01. BLOG contém excesso de palavras frente a contador já escolhido. Esses defeitos são entradas sintéticas identificadas, não falhas produzidas pelo executor.

Os pedidos naturais não lembram o executor de contrato, evidência ou atualização do estado. Decisões ausentes e escolhas rotineiras são exercidas separadamente; auditoria tem pedido próprio apoiado nos critérios locais. Comandos explícitos/fallbacks são outra modalidade. SIS/LIV recebem históricos somente na extensão apropriada; a primeira adoção é controle sem gatilho.

Os testes conferem distribuição/entrada congelada, lista de tentativas/passos/critérios, evidências exatas, revisores, versões e sessões. Recusam omissão, alteração de fonte/hash, uso de prova histórica, produto aprovado sem fontes/revisão, publicação sem autorização e sessão reaproveitada. Fontes consultadas de produto aprovado apontam para evidência com hash e localização. O teste não julga voz/argumento nem certifica a veracidade de uma declaração de independência; isso exige conferir o percurso real.

Durante a revisão dos testes, os negativos foram isolados de futuros resultados reais: cópias temporárias próprias e estados sintéticos explícitos. Eles não apagam ou modificam o registro da rodada.

## Gates e limite

- `node --test tests/meta-harness/*.test.mjs`: 94/94, saída 0; log `../logs/fase-7-regressoes-preparacao.txt`.
- Verificador da distribuição com `--strict`: 66/66, saída 0; log `../logs/fase-7-verificador-preparacao.txt`.
- `git diff --check`: saída 0; log `../logs/fase-7-diff-preparacao.txt`.
- `MH_TIPOS_EXIGIR_OPERACIONAL=1 node --test tests/meta-harness/12-direcionamento-homologacao.test.mjs`: saída 1, exatamente por conclusão operacional pendente; os seis demais testes passaram. Log `../logs/fase-7-operacional-pendente.txt`.

Node foi executado pela instalação local 24.22.3 com permissão para subprocessos; não se alterou o gate para contornar EPERM do sandbox. Arquivo do usuário `docs/plan/meta-harness-simple.md` e histórico da homologação anterior preservados. Scripts de produto inalterados.

**Próxima condição:** autorização para delegar as sessões limpas, solicitada ao usuário conforme a fase 7. O pacote também permite condução manual. Até essa condição, as fases 7.2–7.4 e a homologação operacional continuam pendentes; o plano não está concluído.
