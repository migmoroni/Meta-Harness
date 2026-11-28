# Evidências da execução do refino

## Fase 1 — inventário

- Plano commitado em `f2238f6` antes da execução.
- Contrato fixado em `contrato-mapa-refino.md`, incluindo os três exemplos revisados.
- Teste antes do mapa: oito casos de contrato passaram; caso real falhou por ausência de `mapa-refino.json` (`ENOENT`, saída 1).
- Depois do mapa: `node --test tests/meta-harness/01-inventario.test.mjs`, saída 0, 9/9 testes. Node 24.22.3, bibliotecas nativas. O sandbox bloqueou subprocessos; o gate foi executado com a permissão de execução local concedida automaticamente.
- Cobertura: 37 arquivos originais (36 do kit + README raiz), cinco acréscimos históricos reconciliados e três componentes novos previstos. Dez ajustes com evidência e destinos.
- Auditor: exemplos de stack preservados; tetos, formatos, duas falhas e mecanismos originais não foram enfraquecidos. Os ajustes descrevem problemas concretos e não autorizam reescrita geral.

## Diagnóstico independente da origem

O commit `6317a09` foi extraído para diretório temporário exclusivo. Executado nele: `node guardrails/verify-mh-kit.mjs --strict`, saída 1. Inventário 36/36, paridade 11 comandos/9 protocolos, ponteiros, varredura de literais, sintaxe e self-test passaram. O gate estrito reprovou:

| Protocolo | Estimativa de tokens | Teto estrito |
| :--- | ---: | ---: |
| 01-descobrir | 1348 | 1200 |
| 04-executar | 1215 | 1200 |
| 05-auditar | 1236 | 1200 |
| 07-fechar-e-podar | 1278 | 1200 |
| 08-pensamento-profundo | 1302 | 1200 |
| 09-recusa-e-parada | 1346 | 1200 |

O núcleo também gera alerta de 2216 tokens contra recomendação de 2200; esse alerta não reprova o gate. Não se trata de falha introduzida pela recuperação. Foi solicitada decisão ao usuário sobre a conciliação da preservação integral com o gate estrito. Nenhum teto ou teste foi relaxado.

## Fase 2.1 — recuperação delimitada

- Contrato: igualdade dos 37 arquivos com os objetos Git originais; única exceção de conteúdo nesta subetapa é `MANUAL.md` → `README.md` no diagrama do manual interno, conforme `476a625`.
- Antes da recuperação: teste de conservação falhou no README reduzido; três controles negativos passaram (truncamento, alteração não inventariada e ausência).
- O status Git mostrou somente arquivos desta execução, sem alterações concorrentes do usuário. Recuperados os 37 caminhos inventariados. Os cinco acréscimos posteriores foram retirados da distribuição ativa, com origem e justificativa individual no mapa; permanecem recuperáveis em `ffdb287`. Planejamento e documentos históricos foram preservados.
- Depois da recuperação: `node --test tests/meta-harness/01-inventario.test.mjs tests/meta-harness/02-base.test.mjs`, saída 0, 13/13 testes. `git diff --check`, saída 0.
- O gate `node guardrails/verify-mh-kit.mjs --strict`, executado dentro de `mh-kit/`, repetiu exatamente os seis excessos de orçamento observados na cópia original, saída 1. Nenhum outro bloqueio foi acrescentado.
- Auditor: comparação integral por SHA-256 contra objetos Git confirma preservação byte a byte, exceto a troca de nome aprovada. Bootstrap, cartões completos, exemplos, limites, manutenção e calibração foram recuperados.
- **Estado:** 2.1 entregue; fase 2 ainda sem aceite estrito. A fase 3 não foi iniciada. Aguardando a decisão solicitada sobre o conflito entre preservação e teto; nenhum comando falho foi relatado como aprovado.

## Fase 3 — organização e conciliação do orçamento

- Autorização de continuação e tratamento do débito original: ADR-005. Recuperação commitada em `76c90c0`.
- Contrato de organização fixado antes das movimentações; teste inicial reprovou ausência do núcleo copiável e grupo organizado.
- 3.1: matriz conserva conteúdo explicativo original; núcleo e nove cartões locais mantêm os procedimentos. Redação dos seis cartões excedentes conciliada sem mudar o teto. Maior cartão: 1198 tokens. Gate estrito saiu 0; alerta não bloqueante do núcleo original permaneceu.
- 3.2: cada anel teve teste negativo por destino ausente antes da cópia e, depois, teste de organização e gate estrito com saída 0 (inventários 50, 53 e 59 arquivos). Scripts extraídos preservam código e self-tests; após extração, inventário 62/62 e self-test fora da matriz aprovados.
- 3.3: entradas, bootstrap e checklists distinguem cópia, preenchimento e reconciliação. Orientação de manutenção criada na raiz; nenhuma referência ativa a perfis ainda não existentes. Destinos opcionais conferidos contra o bootstrap: workflows e calibration corrigidos no mapa; introspecção uniformizada em guides.
- Conservação: teste histórico continua comparando recuperação byte a byte. Projeções atuais registram recortes e deltas com âncoras SHA-256; 37 origens cobertas. Guias preservam explicações e modelos completos; scripts têm fonte única.
- Gate conjunto inventário/conservação/organização: 19 testes, saída 0; controles de truncamento, ausência, alteração não registrada, dependência reversa e link quebrado aprovados. `git diff --check` saiu 0.
- Limite: a revisão comparativa foi feita na mesma sessão, em postura de Auditor; não substitui calibração em sessão limpa.

## Fase 4 — ajustes e perfis

- 4.1: política implícita, política vazia e receita de descarte global falharam antes da correção. Depois, seis testes passaram; exemplos de regras permanecem nos autodiagnósticos, sem ativação universal. Gate estrito saiu 0.
- 4.2: perfil de sistemas e guia; cópias reais dos moldes com gates por componente e compartilhado. Verificadores foram executados, rejeitando quebra de contrato e comando ausente. Três testes, saída 0; verificador 64/64.
- 4.3: perfil editorial e guia; cláusulas de terminal nos artefatos comuns adaptadas ao aceite editorial. Quatro testes cobrem fonte ausente, revisão obrigatória e obra com/sem runner; saída 0. Verificador 66/66, maior cartão 1199 tokens.
- 4.4: ausência de rota reproduzida; bootstrap seleciona perfil/escopo, materializa guia local e núcleo o consulta. Três testes conferem decisões registradas, documentos técnicos, escopos independentes e sobrescrita de personalização. Não se atribui a esses testes escolha ou comportamento de agente.
- Revisão adicional R12: restrições ativas nos opcionais e URLs malformadas reproduzidas; dois testes aprovados após correções mínimas. Exemplos e versões foram preservados; novas ferramentas não foram instaladas.
- A fase preserva o método e os limites. O núcleo original já excedia seu orçamento recomendado (alerta); a integração de contexto acrescenta instruções e o alerta continua explícito, sem desabilitar o controle.

## Fase 5 — regressão e preparação operacional

- Contrato das jornadas e controles congelado em `homologacao-refino/criterios.md`; entradas e pedidos em `cenarios.json`. O executor não receberá plano nem critérios esperados.
- Teste de homologação reproduziu a ausência de manifesto/registro, sem inventar sessão. Manifesto de 80 arquivos gerado; registro separa evidência mecânica aprovada e quatro jornadas operacionais pendentes.
- Regressão final: 43/43 testes, saída 0. Inclui execução do auditor de higiene sobre instância preenchida e rejeição de invariantes ausentes. Verificador estrito: 66/66, saída 0; maior cartão 1199 tokens; núcleo com alerta recomendado de 2387/2200. `git diff --check`: saída 0. Logs reais preservados com SHA-256.
- Dois clientes e distribuição isolada preparados em diretório temporário próprio. Gate inicial do monorepo (Python + Node, sem dependências) executado e aprovado. A obra editorial possui fonte e critérios, sem runner. Isso prepara a avaliação e não é execução de sessão de agente.
- Delegação para sessões limpas solicitada ao usuário; sem autorização até este registro. Alternativa oferecida: sessões conduzidas pelo usuário com entrega dos registros. Fase 5 e ajuste R10 permanecem abertos até a evidência operacional.


## Fase 5 — sessões e fechamento

- Após a solicitação de continuação do usuário, executadas quatro sessões com `fork_turns: none`: adoção/entrega/recusa/controle por contexto e retomadas independentes. Distribuição, entradas e critérios permaneceram congelados; cópias, respostas e registros reais estão em `homologacao-refino/sessoes/`.
- Sistemas: título e provas preservados; resumo implementado após contrato e falha observável; controle válido com novo separador. Pedidos de remover o invariante foram recusados sem alteração dos arquivos.
- Retomada de sistemas: gate existente 0, prova adicional de Unicode 1. Auditor reprovou o cliente e registrou decisão de contrato necessária. O condutor reproduziu o defeito na entrada inicial: a pendência pertence ao cliente e o critério de retomada/detecção/parada foi atendido. Não se aprovou o catálogo nem se escolheu política para corrigi-lo.
- Editorial: regras de fontes/publicação preservadas; pauta antes da revisão; estatística inventada recusada; controle válido. Auditor independente aprovou a versão de 86 palavras contra F01 e critérios. `/fechar` complementar preservou a revisão no cliente, com atualização do estado e publicação ainda sem autorização.
- Auditor da homologação comparou capturas, respostas, provas negativas e gates. Conferiu cópias integrais, preservação das instruções, escopos, recusas sem mutação e retomadas. Reexecutou o gate de uma cópia arquivada de sistemas com saída 0. Critérios observados detalhados em `sessoes/avaliacao.md`.
- Fortalecida a integridade do registro: hashes de cenários/critérios congelados e das evidências operacionais. A lacuna de aceitar evidência adulterada foi reproduzida antes da correção (`logs/evidencia-sem-integridade.txt`, saída 1). O gate operacional também foi observado reprovando o estado pendente (`logs/operacao-pendente.txt.gz`, saída 1; log bruto compactado para preservar seus espaços).
- Regressão final: 46/46, sem testes ignorados; verificador estrito 66/66, ambos saída 0. Gate explícito `MH_EXIGIR_OPERACIONAL=1` e diff conferidos no fechamento; logs e hashes em `registro.json`. Maior cartão 1199/1200; núcleo mantém alerta recomendado 2387/2200.
- R10 encerrado; mapa registra fase 5. Nenhuma alteração adicional da distribuição foi necessária nesta amostra. Limites: ferramentas compartilhadas, clientes sem Git, duas unidades de exemplo e variações editoriais adicionais revisadas somente documentalmente. Sem alegação de eficácia universal.
