# Critérios Objetivos de Promoção de Anéis (*Pull, not Push*)

> **Princípio Central:** Nunca implante o Meta-Harness inteiro no Dia 1 (*No BDUF*). Todo projeto começa no **Anel 1 (MVH)** e só puxa componentes dos **Anéis 2 e 3** quando uma dor real e mensurável aparece. Governança sem dor ativa vira peso morto, gera fadiga de auditoria e é abandonada.

---

## 1. Mapa de Estágios e Regra de Decisão

| Estágio | Escopo Típico | Custo de Setup | Acionador Oficial (`bootstrap/`) |
| :--- | :--- | :---: | :--- |
| **Anel 1 (MVH)** | Todo projeto novo, script relevante, MVP, estudo ou repositório legado iniciando MH. | ~15–25 min | `bootstrap/01-ativar-anel-1.md` |
| **Anel 2 (Coerência)** | Projetos ativos de médio prazo que já exigem memória estrutural e blindagem contra regressões da IA. | Incremental (~5 min/peça) | `bootstrap/02-promover-anel-2.md` |
| **Anel 3 (Industrial)** | Múltiplos componentes/contratos ou unidades/fontes/revisões; contexto saturando atenção. Sistemas poliglotas são um exemplo. | Sob demanda | `bootstrap/03-promover-anel-3.md` |

---

## 2. Gatilhos de Promoção: Anel 1 $\rightarrow$ Anel 2 (Coerência)

Promova o projeto para o **Anel 2** somente quando **pelo menos 2 sinais** (ou 1 sinal crítico de erro repetitivo) abaixo ocorrerem de fato:

### Sinais Reais que Disparam a Promoção
- [ ] **Duração ou Massa Crítica:** O projeto ultrapassou ~1 semana de trabalho ativo ou passou de ~10 arquivos críticos: lógica/contratos em sistemas; unidades/fontes/revisões em editorial.
- [ ] **Repetição de Erros da IA:** A IA cometeu o **mesmo tipo** de erro arquitetural/de contrato/runtime em sistemas ou de atribuição/continuidade/voz/revisão em editorial 2+ vezes e a trava não pôde ser resolvida 100% por tipo/linter (exigindo `.context/anti-patterns.md`).
- [ ] **Amnésia de Decisões Estruturais:** Em chats novos, a IA voltou a sugerir abordagens já descartadas ou questionou escolhas difíceis de reverter: arquitetura/contrato ou pauta/voz/estrutura/fontes/entrega (exigindo `.context/adr/`).
- [ ] **Crescimento de Fronteiras:** O mapa de pastas e as relações decididas — imports em sistemas, apoio/continuidade/versões em editorial — não cabem mais em 5 linhas dentro de `.context/invariants.md` (exigindo `.context/directory-topology.md`).
- [ ] **Risco de Autoaprovação:** Entregas críticas (segurança, persistência, contratos públicos; ou sustentação factual, continuidade, uso de material e revisão editorial) passaram a exigir revisão adversa separada (**Builder vs. Auditor** via `/auditar`).

Registre data, arquivo/versão e evidência de cada sinal. Erro crítico recorrente deve informar as ocorrências e a cobertura insuficiente da barreira; duração sozinha não ativa o Anel 2.

### Quando NÃO Promover (Anti-Gatilhos)
- O escopo é pequeno e estável: spike/script/utilitário ou texto breve sem dor de memória, fronteira ou revisão adicional.
- Os erros recentes da IA foram resolvidos integralmente no **Nível 1 (Tipos)** ou **Nível 2 (Linter/Testes)** via `/erro-regra` — você não precisa de `anti-patterns.md` se uma ferramenta já cobre integralmente a falha. Em editorial, formato/link não cobre sustentação/continuidade.
- `.context/invariants.md` ainda está confortável abaixo de **800 tokens** e sem conflitos.

### O que Entra na Promoção para o Anel 2
1. `.context/anti-patterns.md` (somente erros reais observados).
2. `.context/directory-topology.md` (árvore real + relações `TOPO-XX`: grafo/permissões em sistemas; apoio/continuidade/revisão em editorial).
3. `.context/adr/` com as decisões estruturais congeladas (`ADR-001+`).
4. Todos os protocolos em `.context/protocols/` (incluindo `02-premortem.md`, `05-auditar.md`, `06-erro-regra.md` e `08-pensamento-profundo.md`).
5. Teto do **Tier 0** (`invariants.md` + `directory-topology.md`) sobe de `1.000` para **`2.500 tokens`**.

---

## 3. Gatilhos de Promoção: Anel 2 $\rightarrow$ Anel 3 (Escala Industrial)

No Anel 3, a promoção é **modular**: você ativa **apenas os componentes** cujo gatilho individual disparou.

### Matriz Modular de Gatilhos do Anel 3

| Componente do Anel 3 | Gatilho Objetivo para Ativar | NÃO Ative Se... |
| :--- | :--- | :--- |
| **`.context/INDEX.md`**; higiene automática se ambiente escolhido | O volume total em `.context/` ultrapassou **~2.000 tokens** ou a IA começou a ignorar regras no meio dos documentos (*lost in the middle*). | Todo o `.context/` ainda cabe confortavelmente abaixo de 1.800 tokens. |
| **`.context/glossary.md`** | A IA começou a inventar sinônimos, nomes de pacotes, tabelas ou códigos de erro inconsistentes entre componentes, ou nomes/personagens/termos/convenções entre unidades editoriais (*semantic drift*). | O domínio é pequeno e as convenções cabem em 5 linhas de `invariants.md`. |
| **`.context/skills/*.md`** | Exatamente a mesma tarefa complexa (ex.: criar novo pacote, novo contrato C-ABI, novo endpoint; revisão de capítulo, atribuição ou continuidade) se repetiu **3 ou mais vezes** com detalhes que a IA esquece. | A tarefa foi feita apenas 1 ou 2 vezes (risco de formalizar abstração prematura). |
| **`.context/workflows/turn-templates.md`** | Prompts livres passaram a gerar ambiguidade de componente/ambiente ou unidade/versão/critério e escopo (IA tocando mais arquivos do que deveria). | A equipe/solo já mantém turnos curtos e inequívocos sem derrapar de escopo. |
| **`.context/workflows/stage-evolution.md`** | O projeto tem múltiplas etapas formais sequenciais (ex.: Zero-Runtime $\rightarrow$ Web $\rightarrow$ Nativo $\rightarrow$ Produção) com capacidades que precisam ser destravadas por fase; em editorial, marcos de pauta/apoio/redação/revisão/entrega aprovados. | O projeto tem escopo contínuo sem travas temporárias de dependência. |
| **`scripts/harness/check-boundaries.mjs`** | Ocorreram violações reais de importação entre camadas/pacotes ou tentativas da IA de inserir supressões (`@ts-ignore`, `biome-ignore`, `#[allow(clippy::...)]`). | O projeto tem 1 única camada plana sem grafo complexo de dependências. |
| **`.context/calibration/adversarial-redteam.md`** | O custo de uma violação arquitetural ou de segurança é alto (ex.: isolamento de sandbox, dados críticos, múltiplos hosts) ou erro editorial de atribuição/continuidade/revisão/publicação exige calibração. Provar recusa e barreira no alcance real do tipo. | O projeto ainda está em exploração aberta com arquitetura volátil. |
| **Introspecção Local (`harness:inspect` / MCP `stdio`)** | Consultar componentes/contratos em sistemas ou unidades/fontes/versões em editorial virou gargalo diário demonstrado; ambiente/interface têm decisão própria. | A navegação nativa de arquivos da IDE/CLI já resolve em segundos. |

---

Para cada módulo, registrar ocorrência, caminho/versão, decisão e alcance. Higiene manual preserva tetos/rotas sem ambiente Node; auditor de imports só cobre regras técnicas; introspecção não é implementada pela promoção. Sem gatilho, omitir módulo e manter fallback/rotas dos componentes instalados.

## 4. Promoção Reversa (Simplificação / *Downsizing*)

O MH v2 não é uma via de mão única. Se perceber **fadiga de auditoria** (aprovar *diffs* no piloto automático, esquecer de atualizar documentos ou gastar > 10% do tempo administrando `.context/`):

1. Execute `/podar` imediatamente.
2. Mova regras para barreiras disponíveis com cobertura equivalente comprovada. Sistemas: tipos, lint e testes. Editorial: formato/contagem/referências automatizáveis; sustento semântico e continuidade permanecem sob revisão.
3. Proponha arquivar/remover Skills ou guias sem consulta nos últimos 30 dias; confira dependências, fontes, versões e evidência antes. Apresente diff e aguarde autorização; preserve caminhos de retomada.
4. Volte o projeto a uma superfície mais leve (ex.: manter `check-boundaries.mjs` no terminal, mas reduzir `.context/` ao mínimo essencial).

---

## 5. Regra de Ouro da Hierarquia (Resumo de Bolso)

Antes de criar **qualquer novo arquivo Markdown** em `.context/`, responda nesta ordem:
1. Um **tipo estrito** ou **schema** resolve? $\rightarrow$ Crie o tipo/schema (`0 tokens`).
2. Uma regra de **linter**, **teste** ou **script no Árbitro Cego** resolve? $\rightarrow$ Crie a trava mecânica (`0 tokens`).
3. Nenhuma máquina consegue checar? $\rightarrow$ Só então adicione a menor unidade textual possível no Anel correspondente.

Em editorial, schema só se há ficha estruturada e ferramenta escolhida; contagem/link não prova sustentação/voz/continuidade.
