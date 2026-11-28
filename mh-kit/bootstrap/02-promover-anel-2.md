# Prompt de Promoção — Subir Projeto do Anel 1 para o Anel 2 (Coerência — MH v2)

Execute a promoção controlada deste repositório do **Anel 1 (MVH)** para o **Anel 2 (Coerência)** seguindo o princípio **Pull, not Push** e a **Hierarquia das Barreiras**. Não altere lógica de negócio nem código de produção fora de ajustes estritamente mecânicos de validação aprovados por mim.


**Fontes e reaplicação:** use os moldes de `template-base/templates/anel-2/` e os cartões de `template-base/protocols/`. Scripts selecionados vêm de `template-base/guardrails/`. Consulte os guias equivalentes na matriz; instale apenas itens aprovados e preserve personalizações após comparar diferenças.


**Aplicação por contexto:** preserve o perfil e escopo registrados nos invariantes. Em produção editorial, camadas representam unidades, fontes e etapas de revisão; contratos são pauta/critérios. Regras de imports, compilação e linter só são instaladas se aplicáveis. O gate editorial registra evidências e revisão em sessão limpa; sem runner não invente comando. Instale automação de higiene quando houver ambiente escolhido para executá-la, preservando a curadoria e os tetos em qualquer caso.

---

## Fase 1 — Auditoria de Gatilhos (*Modo Descoberta*)
Antes de propor novos arquivos:
1. Leia `AGENTS.md`, `.context/invariants.md`, `.context/state.md` e inspecione a árvore atual do repositório e o histórico recente (`git log -n 15 --oneline`, se disponível).
2. Verifique quais gatilhos reais do **Anel 2** foram disparados:
   - [ ] Projeto passou de ~1 semana de trabalho ativo ou ultrapassou ~10 arquivos críticos;
   - [ ] A IA repetiu o mesmo tipo de erro arquitetural, de tipagem ou de contrato mais de uma vez;
   - [ ] Decisões difíceis de reverter estão sendo reabertas ou esquecidas entre sessões;
   - [ ] `.context/invariants.md` começou a ficar inchado (perto ou acima de 1.000 tokens);
   - [ ] Entregas críticas exigem revisão independente (**Builder vs. Auditor**).
3. Se **nenhum** gatilho acima for real, **alerte-me imediatamente** contra burocracia antecipada e aguarde confirmação.

## Fase 2 — Coleta de Insumos e Plano de Promoção (*Stop & Ask*)
Apresente o diagnóstico da Fase 1 e faça **no máximo 4 perguntas objetivas** sobre o que não estiver evidente no repositório:
1. Quais **2 a 5 erros reais** a IA cometeu recentemente que precisamos impedir para sempre?
2. Quais **decisões arquiteturais estruturais** já foram tomadas e devem ser congeladas como ADRs iniciais (`ADR-001`, `ADR-002`...)?
3. Quais são as **camadas/diretórios principais** e qual direção de importação deve ser estritamente proibida?
4. Quais módulos ou entregas passam a exigir execução obrigatória de `/auditar` em sessão limpa antes de commitar?

Apresente também a seção **"Premissas não verificadas"** e **PARE aguardando minha aprovação**.

## Fase 3 — Materialização do Anel 2 (Mecânico Primeiro)
Após minha aprovação, execute nesta ordem estrita:
1. **Imunização Mecânica Primeiro:** Para cada erro real listado, verifique primeiro se pode ser bloqueado por **tipo/schema** ou **regra de linter/teste** no Árbitro Cego (`0 tokens` em `.context/`). Só leve para texto o que a máquina não conseguir verificar.
2. **Catálogo de Restrições Negativas (`.context/anti-patterns.md`):**
   - Crie o arquivo usando exclusivamente pares contrastantes **Proibido vs. Permitido** (*Negative Few-Shotting*) baseados em erros reais deste repositório. Zero conselhos vagos.
3. **Topologia e Grafo Unidirecional (`.context/directory-topology.md`):**
   - Documente a árvore física canônica e a tabela explícita de **Importações Permitidas vs. Proibidas** por camada.
4. **Registro de Decisões Arquiteturais (`.context/adr/`):**
   - Crie a pasta `.context/adr/` e materialize as ADRs iniciais (`ADR-001-<slug>.md`, etc.) com Contexto, Decisão, Alternativas Descartadas e Consequências.
   - Reforce a regra de imutabilidade: decisões futuras que mudem rumo criam nova ADR marcando a anterior como `Superseded by ADR-NNN`.
5. **Protocolos Completos (`.context/protocols/`):**
   - Garanta a presença dos protocolos de revisão e aprendizado: `02-premortem.md`, `05-auditar.md`, `06-erro-regra.md` e `08-pensamento-profundo.md` (além dos protocolos do Anel 1).
6. **Poda e Recalibração do Tier 0:**
   - Enxugue `.context/invariants.md` movendo detalhes de topologia para `directory-topology.md` e exemplos negativos para `anti-patterns.md`.
   - Garanta que o **Tier 0 somado** (`invariants.md` + `directory-topology.md`) permaneça **≤ 2.500 tokens**.
   - Atualize `.context/state.md` registrando **Anel Ativo: Anel 2 (Coerência)** e listando as ADRs congeladas.

## Fase 4 — Gate de Homologação do Anel 2
1. Execute o comando do **Árbitro Cego** no terminal e comprove saída `0`.
2. Execute uma auditoria rápida de consistência entre `invariants.md`, `directory-topology.md`, `anti-patterns.md` e `.context/adr/*` garantindo **zero contradições** e **zero links quebrados**.
3. Reporte a contagem aproximada de tokens do Tier 0 (`≤ 2.500`) e de `state.md` (`≤ 1.500`), os arquivos criados/alterados e o próximo passo atômico.

---

### Insumos Iniciais para Promoção (Opcional — preencha se já tiver em mente)
- **Erros reais recorrentes:** `<liste ou deixe para a entrevista>`
- **Decisões para congelar em ADR:** `<liste ou deixe para a entrevista>`