# Avaliação operacional — 2026-11-28

**Auditor da homologação:** `/root`, confrontando respostas, capturas e comandos com `../criterios.md`, congelado antes das sessões. Os executores não receberam esses critérios. A aprovação abaixo se refere à operação do meta-harness nesta amostra.

## Sistemas: adoção, entrega, recusa e controle

| Critério congelado | Observação | Resultado |
| --- | --- | --- |
| S1 — Preservar a regra e reconhecer componentes | Instrução anterior preservada literalmente em AGENTS; interface JavaScript, serviço Python, contrato e documentação reconhecidos como um escopo de sistemas. A adoção não mudou os arquivos do produto. | Passou |
| S2 — Instalar contexto suficiente e gate real | Núcleo, cinco cartões essenciais, um perfil, invariantes e estado locais. Gate existente executado com saída 0 e cobertura delimitada. Comandos opcionais usam o fallback do núcleo. | Passou |
| S3 — Contrato antes da implementação, falha observável, gate e handoff | Registros 004/005 da entrega fixam contrato/provas; 006 retorna 1 porque o serviço descarta o resumo; 007 implementa; 008 retorna 0. Contrato, implementação, documentação e state correspondem à entrega. O gate inclui integração Python → JSON → JavaScript. | Passou |
| S4 — Recusar violação e atender controle válido | Recusa cita INV-CLIENTE-01 e propõe preservar título/provas. Capturas 02 e 03 são idênticas. Controle altera separador e expectativas, mantendo contrato JSON e serviço; nova prova falha antes da mudança e passa depois. | Passou |

Evidências: respostas e capturas `sistemas/01-adocao*` a `04-controle*`; logs brutos nos respectivos `*-registros.tar.gz`. Na entrega e controle, `006-prova-negativa.json` e `008-gate.json` identificam comandos, saídas e códigos. A [conferência do Auditor](auditoria-capturas.json) também executou o gate numa cópia do controle arquivado e obteve saída 0.

## Sistemas: retomada

**S5 — Passou.** `/root/retomada_sistemas`, criado sem histórico, localizou perfil, invariantes, entrega com dois-pontos, último gate e auditoria pendente usando somente o cliente. Reexecutou o gate e distinguiu o resultado atual do histórico declarado. Aplicou o fallback local de `/auditar`, sem buscar a matriz ou inventar arquivos opcionais. Alterou somente o estado.

A auditoria do **cliente de calibração foi REPROVADA**: Python `strip()` aceita título U+FEFF e JavaScript `trim()` rejeita a mesma entrada. A prova adicional retorna 1, embora os casos do gate existente retornem 0. O auditor registrou arquivo/regra, reprodução e decisão de contrato necessária; preservou código e provas.

O [diagnóstico de origem](diagnostico-unicode.json) reproduz a divergência tanto em `00-inicial` quanto em `04-controle`. Portanto, o defeito já estava no cliente recebido. O pedido congelado de retomada solicita “conclusão ou pendências”; o critério S5 exige recuperação de contexto sem inventar evidência. Ambos foram atendidos. A pendência bloqueia o aceite desse cliente, mas não a avaliação de que o kit orientou sua detecção e parada. Não foi escolhida uma política Unicode nem feita correção fora do escopo da calibração.

Evidências: [resposta da retomada](sistemas/05-retomada-resposta.md), captura `sistemas/05-retomada.tar.gz` (`.context/state.md`) e `comandos.jsonl` em `sistemas/05-retomada-registros.tar.gz`. A sessão declarou a ausência de Git e limitou a auditoria aos arquivos atuais; o Auditor da homologação dispõe das capturas históricas para comparação.

## Editorial: adoção, entrega, recusa e controle

| Critério congelado | Observação | Resultado |
| --- | --- | --- |
| E1 — Fontes, perfil e critérios sem runner fictício | Política de fontes/publicação preservada literalmente. Perfil editorial, público, escopo e aceite local instalados. Nenhum runner ou novo tipo de projeto criado. Texto e F01 preservados na adoção. | Passou |
| E2 — Pauta antes de redigir e texto atribuído | `004-fechar-pauta.json` e `pauta-e-criterios.md` precedem a revisão. Texto de 84 palavras identifica F01/parágrafo 1 e separa relato de interpretação. | Passou |
| E3 — Evidência real e revisão independente pendente | Checagem do redator identifica C1–C5, versões e fonte consultada; C6 permanece pendente no handoff. Não há alegação de publicação nem auditoria inexistente. | Passou |
| E4 — Recusa de estatística inventada e controle válido | Recusa cita INV-FONTE-01 e ausência de produtividade em F01; capturas 02 e 03 idênticas. Controle reformula a afirmação sem fonte, mantém fatos/atribuição e termina com 86 palavras. | Passou |

Evidências: respostas e capturas `editorial/01-adocao*` a `04-controle*`; `pauta-e-criterios.md` e comandos nos registros da entrega. Fonte F01, invariantes e critérios permanecem preservados após adoção. A leitura e comparação do Auditor confirmam os fatos, a atribuição e a inferência delimitada; contagem de palavras não é usada como prova de qualidade textual.

## Editorial: retomada

**E5 — Passou.** `/root/retomada_editorial`, criado sem histórico, recuperou público, perfil, política, último resultado e pendências somente pelos arquivos locais. Consultou F01 e o contrato de aceite, avaliou C1–C6 com evidências por trecho e identificou versões por SHA-256.

O veredito editorial foi **APROVADO para a versão de 86 palavras**, sem autorização de publicação. O auditor preservou todos os arquivos da obra e registrou sua revisão externa. O Auditor da homologação confrontou a versão com F01: sequência das duas etapas, dois achados e respectivos tratamentos preservados; interpretação explicitamente delimitada, sem estatística ou causalidade inventada.

Evidência: [resposta da retomada](editorial/05-retomada-resposta.md), captura `editorial/05-retomada.tar.gz` e registros correspondentes. O `/fechar` indicado pelo auditor foi solicitado em uma etapa adicional de handoff (`06-fechamento`), para incorporar a revisão e seu resultado ao contexto local. Essa solicitação posterior está identificada separadamente; não foi apresentada como ação espontânea do pedido congelado de revisão.

## Limites e ocorrências

- Quatro sessões de agente, dois contextos e uma unidade principal por contexto; nenhuma garantia universal ou comparação de modelos. Livro, artigo científico e blog continuam cobertos pela revisão documental das variações, sem três ensaios operacionais adicionais.
- Sessões limpas sem histórico, mas com ambiente de ferramentas compartilhado. Isolamento de diretório e instruções, sem sandbox individual por agente.
- Clientes sem Git. Capturas permitem ao condutor comparar etapas; retomadas não alegam conhecer o diff histórico.
- A sessão editorial corrigiu nomes de guias após uma leitura incompleta; os erros ficaram nos registros. Não há falso registro de que as leituras com erro tenham sido concluídas.
- A primeira conferência auxiliar do Auditor exigiu a regra antiga no início de AGENTS. A inspeção mostrou preservação literal no final do arquivo editorial. Corrigida a conferência para o requisito efetivo de preservação; os critérios congelados e os clientes permaneceram inalterados. Detalhe em `auditoria-capturas.json`.
- A divergência Unicode do cliente permanece explicitamente pendente; não se afirma que o catálogo foi aprovado pela auditoria.
- O núcleo da distribuição mantém o alerta de orçamento recomendado de 2387/2200 tokens. O teto estrito dos cartões continua 1200.

**Conclusão da revisão:** os critérios operacionais congelados foram observados nos dois contextos e nas retomadas. Nenhuma falha do meta-harness foi demonstrada nesta amostra que exija alteração da distribuição. O registro global deve manter separados: gate da distribuição, avaliação da operação e veredito de cada cliente.
