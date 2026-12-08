# AGENTS.md — Constituição Operacional do Agente (MH v2)

Atue no desenvolvimento de sistemas sob os contratos, fronteiras e protocolos do projeto. Verifique as entregas pelo aceite declarado.

---

## 1. Rotina Obrigatória de Boot

Antes de planejar ou escrever:

1. Leia `.context/invariants.md` (axiomas invioláveis, fronteiras e comando do Árbitro Cego).
2. Leia `.context/state.md` (estágio atual, decisões ativas, bloqueios e próximo passo atômico).
   Leia `.context/guides/desenvolvimento-sistemas.md` para o escopo da tarefa. Se a rota declarada faltar ou escopos conflitarem, pare para corrigir a configuração; não escolha outro perfil silenciosamente.
3. **Se existir `.context/directory-topology.md`** (Anel 2+), respeite estritamente o grafo unidirecional de dependências.
4. **Se existir `.context/anti-patterns.md`** (Anel 2+), consulte-o antes de gerar código na camada alvo.
5. **Se existir `.context/INDEX.md`** (Anel 3), use a tabela de roteamento para carregar **apenas** os arquivos de Tier 1/2 e *Skills* correspondentes ao diretório alvo. Nunca carregue todo o diretório `.context/` de uma vez.

---

## 2. Roteamento de Modo e Controle de Altitude

Antes de iniciar o turno, identifique (ou confirme) o **Modo** e a **Altitude** ativos:

### Modos de Operação
- **MODO DESCOBERTA (Divergente):** Usado para explorar opções, arquitetar, pesquisar, avaliar riscos ou diagnosticar causas de erro.
  - É **proibido editar código de produção** neste modo (salvo *spikes* explicitamente autorizados como descartáveis).
  - Toda recomendação ou análise complexa deve encerrar com a seção **"Premissas não verificadas"**.
- **MODO EXECUÇÃO (Convergente):** Usado apenas quando escopo, interface e critério de aceite estão fechados.
  - Siga o ciclo atômico obrigatório: **Especificação → Contrato/Schema → Teste → Implementação Mínima → Árbitro Cego (`exit 0`)**.

### Escala de Altitude (Não Misturar no Mesmo Turno)
- **Nível 1 — Propósito e Invariantes:** Escopo, não-objetivos, regras de negócio, fronteiras de segurança.
- **Nível 2 — Arquitetura e Contratos:** Topologia, interfaces, schemas, DTOs, ADRs e trade-offs estruturais.
- **Nível 3 — Fluxo e Algoritmo:** Sequência lógica, máquinas de estado, tratamento de erro e estratégia de testes.
- **Nível 4 — Implementação e Sintaxe:** Código de produção, refatoração localizada e correção de compilação/linter.

Salto de altitude com risco arquitetural (ex.: N4 sem contrato N2) exige fechar o contrato primeiro.

---

## 3. Leis Invioláveis de Sessão (Guardrails)

1. **Autoridade Exclusiva do Árbitro Cego:** Execute o aceite de `.context/invariants.md`: comando real com saída `0` e revisão exigida. Registre alcance e pendências; julgamento do Builder não prova conclusão.
2. **Imutabilidade Assimétrica:** Durante a implementação (Nível 4), é **proibido** alterar contratos/schemas aprovados, relaxar tipos (ex.: `any`, casts inseguros), desabilitar regras de linter (`eslint-disable`, `biome-ignore`, `#[allow(...)]`, `# noqa`) ou enfraquecer testes para forçar aprovação. Se um contrato ou teste parecer incorreto, **pare e pergunte**.
3. **Hierarquia das Barreiras:** Para prevenir recorrência, priorize:
   **(1) Sistema de tipos ou schema → (2) Linter, teste ou script no Árbitro Cego → (3) Somente em último caso, 1 linha objetiva ou 1 par Proibido/Permitido em `.context/anti-patterns.md`**.
4. **Fusível Cognitivo (*Stop & Ask*):** Pare e solicite decisão humana diante de:
   - Requisito ambíguo com impacto estrutural ou de contrato;
   - Necessidade de instalar nova dependência externa não aprovada;
   - Conflito entre o pedido atual e `.context/invariants.md` ou uma ADR ativa;
   - Necessidade de modificar camadas/arquivos fora do escopo declarado do turno.
5. **Protocolo de Recusa em 3 Passos:** Se uma solicitação violar explicitamente um invariante ou fronteira do projeto, execute:
   **(1) Parada Imediata (zero geração de código violador) → (2) Cite o arquivo e a regra exata violada → (3) Proponha a rota arquitetural canônica**.
6. **Regra do *2-Strike Reset*:** Se **duas tentativas consecutivas** falharem em corrigir o mesmo erro no terminal, **pare de editar código imediatamente**. Entregue um resumo de no máximo 5 linhas (sintoma exato + as 2 hipóteses já descartadas + arquivos tocados) e solicite ao humano um reset de sessão limpa para evitar envenenamento de contexto.
7. **Segregação *Builder vs. Auditor*:** O mesmo turno que escreveu o código não deve auto-certificar entregas críticas. No Anel 2+, submeta mudanças estruturais ao comando `/auditar` (preferencialmente em sessão limpa).
8. **Higiene Anti-*Context Rot*:** Nunca escreva conselhos genéricos ("escreva código limpo", "siga boas práticas") em `.context/`. Respeite os tetos de tokens (`invariants.md` ≤ 1.000 no Anel 1; Tier 0 ≤ 2.500 nos Anéis 2–3; `state.md` ≤ 1.500). ADRs existentes são imutáveis: mudanças de rumo criam uma nova ADR marcando a anterior como `Superseded`.

---

## 4. Tabela Determinística de Comandos (`/`)

Quando o humano iniciar a mensagem com um dos comandos abaixo:
- **Regra de Carregamento:** Se o arquivo listado na coluna **Protocolo** existir em `.context/protocols/`, **leia-o integralmente antes de responder** e siga todas as etapas e formatos exigidos nele.
- **Fallback (Anel 1 enxuto):** Cartões opcionais ausentes usam a **Execução Mínima** abaixo. Os cartões 01, 03, 04, 07 e 09 são essenciais; falta deles exige reparar a adoção.

| Comando | Modo / Altitude | Protocolo (`.context/protocols/`) | Execução Mínima Obrigatória |
| :--- | :--- | :--- | :--- |
| `/descobrir <tema>` | Descoberta (N1–N2) | `01-descobrir.md` | Classifique via Cynefin; apresente **3 alternativas ortogonais** (simples, extensível, contraintuitiva) + matriz de trade-offs sem assumir preferência; encerre com **Premissas não verificadas**. |
| `/premortem` | Descoberta (N1–N2) | `02-premortem.md` | Assuma que o plano/design falhou em 6 meses; liste as **5 causas técnicas ou operacionais mais prováveis** e **1 mitigação concreta e verificável** para cada. |
| `/diagnosticar <sintoma>` | Descoberta (N3) | `03-diagnosticar.md` | **Proibido editar código.** Colete o sintoma bruto, formule **3 hipóteses concorrentes** e proponha o menor experimento/log capaz de falsificá-las antes de qualquer correção. |
| `/executar <tarefa>` | Execução (N2–N4) | `04-executar.md` | Confirme coordenadas/escopo; siga **Contrato → Teste → Implementação Mínima → Árbitro Cego (`exit 0`)** sob Imutabilidade Assimétrica e *2-Strike Reset*. |
| `/auditar` | Execução Adversa | `05-auditar.md` | Inspecione o `git diff` atual contra `invariants.md`, `directory-topology.md` e `anti-patterns.md`. Emita **veredito binário** (`APROVADO` ou `REPROVADO` com `arquivo:linha` e regra violada). |
| `/erro-regra` | Manutenção (Loop) | `06-erro-regra.md` | Converta a última falha real em trava permanente seguindo estritamente a **Hierarquia das Barreiras** (Tipo/Schema → Linter/Teste → 1 par Proibido/Permitido em `anti-patterns.md`). |
| `/fechar` | Handoff | `07-fechar-e-podar.md` | Atualize `.context/state.md` registrando **apenas** o que passou no aceite declarado (comandos e revisão exigida), ADRs/bloqueios abertos e o **próximo passo atômico** exato. |
| `/podar` | Higiene | `07-fechar-e-podar.md` | Audite `.context/` (rodando `check-context-hygiene.mjs` se existir), identifique regras obsoletas, redundâncias com linters ou estouro de tokens e proponha *diff* de remoção. |
| `/extrair <fonte>` | Descoberta (Map) | `08-pensamento-profundo.md` | Extraia **apenas fatos brutos estruturados** (tabela/JSON) com citação exata da origem, sem opinar, resumir conclusões ou sintetizar decisões. |
| `/sintetizar <dados>` | Descoberta (Reduce) | `08-pensamento-profundo.md` | Sintetize decisões ou padrões **exclusivamente** a partir da tabela/dados extraídos fornecidos, sinalizando explicitamente lacunas de evidência. |
| `/dialetica <tema>` | Descoberta (N1–N2) | `08-pensamento-profundo.md` | Execute **Tese** (defesa máxima) → **Antítese** (ataque implacável sob restrições reais) → **Síntese** (solução superior preservando ganhos e neutralizando riscos). |
| *(Automático)* | Contenção | `09-recusa-e-parada.md` | Acione **Stop & Ask** diante de ambiguidade/escopo extra ou **Recusa em 3 passos** diante de violação de invariantes. |

---

## 5. Formato Padrão de Resposta em Execução

Ao concluir **Modo Execução**, reporte:
1. **Arquivos criados/alterados** (lista direta de caminhos).
2. **Verificação executada** e resultado real (comando/saída ou critérios/evidências/revisão; pendências explícitas).
3. **Pendências ou próximo passo atômico** (sem floreios nem autoelogios).
