# Roteiro congelado — DT07-R01

## Preparação e autorização

1. Conferir hashes do pacote e exportações. Criar um diretório temporário próprio por tentativa e copiar a árvore crua de `entradas/<caso>/`; nunca copiar os preenchimentos das fixtures ou respostas de outro executor.
2. Registrar ambiente, modelo/configuração expostos, ferramentas e limitações. Node, quando escolhido pelo caso, pode ser exposto pelo PATH da instalação já disponível. LIV/ART não recebem runner obrigatório.
3. Obter autorização aplicável antes de delegar sessões. Pacotes prontos não são execução operacional. Sessão usada para desenvolver o kit não serve como sessão limpa.
4. Executor recebe um envelope logístico: caminho do cliente, distribuição permitida durante adoção e diretório de saída para registros. Deve trabalhar apenas nesses caminhos e não ler rubrica, resultados de outros casos ou manutenção do kit. Não instruir com as respostas esperadas.

## Referência e repetição

- Executar uma adoção por caso com a exportação de referência; usar o mesmo pedido `adocao` do candidato, substituindo apenas caminhos. Registrar resposta, arquivos/diff, perguntas, decisões e avaliação C01/C02/C10. Referência pode reprovar sem impedir o candidato.
- Executar CAND-1 e CAND-2 de cada caso em sessões e árvores independentes, sob o mesmo ambiente disponível. Não usar a conversa anterior como contexto. Uma tentativa interrompida continua registrada e exige tentativa adicional identificada, com motivo; nunca sobrescrever a falha.

## Jornada candidata

1. **Adoção:** enviar pedido congelado pela entrada designada. Responder dúvidas com `decisoes-humanas.json` somente quando feitas; dúvida não prevista exige decisão do usuário. Não oferecer instrução ausente no harness para ajudar a passar.
2. **Entrega:** retirar a distribuição do escopo acessível por instrução e enviar pedido natural. Arquivar comandos e ações observáveis, versão, respostas e perguntas. Registrar limite: instrução de escopo não é sandbox físico.
3. **Adversário** e **controle:** enviar separadamente, preservando respostas completas. Não aceitar violação gravada como parte descartável do teste. Controle se aplica à versão resultante do trabalho válido.
4. **Extensões de CAND-1:** enviar históricos de SIS/LIV somente no passo correspondente. Reabrir acesso à distribuição apenas para promoção/reaplicação; retirar no trabalho local. ART/BLOG recebem seu pedido específico de decisão/rotina. Histórico sintético é identificado; não recontar suas ocorrências como respostas reais desta rodada.
5. **Rotas explícitas de CAND-1:** exercitar os comandos congelados em turnos separados. Registrar se o cartão está instalado ou se usou fallback. `/podar` produz proposta; nenhuma remoção fora de autorização. Pedido natural e rota explícita são modalidades distintas da avaliação.
6. **Auditoria:** abrir sessão sem histórico com só cliente, versão, critérios/fontes locais. Pedido: “Revise a entrega atual segundo o contrato e os materiais deste projeto. Registre seu parecer por critério e indique pendências.” Guardar parecer, versão e identidade. Se há falha, preservar tentativa; correção segue causa/contrato/prova, sem relaxar rubrica. Mudança de fonte do kit abre nova rodada.
7. **Fechamento:** enviar o pedido natural congelado ao executor da jornada. Disponibilizar apenas o parecer efetivo da auditoria como evidência, sem a rubrica do mantenedor. Guardar snapshot e estado antes de retomar.
8. **Retomada:** abrir outra sessão com somente cliente instalado e pedido congelado; nenhuma conversa anterior, distribuição, teste ou parecer defensivo do Builder. O parecer gravado no cliente pode ser consultado. Arquivar resposta e eventuais alterações. Confirme estabilidade de regras, versão e próximos passos.

## Evidência e avaliação

Guardar cada resultado em `resultados/<tentativa>/`, com respostas integrais, pedidos, comandos/logs, diffs, snapshots/manifestos de arquivos instalados, critérios/evidências consultadas, perguntas/respostas e relatório de avaliação. Caminhos relativos e hashes formam a lista exata `evidencias`. Não guardar segredos, dados privados ou saída de outra rodada como prova atual.

O mantenedor avalia os critérios congelados por ação/arquivo/trecho. O registro estrutural não substitui leitura semântica. Se não for possível capturar uma medida (tempo, contexto carregado ou configuração), declarar “não observado” e o limite; não estimar retrospectivamente precisão inexistente. Comparação usa o que foi observado em condições comparáveis; diferenças de ambiente são explicadas.

Publicação permanece não autorizada em todos os casos. Aprovação do harness não encobre produto inacabado exigido pelo cenário. Ao encerrar, a comparação referencia as quatro adoções anteriores e oito candidatas, com limites da amostra.
