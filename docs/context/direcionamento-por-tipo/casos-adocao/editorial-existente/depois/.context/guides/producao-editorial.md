# Perfil — Produção editorial

## Seleção e entradas

Use para obras cujo produto principal é texto: livro, artigo científico, blog ou outra entrega editorial. Consulte o escopo em `.context/invariants.md`. Documentação integrante de um sistema segue o perfil desse sistema; uma obra independente precisa de escopo próprio.

Antes de redigir, identifique objetivo, público, gênero, estágio, extensão, voz, estrutura, critérios de aceite e destino de publicação. Inspecione textos existentes, pauta, referências e decisões. Separe fatos confirmados de hipóteses e preferências ainda abertas. Não imponha ferramenta, linguagem de marcação, norma bibliográfica ou método científico sem decisão local.

Selecione as condições da obra a partir desses insumos:

| Obra | O que fixar e conferir |
| :--- | :--- |
| Ficção | Personagens, mundo e cronologia pertinentes; criar no escopo autorizado e revisar continuidade |
| Não ficção | Argumento e progressão entre unidades; confrontar afirmações com referências exigidas |
| Artigo | Questão, corpus, método quando pertinente e limites; distinguir observação, inferência e resultado |
| Blog | Intenção, leitor, extensão e atualidade; conferir fontes factuais e limites das afirmações |

Registre escolhas nos campos correspondentes dos invariantes e critérios no árbitro. Campo não decidido permanece pendente; conflito que altera estrutura/aceite exige decisão antes da escrita. Essas condições pertencem a um único perfil.

## Contrato editorial

O contrato pode ser pauta, argumento central, estrutura de capítulo, protocolo de pesquisa ou critérios de revisão. Defina o que a unidade deve comunicar, quais evidências exige e o que fica fora dela. No ciclo do núcleo, “teste” significa verificar esses critérios antes de aceitar a escrita; não exige schema de software.

Registre a política de fontes: quais afirmações exigem referência, fontes admitidas, forma de atribuição e como tratar lacunas. Associe afirmação à fonte e à localização pertinente. Diferencie citação, paráfrase, inferência e criação ficcional. Não invente fonte, leitura, resultado de pesquisa ou verificação. Dado ausente permanece pendente; divergência entre fontes é explicitada.

## Procedimento

1. **Descobrir:** compare abordagens e delimite a decisão antes de escrever a versão final. Para grandes volumes, use `/extrair` com fatos/condições e `/sintetizar` com IDs rastreáveis.
2. **Contratar:** fixe pauta e critérios da unidade. Defina um caso que atende e um que viola o critério, quando aplicável; exemplos podem ser uma afirmação bem atribuída e outra sem sustentação.
3. **Produzir:** escreva/revise somente a unidade acordada. Preserve voz, terminologia, cronologia, argumento e decisões pertinentes; mudanças estruturais fora do escopo exigem parada.
4. **Auditar:** confronte texto e fontes com critérios aprovados. Revise coerência, atribuição, cobertura, legibilidade e pendências. Não relaxe critérios para aprovar o próprio texto.
5. **Publicar:** confira a versão, autorização e exigências do destino. Aprovação de redação não equivale a autorização para publicar.

## Aceite e falha

Sem runner, use checklist binário com evidências por item e auditoria em sessão limpa, conforme o contrato do árbitro: artefato, invariantes e critérios, sem histórico do Builder. Registre revisor, versão, resultado e pendências. Isso é revisão editorial, não saída de terminal.

Se houver comando de compilação, links, referências ou publicação escolhido pelo projeto, execute-o e registre resultado/cobertura. Saída 0 não confirma veracidade ou qualidade literária; a revisão de conteúdo continua necessária. Critério não verificado permanece pendente. Diante de falha, diagnostique a causa, corrija a unidade e repita a verificação pertinente; preserve a regra de duas falhas e os limites do núcleo.

## Continuidade

Em `/fechar`, registre unidade e versão revisadas, fontes consultadas, verificações reais, decisões de estrutura/voz, lacunas e próximo passo. ADR guarda mudanças difíceis de reverter; estado não acumula toda a pesquisa. No INDEX, roteie guias, fontes e seções sob demanda. Ao podar, preserve referências necessárias para sustentar o texto e distinguir hipóteses de resultados.
