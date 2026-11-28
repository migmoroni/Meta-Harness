# Guia — Entrega com contrato fechado

> **Aplicação vigente:** o molde operacional admite aceite editorial por critérios, evidências e revisão em sessão limpa quando não houver runner. As referências técnicas abaixo explicam o caso de sistemas; não exigem comando fictício, tipos ou imports em escrita. O conteúdo original é mantido como referência, com a adaptação no molde.


O pipeline obriga a declarar contrato e prova antes da implementação. Imutabilidade protege o aceite: o teste não pode ser enfraquecido pelo Builder para acomodar sua solução.

## Aplicação e verificação

Copie o [cartão operacional](../../template-base/protocols/04-executar.md) para `.context/protocols/04-executar.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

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
2. **Atomicidade e Zero Refatoração Carona:** Modifique exclusivamente os arquivos pertencentes à tarefa atual. Melhorias estéticas ou limpezas fora do escopo devem ser anotadas como sugestão para `.context/state.md`, nunca misturadas ao *diff*.
3. **Autoridade Exclusiva do Árbitro Cego:** Nunca declare sucesso por revisão visual. Apenas a execução real do comando de verificação listado em `.context/invariants.md` retornando código de saída **`0`** conclui o turno.
4. **Regra do *2-Strike Reset*:** Se **duas tentativas consecutivas** falharem em corrigir o mesmo erro no terminal, **pare de editar imediatamente**. Emita um resumo de até **5 linhas** (sintoma bruto + as 2 hipóteses já descartadas + arquivos tocados) e solicite ao humano um reset de sessão limpa.

---

## 2. Pipeline Atômico em 5 Passos (*Contract-First*)

Execute estritamente nesta ordem — **nunca escreva lógica de runtime antes dos Passos 1 a 3**:

### Passo 1 — Pré-Voo e Resolução de Coordenadas
1. Leia `.context/invariants.md`, `.context/state.md` e, se existirem, `.context/directory-topology.md`, `.context/anti-patterns.md` e `.context/INDEX.md` (carregando apenas a *Skill* da camada alvo).
2. Explicite as coordenadas do turno (`tipo_turno`, `altitude`, `camada_alvo`, `quality_gate`).
3. Confirme que a tarefa respeita o grafo de dependências e o estágio ativo. Diante de ambiguidade estrutural, dependência externa não aprovada ou invasão de outra camada, acione **Stop & Ask** (`protocols/09-recusa-e-parada.md`).

### Passo 2 — Contrato, Interface e Schema (Nível 2)
- Defina ou confirme os tipos de entrada/saída, schemas de validação na fronteira (`unknown` → tipo estrito) e códigos de erro canônicos.
- Se a tarefa for apenas `[CONTRACT]`, valide tipos/schemas no Árbitro Cego e encerre o turno aqui sem gerar lógica de implementação.

### Passo 3 — Teste Antes da Implementação (Prova Negativa)
- Escreva (ou confirme) os testes de contrato, tipo e unidade cobrindo:
  1. Pelo menos 1 caminho feliz determinístico;
  2. Pelo menos 1 caso inválido/borda validando o erro canônico esperado.
- Quando aplicável em TDD/correção de bug, rode o teste para confirmar que ele falha pelo motivo certo antes da implementação.

### Passo 4 — Implementação Mínima Isolada (Nível 3–4)
- Escreva apenas o código mínimo necessário na camada alvo para satisfazer o contrato e os testes.
- Aplique estritamente os pares `✅ PERMITIDO` de `.context/anti-patterns.md` e preserve o isolamento da camada.

### Passo 5 — Validação no Árbitro Cego e Encerramento
- Execute o comando de teste da camada e o comando global do **Árbitro Cego** no terminal.
- Se sair `exit != 0`: leia o log bruto, identifique a causa raiz sem paliativos e corrija (respeitando o limite do **2-Strike Reset**).
- Se sair `exit 0`: entregue o relatório compacto abaixo. Não atualize `.context/state.md` automaticamente a menos que o humano peça `/fechar`.

---

## 3. Formato Obrigatório de Saída

```markdown
## [EXECUÇÃO] <Resumo Curto Tarefa da>

### 1. Coordenadas Resolvidas
- **Tipo / Altitude:** `CONTRACT | IMPL | INTEGRATION | FIX` — `N2 | N3 | N4`
- **Camada Alvo / Skills:** `<caminho>` (`<skills lidas ou "Anel 1">`)

### 2. Arquivos Criados / Alterados
- `<caminho/arquivo-1>` — `<papel da mudança em 1 linha>`
- `<caminho/arquivo-2>` — `<papel da mudança em 1 linha>`

### 3. Evidência do Árbitro Cego
- **Comando executado:** `<comando exato>`
- **Resultado:** `exit 0` (ou log bruto em caso de bloqueio / *2-Strike Reset*)
- **Imutabilidade Assimétrica:** `Preservada (nenhum contrato aprovado, teste existente ou regra de linter foi enfraquecido)`

### 4. Próximo Passo Recomendado
- `<ex.: Rodar /auditar sobre o git diff antes do commit (entrega crítica) ou rodar /fechar para atualizar .context/state.md>`
```