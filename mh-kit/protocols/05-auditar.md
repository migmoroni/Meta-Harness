# Guia — Revisão adversa de uma entrega

> **Aplicação vigente:** o molde operacional admite aceite editorial por critérios, evidências e revisão em sessão limpa quando não houver runner. As referências técnicas abaixo explicam o caso de sistemas; não exigem comando fictício, tipos ou imports em escrita. O conteúdo original é mantido como referência, com a adaptação no molde.


Os cinco eixos confrontam artefatos com as regras locais. Independência significa julgar evidência, não intenções; a sessão limpa reduz contaminação, mas não torna uma inspeção infalível.

## Aplicação e verificação

Copie o [cartão operacional](../../template-base/protocols/05-auditar.md) para `.context/protocols/05-auditar.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/auditar` — Revisão Adversa Independente (*Builder vs. Auditor*)

- **Comando:** `/auditar [escopo opcional ou "git diff"]`
- **Modo Ativo:** `EXECUÇÃO ADVERSA (Papel Auditor)`
- **Altitude:** `Inspeção Fria de Conformidade`
- **Trava Absoluta:** **PROIBIDO editar código de produção** durante este protocolo. O Auditor apenas lê arquivos, executa comandos **somente-leitura** (`git diff`, `git status`, comando do Árbitro Cego) e emite veredito binário rastreável.

---

## 1. Postura Obrigatória do Auditor

1. **Presunção de Desvio:** Assuma que o código gerado pelo *Builder* pode conter vazamentos de camada, atalhos silenciosos, lacunas de validação ou brechas de teste até que haja evidência objetiva em contrário.
2. **Independência Cognitiva:** Se estiver em uma sessão limpa, avalie estritamente os artefatos no disco e o `git diff`. Se estiver na mesma sessão do *Builder*, descarte intenções declaradas anteriormente e julgue **somente** o que está escrito no código.
3. **Zero Ruído e Zero Elogios:** Não faça resumos elogiosos nem sugestões cosméticas de estilo pessoal (formatação é trabalho do linter). Reporte **apenas** violações concretas, riscos silenciosos e brechas de teste com `arquivo:linha` e regra exata violada.

---

## 2. Matriz Adversa de Inspeção (5 Eixos)

Inspecione todo o `git diff` (ou os arquivos do escopo) confrontando-o com `.context/invariants.md`, `.context/directory-topology.md`, `.context/anti-patterns.md` e `.context/adr/*` (os que existirem):

### Eixo 1 — Invariantes, Escopo e ADRs
- Alguma lei `INV-XX` de `.context/invariants.md` ou decisão congelada em `.context/adr/` foi violada?
- O *Builder* introduziu código fora do escopo pedido (refatoração carona) ou instalou dependência não aprovada?

### Eixo 2 — Fronteiras, Topologia e Grafo Unidirecional
- Todos os imports/referências respeitam a Matriz de Permissões (`TOPO-XX`) em `.context/directory-topology.md`?
- Existe vazamento de detalhes de infraestrutura no domínio, de regras de negócio em camada errada ou de APIs proibidas no arquétipo alvo (ex.: DOM/UI em serviço headless)?

### Eixo 3 — Imutabilidade Assimétrica e Integridade Estática
- O *Builder* alterou contratos/schemas aprovados, afrouxou configurações de compilador/linter ou enfraqueceu/pulou testes existentes para forçar aprovação?
- Há sinais de erosão de tipagem ou silenciamento (`any`, casts duplos inseguros, `@ts-ignore`, `eslint-disable`, `biome-ignore`, `.unwrap()` em I/O, `#[allow(...)]`, `# noqa`, `catch` vazio engolindo erros)?

### Eixo 4 — Restrições Negativas, Segurança e Dados
- Algum par `❌ PROIBIDO` (`AP-XX`) de `.context/anti-patterns.md` reapareceu no *diff*?
- Entradas externas passam por validação estrita de schema na fronteira?
- Há exposição de segredos, credenciais em logs, path traversal, injeção ou uso incorreto de códigos de erro canônicos?

### Eixo 5 — Efetividade Real dos Testes e Árbitro Cego
- Os testes adicionados provam comportamento real (caminho feliz + casos de borda/erro) ou são testes tautológicos/super-mockados que nunca falhariam diante de um bug real?
- O comando do **Árbitro Cego** foi efetivamente executado e retornou `exit 0` sobre o estado atual do *working tree*?

---

## 3. Regra de Veredito Binário

- **`REPROVADO`:** Obrigatório se existir **qualquer** achado de severidade **Bloqueante** (violação de `INV-XX`, `TOPO-XX`, `AP-XX`, ADR ativa, quebra de Imutabilidade Assimétrica, brecha de segurança, teste tautológico ou Árbitro Cego fora do verde).
- **`APROVADO`:** Permitido **exclusivamente** quando todos os 5 eixos passarem com **zero** achados bloqueantes. *(Observações menores não-bloqueantes podem ser listadas separadamente sem impedir aprovação.)*

---

## 4. Formato Obrigatório de Saída

```markdown
## [AUDITORIA ADVERSA] <Escopo Auditado Branch/Diff ou>

### 1. Resumo dos 5 Eixos

| Eixo | Status | Observação Objetiva |
| :--- | :---: | :--- |
| 1. Invariantes, Escopo e ADRs | `OK \| FALHA` | `<1 linha factual>` |
| 2. Fronteiras e Topologia | `OK \| FALHA` | `<1 linha factual>` |
| 3. Imutabilidade e Tipagem | `OK \| FALHA` | `<1 linha factual>` |
| 4. Anti-Padrões e Segurança | `OK \| FALHA` | `<1 linha factual>` |
| 5. Testes e Árbitro Cego | `OK \| FALHA` | `<1 linha factual>` |

### 2. Achados Bloqueantes (Impedem Aprovação)
<!-- Se não houver nenhum, escreva apenas: "Nenhum achado bloqueante." -->
1. **`<arquivo:linha>`** — **Regra violada:** `<INV-XX ADR-NNN AP-XX Imutabilidade TOPO-XX |>`
   - **Evidência:** `<trecho ou descrição objetiva do desvio>`
   - **Correção exigida ao Builder:** `<ação verificável para resolver>`

### 3. Observações Menores (Não-Bloqueantes — Opcional)
- `<apenas riscos futuros ou sugestões pontuais, sem estilo pessoal>`

### 4. VEREDITO FINAL
> **`APROVADO`** *(liberado para `/fechar` e `git commit`)*
> — ou —
> **`REPROVADO`** *(devolver ao Builder para corrigir os `<N>` achados bloqueantes e re-auditar)*
```