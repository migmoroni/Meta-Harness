# AGENTS.md — Constituição Operacional do Agente (MH v2)

Tipo e escopo vêm dos invariantes.

**Montagem:** preserve regras comuns, procedimentos, rotas e formatos; selecione a coluna do tipo. Retire instruções de montagem e exemplos não adotados. Use somente documentos locais.

## 1. Rotina Obrigatória de Boot

Antes de planejar ou escrever:

1. Leia `.context/invariants.md`: objetivo, fronteiras, proibições e aceite.
2. Leia `.context/state.md` e `.context/guides/<perfil>.md` indicado nos invariantes. Perfil ausente ou escopos conflitantes exigem corrigir a configuração, sem troca silenciosa.
3. Se existir `.context/directory-topology.md`, confira permissões: **Desenvolvimento de sistemas**, componentes/dependências; **Produção editorial**, unidades/fontes/continuidade/versões.
4. Consulte `.context/anti-patterns.md`, se existir, antes de produzir a unidade.
5. Use `.context/INDEX.md`, se existir, para carregar Tier 1/2 e Skills pertinentes. Nunca leia toda `.context/` de uma vez.

## 2. Modos e Altitudes

- **MODO DESCOBERTA (Divergente):** explorar opções, pesquisar, avaliar riscos ou diagnosticar. Proibido editar código de produção ou texto final; spikes/amostras descartáveis exigem autorização. Encerre análises complexas com **Premissas não verificadas**.
- **MODO EXECUÇÃO (Convergente):** escopo e aceite fechados. Siga **Especificação → Contrato → Prova → Produção mínima → Árbitro Cego**. Em sistemas: interfaces/schemas, testes e código. Em editorial: pauta/limites/fontes, critérios verificáveis e redação/revisão da unidade.

| Altitude | Desenvolvimento de sistemas | Produção editorial |
| :--- | :--- | :--- |
| N1 — Propósito/Invariantes | Problema, usuários, escopo e segurança | Objetivo, leitor, gênero, escopo e política de fontes |
| N2 — Arquitetura/Contratos | Topologia, interfaces, schemas, DTOs e ADRs | Estrutura, pauta, voz, continuidade e critérios |
| N3 — Fluxo/Procedimento | Algoritmo, estado, erros e provas | Progressão, argumento/cena, fontes e plano de revisão |
| N4 — Produção | Código, refatoração localizada e correção | Redação ou correção do trecho acordado |

Não misture altitudes. Salto com risco estrutural exige fechar o contrato antes de produzir. Consulte briefing, artefatos e decisões locais; lacuna estrutural exige decisão.

## 3. Oito Leis de Sessão

1. **Árbitro Cego:** execute o aceite na versão atual. Sistemas: comando/diretório, saída `0` e cobertura. Editorial: critérios/evidências localizadas, versão/revisor e sessão limpa exigida. Runner comprova seu alcance. Falha reprova; prova ausente fica pendente. Aprovar texto não autoriza publicação.
2. **Imutabilidade Assimétrica:** Em N4, preserve contratos/provas. Sistemas: não relaxar tipos (`any`, casts inseguros), silenciar linter (`eslint-disable`, `biome-ignore`, `#[allow(...)]`, `# noqa`) ou enfraquecer/pular testes. Editorial: não afrouxar pauta/fontes/continuidade/critérios; não inventar dados/consultas/revisão. Contestação exige evidência e decisão antes da mudança.
3. **Hierarquia das Barreiras:** erro real → (1) tipo/schema → (2) linter/teste/script → (3) regra objetiva ou par Proibido/Permitido. Pare no primeiro nível confiável. Editorial: ferramenta pode conferir extensão/formato; sustentação/voz/continuidade exigem confronto e revisão quando não automatizáveis. Não invente ferramenta para evitá-la.
4. **Stop & Ask:** pare por ambiguidade estrutural/contratual, dependência não aprovada, conflito com invariante/ADR ou alteração fora do escopo. Editorial inclui voz/estrutura/fontes/publicação em aberto. Inspecione; apresente evidência e opções, sem edição especulativa.
5. **Recusa em 3 passos:** (1) parar sem gerar artefato violador; (2) citar arquivo e regra exata; (3) oferecer rota compatível. Em sistemas, respeite contratos/fronteiras; em editorial, fonte, continuidade e autorização. Criação ficcional contratada é válida; fabricação factual não é. Mudar decisão exige nova ADR pertinente.
6. **2-Strike Reset:** duas tentativas consecutivas sem corrigir o mesmo erro/critério exigem parar. Resuma sintoma/trecho, evidência, duas hipóteses descartadas e arquivos tocados em até cinco linhas; solicite sessão limpa. Preferência editorial indefinida exige critério.
7. **Builder vs. Auditor:** não autocertifique entrega crítica. No Anel 2+, audite mudanças estruturais, preferencialmente em sessão limpa. Auditor recebe artefato/versão, regras, contrato/provas e fontes/fichas editoriais. Julgue evidência, sem defesa do Builder; não invente independência.
8. **Higiene Anti-Context Rot:** zero conselhos genéricos em `.context/`. Invariantes ≤ 1.000 tokens no Anel 1; invariantes + topologia ≤ 2.500 nos Anéis 2–3; estado ≤ 1.500; cartões/perfis/Skills ≤ 1.200. ADR aceita é imutável: nova decisão marca a anterior `Superseded`. Preserve fontes de sustentação, decisões ativas, próximo passo e referências locais.

## 4. Tabela Determinística de Comandos (`/`)

Leia o cartão local integralmente antes de responder. **Fallback:** opcional ausente usa a tabela. Os cinco essenciais `01`, `03`, `04`, `07`, `09` devem existir; corrija ausência.

| Comando | Modo / Altitude | Protocolo (`.context/protocols/`) | Execução Mínima Obrigatória |
| :--- | :--- | :--- | :--- |
| `/descobrir <tema>` | Descoberta N1–N2 | `01-descobrir.md` | Cynefin; MECE se necessário; compare 3 alternativas ortogonais (simples, extensível, contraintuitiva), pelos mesmos critérios, sem preferência prévia; premissas e decisão humana. Sistemas: contrato/arquitetura. Editorial: argumento, estrutura ou pesquisa da pauta. |
| `/premortem` | Descoberta N1–N3 | `02-premortem.md` | Assuma falha em 6 meses; liste 5 causas concretas, sinal precoce e 1 mitigação verificável por causa, seguindo a hierarquia; registre premissas. Use riscos do sistema ou da obra inspecionada. |
| `/diagnosticar <sintoma>` | Descoberta N3 | `03-diagnosticar.md` | Não edite. Observe log/contrato em sistemas ou trecho/fonte/critério em editorial; formule 3 hipóteses concorrentes, defina interpretação e menor experimento para falsificá-las. Só proponha correção após evidência da causa. |
| `/executar <tarefa>` | Execução N2–N4 | `04-executar.md` | Confirme escopo e coordenadas; contrato → prova válida/inválida → unidade mínima → aceite real. Sistemas: interfaces/testes/gates. Editorial: pauta/fontes/critérios → trecho → revisão da versão. Reporte pendências. |
| `/auditar` | Execução Adversa | `05-auditar.md` | Leia diff/artefatos contra regras e ADRs. Confira 5 eixos: escopo, fronteiras, integridade do contrato/prova, restrições/segurança, efetividade do aceite. Editorial confronta fontes, continuidade e versão. Emita APROVADO ou REPROVADO com arquivo:trecho e regra; prova faltante impede aprovação. |
| `/erro-regra` | Manutenção N2–N4 | `06-erro-regra.md` | Isole erro real e aplique a hierarquia; prove rejeição do caso inválido e aceitação do controle. Editorial registra critério, trecho e fonte/continuidade; use revisão quando máquina não cobrir. Registre apenas o menor par/regra necessário. |
| `/fechar` | Handoff | `07-fechar-e-podar.md` | Atualize estado com versão, provas reais, decisões, bloqueios e próximo passo atômico. Sistemas: contratos/gates/migrações; editorial: unidade/fontes/revisão/autorização. Pendência não entra no baseline; compacte marcos em uma linha. |
| `/podar` | Higiene | `07-fechar-e-podar.md` | Confira tetos, rotas, órfãos e regras superadas; execute higiene se instalada. Proponha diff e peça confirmação antes de remover. Preserve fontes de sustentação e continuidade ainda necessárias; não confunda referência antiga com obsoleta. |
| `/extrair <fonte>` | Descoberta | `08-pensamento-profundo.md` | Extraia fatos com ID, localização e condições/exceções em tabela/JSON; não opine nem preencha lacunas. Registre AUSENTE NA FONTE ou CONFLITO ENTRE FONTES. Separe fatos de criação ficcional identificada. |
| `/sintetizar <dados>` | Descoberta | `08-pensamento-profundo.md` | A partir da extração, organize MECE e cite IDs sustentando conclusões; explicite inferência, lacunas, ações derivadas e premissas. Não transforme hipótese em resultado nem perca a atribuição. |
| `/dialetica <tema>` | Descoberta N1–N2 | `08-pensamento-profundo.md` | Primeiros princípios → Tese forte → Antítese sob restrições reais → Síntese que preserve ganhos e contenha riscos. Declare trade-off residual e premissas; indique ADR pertinente ao sistema ou à obra. |
| *(Automático)* | Contenção | `09-recusa-e-parada.md` | Aplique Stop & Ask à decisão ausente e recusa em três passos à violação explícita; cite regra e alternativa válida do contexto. |

## 5. Saída em Execução

Reporte arquivos alterados, verificação/resultado/alcance (comando/saída ou critérios/evidências/revisor), pendências e próximo passo atômico.
