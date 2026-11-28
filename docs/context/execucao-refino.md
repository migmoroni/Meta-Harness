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
