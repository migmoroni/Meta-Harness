---
name: mh-executar-plano
description: >-
  Use this skill when the user wants to automatically execute an approved
  multi-phase plan in `docs/plans/<slug>/` in controlled batches, composing the
  repository's local Meta-Harness protocols (`04-executar`, `05-auditar`,
  `07-fechar-e-podar`, and `09-recusa-e-parada` as circuit breaker).
---

# Execução Assistida de Plano (`mh-executar-plano`)

Executa um plano **já aprovado** em `docs/plans/<slug>/` em lotes controlados, acionando os controles atômicos locais do Meta-Harness a cada fase e interrompendo imediatamente diante de qualquer disjuntor.

## 1. Gate de entrada (obrigatório)

1. **Instância local:** confirme que `AGENTS.md` e `.context/` (`invariants.md`, `state.md`) existem. Se faltarem, pare e acione a skill `mh-kit`.
2. **Plano aprovado com Árbitro Cego:** confirme que `docs/plans/<slug>/README.md` existe, está aprovado pelo humano e declara um comando verificável (`exit 0`) para cada fase do lote. **Proibido** rodar em lote sobre pedido solto, rascunho não aprovado ou fase sem verificação objetiva (acione `mh-planejar` ou *Stop & Ask*).
3. **Composição sem duplicação:** para cada protocolo citado abaixo, leia `.context/protocols/<arquivo>` integralmente se instalado; se for opcional ausente (Anel 1), use a **Execução Mínima (fallback)** da tabela do `AGENTS.md` local.
4. **Tamanho do lote e commits:**
   - Sem intervalo especificado pelo humano, execute **no máximo 3 fases por disparo** a partir da próxima fase pendente em `.context/state.md`.
   - Com intervalo explícito (ex.: `fases 2-5` ou `todas`), respeite o intervalo mantendo integralmente todos os disjuntores da seção 3.
   - **Nunca** execute `git commit` sem autorização explícita do humano. Se autorizado, faça 1 commit atômico por fase verde.

## 2. Loop controlado (1 fase por vez)

Leia `AGENTS.md`, `.context/invariants.md`, `.context/state.md` e `docs/plans/<slug>/README.md` uma vez na abertura (mais `directory-topology.md`, `anti-patterns.md` e `INDEX.md`, se existirem). Para cada fase `N` do lote:

1. **Leitura cirúrgica:** leia **apenas** `docs/plans/<slug>/fases/0N-*.md` (se o plano estiver dividido em arquivos) e os arquivos/contratos estritamente tocados pela fase `N`. Nunca carregue todas as fases futuras de uma vez.
2. **Execução (`04-executar.md`):** siga o pipeline *Contract-First* completo (Pré-Voo → Contrato → Teste → Implementação Mínima → Árbitro Cego `exit 0`), preservando **Imutabilidade Assimétrica** e zero refatoração carona.
3. **Auditoria adversa (`05-auditar.md`) quando a fase estiver marcada `mh:auditar: Sim` (ou for estrutural/crítica):**
   - **Se o ambiente suportar subagente isolado sem histórico herdado:** delegue a auditoria do `git diff` da fase a um subagente limpo (fornecendo apenas o diff, `.context/` pertinente e os critérios da fase). Só avance se o veredito for **`APROVADO`**.
   - **Se o ambiente não suportar subagente isolado:** execute o passo 4 abaixo (salvando progresso da fase) e **pause o lote**, pedindo ao humano para rodar `mh:auditar` em sessão limpa antes de continuar na fase `N + 1`.
4. **Fechamento da fase (`07-fechar-e-podar.md` — `mh:fechar`):** imediatamente após o Árbitro Cego `exit 0` (e auditoria aprovada, quando executada), atualize `.context/state.md` compactando a fase `N` em **1 linha** no baseline e registrando a fase `N + 1` como *Próximo Passo Atômico*.

## 3. Disjuntores de parada imediata (`09-recusa-e-parada.md`)

Interrompa o lote **imediatamente** (mantendo em `.context/state.md` tudo que já foi validado nas fases anteriores) ao detectar qualquer um destes eventos:

- **Stop & Ask:** ambiguidade estrutural, dependência externa não aprovada, conflito com `.context/` ou ADR, ou necessidade de alterar arquivos fora do escopo da fase.
- **Violação de invariante:** interrompa sem gerar código violador e emita a **Recusa em 3 passos**.
- **2-Strike Reset:** duas tentativas consecutivas falharem no mesmo erro na fase atual — entregue resumo de até 5 linhas (sintoma, 2 hipóteses descartadas, arquivos tocados) e solicite sessão limpa.
- **Auditoria `REPROVADO`:** só corrija e re-audite automaticamente se for ajuste pontual dentro do contrato da fase (contando no *2-Strike Reset*); se exigir mudança de contrato ou escopo, pause e pergunte.
- **Fase crítica sem Auditor isolado** (conforme passo 2.3).

## 4. Relatório consolidado do lote

Ao concluir ou pausar o lote, reporte de forma objetiva:
1. **Desfecho:** `Lote concluído` | `Plano concluído` | `Pausado na Fase N (<disjuntor>)`.
2. **Resumo por fase:** tabela `# | Status | Árbitro Cego | Auditoria | Commit`.
3. **Arquivos criados/alterados** no lote (lista direta).
4. **Pendências e retomada:** se pausado, o bloqueio exato e a decisão necessária; se concluído, a próxima fase pronta em `.context/state.md`.
