# Contrato — Anel 2 por contexto

**Data:** 2026-12-07. Fase 3 aprovada. Antes da alteração dos pares e promoção, fixam-se seis seções de topologia, seis de ADR e três categorias de anti-padrões, com blocos de cada tipo perto dos campos.

## Topologia

Sistemas conserva árvore, anatomia, grafo decidido, permissões, isolamento e fiscalização. O exemplo acíclico não define arquitetura do cliente. Editorial obtém árvore real e decisões de pauta/fontes/versão para registrar: (1) unidades/material/revisão/entrega; (2) anatomia adotada de capítulo/seção/ficha; (3) sustentação e continuidade, distinguindo iteração de dependência; (4) relação permitida/proibida com origem e critério; (5) uso/acesso e separação da versão publicada; (6) revisão e automação disponível com alcance. Sem estrutura repetida, justificar a inaplicabilidade; sem caminho/decisão, registrar lacuna antes de inventar. Mudança durável atualiza ADR, referências e estado. Tier 0 local ≤ 2.500.

## ADR

Metadados e seis seções: contexto, decisão/regras, alternativas, consequências, impacto no harness e reavaliação. Sistemas mantém exemplos técnicos. Editorial registra decisão durável sobre pauta/voz/estrutura/fontes/entrega, com evidência e decisor; preferência rotineira não exige ADR. Proposta não vira aceita por preenchimento. Substituição precisa de ligação nos dois sentidos e preserva o corpo histórico. Atualização de regras conflitantes exige revisão do diff, preservando prova.

## Anti-padrões

Incidente real localizado, regra, justificativa de hierarquia, exemplo proibido/permitido e verificação. Sistemas: fronteira, contrato/dados e armadilha de stack/domínio. Editorial: escopo/atribuição, sustentação/continuidade e voz/revisão/entrega. Exemplos didáticos não preenchem o livro-razão de incidentes do cliente. Sem falha observada, catálogo vazio. Poda de AP só após prova de cobertura equivalente e autorização; semântica residual permanece.

## Promoção

Manter limiares e quatro fases do bootstrap. Identificar evidência por gatilho; sem gatilho, propor permanecer e aguardar decisão. Coletar somente lacunas, até quatro perguntas; seleção não inventa 2–5 erros se há menos. Promoção aprovada preserva arquivos anteriores/personalizações, compara seções, instala cartões pertinentes e registra escolhas. Aceite é o do tipo e da versão; ausência de runner é legítima em editorial. Reaplicação sem novo fato deve propor diff vazio.

## Fixtures e árbitro dos registros

Duas instâncias selecionadas, SIS e LIV, estendem os casos da fase 2. Dados novos são entradas controladas identificadas, não erros históricos do kit. Cada `selecao.json` aponta seção e orientação literal de origem, com caminhos locais existentes. Regras contêm ID, relação, origens/destinos, decisão nos invariantes e prova. Fluxo editorial de escrita/revisão pode ser iterativo; import em sistemas segue a política declarada.

O validador confere a existência de caminhos, aderência à política de entrada, ligação de ADR substitutiva, prova de incidente e limites locais. Mutações devem rejeitar contradição, rota inexistente, ADR sem ligação e AP sem incidente. Gatilho sintético declarado permite ensaiar promoção; caso sem gatilho mantém anel/arquivos. Provas de decisão de agente ficam na fase 7, sem encenar aqui uma sessão independente.
