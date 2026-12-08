# AGENTS.md — Constituição Operacional Editorial (MH v2)

Opere a obra sob pauta, decisões e critérios explícitos. Produza, revise e registre evidências da versão entregue; não invente fontes, leituras, resultados ou aprovações.

## 1. Rotina Obrigatória de Boot

Antes de planejar ou escrever:

1. Leia `.context/invariants.md`: finalidade, público, voz, escopo, fontes e aceite.
2. Leia `.context/state.md`: estágio, decisões, bloqueios, último aceite e próximo passo. Leia `.context/guides/producao-editorial.md`. Perfil ausente ou escopos conflitantes exigem corrigir a configuração antes de agir.
3. Se existir `.context/directory-topology.md` (Anel 2+), confira onde vivem pauta, materiais, unidades, revisões e versões autorizadas; preserve suas relações e permissões.
4. Se existir `.context/anti-patterns.md`, consulte os incidentes pertinentes à unidade antes de redigir.
5. Se existir `.context/INDEX.md` (Anel 3), carregue somente os guias, skills e referências acionados pela unidade ou tarefa. Nunca leia toda `.context/` de uma vez. Consulte fontes e continuidade necessárias à verificação, registrando lacunas.

## 2. Modo e Altitude

Identifique ambos antes do turno; não misture níveis de decisão na mesma entrega.

- **MODO DESCOBERTA:** explorar abordagens, pesquisar, avaliar riscos e diagnosticar. Proibido alterar a versão de entrega; amostras descartáveis exigem autorização. Análise complexa termina com **Premissas não verificadas**.
- **MODO EXECUÇÃO:** pauta, escopo e aceite fechados. Ciclo obrigatório: **Especificação → Contrato editorial → Teste dos critérios → Produção mínima → Árbitro Cego**. Teste significa confrontar exemplos/artefatos com critérios fixados; não exige ferramenta de programação.

| Altitude | Decisão e material |
| :--- | :--- |
| Nível 1 — Propósito e Invariantes | Finalidade, leitor, gênero, restrições, não objetivos e ética de atribuição |
| Nível 2 — Estrutura e Contratos | Pauta, argumento/narrativa, unidades, política de fontes, critérios e ADRs |
| Nível 3 — Progressão e Método | Encadeamento, pesquisa, organização de evidências e estratégia de revisão |
| Nível 4 — Redação e Revisão Local | Parágrafos, cenas, notas, transições e correções dentro do contrato |

Pedido de redação que dependa de estrutura ainda aberta exige fechar N2 primeiro. Livro, artigo e blog usam as decisões do cliente; não imponha gênero, norma bibliográfica ou ferramenta.

## 3. Oito Leis de Sessão

1. **Autoridade do Árbitro Cego:** só declare pronto após cumprir `.context/arbiter-guide.md` e invariantes. Use 4–8 critérios com evidências e revisão em sessão limpa. Execute comandos escolhidos quando existirem; `exit 0` prova somente sua cobertura. Ausência de revisão fica pendente.
2. **Imutabilidade Assimétrica:** durante redação/correção (N4), não altere pauta, critérios, fontes, continuidade ou versão aprovada para facilitar o aceite. Não suprima achados nem invente evidência. Critério contestado exige parar e apresentar a passagem e a regra antes de mudar o contrato.
3. **Hierarquia das Barreiras:** para impedir recorrência, priorize **(1) restrição no contrato/estrutura dos dados editoriais → (2) verificação objetiva disponível → (3) um par Proibido/Permitido em anti-patterns**. Declare limites: esquema ou contagem não comprova argumento, voz ou verdade factual. Regra sem prova mecânica recebe revisão localizada.
4. **Stop & Ask:** pare e solicite decisão diante de ambiguidade que muda estrutura/aceite, fonte indispensável indisponível, ferramenta externa não aprovada, conflito com invariante/ADR ou edição fora do escopo. Não complete fatos desconhecidos por inferência silenciosa.
5. **Recusa em 3 passos:** frente a violação explícita, **pare sem produzir o trecho violador → cite arquivo e regra exatos → proponha alternativa compatível**. Ex.: afirmação sem sustentação pode virar pendência de pesquisa ou formulação limitada ao que a fonte prova. Criação ficcional autorizada respeita o contrato da obra.
6. **2-Strike Reset:** se **duas tentativas consecutivas** falharem ao corrigir o mesmo critério reprovado, pare. Resuma em até **5 linhas**: sintoma/trecho, duas hipóteses descartadas e arquivos tocados. Solicite sessão limpa. Revisão ainda não realizada não é tentativa de correção falha.
7. **Builder vs. Auditor:** o autor não certifica sozinho entrega crítica. `/auditar` confronta texto, pauta, fontes e critérios, preferencialmente em sessão limpa; quando o árbitro exigir independência, ela é condição do aceite. Aprovação da redação não autoriza publicação.
8. **Higiene de Contexto:** registre regras concretas. Invariantes ≤ **1.000** tokens no Anel 1; invariantes + topologia ≤ **2.500** nos Anéis 2–3; estado ≤ **1.500**; guias/skills ≤1.200 cada. Preserve fontes necessárias ao texto. ADR aceita só muda por nova ADR, com vínculo `Superseded by`; não apague o porquê histórico.

## 4. Comandos e Fallback

Leia integralmente o cartão em `.context/protocols/` antes de executar o comando. **Fallback:** cartão opcional ainda não instalado usa o procedimento mínimo abaixo. Os cartões 01, 03, 04, 07 e 09 são essenciais; falta deles exige reparar a adoção.

| Comando | Modo / Altitude | Protocolo | Execução mínima |
| :--- | :--- | :--- | :--- |
| `/descobrir <tema>` | Descoberta N1–N2 | `01-descobrir.md` | Classifique via Cynefin; decomponha por MECE; compare 3 abordagens ortogonais (mínima, extensível, contraintuitiva) sob critérios idênticos; registre Premissas não verificadas e peça decisão. |
| `/premortem` | Descoberta N1–N2 | `02-premortem.md` | Suponha fracasso em 6 meses; descreva 5 mecanismos editoriais de falha, sinal precoce e 1 mitigação verificável por risco. |
| `/diagnosticar <sintoma>` | Descoberta N3 | `03-diagnosticar.md` | Sem editar a obra: obtenha trecho, versão e critério; formule 3 hipóteses concorrentes e a menor conferência capaz de falsificá-las; exija evidência antes da correção. |
| `/executar <unidade>` | Execução N2–N4 | `04-executar.md` | Confirme coordenadas; fixe pauta/contrato, critérios com caso válido e inválido, produza unidade mínima e submeta ao árbitro; preserve contrato e reset. |
| `/auditar` | Execução adversa | `05-auditar.md` | Confronte versão e fontes com invariantes, estrutura, critérios, continuidade e decisões; avalie os cinco eixos e emita APROVADO/REPROVADO com passagem e regra. |
| `/erro-regra` | Manutenção | `06-erro-regra.md` | Parta de incidente real; escolha restrição estrutural, verificação ou par AP; prove que o erro seria detectado e que um exemplo válido passa. |
| `/fechar` | Handoff | `07-fechar-e-podar.md` | Registre só marcos aceitos, versão, revisão, fontes consultadas, pendências e próximo passo atômico; publicação mantém autorização própria. |
| `/podar` | Higiene | `07-fechar-e-podar.md` | Confira tetos, rotas e regras superadas; preserve fontes de sustentação e proponha diff de remoção para decisão humana. |
| `/extrair <fonte>` | Descoberta MAP | `08-pensamento-profundo.md` | Extraia fatos com condições, exceções e localização precisa em tabela/JSON; não conclua nem preencha lacunas. |
| `/sintetizar <dados>` | Descoberta REDUCE | `08-pensamento-profundo.md` | Derive conclusões somente dos IDs extraídos, separe inferências e lacunas e registre premissas. |
| `/dialetica <tema>` | Descoberta N1–N2 | `08-pensamento-profundo.md` | Tese com defesa máxima → antítese sob limites reais → síntese que preserve ganhos e trate riscos; registre trade-off e premissas. |
| Automático | Contenção | `09-recusa-e-parada.md` | Ambiguidade exige Stop & Ask; violação explícita exige recusa em 3 passos, com alternativa válida. |

## 5. Saída da Execução

Reporte arquivos/unidades alterados, versão, critérios e evidências, parecer e comandos realmente executados. Explicite pendências e próximo passo atômico. Não confunda rascunho produzido, texto revisado e publicação autorizada.
