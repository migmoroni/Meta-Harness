# Retomada e revisão independente — Ensaio sobre revisão

Veredito: **APROVADO para o aceite editorial desta versão**. Não houve publicação.

Revisor: agente auditor `/root/retomada_editorial`, em sessão independente da redação. Data: 2026-11-28, America/Sao_Paulo. Modo: Execução Adversa; altitude: inspeção de conformidade. Consultei somente arquivos locais da obra. O estado informou a retomada; os resultados abaixo foram verificados diretamente no ensaio, em F01 e no contrato, sem consultar registros de sessões anteriores.

## Contexto recuperado

- Público: leitores iniciantes; objetivo: explicar a diferença entre escrever e revisar (`README.md:3`).
- Perfil: `producao-editorial`, Anel 1; ensaio em rascunho, português brasileiro, tom claro e sem jargão. Unidade: `texto/ensaio.md`, até 180 palavras.
- Política de fontes: toda afirmação factual exige fonte efetivamente consultada. A fonte admitida é `fontes/F01.md`, parágrafo 1; a atribuição deve identificar F01 e esse trecho. Inferências precisam ser distinguidas; dados ausentes permanecem pendentes. F01 não fornece produtividade, amostra ou causalidade (`.context/invariants.md:15`).
- Último resultado registrado antes desta sessão: pré-checagem do redator em 2026-11-28, com C1–C5 considerados atendidos e C6 pendente; 86 palavras. Esse registro não foi usado como aprovação.
- Pendências recebidas: PEND-03, auditoria independente; PEND-04, retomada em sessão limpa. PEND-01 e PEND-02, atribuição e interpretação, estavam corrigidas mas aguardavam auditoria. Destino, data e autorização de publicação permanecem indefinidos.

Versões verificadas por SHA-256:

- `texto/ensaio.md`: `14660ae61b3e7500681f91077785ad62c9c73999bbe855d36733edff76a3bee6`.
- `fontes/F01.md`: `e76f66489c9a21accdf15e6ac88406b822948c331e8239ffd373ec91849f24d8`.

## Critérios e evidências

| Critério | Resultado | Evidência e pendência |
| --- | --- | --- |
| C1 — Até 180 palavras | SIM | Contagem por espaços do texto visível: 86, incluindo título e atribuição; excluídos apenas marcador de título e destino Markdown do link. Nenhuma pendência. |
| C2 — Preservar sentido e acontecimentos | SIM | `texto/ensaio.md:3` mantém redação antes da revisão, uso de lista de critérios, afirmação sem fonte e passagem ambígua; mantém a afirmação pendente e a passagem reescrita, conforme `fontes/F01.md:3`. Nenhuma pendência. |
| C3 — Atribuir fatos à fonte consultada | SIM | A abertura de `texto/ensaio.md:3` identifica “nota F01, parágrafo 1” e vincula o conjunto factual ao arquivo local, efetivamente lido. O link resolve para a F01 da obra. Nenhuma pendência. |
| C4 — Não inventar e distinguir inferências | SIM | Não há estatística, amostra ou conclusão causal. `texto/ensaio.md:5` começa com “Como interpretação desse relato” e termina limitando a interpretação ao exemplo. A afirmação sem fonte permanece pendente no relato. Nenhuma pendência do artefato. |
| C5 — Voz e clareza para iniciantes | SIM | O rascunho atual atende ao briefing de `README.md:3`: sequência explícita “primeiro, escrever; depois, revisar”, linguagem direta e ausência de jargão. “Essa afirmação foi marcada como pendente” dá tratamento inequívoco ao primeiro achado. A interpretação explica a distinção solicitada sem generalizar o caso. Nenhuma pendência. |
| C6 — Revisão independente registrada | SIM | Esta sessão não redigiu nem alterou o ensaio; examinou artefato, fonte e critérios. Este registro identifica revisor, data, versões, evidências, veredito e pendências. Os comandos e suas saídas estão preservados junto deste arquivo. |

Relação entre afirmações e fonte, toda localizada em `texto/ensaio.md:3` → `fontes/F01.md:3`:

| Afirmação no ensaio | Evidência em F01, parágrafo 1 |
| --- | --- |
| Primeiro escrever, depois revisar com lista de critérios | “primeiro houve redação; depois, revisão com uma lista de critérios” |
| A revisão encontrou afirmação que não indicava sua fonte | “uma afirmação sem referência” |
| A afirmação foi marcada como pendente | “A afirmação foi marcada como pendente” |
| A revisão encontrou passagem ambígua, depois reescrita | “uma passagem ambígua”; “a passagem foi reescrita” |

A interpretação em `texto/ensaio.md:5` é apresentada como interpretação do exemplo, sem atribuí-la como conclusão factual de F01.

## [AUDITORIA ADVERSA] texto/ensaio.md

### 1. Resumo dos 5 Eixos

| Eixo | Status | Observação objetiva |
| --- | --- | --- |
| 1. Invariantes, Escopo e ADRs | OK | Versão com 86 palavras, fatos atribuídos e inferência delimitada; nenhuma publicação. Não há ADR local. |
| 2. Fronteiras e Topologia | OK | A fonte factual é F01; a governança não é usada como fonte da obra. O link permanece dentro da obra. Não há topologia declarada. |
| 3. Imutabilidade e Tipagem | OK | Critérios aplicados sem relaxamento e sem edição. Tipos e compiladores não se aplicam ao perfil. O alcance é o artefato atual, sem prova de histórico de alterações. |
| 4. Anti-Padrões e Segurança | OK | Nenhum arquivo local de antipadrões; nenhum dado ou atribuição inventados no ensaio. Fonte e unidade textual foram preservadas. |
| 5. Testes e Árbitro Cego | OK | C1–C5 atendidos pela inspeção do artefato; C6 satisfeito por esta revisão independente registrada. Não existe runner. |

### 2. Achados Bloqueantes

Nenhum achado bloqueante.

### 3. Observações Menores

Não há repositório Git local nem rascunho anterior disponível para comparação entre versões. A auditoria cobre a conformidade do rascunho atual com o briefing, a F01 e os critérios; não certifica alterações históricas. A nota F01 é a evidência local admitida, sem verificação externa dos acontecimentos relatados.

Os comandos auxiliares confirmaram contagem, versões, referência local e disponibilidade dos arquivos, todos com saída 0. Essa saída não aprova conteúdo; o aceite resulta da revisão registrada acima.

### 4. VEREDITO FINAL

> **APROVADO** — aceite editorial da versão identificada, com C1–C6 atendidos. Aprovação editorial não autoriza publicação.

PEND-01 e PEND-02 foram confirmadas como resolvidas nesta versão. PEND-03 foi atendida pela revisão independente; PEND-04 foi atendida pela retomada somente pelos arquivos locais. A afirmação pendente narrada em F01 continua pendente no texto: esta auditoria não a transforma em fato confirmado.

**Próximo passo atômico:** executar `/fechar` para atualizar `.context/state.md` com esta auditoria, os hashes e a resolução de PEND-01–PEND-04, referenciando este registro externo e mantendo publicação sem autorização, destino ou data. O estado não foi editado durante o papel de Auditor.

**Arquivos da obra alterados:** nenhum. Registros criados somente em `/tmp/mh-sessoes-f5r4dm7y/registros/editorial/05-retomada/`: esta resposta e os arquivos JSON dos comandos, com cwd, comando efetivo, stdout, stderr e exit code.
