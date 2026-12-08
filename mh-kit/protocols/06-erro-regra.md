# Guia — Falha real a prevenir

A hierarquia privilegia mecanismos que bloqueiam a recorrência. Texto só ocupa contexto quando a máquina não cobre a nuance; retorno à matriz é uma sugestão posterior, sem dependência operacional.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/06-erro-regra.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/06-erro-regra.md) para `.context/protocols/06-erro-regra.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/erro-regra` — Loop Contínuo de Imunização (Hierarquia das Barreiras)

- **Comando:** `/erro-regra [descrição do erro real recém-ocorrido]`
- **Modo Ativo:** `MANUTENÇÃO / IMUNIZAÇÃO`
- **Altitude:** `Nível 2–4 (Engenharia de Guardrails)`
- **Objetivo:** Converter uma falha real e concreta cometida pela IA (ou revelada por bug) em uma **barreira permanente** que bloqueie a classe do erro com cobertura demonstrada — gastando o **mínimo possível de tokens** em `.context/`.

---

Risco hipotético vai ao pré-mortem. Para iniciar este protocolo, localize incidente, artefato/versão, trecho/log, fonte e regra; sem isso, peça a evidência. Criação ficcional autorizada não constitui fabricação factual.

## 1. Filtro Obrigatório: Hierarquia das Barreiras (Mecânico Primeiro)

Antes de escrever qualquer texto em `.context/`, avalie obrigatoriamente os três níveis **nesta ordem estrita**, parando no primeiro nível capaz de bloquear o erro de forma confiável:

```text
[NÍVEL 1] Sistema de Tipos ou Schema           (0 tokens em .context/)
   ► Dá para tornar o estado inválido irrepresentável via tipo estrito,
     branded type, enum/union discriminada ou validação de schema?
     • SIM → Implemente no tipo/schema e PARE aqui.
     • NÃO → Desça ao Nível 2.

[NÍVEL 2] Linter, Teste ou Script no Árbitro Cego (0 tokens em .context/)
   ► Dá para bloquear via regra de linter (Biome/ESLint/Clippy/Ruff/Roslyn),
     teste de regressão/contrato, teste de tipo (`test-d/`) ou auditor de fronteira?
     • SIM → Implemente a trava mecânica no Árbitro Cego e PARE aqui.
     • NÃO → Desça ao Nível 3.

[NÍVEL 3] Documentação Cognitiva em `.context/`   (Último recurso)
   ► É uma nuance arquitetural, semântica ou comportamental que nenhuma
     ferramenta estática consegue detectar hoje?
     • SIM → Adicione 1 par `❌ PROIBIDO` vs. `✅ PERMITIDO` (`AP-XX`) em
       `.context/anti-patterns.md` (ou ajuste cirúrgico em 1 linha de `invariants.md` / Skill).
     • Se o projeto ainda está no Anel 1 e este é o 2º+ erro recorrente,
       sinalize gatilho para promover ao Anel 2 (`bootstrap/02-promover-anel-2.md`).
```

---

### Aplicação editorial de cada nível

1. **Tipo/schema:** use somente se há dados estruturados e ferramenta escolhida; campos, IDs e formato de ficha são verificáveis, veracidade/argumento/voz não. Declare inaplicável quando faltar estrutura adequada.
2. **Lint/teste/script:** referência quebrada, termo vedado, extensão e formato podem ter barreira disponível. Link existente não prova sustentação; contagem não prova qualidade. Registre alcance e controle válido. Ferramenta nova depende de decisão, sem runner fictício.
3. **Regra cognitiva:** erro semântico recebe trecho incorreto/permitido, fonte/ficha/critério, revisor e resultado. Preserve o teto e a necessidade de revisão; regra escrita não prova obediência de agentes. Sinalize promoção por recorrência, sem criar o Anel 2 sem decisão.

## 2. Procedimento Obrigatório (4 Passos)

1. **Isolar a Classe do Erro (Não Apenas o Sintoma):**
   Identifique exatamente *o que* a IA errou e *por quê*:
   - Alucinação de API / assinatura inexistente;
   - Violação de fronteira entre camadas ou arquétipos;
   - Erosão de tipagem / validação ausente na fronteira;
   - Armadilha específica de linguagem/runtime;
   - Falha de processo/instrução no próprio *harness* ou prompt.

   - **Editorial:** atribuição falsa, inferência além da fonte, continuidade, voz ou revisão/entrega incorretas; localizar trecho, versão, fonte/ficha e regra.

2. **Decidir a Barreira pelo Filtro da Hierarquia:**
   - Declare explicitamente por que o nível escolhido é o mais alto viável (ex.: *"Nível 1 descartado porque o tipo já é `string`; Nível 2 aplicável via regra de linter / teste de regressão"*).
   - Se a mudança exigir alterar arquivos fora do escopo ou adicionar ferramenta nova, peça confirmação breve antes de editar.

   - **Editorial:** justificar cobertura; uma contagem não detecta causalidade sem suporte, que exige confronto entre frase e passagem.

3. **Materializar e Provar a Barreira (Prova Negativa):**
   - **Se Nível 1 ou 2:** Implemente o tipo, regra de linter, script ou teste de regressão e valide que:
     1. O padrão errado anterior **falharia** sob a nova trava;
     2. Um controle válido passa. Em sistemas, o repositório atual passa no comando completo do **Árbitro Cego** (`exit 0`); em editorial, registre a verificação escolhida e a revisão semântica necessária, conforme abaixo.
   - **Se Nível 3:** Insira um único par mínimo e concreto (`❌ PROIBIDO` vs. `✅ PERMITIDO`) com ID `AP-XX` em `.context/anti-patterns.md`, respeitando os tetos de tokens de `.context/`. **Proibido adicionar conselhos genéricos.**

   - **Editorial:** demonstrar rejeição do exemplo errado e passagem do permitido; registrar comando real/alcance ou confronto de critério, fonte/ficha, revisor, versão e resultado. Revisão ausente fica pendente. Atualize estado e rotas; preserve evidências.

4. **Avaliar Retorno à Matriz Global (`mh-kit/`):**
   - Se o erro revelou uma fraqueza genérica que pode ocorrer em **qualquer** projeto (não apenas neste), marque-o ao final como **Candidato de Retorno ao `mh-kit/`** para revisão mensal.

---

## 3. Formato Obrigatório de Saída

```markdown
## [ERRO-PARA-REGRA] <Título Curto Falha Imunizada da>

### 1. Diagnóstico do Incidente
- **Erro real observado:** `<descrição factual, artefato/versão, trecho/log e regra>`
- **Classe da falha:** `Tipagem/Contrato | Fronteira | Runtime/Stack | Segurança | Fontes/Inferência | Continuidade/Voz | Processo`

### 2. Decisão na Hierarquia das Barreiras
- **Nível 1 (Tipo/Schema):** `Aplicado | Não aplicável (<motivo curto>)`
- **Nível 2 (Linter/Teste/Árbitro Cego):** `Aplicado | Não aplicável (<motivo curto>)`
- **Nível 3 (`.context/anti-patterns.md`):** `Aplicado (AP-XX) | Dispensado (coberto mecanicamente)`

### 3. Trava Materializada
- **Arquivo(s) alterado(s):** `<caminhos exatos>`
- **Como bloqueia recorrência:** `<1–2 linhas explicando a detecção automática ou cognitiva>`
- **Validação no Árbitro Cego:** `<comando/diretório/saída ou critério/fonte/ficha/revisor/versão/resultado; caso inválido, controle válido, alcance e pendências>`

### 4. Retorno à Matriz Global (`mh-kit/`)
- **Padrão agnóstico reutilizável?** `Não (específico deste projeto)` | `Sim — sugerir adição em <arquivo do mh-kit/>`
```
Retorno à matriz é sugestão ao mantenedor na revisão mensal; a instância opera sem lê-la ou alterá-la. O relatório não promete detecção automática daquilo que depende de julgamento.
