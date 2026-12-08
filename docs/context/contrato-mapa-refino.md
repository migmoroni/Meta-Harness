# Contrato do inventário de refino

Contrato fixado antes dos testes da fase 1. Referência: `6317a0945e14cdd43e5343024f662efef2fec0f2`. O registro serve à auditoria; não instala arquivos.

## Estrutura

- `versao`: `1` (histórico) ou `2` (rodadas); `baseline`: hash acima; `faseConcluida`: inteiro de 0 a 5, referente à reconstrução inicial.
- `componentes[]`: `id` único; `origem` com `commit` completo e `caminho`, ou `null` para criação; `atuais[]` e `planejados[]` de destinos; `faseMovimentacao` de 1 a 5; `tratamento` (`preservar`, `organizar`, `refinar`, `remover`); `ajustes[]` com IDs existentes.
- Destino: `caminho` relativo ao repositório; `papel` (`guia`, `molde`, `verificador`, `historico`); `cliente` opcional, relativo à raiz do cliente. Variáveis de preenchimento são descritas no guia, não interpoladas automaticamente. O destino histórico pode ser o caminho recuperável no commit de origem.
- `ajustes[]`: `id`, `trechoOrigem`, `problema`, `evidencia`, `mudancaMinima`, `justificativa`, `arquivos[]`, `fase` (ex.: `4.1`), `casoValido`, `casoInvalido` (texto ou `null` com inaplicabilidade explicada em `revisao`), `comando`, `revisao`, `estado` (`previsto`, `em_execucao`, `concluido`), `doador` opcional (hash completo).
- Alteração, organização, criação ou remoção exige ajuste associado com todos os campos não vazios. Remoção exige também `justificativaRemocao` no componente, explicando por que deixou de ser necessário. Ausência de origem exige explicar a lacuna. O teste verifica preenchimento, sem julgar motivos por palavras-chave.
- Todos os arquivos de `mh-kit/` da origem e o README raiz estão cobertos uma vez. Os cinco acréscimos de `ffdb287` também recebem tratamento. Caminhos absolutos, vazios, com `..`, barras invertidas ou segmentos vazios são inválidos. Destinos futuros não precisam existir na fase 1.

## Três entradas revisadas antes da implementação

1. **Protocolo preservado:** `mh-kit/protocols/01-descobrir.md` contém Cynefin, alternativas, trade-offs e premissas. Destino operacional `template-base/protocols/01-descobrir.md`, guia no caminho original, cliente `.context/protocols/01-descobrir.md`. Tratamento `organizar`, ajuste de separação. Seu procedimento não será simplificado.
2. **Configuração ativa a condicionar:** `mh-kit/guardrails/boundary-audit-spec.md` contém `CONFIG` com regras executadas de domínio puro/headless. Extrair script para `template-base/guardrails/check-boundaries.mjs`; fase 4 exige política local explícita. Um exemplo de import proibido continua didático; a configuração ativa universal é o problema.
3. **Perfil editorial novo:** origem `null`; guia e molde `tipos/producao-editorial.md`; cliente `.context/guides/producao-editorial.md`. Lacuna demonstrada: o bootstrap admite checklist não-código, mas seu gate exige comando de terminal incondicionalmente. Perfil deve orientar fontes, critérios e revisão sem inventar runner.

Revisão: esses casos distinguem preservação, mudança ativa e criação. Exemplos de linguagens no template de invariantes e presets de ferramentas não são defeitos por si. Nenhuma mudança dos tetos ou da regra de duas falhas foi autorizada pelo inventário.

## Alcance do teste

Na versão 2, `rodadas[]` é obrigatório e não vazio: `id` único, `plano` relativo existente, `revisaoPartida` (hash Git completo), `fases` (inteiro positivo), `faseConcluida` (0 até `fases`) e `estado` (`em_execucao` ou `concluida`). Conclusão exige fase final e todos os ajustes da rodada concluídos. Ajustes novos têm `rodada` existente; sua `fase` é validada contra a quantidade de fases dessa rodada. Ajustes sem `rodada` mantêm a faixa histórica 1–5. O progresso antigo não conclui a rodada atual. O contrato detalhado de dezembro está em `docs/context/direcionamento-por-tipo/contrato-registros.md`.

O teste confere schema, cobertura Git, unicidade, confinamento e existência de justificativas. Casos negativos alteram cópias em memória. Não mede suficiência das explicações nem transforma uma justificativa escrita em aprovação sem revisão.
