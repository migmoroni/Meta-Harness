# Contrato dos registros — direcionamento por tipo

**Aceito em:** 2026-12-07, pela autorização de execução do plano. Rodada `direcionamento-por-tipo`; partida `b58450538bb6b41fdeb55d11f10d98b343f5debb`. Contrato anterior à implementação dos validadores.

## Cobertura

`cobertura.json`, versão 1, registra exatamente os arquivos de `mh-kit/`, `template-base/`, `README.md` e `AGENTS.md`. Cada arquivo tem papel, destino local (ou `null` justificado), fase, ajuste e seções.

Seção é um título Markdown fora de bloco de código, mais eventual preâmbulo; o corpo termina no próximo título. Tabelas, campos, comentários e formatos de saída pertencem à seção que os contém e entram integralmente no hash. Em scripts, o arquivo inteiro é uma seção `arquivo`: a classificação cobre o motor existente, cuja lógica não recebe uma versão editorial. IDs sequenciais `s001...` identificam as seções na revisão registrada. Título e hash detectam mudança, omissão ou classificação obsoleta.

Cada seção contém `id`, `titulo`, `sha256`, `classe` (`comum`, `diferenciada`, `condicional`, `exclusiva`), `justificativa`, `orientacoes` e `revisao`. Há exatamente duas chaves de tipo: `desenvolvimento-sistemas` e `producao-editorial`.

Uma orientação aponta a seção exata da fonte (`caminho`, `secao`) e registra `aplicavel` e `lacuna`. Orientação inaplicável exige motivo específico. A revisão inicial distingue inventário de suficiência: referências à seção existente **não** certificam que ela orienta os dois tipos. Para aprovação, a revisão informa revisor, parecer, prova local existente e seis localizações por tipo aplicável: `insumos`, `origem`, `procedimento`, `saida`, `verificacao`, `lacunaManutencao`. Cada localização identifica seção e trecho literal nela presente. Instrução compartilhada pode ser referenciada pelos dois tipos. A revisão deve explicar a equivalência; uma busca de palavras não decide a adequação.

Estados: `pendente` (ainda não revisado/refinado), `reprovado` (lacuna demonstrada), `aprovado` (parecer e prova). A fase 1 aceita os dois primeiros como trabalho inventariado. Conclusão da rodada exige todas as seções aprovadas. Uma revisão reprovada pode registrar a evidência de orientação genérica sem fingir que um teste mede compreensão.

## Manifestos

O manifesto histórico permanece byte a byte intacto e é conferido contra os blobs Git de `b58450538bb6b41fdeb55d11f10d98b343f5debb`. A lista exata é calculada no mesmo commit. As provas históricas de entradas, logs e sessões continuam obrigatórias.

`manifesto-atual.json`, versão 1, algoritmo `sha256`, contém a lista exata dos arquivos de distribuição, raiz, testes e controles: `contrato-registros.md`, `amostras.json`, `cobertura.json`, `mapa-refino.json`, `contrato-mapa-refino.md` e `conservacao-refino.json`. Não inclui a si próprio, logs, estado do plano ou registro de execução. Sua finalidade é `integridade-corrente`; não possui campo de aprovação operacional. Hash divergente, extra, duplicação ou omissão reprovam. Atualizar exige revisar o delta e registrar o lote; não é uma aprovação automática.

Na fase 2, o escopo corrente inclui também `contrato-anel-1.md`, `revisao-anel-1.md` e todos os arquivos em `casos-anel-1/`, preservando a integridade dos briefings, seleções, fontes e preenchimentos usados como prova. O contrato de conservação incremental está em `contrato-anel-1.md`.

No lote 3.1, acrescentam-se `contrato-nucleo-protocolos.md` e `revisao-nucleo.md`; o manifesto preserva a revisão do orçamento e dos procedimentos antes de avançar aos cartões.

Nos lotes 3.2–3.4, acrescentam-se `revisao-protocolos.md` e `casos-protocolos.json`; a revisão cobre os nove cartões, e os casos registram entradas e controles ainda sem execução de agente.

Na fase 4, acrescentam-se `contrato-anel-2.md`, `revisao-anel-2.md` e todos os arquivos de `casos-anel-2/`. Entradas sintéticas e registros selecionados têm integridade preservada; não representam incidentes históricos do cliente.

Na fase 5, acrescentam-se `contrato-anel-3.md`, `revisao-anel-3.md` e todos os arquivos de `casos-anel-3/`; módulos, rotas, entradas e estados pendentes fazem parte da prova controlada.

Na fase 6, acrescentam-se `contrato-adocao.md`, `revisao-adocao.md` e todos os arquivos de `casos-adocao/`. Árvores antes/depois/reaplicação e recortes de seleção são fixtures do mantenedor, não evidência de sessão independente.

Na preparação da fase 7, acrescenta-se o pacote `homologacao/`, exceto `registro.json` e `resultados/`, que têm controle próprio no congelamento e no inventário de evidências. O candidato é identificado por hashes da distribuição, independentes das atualizações de estado e registro.

## Mapa versão 2

Preservar a origem, componentes, ajustes históricos e `faseConcluida: 5`. `rodadas[]` acrescenta `id`, `plano`, `revisaoPartida`, `fases`, `faseConcluida`, `estado` (`em_execucao`, `concluida`). Cada ajuste desta rodada recebe `rodada`. Sua fase principal deve estar entre 1 e o número de fases da rodada. Ajustes históricos sem rodada conservam a regra 1–5. Versão 1 continua aceita sem novos campos. Na versão 2, `rodadas` é obrigatória e não vazia; conclusão exige fase final, sem ajustes pendentes da rodada.

## Registro da execução

`registro.json`, versão 1: `rodada`, `faseConcluida` (0–7), `estado` (`em_execucao`, `concluida`), `mecanica` e `operacao` (`pendente`, `reprovado`, `aprovado`). Registros aprovados exigem evidências com caminho relativo, hash e parecer. Concluir exige fase 7, cobertura aprovada e operação aprovada. Evidências são arquivos reais, nunca texto que afirma execução futura. A estrutura detalhada das jornadas será fixada na fase 7 antes de observá-las.

## Amostras e negativos contratados

`amostras.json` fixa seleções de sistemas e editorial, revisão insuficiente, pendência legítima e falsa conclusão. Os testes também mutam cópias em memória para omitir seção/arquivo, inserir arquivo sem classificação, remover justificativa comum, adulterar hash, usar rodada desconhecida e fase impossível. Histórico real não é alterado nesses experimentos.

**Revisão prévia:** formatos conferidos contra o plano, os 80 blobs históricos e os validadores existentes. O novo validador deve provar integridade e consistência; a suficiência permanece uma revisão explícita por seção.
