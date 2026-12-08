# Guia — Continuidade e manutenção


Fechar registra o que foi validado e o próximo passo; podar remove contexto obsoleto com autorização. Não compactar decisões ainda necessárias nem confundir trabalho em andamento com baseline aprovado.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/07-fechar-e-podar.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/07-fechar-e-podar.md) para `.context/protocols/07-fechar-e-podar.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/fechar` e `/podar` — Handoff Compacto e Higiene Anti-*Context Rot*

- **Comandos:** `/fechar` (fim de turno/sessão) | `/podar` (limpeza de marcos e auditoria de `.context/`)
- **Modo Ativo:** `GOVERNANÇA / HIGIENE DE CONTEXTO`
- **Altitude:** `Controle de Estado e Orçamento de Tokens`
- **Objetivo:** Permitir troca imediata para sessões limpas sem amnésia arquitetural e impedir a degradação cognitiva causada por contexto inchado, obsoleto ou contraditório (*context rot*).

---

## Parte A — Comando `/fechar` (Handoff de Fim de Turno)

### Regras Invioláveis do `/fechar`
1. **Evidência da Versão:** Nunca marque conclusão sem o aceite declarado: comando real com saída **`0`** em sistemas; critérios, evidências e revisão da versão em editorial. Trabalho em andamento ou não validado vai para **Bloqueios / Nota de Handoff**, nunca para o Baseline.
2. **Teto Rígido de `1.500 tokens`:** Se a atualização aproximar `.context/state.md` desse teto, compacte etapas já fechadas em **1 linha** dentro de *Baseline Consolidado* antes de salvar.
3. **Sem Prosa Narrativa:** Escreva em formato telegráfico (caminhos exatos, comandos, hashes/datas e próximo passo indivisível).

**Aplicação editorial das regras:** o baseline registra somente aceite por critérios da versão, com trechos/fontes/fichas, revisor e resultado. Pendência de fonte, norma, revisão ou autorização de publicação fica explícita; conclusão da instalação não aprova a obra. Automação cobre só o que verifica.

### Procedimento Obrigatório (`/fechar` — 4 Passos)
1. **Conferir Realidade no Disco:** Execute `git status --short` (se disponível) e verifique o último resultado real do Árbitro Cego na sessão.
   - **Editorial:** confira unidade/versão atual contra a revisada; alteração posterior exige verificação pertinente. Localize critérios, fontes/fichas e revisão, sem inventar resultado.
2. **Atualizar `.context/state.md` Cirurgicamente:**
   - Atualize **Cabeçalho de Controle** (Fase, Anel ativo, Modo/Altitude sugeridos para o próximo chat e último gate verde).
   - Se um marco inteiro foi encerrado, mova os detalhes para **1 única linha** em *Baseline Consolidado*.
   - Reescreva **Próximo Passo Atômico** com a próxima entrega indivisível, arquivos alvo, critério de pronto e comando sugerido (`/descobrir` ou `/executar`).
   - Atualize **Bloqueios/Premissas**, **Decisões Congeladas** (apontando para novas ADRs, se criadas) e **Nota do Último Handoff** (máximo 5 linhas — incluindo caminhos descartados caso tenha havido erro ou *2-Strike Reset*).
   - **Editorial:** conserve caminhos da evidência, ressalvas, pendências e continuidade; registre norma/fonte/revisão ainda ausente e publicação não autorizada.
3. **Verificar Orçamento:** Estime a contagem de tokens de `.context/state.md` (`caracteres / 4`) e confirme que está **≤ 1.500 tokens**.
4. **Entregar Resumo de Commit (se Git adotado):** Exiba o *diff* curto aplicado em `.context/state.md` e sugira uma mensagem objetiva de `git commit`.

---

## Parte B — Comando `/podar` (Higiene e Poda Anti-*Context Rot*)

Execute ao concluir cada grande marco/etapa ou sempre que sentir a IA perdendo aderência às regras.

### Procedimento Obrigatório (`/podar` — 5 Verificações)
1. **Auditoria Mecânica (Anel 3 com Node/script instalado e habilitado):** Execute `node scripts/harness/check-context-hygiene.mjs` (ou script equivalente do projeto) e colete o relatório bruto. Sem automação, confira tamanhos, arquivos e links manualmente, registrando método/alcance. Não invente comando/saída; script não revisa conteúdo editorial.
2. **Orçamentos de Tokens:** Verifique cada camada (`1 token ≈ 4 chars`):
   - `invariants.md` (Anel 1): **≤ 1.000 tokens**;
   - Tier 0 combinado (`invariants.md` + `directory-topology.md`, Anéis 2–3): **≤ 2.500 tokens**;
   - `.context/state.md`: **≤ 1.500 tokens**;
   - Guias/Skills individuais: **≤ 1.200 tokens** cada.
3. **Caça a Obsolescência e Contradições:**
   - Procure regras substituídas por ADRs novas (`Superseded`) que ainda sobrevivem em guias ou templates;
   - Procure conselhos genéricos ("código limpo", "boas práticas") e proponha exclusão imediata.
   - **Editorial:** confronte pauta/voz/norma/ficha e edição da fonte; preserve a ligação da afirmação à versão consultada.
4. **Migração para Mecânico (Redução de `anti-patterns.md`):**
   - Verifique se algum `AP-XX` já está coberto por compilador, tipo, linter ou teste automatizado. Se sim, proponha **apagá-lo** de `.context/anti-patterns.md`.
   - Se algum `AP-XX` puder ser facilmente convertido em regra de linter/teste hoje, sinalize para `/erro-regra`.
   - Exija equivalência de cobertura, prova negativa e controle válido antes de remover AP. Editorial: formato/link não prova sustentação/continuidade; mantenha regra semântica residual.
5. **Integridade Referencial e Órfãos:**
   - Verifique se todo caminho citado em `AGENTS.md`, ponteiros de IDE e `.context/INDEX.md` existe no disco;
   - No Anel 3, sinalize qualquer arquivo em `.context/` ausente de `.context/INDEX.md`.

   - **Editorial:** fontes, fichas, versões e revisões devem continuar acessíveis; atualizar referências antes de arquivar/remover alvo. Não apagar fonte para caber no estado.

### Regra de Segurança na Poda
- Apresente primeiro o **Relatório de Poda + Plano de Remoção** e aguarde confirmação humana antes de apagar regras ou arquivos de `.context/`.

---

Depois da aplicação autorizada, confira links, orçamentos e aceite pertinente; registre resultado/pendências no estado. Handoff inclui versão, prova e ação possível sem reconstruir conversa. Commit e publicação dependem da autorização correspondente.

## Formato Obrigatório de Saída

### Saída de `/fechar`
```markdown
## [HANDOFF] `.context/state.md` Atualizado
- **Validado no Terminal:** `<comando>` (`exit 0`) | `Sem alteração de código`
- **Tamanho estimado (`state.md`):** `~<N> tokens` (teto: 1.500)
- **Próximo Passo Atômico:** `<1 linha exata + comando sugerido>`
- **Sugestão de Commit:** `<tipo(escopo): descrição curta>`
```

### Saída de `/podar`
```markdown
## [PODA DE CONTEXTO] Diagnóstico de Higiene

| Alvo / Camada | Tamanho Estimado | Teto | Status | Ação Proposta |
| :--- | :---: | :---: | :---: | :--- |
| Tier 0 | `~<N> tokens` | `1.000 / 2.500` | `OK \| ESTOURO` | `<nenhuma ou poda>` |
| `.context/state.md` | `~<N> tokens` | `1.500` | `OK \| ESTOURO` | `<compactar marco X>` |
| Links / Órfãos | `<N> erros` | `0` | `OK \| FALHA` | `<corrigir/indexar>` |

### Itens Propostos para Remoção / Compactação
1. **`<arquivo:seção>`** — *Motivo:* `Obsoleto por ADR-NNN | Coberto por linter/tipo | Genérico | Acima do teto`
2. `<...>`

Deseja que eu aplique este *diff* de limpeza agora?
```
