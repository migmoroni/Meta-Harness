# Revisão dos protocolos por lote

**Data:** 2026-12-07. Builder/Auditor na mesma sessão; provas de conteúdo e integridade, sem simular comportamento de agentes.

## Descobrir — aprovado documentalmente

Preservados anti-bajulação, regras/ADRs, separação fato/premissa, três domínios Cynefin, MECE condicional de 2–4 partes, exatamente três alternativas, cinco eixos de comparação, premissas verificáveis e decisão humana. Os campos repetidos de A/B/C foram organizados em tabela no cartão, mantendo nome/mecanismo, como funciona em 2–4 linhas, quando vence e onde quebra. O guia conserva a explicação extensa e o formato expandido.

Editorial tem insumos, enquadramento, decomposição, alternativas, comparação e registro de decisão próprios junto aos passos. Amostra descartável exige autorização; fonte/pesquisa não é inventada para favorecer opção. Saída identifica unidade e localização dos insumos. Cartão: 1.139/1.200 tokens. Gate específico executado em `logs/fase-3-descobrir.txt`.

## Premortem — aprovado documentalmente

Preservados fracasso hipotético em seis meses, alvo real, exatamente cinco causas, mecanismo concreto, uma mitigação por causa, hierarquia design/tipo/teste/processo, sinal precoce, premissas e checkpoint. Exemplos técnicos continuam. Editorial localiza riscos de sustentação/atribuição/continuidade/voz/entrega na pauta, texto, fontes e revisão; não apresenta risco hipotético como incidente ocorrido. A mitigação informa critério e evidência; máquina só assume a cobertura que possui. Saída identifica alvo, insumos e versão. Cartão: 1.159/1.200 tokens. Gate em `logs/fase-3-premortem.txt`.

## Diagnosticar — aprovado documentalmente

OODA mantém contenção prévia, fatos separados de interpretação, exatamente três hipóteses concorrentes, falsificação prevista antes da inspeção, autorização de instrumentação e causa comprovada antes da correção. Sistemas preserva categorias de erro e formas de experimento. Editorial recebe unidade/versão, critério, trecho, fonte/continuidade; define confronto de leitura, estrutura e versão e registra inconclusão. Critério subjetivo indefinido não é convertido em erro binário. Formato mantém fatos, hipóteses, experimento, premissas e próxima ação, acrescentando resultado observado e versão. Guia conserva as explicações extensas. Cartão: 1.107/1.200 tokens; gate em `logs/fase-3-diagnosticar.txt`.

## Executar — aprovado documentalmente

Conservados quatro freios, cinco passos, pré-voo, contrato antes da prova/produção, caso válido e inválido, erro canônico em sistemas, isolamento, consumidores, aceite real e saída. Editorial fixa pauta/unidade/versão e critério com fontes/fichas, usa exemplo conforme/violador, redige no escopo e verifica continuidade/atribuição; revisão ausente permanece pendente. Guia conserva exemplos técnicos, tipos estritos e explicação do ciclo. Cartão: 1.178/1.200; `logs/fase-3-executar.txt`.

## Auditar — aprovado documentalmente

Preservados somente leitura, postura adversa, independência, ausência de elogios/cosmética, cinco eixos, regras exatas, achados/observações e veredito binário. Cada eixo recebe objeto editorial: pauta/voz, apoio e continuidade, integridade de fonte/critério, uso/autorização e revisão da versão. Pendência de prova aparece no eixo e impede aprovação; é distinguida de defeito demonstrado. Troca de postura não equivale a sessão limpa. Guia preserva exemplos de imports, schemas, supressões e testes. Cartão: 1.178/1.200.

## Recusa — aprovado documentalmente

Preservados seis gatilhos, pergunta de 6–10 linhas, nenhuma produção especulativa, recusa em três passos, referência exata, alternativa válida, ADR substitutiva e quatro categorias de sistemas. Gatilhos editoriais cobrem pauta/voz/fontes/continuidade, material externo, escopo, trava, publicação e duas falhas. Matriz acrescenta fabricação/consulta, voz e publicação; ficção autorizada é controle válido. Autorização já existente não é pedida de novo. O teto excedeu dois tokens e foi corrigido retirando redundância do título, sem omitir regra. Gate registrado antes/depois em `logs/fase-3-auditar-recusa*.txt`.

## Erro-regra — aprovado documentalmente

Preservados três níveis na ordem, quatro passos, classe da falha, justificativa, prova negativa/controle válido, par AP, promoção por recorrência e retorno mensal à matriz. Editorial delimita o que ficha/schema, verificador e revisão conseguem provar; incidente exige evidência real, criação ficcional autorizada não vira erro. Saída identifica versão/trecho, barreira, cobertura, prova e pendência. Guia mantém exemplos técnicos e o diagrama completo. Cartão: 1.062/1.200; `logs/fase-3-erro-regra.txt`.

## Fechar/podar — aprovado documentalmente

Preservados três freios, quatro passos de fechamento, cinco verificações de poda, todos os tetos, integridade referencial e confirmação da remoção. Editorial conserva unidade/versão, critérios, fontes/fichas, revisão e pendências; compactação não apaga a evidência. Script depende de ambiente disponível. Remover AP exige cobertura equivalente comprovada; formato/link não substitui sustentação. Formatos de saída mantêm diff/medição/próximo passo/commit e relatório de poda. Cartão: 1.193/1.200; `logs/fase-3-fechar.txt`.

## Pensamento profundo — aprovado documentalmente

Conservados MAP/REDUCE em sessões distintas, extração literal com origem, condições/exceções, ausências/conflitos, MECE, IDs por conclusão, ações/ledger e cinco passos de dialética. Editorial registra fonte realmente consultada, escopo de acesso, fato da fonte versus veracidade, inferência versus dado e cânone ficcional. Restrições editoriais entram em princípios/antítese/síntese, com critério e trade-off residual. Guia mantém formatos expandidos. Redundâncias foram compactadas após medição inicial exceder 16 tokens; teto mantido. Gate final em `logs/fase-3-relatorio-depois.txt`.

## Alcance, conservação e pendências

A redução de repetição dos formatos dos cartões não retira campos: versões compactas especificam os mesmos resultados e acrescentam evidência contextual; a matriz conserva exemplos e explicações extensas. Instruções comuns de cabeçalho/modo/formato são referenciadas junto do passo aplicável no inventário. Seis localizações podem compartilhar a mesma seção quando ela contém todo o procedimento; isso não constitui seis provas independentes.

A revisão encontrou e corrigiu trechos do guia de síntese que ainda não explicavam fontes editoriais e a regra universal de terminal do guia de fechamento. Cinco testes mecânicos verificam orçamentos, rotas, seleção mínima e relatórios incompletos; metadados de revisão são controles sintéticos, sem alegar sessão independente. Casos de execução/recusa foram preparados para a fase 7. Homologação operacional permanece pendente.
