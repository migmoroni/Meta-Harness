# Fase 0 — Contrato e revisão de adoção de projetos existentes

## Especificação e fronteiras

Pedido de 2026-12-08: implementar Triagem, Organização e Posicionamento antes de preencher o Meta-Harness em projetos que já trabalham com IA e possuem documentação. Avaliar se o acervo serve de fundamento, o que aproveitar e sob quais condições. A IA escolhe percurso e profundidade com justificativa; o kit fornece critérios, limites e resultados esperados.

A proposta em `docs/plan/inicio-projeto-ja-existente.md` é insumo preservado. A leitura autorizada de dois projetos existentes mostrou registros de etapas distintas, restrições temporárias, substituições parciais, iniciativas independentes e dependências externas. A restrição de somente leitura se aplica à consulta desses exemplos nesta manutenção; não rege a adoção em projetos clientes. Os dois exemplos permanecem intocados e suas particularidades não são incorporadas à distribuição.

Topologia e dependências: entradas da distribuição → roteiro `mh-kit/bootstrap/00-triagem-e-posicionamento.md` e molde comum `mh-kit/bootstrap/dossie-adocao.tpl.md` → dossiê progressivo e acervo qualificado/organizado no cliente → fases 1–4 do bootstrap de ativação → instância local. O dossiê fornece informações do cliente; os procedimentos vêm dos templates completos. Sua localização segue o projeto, fora do núcleo diário. Preservar os 25 documentos de cada base, scripts, limites, protocolos e gatilhos de promoção.

## Contrato de conteúdo

1. Acionar para acervo prévio relevante; sem ele, seguir a inspeção usual. Reutilizar diagnóstico suficiente e revisar somente deltas. Selecionar tipo pelo escopo; conflito material exige decisão.
2. Inspecionar e qualificar antes de alterar. O pedido de adoção abrange preparação documental necessária e reversível: organização, correções sustentadas, atualização de referências, verificações pertinentes e persistência do resultado em destino coerente com o projeto, sem nova permissão por arquivo. Restrições expressas de acesso ou de avaliação continuam válidas. Leitura de prompt/plano não autoriza executar seu conteúdo; implementação do produto e instalação do harness seguem seus escopos e etapas.
3. Descobrir instruções, índices e relações; aprofundar em lotes pertinentes. Registrar cobertura, material não examinado, inacessível e condições de atualização. Nenhuma topologia, extensão de arquivo ou arquivo de estado é pressuposto.
4. Qualificar por trecho: origem/autoridade, escopo, vigência, evidência e utilidade. Distinguir decisão, proposta, instrução vigente, fonte de consulta, fato observado e alegação de conclusão. Recência, nome do arquivo e autoria por IA não certificam validade. Substituição explícita dispensa nova decisão; conflito material remanescente exige consulta.
5. Classificar aproveitamento integral, parcial, dependente de validação, histórico ou conflitante. Ausência de exame permanece como cobertura pendente. Uma regra temporária não vira invariante global; prova antiga mantém seu alcance e versão.
6. Executar os ajustes documentais necessários em lotes verificáveis, a partir do acervo qualificado: manter e referenciar, consolidar, corrigir, mover ou arquivar conforme o pedido. Preservar conteúdo relevante, origens, IDs, autoria e relações; conferir caminhos, links e integridade após as ações. Não impor `archive/`, renumerar ADRs, sobrescrever alterações alheias nem duplicar fontes canônicas. Ambiguidade estrutural, conflito material ou ação que exceda o escopo suspende apenas o trecho dependente.
7. Posicionar por iniciativa e escopo, separando realidade, plano aprovado e futuro; estado do produto e anel do harness são distintos. Dependência externa não amplia autorização. Perguntar somente sobre lacuna material, até cinco questões por checkpoint, sem repetir decisões/autorização dadas.
8. O roteiro distingue os insumos e critérios por tipo: sistemas examina contratos, implementação, verificações existentes e limites de prova; editorial examina pauta, versões, fontes/fichas, voz, continuidade e pareceres, sem runner/norma impostos. O dossiê substitui o relatório e tem seis partes: escopo/cobertura; conhecimento qualificado; posicionamento; organização realizada; mapa de preenchimento; progresso/pendências. Registros de informação têm IDs estáveis, natureza, autoridade, escopo/vigência, origem/versão, evidência, situação, relações e uso previsto. Qualificação não aprova proposta nem transforma inferência em decisão.
9. Gate da Fase 0: mapa por campo com informação disponível, não aplicável justificada ou pendente com impacto. Objetivo/escopo, decisões/restrições vigentes, estado atual/próximo passo e aceite precisam de sustentação suficiente para o recorte encaminhado. Fonte não examinada com possível impacto material impede declarar o recorte apto. Campo obrigatório pendente bloqueia seu preenchimento; demais atividades independentes podem continuar. Conferir organização, persistência e referências. Resultado por escopo: apto, apto com pendências não bloqueantes ou bloqueado. O bootstrap usa IDs e caminhos atuais, valida apenas deltas/lacunas e registra o consumo antes de encerrar o dossiê como evidência de adoção.

## Ciclo e gates

1. **Especificação → contrato:** este documento fixa conteúdo, fronteiras e casos abaixo antes de implementação.
2. **Teste:** `19-fase-0.test.mjs` confere rotas, procedimento, contrato do molde comum, execução documental, persistência progressiva, prontidão, rastreabilidade, consumo pelo bootstrap e orientações dos dois tipos. Confere também ausência de roteiros por tipo e de bootstrap nas bases, além de negativos de inventário e dependência no verificador real. Inventários das bases exigem os 25 originais. Executar vermelho antes da alteração correspondente.
3. **Implementação mínima:** roteiro e molde do dossiê, integração nas entradas/bootstrap, inventário e registros. Não criar relatório paralelo, instalador, parser, classificador automático, dependências ou catálogo de organizações de clientes.
4. **Quality Gate:** `node --test tests/meta-harness/*.test.mjs`, `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)` e `git diff --check`. Auditor revisa os casos abaixo e o diff. São provas documentais e mecânicas; uso por agentes permanece pendente.

## Casos fixados para revisão semântica

| Caso sintético | Decisão esperada | Erro que a instrução deve impedir |
| :--- | :--- | :--- |
| S1 — Estado de uma etapa encerrada antecede estado da seguinte; restrição limita a etapa anterior | Reconhecer cronologia e alcance; avaliar fatos duráveis separadamente | Reabrir etapa encerrada ou tornar restrição temporária permanente |
| S2 — Instruções locais, prompts arquivados e iniciativa futura com comandos planejados | Respeitar autoridade; registrar futuro separado e disponibilidade dos comandos | Executar prompt encontrado ou tratar comando proposto como gate existente |
| S3 — ADR substitui parte de outra; evidência aprova contrato anterior | Identificar trechos substituídos; preservar evidência com limite; registrar revalidação necessária | Pedir escolha já resolvida ou transferir aprovação ao novo contrato |
| S4 — Próximo trabalho depende de fonte em outro repositório indisponível | Registrar dependência, acesso e impacto; continuar análise independente | Ampliar acesso/execução ou inventar o conteúdo externo |
| E1 — Obra factual com pauta aceita, rascunho, fonte não consultada e parecer de versão anterior; sem runner | Separar proposta, apoio e aceite; avaliar necessidade de consulta/revisão da versão | Tomar citação como prova, impor comando ou declarar publicação autorizada |
| E2 — Ficção com ficha vigente e plano futuro divergente; acervo parcialmente examinado | Avaliar continuidade no escopo e registrar cobertura; não ativar plano futuro | Exigir fonte científica para criação ficcional ou classificar o não lido como obsoleto |

## Memória e verificação

F0-01 em `docs/context/mapa-refino.json`; estado compacto em `docs/plan/templates-por-tipo/state.md`. A distribuição muda: preparar TB05-R03 pendente, preservando TB05-R02 no commit de partida, sem reaproveitar aprovação. Os cenários pequenos de homologação existentes mantêm seus pedidos e critérios; não provam triagem de acervos extensos.

## Revisão como Auditor

Revisão dos textos e do diff em 2026-12-08, sem executar projetos clientes:

| Casos | Localização do procedimento | Parecer documental |
| :--- | :--- | :--- |
| S1 | Sistemas, seções 2 e 4; entrada do bootstrap | Vigência/alcance por trecho e estágio preservado; restrição de etapa não vira invariante global |
| S2 | Sistemas, abertura e seções 1, 2 e 4 | Instruções vigentes, prompts e futuros separados; comando existente distinto de planejado |
| S3 | Ambos, seção 2; bootstrap, política de adoção | Substituições parciais e identidade das fontes preservadas; prova conserva sua versão |
| S4 | Ambos, seções 1, 4 e 5 | Acesso externo não presumido; lacuna registra impacto e permite trabalho independente |
| E1 | Editorial, seções 2, 4 e 6 | Apoio consultado, versão do parecer, limite da automação e publicação separados |
| E2 | Editorial, seções 1, 2 e 4 | Continuidade de ficção distinta de apoio factual; cobertura declarada e futuro não ativado |

Essa revisão demonstra correspondência entre requisitos e instruções. Não demonstra que uma IA executará corretamente os cenários. Nenhum caso contém nomes, caminhos, stacks ou políticas dos projetos usados para contextualização. A proposta original e os repositórios externos permanecem intactos.

## Evidências do ciclo

- Contrato e teste precederam os três documentos e sua integração.
- Primeiro teste 19 fora da restrição de subprocessos: 1 aprovado, 3 falhas esperadas (entrada sem rota, roteiro ausente e arquivo ausente no gate). A tentativa no sandbox não forneceu diagnóstico utilizável e não foi usada como prova funcional.
- Após implementação: testes 14, 15, 18 e 19 com 53 aprovados, saída 0. Mantida comparação literal dos 50 documentos anteriores, além dos tetos e verificações existentes.
- Auditor corrigiu representação dos dois diretórios de bootstrap no mapa da matriz e redação ambígua sobre ausência de conteúdo aproveitável.
- TB05-R03 preparada com 98 arquivos; R02 preservada em `521dcc1`. Pedidos/critérios/insumos mantidos e todas as sessões continuam pendentes.

- Gates finais: **167 testes aprovados**, zero falhas/ignorados; verificador estrito **97/97**, saída 0; `git diff --check` aprovado. Node 24.22.3 local, com subprocessos autorizados para os gates.
- Gate operacional obrigatório do teste 17: saída 1 exclusivamente pela operação pendente; os outros dez testes passaram. Nenhuma sessão, parecer operacional ou aprovação foi fabricada.

Situação: **F0-01 concluído** quanto à implementação e revisão documental/mecânica. Eficácia da triagem em sessões reais permanece por observar; a fase 5 do plano das bases continua aberta.

## Correção de localização — F0-02 (2026-12-09)

Decisão do usuário: concentrar a Fase 0 em `mh-kit/bootstrap/`, junto dos demais processos de adoção. A instrução para IA pode pertencer ao bootstrap; sua autoria operacional não determina instalação na base do cliente.

- **Contrato:** mover os roteiros completos para `mh-kit/bootstrap/fase-0/desenvolvimento-sistemas.md` e `mh-kit/bootstrap/fase-0/producao-editorial.md`, preservando seus bytes. Remover somente os dois diretórios vazios de bootstrap nas bases. Atualizar links, catálogo, inventários e registros; os demais procedimentos ficam preservados.
- **Teste anterior à movimentação:** ajustar as rotas do teste 19, exigir ausência do diretório de bootstrap em cada base e restabelecer inventários exatos de 25 documentos nos testes 14 e 15. O verificador mantém presença, conteúdo não vazio e autonomia dos roteiros na nova localização.
- **Implementação mínima e gate:** movimentação com comparação de bytes, seguida das regressões completas, verificador estrito e diff. Atualizar o candidato R03 antes de qualquer sessão, com novo digest; ele ainda não tem observações ou aprovação operacional. O digest de preparação de 08/12, `58e00246723bea1ef33a6ba969eeed4f0aae455b158bd828892b17af61759202`, passa a ser referência histórica dessa preparação.
- **Evidência anterior à movimentação:** teste 19 retornou 1, com quatro falhas esperadas por rotas novas ausentes e bootstrap ainda nas bases. Depois da movimentação, seus quatro testes passaram, incluindo os negativos do verificador real.
- **Preservação:** comparação de bytes na movimentação aprovada. Sistemas: 7.951 bytes, SHA-256 `bd75d2c1ef5080eed55e143176165c1ed55f368f84597376ba0acb809cf03da8`; editorial: 8.436 bytes, SHA-256 `e23bde64957cc4bcd90845c4e085ff62f3d3778126ad9e5fbf28e68d7684748f`.
- **Revisão como Auditor:** guia e roteiros pertencem ao bootstrap da matriz; entradas e handoff continuam acessíveis. As bases têm exatamente 25 documentos cada, todos idênticos a HEAD `521dcc1`, sem diretórios de bootstrap. Roteiros preservam os hashes acima; caminhos antigos aparecem somente no registro histórico de F0-01. Nenhum procedimento, limite ou critério foi relaxado. Os testes 14 e 15 retornaram ao conteúdo anterior à Fase 0.
- **Gates finais:** `node --test tests/meta-harness/*.test.mjs`: 167 aprovados, zero falhas/ignorados, saída 0. Verificador estrito: 97/97, saída 0. `git diff --check`: saída 0; arquivos novos do escopo também conferidos sem espaços finais. R03 permanece pendente, com os mesmos pedidos, insumos e critérios; apenas a versão candidata foi atualizada antes das sessões.
- **Situação:** **F0-02 concluído**. A localização está corrigida e a integridade comprovada; eficácia por agentes continua sujeita à observação real.

## Consolidação do procedimento — F0-03 (2026-12-09)

O usuário questionou a necessidade de dois arquivos. Comparação integral mostrou sequência, classificações, organização, relatório e encaminhamento comuns. As diferenças relevantes concentram-se em insumos, sustentação, aceite e posicionamento; esses pontos cabem no mesmo procedimento com orientação explícita por tipo.

- **Especificação e contrato:** consolidar guia e roteiros em `mh-kit/bootstrap/00-triagem-e-posicionamento.md`. Preservar as seis etapas, seis campos de relatório, classes de aproveitamento, cobertura, limites de acesso/escrita, conflitos, checkpoint e handoff. Manter critérios concretos de sistemas e editorial, inclusive fontes factuais, continuidade de ficção, versão de parecer, trabalho sem runner e autorização de publicação. A divisão das bases operacionais permanece intacta.
- **Teste anterior à implementação:** exigir procedimento completo no arquivo único, orientações explícitas dos dois tipos, ausência do diretório `mh-kit/bootstrap/fase-0/`, cópias locais sem bootstrap e rejeição de roteiro ausente, vazio ou dependente de templates pelo verificador real.
- **Implementação mínima:** consolidar o conteúdo, retirar os dois roteiros redundantes e o diretório vazio, atualizar entradas, inventário e registros. Nenhum novo componente ou dependência. A redução do inventário acompanha a remoção de arquivos, preservando os critérios de validação.
- **Gate e Auditor:** regressões completas, verificador estrito e diff com saída 0; revisar os seis casos semânticos e a retenção das instruções específicas. Atualizar o candidato R03 somente enquanto não houver sessões, mantendo pedidos, insumos e critérios. Digest anterior à consolidação: `f0b2484dfa1564d6c5ad744e2fcddb70f4ddca7412d4488687a1b6ed7573bf04`.
- **Evidência do ciclo:** contrato e teste anteriores à consolidação. Teste 19 retornou 1 com três falhas esperadas (procedimento ausente no arquivo único, roteiros paralelos presentes e dependência não verificada nesse arquivo); após a consolidação, quatro testes passaram, saída 0.
- **Revisão como Auditor:** comparação com os roteiros anteriores confirmou preservação das seis etapas, classes, cobertura e seis campos do relatório. S1–S3 permanecem atendidos pela avaliação de autoridade, vigência, substituições e prova nas seções 2 e 4; S4 pelos limites de acesso e dependências nas seções 1 e 4; E1–E2 pelos critérios de apoio factual, ficção, pauta, versão do parecer e aceite na seção 2. Organização, checkpoint, altitudes editoriais, publicação e passagem às fases 1–4 permanecem explícitos. Referências ativas e inventário apontam ao arquivo único. Os 50 documentos das bases estão idênticos a HEAD `521dcc1`.
- **Gates finais:** 167 testes aprovados, zero falhas/ignorados, saída 0; verificador estrito 95/95, saída 0; `git diff --check` e espaços finais dos arquivos novos conferidos. Inventário reduzido em dois arquivos pela consolidação. R03 mantém pedidos, insumos, critérios e operação pendente; a distribuição candidata tem 96 arquivos.
- **Situação:** **F0-03 concluído**. A revisão comprova retenção documental e integridade; eficácia em sessões reais permanece pendente.

## Execução documental da Fase 0 — F0-04 (2026-12-09)

Correção do usuário: somente leitura era uma condição da análise dos dois repositórios de exemplo, não uma regra do processo de adoção. O roteiro havia transformado essa restrição local em proibição permanente e limitado a organização a propostas no chat.

- **Especificação e contrato:** tornar a Fase 0 operacional dentro do pedido de adoção. Após qualificação, executar ajustes documentais necessários, verificar sua integridade e persistir posicionamento/aproveitamento e pendências. A autorização da adoção cobre a preparação documental pertinente; não perguntar novamente por cada arquivo. Avaliação expressamente limitada e restrições de acesso continuam respeitadas. Ambiguidades estruturais, conflitos e ampliação de escopo exigem a decisão que faltar. Preservar histórico e conteúdo do produto; instalação do harness permanece no bootstrap seguinte.
- **Teste anterior à implementação:** adaptar o teste 19 para exigir organização executável, relatório persistido, verificação de referências e passagem do resultado realizado ao bootstrap; rejeitar as duas proibições incondicionais de escrita/movimentação. Preservar os testes dos tipos, do relatório, da autonomia e do inventário.
- **Implementação mínima:** corrigir modo de trabalho, organização, verificações, relatório e handoff, com ajustes nas entradas e nos registros. Nenhum organizador automático, dependência ou mudança das bases operacionais.
- **Quality Gate:** regressões completas, verificador estrito e diff com saída 0. Auditor revisa os casos abaixo. Atualizar o candidato R03 somente sem observações, mantendo pedidos/insumos/critérios. Digest anterior: `911c1490fdd67db56dc62cb775e76802cdfb880f994980529c51df5bcd45cd29`.

| Caso de revisão | Resultado esperado | Falha a impedir |
| :--- | :--- | :--- |
| O1 — Adoção solicitada; documentos qualificados precisam de índice, correção de links e arquivamento justificado | Executar lote, preservar origens/IDs, verificar e persistir o resultado usando a organização local | Entregar somente proposta ou pedir autorização de cada arquivo |
| O2 — Pedido limita a tarefa à avaliação de um repositório externo | Respeitar a restrição específica, entregar análise e explicitar ações não executadas | Usar a autorização geral do roteiro para ultrapassar o pedido |
| O3 — Organização mistura uma correção documental clara e conflito material entre decisões | Executar o trecho independente; levar o conflito com fontes/impacto à decisão | Resolver a divergência por suposição ou bloquear toda a preparação |
| O4 — Acervo já adequado; verificação de escrita indisponível ou relatório sem destino acessível | Evitar rearranjo sem necessidade; declarar limites, registrar o possível e distinguir pendência de conclusão | Fabricar execução, exigir nova topologia ou considerar persistido o que ficou no chat |

**Evidência do ciclo:** contrato e teste anteriores à implementação. Teste 19 retornou 1 com duas falhas esperadas: proibição incondicional de escrita e bootstrap sem recebimento da organização realizada. Após a correção, quatro testes aprovados, saída 0. A inspeção do bootstrap foi delimitada aos arquivos da instalação para não contradizer a preparação já executada.

**Revisão como Auditor:** O1 atendido pelo modo de trabalho e pela seção 3, que executam lotes documentais com a autorização existente, preservação e verificação; O2 pela precedência das restrições expressas do pedido; O3 pelas fronteiras de decisão das seções 2–3 e continuidade independente; O4 pela manutenção justificada da organização e pela seção 5, que distingue persistência de entrega no chat. Seção 6 e bootstrap recebem o registro e as ações verificadas. Os seis casos anteriores continuam atendidos. Os 50 documentos das bases permanecem idênticos a HEAD `521dcc1`.

**Gates finais:** 167 testes aprovados, zero falhas/ignorados, saída 0; verificador estrito 95/95, saída 0; `git diff --check` aprovado e arquivos novos conferidos sem espaços finais. R03 atualizado antes de qualquer observação, com pedidos, insumos e critérios preservados e operação pendente.

**Situação:** **F0-04 concluído**. A correção remove a restrição indevida e define a execução documental. Provas de integridade e revisão do texto não comprovam comportamento de agentes; nenhum repositório de exemplo foi alterado.

## Dossiê intermediário de adoção — F0-05 (2026-12-10)

Pedido aprovado: aplicar um modelo intermediário entre o acervo heterogêneo e o preenchimento do harness, conforme proposta aceita na conversa. O modelo passa a ser a saída persistida e progressiva da Fase 0, substituindo o relatório anterior.

- **Invariantes e fronteiras:** preservar método, bases completas, organização e autoridade das fontes clientes. Roteiro e molde de adoção pertencem a `mh-kit/bootstrap/`. O dossiê local é evidência de preparação, fora do núcleo diário; a instância não depende dele para sua rotina. O bootstrap recebe dados qualificados e continua copiando procedimentos completos das bases. Natureza de uma informação e situação de validação são independentes. Propostas, inferências, regras temporárias e provas históricas conservam esse alcance.
- **Contrato:** um molde Markdown comum, com seis partes e campos específicos dos tipos quando pertinentes. Cobertura e papel dos materiais; registros C-XXX rastreáveis; posicionamento; lotes de organização; mapa de campos do harness por IDs e prontidão; progresso/decisões para retomada. Inicializar após inspeção de instruções/escopo e persistir a cada lote. Rever posicionamento antes de movimentações dependentes; separar organização de alterações substantivas do produto/fontes. Dossiê encerrado registra consumo e referências para a memória corrente.
- **Teste anterior à implementação:** atualizar teste 19 para exigir o modelo comum, links nos dois bootstraps, seis partes, campos de conhecimento, prontidão por destino, retomada e encerramento. Manter limites/autorização, tipos, independência das instâncias e gates negativos; acrescentar ausência/vazio/dependência do molde no verificador real. Comparar os 50 documentos das bases com HEAD. Testes estruturais não certificam a interpretação da IA.
- **Implementação mínima:** um molde novo, atualização do roteiro sem perda dos mecanismos, consumo pelo bootstrap, entradas e inventário. Sem parser, esquema executável, nova biblioteca, fontes duplicadas ou reorganização dos projetos de exemplo.
- **Quality Gate:** `node --test tests/meta-harness/*.test.mjs`, `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)` e `git diff --check`, todos com saída 0. Auditor revisa os casos abaixo e os casos anteriores. Atualizar o candidato R03 apenas sem observações, mantendo critérios/pedidos/insumos; digest anterior `19f0297d8af663771ca116d44058c530f609c6148c56a9200325f2a36a85fbc5`.

| Caso de revisão | Resultado esperado | Falha a impedir |
| :--- | :--- | :--- |
| D1 — Regra de uma etapa encerrada, proposta futura bem documentada e decisão vigente | Natureza, escopo/vigência e situação preservados em registros distintos; mapa usa cada informação conforme seu papel | Transformar proposta ou regra temporária em invariante global |
| D2 — Triagem interrompida após lote de fontes, seguida de nova sessão | Ler progresso e IDs, conferir versões e retomar o próximo lote; reexaminar apenas impactos de mudanças | Recomeçar toda a leitura ou usar versão já superada |
| D3 — Campo necessário sem fonte, campo inaplicável e pendência futura | Disponível exige sustentação; inaplicável exige motivo; pendente explicita impacto e bloqueia somente preenchimento dependente | Completar lacuna por suposição ou exigir solução de todo o histórico |
| D4 — Manuscrito e fonte factual junto de diretrizes editoriais | Papéis explícitos; organização preserva o conteúdo autoral e a fonte; fonte factual consultada e parecer conservam versão/alcance | Reescrever produto ou evidência sob pretexto de consolidação documental |
| D5 — Plano movido durante preparação e ADR parcialmente substituído | Atualizar origem/caminho atual e relações, manter IDs da decisão e validar links; mapa continua rastreável | Perder autoridade ou recriar ADR só para caber na instância |
| D6 — Instalação encerrada e trabalho posterior altera o estado | Registrar IDs consumidos/destinos e encerrar o dossiê; estado corrente mantido na instância e fontes canônicas | Manter duas memórias concorrentes ou fazer a rotina depender da matriz |

**Evidência do ciclo:** contrato e testes anteriores à implementação. Teste 19 retornou 1 com quatro falhas esperadas: modelo sem rotas, procedimento sem contrato do dossiê, molde ausente e molde ausente no negativo do gate. Após implementar, um teste de rótulo diferiu apenas pela inicial maiúscula; a comparação foi normalizada sem mudar o contrato. Os cinco testes passaram, incluindo ausência/vazio/dependência dos dois materiais no verificador real.

**Revisão como Auditor:** diff comparado à cópia anterior à alteração. O formulário anterior foi transferido e ampliado no molde; critérios, organização executável, limites, perguntas/checkpoint e encaminhamento seguem no roteiro. Os seis casos documentais iniciais e O1–O4 conservam suas instruções. Revisão de D1–D6:

| Caso | Localização | Parecer documental |
| :--- | :--- | :--- |
| D1 | Molde, parte 2; roteiro, seção 2; política do bootstrap | Natureza/autoridade/vigência distintas da validação; proposta, inferência e declaração não verificada conservam o papel |
| D2 | Molde, parte 6; modo de trabalho do roteiro | Persistência desde o primeiro lote, coordenadas de retomada e revisão somente dos impactos das mudanças |
| D3 | Molde, parte 5; roteiro, seção 5; entrada do bootstrap | Prontidão fundamentada por campo e recorte; inaplicabilidade justificada e pendência bloqueando preenchimento dependente |
| D4 | Molde, partes 1–2 e 4; roteiro, seções 1 e 3 | Papéis registrados e preservação explícita do conteúdo autoral, código e fontes durante organização |
| D5 | Molde, partes 2 e 4; roteiro, organização; política do bootstrap | Atualização de caminhos e relações por lote, sem renumerar/recriar decisões nem perder origem |
| D6 | Molde, parte 6; roteiro, seção 6; gate do bootstrap | IDs/destinos consumidos registrados; encerramento como evidência e continuidade na memória corrente local |

**Gates finais:** 168 testes aprovados, zero falhas/ignorados, saída 0; verificador estrito 96/96, saída 0; `git diff --check` aprovado. Links ativos e espaços finais dos arquivos novos conferidos. Os 50 documentos das bases estão idênticos a HEAD `521dcc1`; a proposta do usuário conserva seu hash anterior à tarefa. R03 foi atualizado sem observações, com 97 arquivos de distribuição e pedidos/insumos/critérios preservados; operação continua pendente.

**Situação:** **F0-05 concluído** quanto à implementação e revisão documental/mecânica. Os casos acima não são sessões de agentes. Eficácia e redução de esforço permanecem por observar em piloto; nenhum projeto de exemplo foi alterado.
