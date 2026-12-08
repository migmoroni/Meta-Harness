# Guia — Roteamento de contexto

Registre apenas arquivos instalados e caminhos reais. Remova linhas opcionais não adotadas e acrescente os guias escolhidos. O índice escolhe contexto por intenção/diretório; não manda carregar tudo.

## Quando e como aplicar

Anel 3 ao crescer o contexto; atualizar no mesmo commit de criação/movimentação.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-3/INDEX.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-3/INDEX.tpl.md) para preencher `.context/INDEX.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Índice Mestre e Roteador Determinístico de Contexto — <NOME DO PROJETO>

> **Regra de Carregamento Seletivo (*Tiered Context*):** Nenhum agente deve ler todo o diretório `.context/` de uma vez. Carregue obrigatoriamente o **Tier 0** no boot e use a **Tabela de Roteamento** abaixo para carregar apenas os documentos de **Tier 1** e **Tier 2** exigidos pelo diretório alvo ou pela natureza da tarefa.
> **Regra Zero Órfãos:** Todo arquivo criado dentro de `.context/` (exceto ADRs individuais dentro de `.context/adr/`) deve estar explicitamente registrado neste índice no mesmo commit.

---

**Montagem por seção:** árvore, perfil, estado e gatilhos aprovados determinam arquivos. Use caminhos completos relativos à raiz, mantenha apenas opcionais instalados e registre inaplicabilidade na seleção. Fonte/manuscrito permanece no produto; consulte a passagem necessária.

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

**Boot nos dois contextos:** estado e perfil escolhido permanecem obrigatórios apesar da classificação em tiers; topologia, AP e INDEX são lidos quando instalados, conforme AGENTS. Sistemas carrega componente/contrato/superfície pertinente; editorial carrega unidade/assunto/voz/fontes/fichas/revisão pertinentes, sem tratar fonte extensa como guia obrigatório.

## 2. Inventário Registrado de Arquivos (Auditado por `check-context-hygiene.mjs`)

<!-- Mantenha todos os caminhos exatos relativos à raiz do repositório para validação automática de links e detecção de arquivos órfãos. -->

A lista é exemplo de inventário: selecione apenas arquivos existentes e acrescente todos os instalados, incluindo INDEX, árbitro e perfil. Os campos opcionais abaixo não ordenam instalação. Confira disco e rotas; lacuna obrigatória exige decisão.

### Tier 0 — Boot Obrigatório
- `.context/invariants.md`
- `.context/directory-topology.md`

### Tier 1 — Skills e Guias de Domínio (Sob Demanda)
- `.context/skills/<ex-contratos-dominio>.md`
- `.context/skills/<ex-implementacao-camada>.md`
- `.context/skills/<ex-build-e-empacotamento>.md`
<!-- Adicione aqui eventuais `.context/guides/*.md` somente quando o domínio realmente exigir -->

### Tier 2 — Governança, Fluxos, Protocolos e Calibração
- `.context/INDEX.md`
- `.context/arbiter-guide.md`
- `<.context/guides/perfil-escolhido.md>`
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

Em editorial, indexe guias de voz/termos/critérios adotados; em sistemas, specs apenas se existem. Fontes e texto do produto são referenciados por caminho real na rota, sem inflar o inventário de governança.

## 3. Tabela de Roteamento Determinístico por Caminho e Intenção

Antes de editar ou planejar em qualquer diretório abaixo, carregue **exclusivamente** os arquivos listados na linha correspondente (além do Tier 0 e `state.md`):

**Desenvolvimento de sistemas:** preencha a tabela com a árvore e contratos locais. Cada referência obrigatória deve existir; caminhos abreviados nos exemplos abaixo devem ser materializados com `.context/` na instância.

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

### Produção editorial — rotas junto à tarefa

| Intenção/caminho real | Material e contexto pertinentes | Turno/comando |
| :--- | :--- | :--- |
| Pauta/critério da unidade | Briefing, limites, voz, fontes/ficha | CONTRACT / executar |
| Redação/revisão localizada | Unidade/versão, contrato e Skill adotada | IMPL / executar |
| Continuidade/referências | Unidades, pauta/ficha, termos e critérios | INTEGRATION / executar |
| Trecho reprovado | Diagnóstico, critério, fonte/ficha e versão | FIX / diagnosticar |

Decisão, auditoria, recusa e fechamento mantêm os cartões comuns com provas do tipo. Rotas de estágios/calibração/Skills só exigem arquivos instalados; opcionais ausentes usam o fallback do AGENTS. Rota obrigatória ausente exige correção/decisão, sem adivinhar arquivo.

## 4. Regras Operacionais de Manutenção deste Índice

1. **Orçamento por Turno:** Em um turno típico de execução, o agente deve carregar apenas `Tier 0` + `state.md` + `1 Skill` + `anti-patterns.md` (mantendo a sobrecarga de contexto governamental baixa e previsível).
2. **Sincronia Obrigatória:** Criar, renomear ou excluir qualquer arquivo em `.context/` exige atualização deste `INDEX.md` no mesmo commit.
3. **Validação Mecânica (quando Node e script adotados):** O script `node scripts/harness/check-context-hygiene.mjs` (parte do comando do Árbitro Cego no Anel 3) reprova o build caso encontre links quebrados aqui ou documentos órfãos fora deste índice.
Sem ambiente de automação, confira arquivos, caminhos, órfãos e tetos manualmente e registre método/resultado. Em ambos os tipos, renomeação/remoção preserva referências, evidências e personalizações; mudança durável vai a ADR/estado. Higiene não aprova conteúdo.
