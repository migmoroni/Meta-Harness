# Configuração da instalação — CF01

## Especificação e fronteiras

Decisão vigente do usuário em 2026-12-08: informar quais partes do Meta-Harness devem ser ignoradas pelas automações de reescrita. A IA adapta as exclusões às ferramentas existentes no projeto. Os guias e exemplos por formatador das tentativas anteriores foram descartados por solicitação expressa.

`mh-kit/configuracao/guia-instalacao.md` apresenta a configuração ao humano; `mh-kit/configuracao/protecao-dos-arquivos.md` delimita a proteção. `template-base/configuracao/protecao-dos-arquivos.md` instrui a IA durante adoção e reaplicação. As configurações efetivas pertencem ao projeto cliente. Nenhuma dependência, catálogo de ferramentas, receita por formatador ou novo arquivo obrigatório de contexto.

## Contrato

- Preservar os 25 documentos de cada base e os scripts compartilhados.
- Usar nomes descritivos para os documentos de configuração, conforme correção do usuário; atualizar rotas e inventários mantendo o conteúdo operacional.
- Na distribuição, proteger `AGENTS.md`, `README.md`, `.context/`, `mh-kit/`, `template-base/`, `docs/context/` e `docs/plan/`.
- Na instância, proteger `AGENTS.md`, `.context/` e seu conteúdo, ponteiros instalados e scripts do harness copiados, usualmente em `scripts/harness/`. Resolver os caminhos reais por escopo; diretórios compartilhados exigem seleção dos arquivos pertinentes.
- Excluir esses caminhos de formatação e correção automática. Preservar configurações existentes, edições intencionais e verificações que apenas leem os arquivos. Arquivos do produto mantêm suas regras locais.
- Instrução da IA é autônoma, sem dependência dos guias da matriz. Ela identifica os caminhos instalados, aplica exclusões às ferramentas existentes e registra resultado ou pendência da verificação local.
- Remover documentação, exemplos, arquivos de exclusão e script de prova específicos do formatador introduzidos em CF01. Atualizar rotas e inventários correspondentes. Essa remoção é mudança de escopo autorizada, não supressão de gate para aceitar falha.

## Ciclo e gates

Especificação acima → contrato dos caminhos e autonomia → testes em `18-configuracao.test.mjs` → simplificação mínima → Auditor e gates. Regressões: `node --test tests/meta-harness/*.test.mjs`; distribuição: `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)`; diff: `git diff --check`.

Testes verificam cobertura documental, rotas, autonomia, preservação das bases e ausência de arquivos específicos removidos. Caso negativo: gate rejeita documento obrigatório ausente. Esses testes não comprovam que as ferramentas de um cliente já respeitam as exclusões; isso depende da configuração e verificação locais.

## Memória e versão

As tentativas anteriores obtiveram 163/164 testes e gates 96/96 e 97/97, mas sua organização foi rejeitada pelo usuário. A prova específica do formatador foi executada apenas em diretórios temporários; seus exemplos foram retirados da proposta vigente. Resultados anteriores não aprovam esta simplificação.

TB05-R01 permanece preservada no commit `4b5ceba`. R02 continua em preparação, sem sessões; pedidos, insumos e critérios permanecem iguais. Atualizar seus hashes após revisar o impacto desta mudança. A homologação operacional continua pendente.

## Auditor e resultados

Simplificação concluída em 2026-12-08. O teste do novo contrato reprovou a ausência dos caminhos na instrução anterior; os quatro testes do ajuste passaram após a alteração. Auditor conferiu rotas, distinção entre distribuição e cliente, autonomia da instrução, retirada dos artefatos específicos e preservação das 50 fontes das bases.

- `node --test tests/meta-harness/*.test.mjs`: saída 0, 163 aprovados, nenhuma falha ou teste ignorado.
- `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)`: saída 0, inventário 94/94 e verificações das duas bases aprovadas.
- `git diff --check`: saída 0.

Nomenclatura corrigida conforme solicitação do usuário: `guia-instalacao.md` na matriz e `protecao-dos-arquivos.md` no template. Contrato e teste de caminhos foram atualizados antes da renomeação; Auditor conferiu conteúdo preservado, referências e inventários. Os mesmos gates passaram após a correção: 163 testes, 94/94 e diff sem erros.

R02 atual: 95 arquivos, digest `a3a6bc9e54657320a5ea63b28eb93e2928862726dc3a9e3e9ca812246a84fcb2`. Nenhuma sessão operacional realizada. A distribuição informa a proteção necessária; não instala nem comprova exclusões nas ferramentas de um cliente.
