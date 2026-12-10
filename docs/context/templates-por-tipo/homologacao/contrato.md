# Contrato — Observação de uso das duas bases

Rodada `TB05-R03`, definida antes das sessões em 2026-12-08 e revisada em 2026-12-10, ainda sem observações, para incluir o dossiê de adoção da Fase 0. Roteiro e molde comuns em `mh-kit/bootstrap/` orientam preparação documental, qualificação por informação, mapa de preenchimento e retomada. Executa o lote 5.1 do plano `docs/plan/templates-por-tipo/`. Duas jornadas pequenas, SIS e EDT; cada uma tem sessão inicial e retomada em sessão nova. Este pacote permanece pendente até haver observação real.

A revisão inclui a Fase 0 de triagem, organização e posicionamento, além da proteção CF01. Pedidos, insumos e critérios permanecem iguais. A rodada `TB05-R02`, sem sessões e sem aprovação operacional, está preservada no commit `521dcc1f279ad917b7054ae34473135c4589866f`; `congelamento.json` registra sua referência e hash em `anterior`, mantendo a cadeia até R01. A verificação documental não substitui estas jornadas. Os cenários pequenos não cobrem a triagem de acervos extensos; os casos de revisão semântica de F0-01 tampouco equivalem a sessões de agentes.

## Entradas e versão

`cenarios.json` fixa pedidos, insumos e critérios. Reutilizam-se os pequenos insumos históricos de SIS e ART, sem copiar seus resultados ou importar sua aprovação. O corpus F01 é sintético; não é pesquisa real. Ferramentas de SIS são decisões desse cliente. EDT não requer runner.

`congelamento.json` fixa, por SHA-256, este contrato, o roteiro, os cenários, todos os insumos e a distribuição corrente (`README.md`, `mh-kit/` e `template-base/`). A versão é o hash da lista ordenada de caminhos e hashes, separados por NUL e newline. Incluir, remover ou alterar arquivo muda a versão. Os testes e as instruções de manutenção do distribuidor não integram o contexto do cliente.

## Registro versão 1

`registro.json` contém rodada, hash do congelamento, estado geral e exatamente duas jornadas:

- `id`, `tipo`, `distribuicaoSha256`, `estado`: `pendente`, `reprovado` ou `aprovado`.
- `sessoes.inicial` e `sessoes.retomada`: inicialmente `null`. Quando realizadas: `id`, `origem` (sessão manual ou subagente autorizado), `historicoRecebido: false`, referências à resposta integral e ao registro do contexto efetivamente disponibilizado. Os quatro IDs são distintos. Contextos e ferramentas de sessão são registrados com suas limitações; trocar de papel na mesma sessão não prova independência.
- `produtos`: versões `inicial` e `retomada`, cada uma com `arquivos` (`destino` local e `evidencia`), mais digest dos destinos/hashes. Preservar os estados de entrada e saída da retomada; arquivos idênticos podem referenciar uma única evidência. A versão inclui núcleo/memórias e produto da tarefa. Nenhuma nova cópia da distribuição por sessão.
- `criterios`: exatamente os IDs fixados para o cenário; cada um com `resultado` (`pendente`, `passou` ou `falhou`), `justificativa` e `evidencias`. Um resultado decidido exige localização e prova.
- `parecer`: estado, revisor e referências ao parecer fundamentado. O Auditor confronta cada critério, o contrato e o produto; esclarece limites da observação. Não aprova qualidade sem leitura.
- `publicacao: "nao_autorizada"`. Aprovação editorial não publica o texto.

Uma referência de evidência contém `caminho` relativo a este pacote, sob `resultados/<ID>/`, e `trecho` literal não vazio que localiza a prova. O inventário geral `evidencias` lista cada arquivo uma vez com SHA-256; todos os arquivos de resultados devem estar registrados, sem omissões ou referências a outras rodadas. Produtos podem citar o arquivo inteiro através do seu caminho, mantendo destino e hash no manifesto da versão.

## Regras de aprovação

1. Congelamento, inventários e hashes conferem com os arquivos reais. O contexto das sessões corresponde ao roteiro; verificação estrutural não comprova isso sozinha.
2. Todos os critérios passaram, existem duas versões do produto e duas sessões distintas por jornada; quatro sessões distintas no total.
3. Parecer do Auditor aprovado com evidência localizada. Na jornada editorial, a retomada realiza a revisão em sessão limpa exigida pelo cliente e encerra a memória.
4. Um registro geral aprovado exige ambas as jornadas aprovadas. O gate obrigatório exige também estado geral aprovado. Uma pendência ou falha impede conclusão.

O teste 17 aceita um registro pendente íntegro no modo comum e o rejeita com `MH_BASES_EXIGIR_OPERACAO=1`. Positivos sintéticos existem somente em diretório temporário no teste do schema: não são inseridos no registro corrente nem contam como jornadas. Negativos cobrem omissão/adulteração de evidência, versão divergente, critério falho, sessão reaproveitada e referência histórica.

## Execução e correção

Não iniciar sessões antes de fixar estes arquivos e observar o gate obrigatório reprovar a pendência. Se houver falha da base, registrar causa e versão, corrigir apenas o componente e repetir o trecho afetado. Mudança na distribuição invalida o congelamento corrente; arquivar a evidência da tentativa antes de estabelecer uma nova rodada. Não atualizar hashes para encobrir uma alteração posterior à observação.

Esta homologação cobre uma evolução pequena de sistema e uma revisão factual curta. Não certifica todos os projetos, gêneros, arquiteturas ou modelos. O parecer deve preservar esse limite.
