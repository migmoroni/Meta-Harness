# Índice Mestre e Roteador Determinístico de Contexto — <NOME DO PROJETO>

> **Regra de Carregamento Seletivo (*Tiered Context*):** Nenhum agente deve ler todo o diretório `.context/` de uma vez. Carregue obrigatoriamente o **Tier 0** no boot e use a **Tabela de Roteamento** abaixo para carregar apenas os documentos de **Tier 1** e **Tier 2** exigidos pelo diretório alvo ou pela natureza da tarefa.
> **Regra Zero Órfãos:** Todo arquivo criado dentro de `.context/` (exceto ADRs individuais dentro de `.context/adr/`) deve estar explicitamente registrado neste índice no mesmo commit.

---

## 1. Arquitetura de Camadas (*Tiered Context*)

```text
┌────────────────────────────────────────────────────────────────────────┐
│ TIER 0 — NÚCLEO SEMPRE ATIVO (Teto Combinado: ≤ 2.500 tokens)          │
│ • `.context/invariants.md`         (Axiomas, stack e Árbitro Cego)     │
│ • `.context/directory-topology.md` (Árvore física e grafo de imports)  │
│ ► Lido obrigatoriamente no boot de toda sessão.                        │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Carregamento sob demanda por escopo
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ TIER 1 — SKILLS E GUIAS DE DOMÍNIO / SUPERFÍCIE (≤ 1.200 tokens cada)  │
│ • `.context/skills/<skill-a>.md`   (Playbook de tarefa repetida 3+x)   │
│ • `.context/skills/<skill-b>.md`   (Playbook de camada ou linguagem)   │
│ • `.context/guides/<dominio>.md`   (Guia específico de superfície/SO)  │
│ ► Carregado apenas quando o diretório alvo acionar a linha da tabela.  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Carregamento pontual por necessidade
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│ TIER 2 — REFERÊNCIA, FLUXOS, RESTRIÇÕES E CALIBRAÇÃO                   │
│ • `.context/state.md`              (Estado vivo — ≤ 1.500 tokens)      │
│ • `.context/anti-patterns.md`      (Pares Proibido vs. Permitido)      │
│ • `.context/glossary.md`           (Nomes, erros e CLI canônicos)      │
│ • `.context/adr/`                  (Decisões arquiteturais imutáveis)  │
│ • `.context/protocols/`            (Cartões Cognitivos dos comandos /) │
│ • `.context/workflows/`            (Templates de turno e estágios)     │
│ • `.context/specs/`                (Schemas detalhados / contratos)    │
│ • `.context/calibration/`          (Suíte Red-Teaming e higiene)       │
└────────────────────────────────────────────────────────────────────────┘
```

---

Mantenha somente módulos efetivamente ativados: dois sinais de complexidade ou erro crítico recorrente justificam Anel 2; gargalo comprovado justifica cada módulo do Anel 3. Não copie opcionais para preencher o índice. O estado e o perfil são lidos no boot, mesmo classificados como referência.

## 2. Inventário Registrado de Arquivos (Auditado por `check-context-hygiene.mjs`)

<!-- Preencha caminhos reais e remova rotas de módulos não ativados; mantenha os cartões essenciais 01, 03, 04, 07, 09. -->

### Tier 0 — Boot Obrigatório
- `.context/invariants.md`
- `.context/directory-topology.md`

### Tier 1 — Skills e Guias de Domínio (Sob Demanda)
- `.context/skills/<ex-contratos-dominio>.md`
- `.context/skills/<ex-implementacao-camada>.md`
- `.context/skills/<ex-build-e-empacotamento>.md`
<!-- Adicione aqui eventuais `.context/guides/*.md` somente quando o domínio realmente exigir -->

### Tier 2 — Governança, Fluxos, Protocolos e Calibração
- `.context/arbiter-guide.md`
- `.context/guides/desenvolvimento-sistemas.md`
- `.context/state.md`
- `.context/anti-patterns.md`
- `.context/glossary.md`
- `.context/workflows/turn-templates.md`
- `.context/workflows/stage-evolution.md`
- `.context/guides/introspection-mcp.md`
- `.context/calibration/adversarial-redteam.md`
- `.context/protocols/01-descobrir.md`
- `.context/protocols/02-premortem.md`
- `.context/protocols/03-diagnosticar.md`
- `.context/protocols/04-executar.md`
- `.context/protocols/05-auditar.md`
- `.context/protocols/06-erro-regra.md`
- `.context/protocols/07-fechar-e-podar.md`
- `.context/protocols/08-pensamento-profundo.md`
- `.context/protocols/09-recusa-e-parada.md`

---

## 3. Tabela de Roteamento Determinístico por Caminho e Intenção

Antes de editar ou planejar em qualquer diretório abaixo, carregue **exclusivamente** os arquivos listados na linha correspondente (além do Tier 0 e `state.md`):

| Caminho Alvo ou Intenção da Tarefa | Arquivos Obrigatórios (Tier 1 / Tier 2) | Template de Turno / Comando |
| :--- | :--- | :--- |
| `<ex.: src/contracts/** ou packages/*/shared/**>` | `skills/<contratos>.md`, `glossary.md`, `anti-patterns.md` | `[CONTRACT]` / `/executar` |
| `<ex.: src/domain/**>` | `skills/<dominio>.md`, `anti-patterns.md`, `glossary.md` | `[IMPL]` / `/executar` |
| `<ex.: src/infra/** ou adapters/**>` | `skills/<infra>.md`, `anti-patterns.md`, `specs/<schema>.md` | `[IMPL]` / `/executar` |
| `<ex.: src/ui/** ou apps/**>` | `skills/<ui>.md`, `anti-patterns.md` | `[INTEGRATION]` / `/executar` |
| `<ex.: scripts/harness/** ou .context/**>` | `workflows/stage-evolution.md`, `calibration/adversarial-redteam.md` | `/podar` / `/auditar` |
| Diagnóstico de erro / regressão em qualquer camada | `protocols/03-diagnosticar.md`, `anti-patterns.md` + Skill da camada | `[FIX]` / `/diagnosticar` |
| Decisão arquitetural / escopo aberto / trade-offs | `protocols/01-descobrir.md`, `protocols/02-premortem.md`, `adr/` relevante | `/descobrir` / `/premortem` |
| Revisão adversa pré-commit | `protocols/05-auditar.md`, `anti-patterns.md` + `directory-topology.md` | `/auditar` |
| Pedido suspeito ou em conflito com invariantes | `protocols/09-recusa-e-parada.md`, `anti-patterns.md` | Recusa em 3 passos |

---

## 4. Regras Operacionais de Manutenção deste Índice

1. **Orçamento por Turno:** Em um turno típico de execução, o agente deve carregar apenas `Tier 0` + `state.md` + `1 Skill` + `anti-patterns.md` (mantendo a sobrecarga de contexto governamental baixa e previsível).
2. **Sincronia Obrigatória:** Criar, renomear ou excluir qualquer arquivo em `.context/` exige atualização deste `INDEX.md` no mesmo commit.
3. **Validação Mecânica:** O script `node scripts/harness/check-context-hygiene.mjs` (parte do comando do Árbitro Cego no Anel 3) reprova o build caso encontre links quebrados aqui ou documentos órfãos fora deste índice.
