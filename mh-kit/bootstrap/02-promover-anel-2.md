# Prompt de Promoção — Subir Projeto do Anel 1 para o Anel 2 (Coerência — MH v2)

Execute a promoção controlada deste repositório do **Anel 1 (MVH)** para o **Anel 2 (Coerência)** seguindo o princípio **Pull, not Push** e a **Hierarquia das Barreiras**. Preserve a entrega de sistemas ou editorial; alterações nela só entram se explicitamente aprovadas no escopo da promoção.


**Fontes e reaplicação:** use os moldes de `template-base/<tipo>/templates/anel-2/` e os cartões de `template-base/<tipo>/protocols/`. Scripts selecionados vêm de `template-base/guardrails/`. Consulte os guias equivalentes na matriz; instale apenas itens aprovados e preserve personalizações após comparar diferenças.




---

## Fase 1 — Auditoria de Gatilhos (*Modo Descoberta*)
Antes de propor novos arquivos:
1. Leia `AGENTS.md`, `.context/invariants.md`, `.context/state.md` e o perfil escolhido, e inspecione a árvore atual do repositório e o histórico recente (`git log -n 15 --oneline`, se disponível).
2. Verifique os gatilhos do **Anel 2**, registrando data, arquivo/versão e evidência por sinal. Promoção exige **pelo menos 2 sinais ou 1 sinal crítico de erro repetitivo**, conforme o checklist de promoção:
   - [ ] Projeto passou de ~1 semana de trabalho ativo ou ultrapassou ~10 arquivos críticos: código/contratos em sistemas; unidades/fontes/revisões em editorial;
   - [ ] A IA repetiu o mesmo tipo de erro 2+ vezes sem cobertura mecânica completa: arquitetura/tipagem/contrato em sistemas; atribuição/continuidade/voz/revisão em editorial;
   - [ ] Decisões difíceis de reverter estão sendo reabertas: arquitetura/contratos em sistemas; pauta/estrutura/voz/fontes/entrega em editorial;
   - [ ] Fronteiras não cabem em cinco linhas dos invariantes ou estes se aproximam de 1.000 tokens: componentes/imports em sistemas; relações de apoio/continuidade/versão em editorial;
   - [ ] Entregas críticas exigem revisão independente (**Builder vs. Auditor**).
3. Se o limiar não foi atingido, proponha permanecer no Anel 1, mostre evidência e aguarde decisão; não crie arquivos de governança. Erros já totalmente contidos por barreira mecânica não justificam AP.

## Fase 2 — Coleta de Insumos e Plano de Promoção (*Stop & Ask*)
Apresente o diagnóstico da Fase 1 e faça **no máximo 4 perguntas objetivas** sobre o que não estiver evidente no repositório:
1. Quais **2 a 5 erros reais**, se houver, precisamos conter? Em sistemas: classe, log/contrato/linha; em editorial: unidade/versão, trecho, fonte/ficha e critério. Se houver menos, registre os existentes; não invente incidentes.
2. Quais decisões duráveis aprovadas precisam de ADR: arquitetura/contrato em sistemas ou pauta/voz/estrutura/fontes/entrega em editorial? Localize decisão e decisor; preferência rotineira não exige ADR.
3. Quais caminhos/responsabilidades e relações foram decididos? Sistemas: componentes e permissões de importação. Editorial: unidades, fontes/fichas, versões e revisão; apoio/continuidade, permissões de uso e iteração permitida.
4. Quais componentes ou unidades exigem `/auditar` em sessão limpa, com quais critérios, fontes e versão? Sistemas registra gates; editorial registra critérios/parecer e automação escolhida, sem presumir autorização de publicação.

Apresente premissas, lacunas materiais e tabela `fonte/seção → variante/decisão → destino local`, com diff e orçamento previstos. Aguarde a aprovação que falta; autorização já dada vale para seu escopo. Na reaplicação, compare a versão instalada com a fonte, preserve decisões locais e mostre conflitos antes de substituir.

## Fase 3 — Materialização do Anel 2 (Mecânico Primeiro)
Após minha aprovação, execute nesta ordem estrita:
1. **Imunização Mecânica Primeiro:** Para cada erro real listado, verifique primeiro se pode ser bloqueado por **tipo/schema** ou **regra de linter/teste** no Árbitro Cego (`0 tokens` em `.context/`). Só leve para texto o que a máquina não conseguir verificar.
   - **Editorial:** schema só cobre ficha estruturada; ferramenta só cobre formato/contagem/referência declarados. Sustentação, voz e continuidade exigem confronto com texto/fontes/fichas e revisão; registre limite.
2. **Catálogo de Restrições Negativas (`.context/anti-patterns.md`):**
   - Crie o arquivo usando exclusivamente pares contrastantes **Proibido vs. Permitido** (*Negative Few-Shotting*) baseados em erros reais deste repositório. Zero conselhos vagos.
   - **Editorial:** cada par localiza incidente, trecho proibido/correção, regra, fonte/ficha e prova; sem incidente, índice vazio.
3. **Topologia e Relações (`.context/directory-topology.md`):**
   - **Sistemas:** árvore real, anatomia, grafo decidido e importações permitidas/proibidas.
   - **Editorial:** árvore real, unidades, apoio/continuidade, material de trabalho, revisão e entrega; permissões e prova por relação. Fluxo de revisão pode iterar. Seção inaplicável fica justificada na seleção; não crie diretório/modelo ausente.
4. **Registro de Decisões Arquiteturais (`.context/adr/`):**
   - Crie a pasta `.context/adr/` e materialize as ADRs iniciais (`ADR-001-<slug>.md`, etc.) com Contexto, Decisão, Alternativas Descartadas e Consequências.
   - Em editorial, fixe critérios e efeitos sobre leitor/voz/apoio/continuidade conforme decisões reais.
   - Reforce a regra de imutabilidade: decisões futuras que mudem rumo criam nova ADR marcando a anterior como `Superseded by ADR-NNN`.
5. **Protocolos Completos (`.context/protocols/`):**
   - Selecione as regras comuns e passos do tipo preservando ordem e saídas; garanta a presença dos protocolos de revisão e aprendizado: `02-premortem.md`, `05-auditar.md`, `06-erro-regra.md` e `08-pensamento-profundo.md` (além dos protocolos do Anel 1).
6. **Poda e Recalibração do Tier 0:**
   - Enxugue `.context/invariants.md` movendo detalhes de topologia para `directory-topology.md` e exemplos negativos para `anti-patterns.md`.
   - Garanta que o **Tier 0 somado** (`invariants.md` + `directory-topology.md`) permaneça **≤ 2.500 tokens**.
   - Confira que regras transferidas continuam acessíveis e que invariantes/estado/personalizações anteriores foram preservados no diff. Atualize `.context/state.md` registrando **Anel Ativo: Anel 2 (Coerência)** e listando as ADRs congeladas.

## Fase 4 — Gate de Homologação do Anel 2
1. **Sistemas:** execute o árbitro real no diretório declarado e registre saída/cobertura. **Editorial:** confronte critérios com texto/fontes/fichas e obtenha revisão exigida da versão, com revisor/resultado; execute apenas automação escolhida. Prova ausente fica pendente; instalação não aprova a entrega.
2. Execute uma auditoria rápida de consistência entre `invariants.md`, `directory-topology.md`, `anti-patterns.md` e `.context/adr/*` garantindo **zero contradições** e **zero links quebrados**.
3. Compare antes/depois: seleção de arquivos completos, instruções pessoais, decisões, histórico e evidências preservados; reaplicação sem novos fatos propõe diff vazio.
4. Reporte a contagem aproximada de tokens do Tier 0 (`≤ 2.500`) e de `state.md` (`≤ 1.500`), os arquivos criados/alterados e o próximo passo atômico.

---

### Insumos Iniciais para Promoção (Opcional — preencha se já tiver em mente)
- **Erros reais recorrentes:** `<liste ou deixe para a entrevista>`
- **Decisões para congelar em ADR:** `<liste ou deixe para a entrevista>`