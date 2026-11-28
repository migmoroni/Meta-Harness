# Protocolo `/executar` — Ciclo Atômico *Contract-First* e Disciplina de Entrega

- **Comando:** `/executar <tarefa atômica ou próximo passo do state.md>`
- **Modo Ativo:** `MODO EXECUÇÃO (Convergente)`
- **Altitude:** `Nível 2 (Contratos)` → `Nível 3–4 (Testes e Implementação)`
- **Pré-condição:** Escopo e direção arquitetural fechados. Se houver design incerto ou opções abertas, **interrompa** e recomende `/descobrir`.

---

## 1. Leis Inegociáveis da Execução

1. **Imutabilidade Assimétrica:** No Passo 4, é **proibido**:
   - Alterar contratos, interfaces ou schemas já aprovados para facilitar o código;
   - Relaxar tipos (`any`, casts inseguros `as unknown as T`) ou desabilitar regras de linter (`@ts-ignore`, `eslint-disable`, `biome-ignore`, `#[allow(...)]`, `# noqa`);
   - Remover, pular (`skip`/`ignore`) ou enfraquecer asserções de testes existentes para forçar saída `0`.
   - *Se um contrato ou teste parecer genuinamente incorreto, acione **Stop & Ask** com a evidência.*
2. **Atomicidade e Zero Refatoração Carona:** Modifique exclusivamente os arquivos pertencentes à tarefa atual. Anote melhorias fora do escopo como sugestões para `.context/state.md`; não as misture ao *diff*.
3. **Autoridade Exclusiva do Árbitro Cego:** Cumpra o aceite dos invariantes: comando com saída **`0`** ou critérios e revisão editorial registrada; declare pendências.
4. **Regra do *2-Strike Reset*:** Se **duas tentativas consecutivas** falharem em corrigir o mesmo erro no terminal, **pare de editar imediatamente**. Emita um resumo de até **5 linhas** (sintoma bruto + as 2 hipóteses já descartadas + arquivos tocados) e solicite ao humano um reset de sessão limpa.

---

## 2. Pipeline Atômico em 5 Passos (*Contract-First*)

Execute estritamente nesta ordem — **nunca escreva lógica de runtime antes dos Passos 1 a 3**:

### Passo 1 — Pré-Voo e Resolução de Coordenadas
1. Leia `.context/invariants.md`, `.context/state.md` e, se existirem, `.context/directory-topology.md`, `.context/anti-patterns.md` e `.context/INDEX.md` (carregando apenas a *Skill* da camada alvo).
2. Explicite as coordenadas do turno (`tipo_turno`, `altitude`, `camada_alvo`, `quality_gate`).
3. Confirme que a tarefa respeita o grafo de dependências e o estágio ativo. Diante de ambiguidade estrutural, dependência externa não aprovada ou invasão de outra camada, acione **Stop & Ask** (`.context/protocols/09-recusa-e-parada.md`).

### Passo 2 — Contrato, Interface e Schema (Nível 2)
- Defina tipos, schemas de fronteira e erros em sistemas; pauta, fontes e critérios em produção editorial.
- Se a tarefa for apenas `[CONTRACT]`, valide o contrato pelo aceite declarado e encerre o turno aqui sem gerar lógica de implementação.

### Passo 3 — Teste Antes da Implementação (Prova Negativa)
- Escreva (ou confirme) as provas de contrato (testes de software ou critérios editoriais) cobrindo:
  1. Pelo menos 1 caminho feliz determinístico;
  2. Pelo menos 1 caso inválido/borda validando o erro canônico esperado.
- Quando aplicável em TDD/correção de bug, rode o teste para confirmar que ele falha pelo motivo certo antes da implementação.

### Passo 4 — Implementação Mínima Isolada (Nível 3–4)
- Produza apenas a unidade mínima no escopo alvo para cumprir contrato e provas.
- Aplique estritamente os pares `✅ PERMITIDO` de `.context/anti-patterns.md` e preserve o isolamento da camada.

### Passo 5 — Validação no Árbitro Cego e Encerramento
- Execute os comandos declarados; sem runner editorial, confira critérios e registre revisão em sessão limpa.
- Se sair `exit != 0`: leia o log bruto, identifique a causa raiz sem paliativos e corrija (respeitando o limite do **2-Strike Reset**).
- Se o aceite passar: entregue o relatório compacto abaixo. Não atualize `.context/state.md` automaticamente a menos que o humano peça `/fechar`.

---

## 3. Formato Obrigatório de Saída

```markdown
## [EXECUÇÃO] <Resumo curto da tarefa>

### 1. Coordenadas Resolvidas
- **Tipo / Altitude:** `CONTRACT | IMPL | INTEGRATION | FIX` — `N2 | N3 | N4`
- **Camada Alvo / Skills:** `<caminho>` (`<skills lidas ou "Anel 1">`)

### 2. Arquivos Criados / Alterados
- `<caminho/arquivo-1>` — `<papel da mudança em 1 linha>`
- `<caminho/arquivo-2>` — `<papel da mudança em 1 linha>`

### 3. Evidência do Árbitro Cego
- **Verificação:** `<comando exato ou critérios/revisão editorial>`
- **Resultado:** `<saída real ou revisão com evidências; pendências/falhas explícitas>`
- **Imutabilidade Assimétrica:** `Preservada (nenhum contrato aprovado, teste existente ou regra de linter foi enfraquecido)`

### 4. Próximo Passo Recomendado
- `<ex.: Rodar /auditar sobre o git diff antes do commit (entrega crítica) ou rodar /fechar para atualizar .context/state.md>`
```