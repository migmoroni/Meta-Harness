# Guia — Entrega com contrato fechado

O cartão especifica o ciclo para componentes de sistemas e unidades editoriais. Cada passo abaixo diferencia os insumos, a prova e o resultado pertinentes. O contrato do árbitro local determina o aceite da versão efetivamente examinada.


O pipeline obriga a declarar contrato e prova antes da implementação. Imutabilidade protege o aceite: o teste não pode ser enfraquecido pelo Builder para acomodar sua solução.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/04-executar.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/04-executar.md) para `.context/protocols/04-executar.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/executar` — Ciclo Atômico *Contract-First* e Disciplina de Entrega

- **Comando:** `/executar <tarefa atômica ou próximo passo do state.md>`
- **Modo Ativo:** `MODO EXECUÇÃO (Convergente)`
- **Altitude:** `Nível 2 (Contratos)` → `Nível 3–4 (Testes e Implementação)`
- **Pré-condição:** Escopo e direção arquitetural fechados. Se houver incerteza de design ou múltiplas abordagens abertas, **interrompa** e recomende `/descobrir` antes de codar.

---

## 1. Leis Inegociáveis da Execução

1. **Imutabilidade Assimétrica:** Durante a etapa de implementação (Passo 4), é **terminantemente proibido**:
   - Alterar contratos, interfaces ou schemas já aprovados para facilitar o código;
   - Relaxar tipos (`any`, casts inseguros `as unknown as T`) ou desabilitar regras de linter (`@ts-ignore`, `eslint-disable`, `biome-ignore`, `#[allow(...)]`, `# noqa`);
   - Remover, pular (`skip`/`ignore`) ou enfraquecer asserções de testes existentes para forçar saída `0`.
   - *Se um contrato ou teste parecer genuinamente incorreto, acione **Stop & Ask** com a evidência.*
   Em editorial, preserve pauta, fontes, continuidade e critérios durante a redação/correção; não invente dado, consulta ou revisão. Contestação apresenta trecho, regra e evidência antes de modificar o contrato.
2. **Atomicidade e Zero Refatoração Carona:** Modifique exclusivamente os arquivos pertencentes à tarefa atual. Melhorias estéticas ou limpezas fora do escopo devem ser anotadas como sugestão para `.context/state.md`, nunca misturadas ao *diff*.
3. **Autoridade Exclusiva do Árbitro Cego:** Cumpra o aceite dos invariantes: comandos reais com saída **`0`** em sistemas; critérios/evidências/revisão da versão em editorial. Automação editorial comprova seu alcance; prova ausente fica pendente.
4. **Regra do *2-Strike Reset*:** Duas tentativas consecutivas sem corrigir o mesmo erro/critério exigem parar; até **5 linhas** com sintoma/trecho, evidência, duas hipóteses descartadas e arquivos tocados; solicite sessão limpa. Preferência indefinida exige esclarecer critério.

---

## 2. Pipeline Atômico em 5 Passos (*Contract-First*)

Execute estritamente nesta ordem — **nunca produza implementação ou redação final antes dos Passos 1 a 3**:

### Passo 1 — Pré-Voo e Resolução de Coordenadas
1. Leia `.context/invariants.md`, `.context/state.md` e, se existirem, `.context/directory-topology.md`, `.context/anti-patterns.md` e `.context/INDEX.md` (carregando apenas a *Skill* da camada alvo).
2. Explicite as coordenadas do turno (`tipo_turno`, `altitude`, `camada_alvo`, `quality_gate`).
3. Confirme que a tarefa respeita as fronteiras e o estágio ativo. Ambiguidade estrutural, dependência não aprovada ou invasão de escopo aciona **Stop & Ask** (`.context/protocols/09-recusa-e-parada.md`).
4. **Sistemas:** localize componente, produtores/consumidores, dados e documentação afetados. **Editorial:** localize unidade/versão, pauta, leitor, limites, fontes/fichas e revisão; confira continuidade e escopo.

### Passo 2 — Contrato, Interface e Schema (Nível 2)
- Defina ou confirme os tipos de entrada/saída, schemas de validação na fronteira (`unknown` → tipo estrito) e códigos de erro canônicos.
  Essa é a variante de **sistemas**, incluindo compatibilidade com consumidores. Em **editorial**, fixe propósito, estrutura, extensão, voz, política de fontes/continuidade e critérios a partir de briefing e texto existente; lacuna que altera aceite exige decisão.
- Em `[CONTRACT]`, valide o contrato pelo aceite declarado e encerre sem implementação/redação final.

### Passo 3 — Teste Antes da Implementação (Prova Negativa)
- Escreva (ou confirme) os testes de contrato, tipo e unidade cobrindo:
  1. Pelo menos 1 caminho feliz determinístico;
  2. Pelo menos 1 caso inválido/borda validando o erro canônico esperado.
- Quando aplicável em TDD/correção de bug, rode o teste para confirmar que ele falha pelo motivo certo antes da implementação.

**Editorial:** antes da redação, descreva um exemplo que atende e outro que viola o critério pertinente, com fonte/trecho ou ficha de continuidade. Compare uma paráfrase sustentada com afirmação sem apoio, ou cena consistente com cronologia violada. A prova editorial não exige erro canônico, runner fictício ou pesquisa inventada.

### Passo 4 — Implementação Mínima Isolada (Nível 3–4)
- Escreva apenas o código mínimo necessário na camada alvo para satisfazer o contrato e os testes.
- Aplique estritamente os pares `✅ PERMITIDO` de `.context/anti-patterns.md` e preserve o isolamento da camada.

**Editorial:** redija/corrija somente a unidade acordada, preservando voz, termos, argumento/cronologia e atribuição. Integração confere transições/referências entre unidades; sistemas confere consumidores. Mudança fora do escopo exige decisão antes de expandir.

### Passo 5 — Validação no Árbitro Cego e Encerramento
- **Sistemas:** execute testes do componente, consumidores/integrações pertinentes e gate global; registre diretório, saída e cobertura.
- **Editorial:** confronte texto/fontes/fichas com os critérios, execute automação escolhida e obtenha revisão em sessão limpa exigida. Registre versão, evidência por item, revisor e resultado. Sem revisão realizada, deixe pendente; publicação exige autorização própria.
- Se sair `exit != 0`: leia o log bruto, identifique a causa raiz sem paliativos e corrija (respeitando o limite do **2-Strike Reset**).
- Se o aceite passar, entregue o relatório; atualize estado quando solicitado `/fechar` ou previsto no plano autorizado. Falha editorial usa critério/trecho como evidência bruta e respeita o mesmo limite de tentativas.

---

## 3. Formato Obrigatório de Saída

```markdown
## [EXECUÇÃO] <Resumo Curto Tarefa da>

### 1. Coordenadas Resolvidas
- **Tipo / Altitude:** `CONTRACT | IMPL | INTEGRATION | FIX` — `N2 | N3 | N4`
- **Componente ou Unidade/Versão / Skills:** `<caminho e versão>` (`<skills lidas ou "Anel 1">`)

### 2. Arquivos Criados / Alterados
- `<caminho/arquivo-1>` — `<papel da mudança em 1 linha>`
- `<caminho/arquivo-2>` — `<papel da mudança em 1 linha>`

### 3. Evidência do Árbitro Cego
- **Verificação:** `<comando/diretório/saída/cobertura ou critérios/evidências/revisor/versão>`
- **Resultado:** `<real; falha ou pendência explícita quando houver; sem autoaprovação>`
- **Imutabilidade Assimétrica:** `Preservada (nenhum contrato aprovado, teste existente ou regra de linter foi enfraquecido)`

### 4. Próximo Passo Recomendado
- `<ex.: Rodar /auditar sobre o git diff antes do commit (entrega crítica) ou rodar /fechar para atualizar .context/state.md>`
```
