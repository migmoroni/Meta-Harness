# Homologação da Matriz Global (`mh-kit/`) e Roteiro dos Primeiros 15 Minutos

> **Propósito:** Conferir completude, consistência e padrões conhecidos de resíduos específicos na distribuição, com revisão de conteúdo antes de ser usado como matriz — e fornecer o roteiro operacional exato para iniciar qualquer repositório real sob o **MH v2**.

---

## 1. Inventário das duas bases

A distribuição contém uma matriz explicativa em `mh-kit/` e fontes operacionais em `template-base/`. O inventário explícito de `mh-kit/guardrails/verify-mh-kit.mjs` confere ambas. Da raiz da distribuição, execute `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)`.

| Grupo | Matriz explicativa | Fonte operacional |
| :--- | :--- | :--- |
| Entrada | README, bootstrap e checklists | Núcleo em `template-base/<tipo>/core/AGENTS.md` |
| Triagem de acervo existente | Roteiro `mh-kit/bootstrap/00-triagem-e-posicionamento.md` e molde comum `mh-kit/bootstrap/dossie-adocao.tpl.md` | Dossiê preenchido no acervo do projeto, fora do núcleo diário; consumo registrado no bootstrap |
| Ferramentas | `mh-kit/core/ide-pointers.md` | Trechos em `template-base/<tipo>/core/ide-pointers.md` |
| Protocolos | Nove guias em `mh-kit/protocols/` | Nove cartões em `template-base/<tipo>/protocols/` |
| Anéis | Guias em `mh-kit/templates/anel-{1,2,3}/` | Moldes em `template-base/<tipo>/templates/anel-{1,2,3}/` |
| Barreiras | Especificações e exemplos em `mh-kit/guardrails/` | Scripts únicos em `template-base/guardrails/`; calibração em `template-base/<tipo>/guardrails/` |

A completude mecânica não prova que a IA opera bem: aplique também os cenários de calibração e retomada em sessões limpas. Preserve registros e revise os resultados antes de afirmar homologação operacional.

---

## 2. Gate de Homologação do Próprio `mh-kit/`

Execute os 3 passos abaixo na raiz do repositório `mh-kit/` sempre que finalizar a montagem ou incorporar melhorias vindas de algum projeto:

1. **Execução do Árbitro Cego da Matriz Global:**
   ```bash
   node guardrails/verify-mh-kit.mjs
   ```
   *(Use `--strict` para reprovar também qualquer protocolo acima de 1.200 tokens.)*
2. **Critérios Obrigatórios Validados pelo Script (`exit 0`):**
   - [ ] Todos os arquivos catalogados presentes e não vazios;
   - [ ] Todos os 11 comandos (`/descobrir` até `/dialetica`) e os 9 protocolos em paridade exata entre núcleo, cartões e índice de `template-base/`;
   - [ ] Todos os blocos de IDE em `core/ide-pointers.md` obedecendo ao padrão **Ponteiro Único** (`AGENTS.md`);
   - [ ] Nenhuma ocorrência dos padrões conhecidos de caminhos privados, segredos e citações; revisar o conteúdo também;
   - [ ] Sintaxe válida (`node --check`) de `check-context-hygiene.mjs` e `verify-mh-kit.mjs`;
   - [ ] Checagem sintática e `--self-test` da fonte `template-base/guardrails/check-boundaries.mjs`, aprovados para os casos da suíte.
3. **Versionamento Limpo no Git:**
   - [ ] Quando Git adotado, revisar diff e incluir só escopo autorizado no commit; tag/release exige decisão própria.
   - [ ] Repositório mantido privado (se for seu cofre pessoal) ou público sem nenhum dado sensível.

---

## 3. Roteiro Operacional: Primeiros 15 Minutos em um Projeto Real

Sempre que abrir um projeto novo (ou adotar o MH v2 em um projeto existente), siga exatamente esta sequência — **nunca copie toda a distribuição para o projeto-alvo**:

### Antes da instalação: acervo existente

Use a [Fase 0](../bootstrap/00-triagem-e-posicionamento.md) quando houver planos, documentação ou histórico de IA relevantes. Preencha o [dossiê](../bootstrap/dossie-adocao.tpl.md) desde o primeiro lote: cobertura, informações por IDs com origem/natureza/situação, posicionamento, organização realizada, mapa de preenchimento e progresso/pendências. Execute ajustes documentais no escopo da adoção e confira preservação e referências. Verifique a suficiência das fontes por campo; pendência obrigatória bloqueia o preenchimento dependente. Registro suficiente e organização local adequada podem ser mantidos após conferir deltas. Planos encontrados não viram automaticamente tarefas autorizadas. Encaminhe o dossiê à inspeção/checkpoint abaixo e registre seu consumo e encerramento ao instalar, sem repetir decisões ou ajustes concluídos.

### Minutos 0–3: Inspeção e tipo
1. Inicie pela **inspeção** das instruções e arquivos existentes, antes de copiar `AGENTS.md`. Preserve regras pessoais, decisões, fontes e versões.
2. Selecione desenvolvimento de sistemas ou produção editorial por escopo; documentação técnica integrante segue sistemas. Obra independente exige fronteiras decididas.
3. Leia os campos do tipo em `mh-kit/bootstrap/briefing-projeto.tpl.md`, usando fatos/decisões locais e registrando lacunas.

### Minutos 3–8: Checkpoint e seleção
4. Use `mh-kit/bootstrap/01-ativar-anel-1.md` com briefing e fontes disponíveis; responder só lacunas materiais, até cinco perguntas.
5. Revise o **checkpoint** de riscos, premissas, arquivos, preservação, diff e aceite previstos. Autorização já existente vale para seu escopo; aguarde somente o que faltar.
6. Copie arquivos completos de `template-base/<tipo>/`: núcleo, perfil, cinco essenciais e três artefatos do Anel 1. Preencha fatos/decisões, registre origem/versão → decisão → destino e preserve instruções existentes.
   - **Cinco essenciais:** `01-descobrir.md`, `03-diagnosticar.md`, `04-executar.md`, `07-fechar-e-podar.md`, `09-recusa-e-parada.md`.
   - Os nove podem ser escolhidos; opcional ausente usa fallback e não cria rota obrigatória quebrada. Preserve ordem, leis, quantidades e saídas dos cartões.

### Minutos 8–12: Curadoria e prova
7. Confronte arquivos com seleção e origem local; retirar somente comentário de preenchimento e exemplo não adotado, preservando procedimentos. Preservar instruções pessoais; sem conselho genérico ou política inventada. Invariantes ≤ 1.000; estado ≤ 1.500.
8. Sistemas executa comandos reais e registra cobertura; editorial confronta critérios, texto/fontes/fichas e revisão da versão, com automação apenas escolhida. Pendência não vira aprovação; instalação, produto e publicação são resultados separados.
9. Reaplicação compara fontes, fonte anterior e personalizações; sem diferença, não escreve. Conflito de tipo/regra exige decisão/migração revisada. Commit fundacional somente se Git adotado e autorizado.

### Minutos 12–15: Primeiro turno real
10. Arquitetura/pauta/contrato aberto: `/descobrir <decisão da primeira entrega>`.
11. Contrato fechado: `/executar <próximo passo do estado>`, carregando perfil, cartões e material pertinente.
12. Ao encerrar, `/fechar` com prova da versão, pendências e próximo passo; conferir diff e preservar caminhos. Commit quando adotado/autorizado.

Os tempos são orientativos. Conteúdo, preservação e prova decidem conclusão.

---

## 4. Mapa Rápido de Evolução (Quando Voltar ao `mh-kit/`)

| Situação no Projeto | Arquivo do `mh-kit/` a Usar |
| :--- | :--- |
| Dois sinais ou erro crítico recorrente do checklist; evidência técnica/editorial | `bootstrap/02-promover-anel-2.md` + `templates/anel-2/*` |
| `.context/` passou de ~2.000 tokens ou tarefa repetiu 3+ vezes | `bootstrap/03-promover-anel-3.md` + `templates/anel-3/*` |
| Regra de import/escape técnico com motor e ambiente aplicáveis | `guardrails/boundary-audit-spec.md` + `template-base/guardrails/check-boundaries.mjs` |
| Precisa calibrar recusa/barreira e controles válidos do tipo | `guardrails/adversarial-redteam.tpl.md` |
| Fim de mês / encerramento de projeto (evoluir a Matriz Global) | `checklists/context-hygiene-routine.md` (Rito 3) + `node guardrails/verify-mh-kit.mjs` |
No cliente sem ambiente de script, conferir caminhos/tetos e critérios manualmente, registrando método e limites; nunca instalar o verificador da distribuição como gate do produto. Após mudança de regra, revisar casos afetados mantendo histórico de falhas e controles.
