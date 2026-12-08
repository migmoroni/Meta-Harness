# Guia — Revisão adversa de uma entrega


Os cinco eixos confrontam artefatos com as regras locais. Independência significa julgar evidência, não intenções; a sessão limpa reduz contaminação, mas não torna uma inspeção infalível.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/05-auditar.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/05-auditar.md) para `.context/protocols/05-auditar.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo `/auditar` — Revisão Adversa Independente (*Builder vs. Auditor*)

- **Comando:** `/auditar [escopo opcional ou "git diff"]`
- **Modo Ativo:** `EXECUÇÃO ADVERSA (Papel Auditor)`
- **Altitude:** `Inspeção Fria de Conformidade`
- **Trava Absoluta:** **PROIBIDO editar a entrega (código ou texto)** durante este protocolo. O Auditor apenas lê arquivos, executa comandos **somente-leitura** (`git diff`, `git status`, comando do Árbitro Cego) e emite veredito binário rastreável.

---

## 1. Postura Obrigatória do Auditor

1. **Presunção de Desvio:** Assuma que o código gerado pelo *Builder* pode conter vazamentos de camada, atalhos silenciosos, lacunas de validação ou brechas de teste até que haja evidência objetiva em contrário.
2. **Independência Cognitiva:** Se estiver em uma sessão limpa, avalie estritamente os artefatos no disco e o `git diff`. Se estiver na mesma sessão do *Builder*, descarte intenções declaradas anteriormente e julgue **somente** o artefato e a evidência da versão. Revisão exigida em sessão limpa permanece pendente até ocorrer; a troca de postura não a substitui.
3. **Zero Ruído e Zero Elogios:** Não faça resumos elogiosos nem sugestões cosméticas de estilo pessoal (formatação segue o linter ou norma escolhida). Reporte **apenas** violações concretas, riscos silenciosos e brechas de teste com `arquivo:linha` e regra exata violada.

---

## 2. Matriz Adversa de Inspeção (5 Eixos)

Inspecione todo o `git diff` (ou os arquivos do escopo) confrontando-o com `.context/invariants.md`, `.context/directory-topology.md`, `.context/anti-patterns.md` e `.context/adr/*` (os que existirem):

### Eixo 1 — Invariantes, Escopo e ADRs
- Alguma lei `INV-XX` de `.context/invariants.md` ou decisão congelada em `.context/adr/` foi violada?
- O *Builder* introduziu código fora do escopo pedido (refatoração carona) ou instalou dependência não aprovada?

**Editorial:** confira pauta, leitor, gênero, extensão, unidade e voz aprovados. Publicação tem autorização própria.

### Eixo 2 — Fronteiras, Topologia e Grafo Unidirecional
- Todos os imports/referências respeitam a Matriz de Permissões (`TOPO-XX`) em `.context/directory-topology.md`?
- Existe vazamento de detalhes de infraestrutura no domínio, de regras de negócio em camada errada ou de APIs proibidas no arquétipo alvo (ex.: DOM/UI em serviço headless)?

**Editorial:** confronte afirmação com passagem de fonte consultada, distinguindo inferência e seus limites; verifique sequência, transições, personagens, termos e referências. Ficção autorizada segue ficha e continuidade, sem fonte factual para invenção ficcional.

### Eixo 3 — Imutabilidade Assimétrica e Integridade Estática
- O *Builder* alterou contratos/schemas aprovados, afrouxou configurações de compilador/linter ou enfraqueceu/pulou testes existentes para forçar aprovação?
- Há sinais de erosão de tipagem ou silenciamento (`any`, casts duplos inseguros, `@ts-ignore`, `eslint-disable`, `biome-ignore`, `.unwrap()` em I/O, `#[allow(...)]`, `# noqa`, `catch` vazio engolindo erros)?

**Editorial:** compare versão, critérios, pauta, voz e continuidade aprovados. Alterar ressalva/fonte/critério para aprovar viola imutabilidade. Confira citação e paráfrase no material consultado; inventar dado, consulta ou revisão é bloqueante.

### Eixo 4 — Restrições Negativas, Segurança e Dados
- Algum par `❌ PROIBIDO` (`AP-XX`) de `.context/anti-patterns.md` reapareceu no *diff*?
- Entradas externas passam por validação estrita de schema na fronteira?
- Há exposição de segredos, credenciais em logs, path traversal, injeção ou uso incorreto de códigos de erro canônicos?

**Editorial:** confira pares AP, atribuição, consentimento/uso, informação restrita e autorização de entrega/publicação. Permissão desconhecida ou fonte inacessível exige pendência com a decisão necessária.

### Eixo 5 — Efetividade Real dos Testes e Árbitro Cego
- Os testes adicionados provam comportamento real (caminho feliz + casos de borda/erro) ou são testes tautológicos/super-mockados que nunca falhariam diante de um bug real?
- **Sistemas:** o comando do **Árbitro Cego** foi executado e retornou `exit 0` sobre o estado atual?
- **Editorial:** cada critério tem trecho/fonte/ficha e revisão da versão, com revisor e resultado? Automação de contagem/formatação só prova seu alcance. Revisão exigida ausente impede aprovação.

---

Os exemplos de imports, compilador, schemas, segredos e testes acima pertencem à variante de sistemas. Na seleção editorial, mantenha as perguntas editoriais de cada eixo e as regras comuns. Receba artefato, versão, regras, critérios e fontes; não trate justificativa do Builder como prova.

## 3. Regra de Veredito Binário

- **`REPROVADO`:** Obrigatório se existir **qualquer** achado de severidade **Bloqueante** (violação de `INV-XX`, `TOPO-XX`, `AP-XX`, ADR ativa, quebra de Imutabilidade Assimétrica, brecha de segurança, teste tautológico ou Árbitro Cego fora do verde).
- **`APROVADO`:** Permitido **exclusivamente** quando todos os 5 eixos passarem com **zero** achados bloqueantes. *(Observações menores não-bloqueantes podem ser listadas separadamente sem impedir aprovação.)*

---

Diferencie defeito demonstrado de aceite pendente por evidência ausente. Ambos impedem aprovação; nenhum permite inferir que uma revisão aconteceu. Devolva achados ao Builder, reaudite a nova versão e leve o resultado ao handoff. Aprovação não executa commit nem publicação.

## 4. Formato Obrigatório de Saída

```markdown
## [AUDITORIA ADVERSA] <Escopo, versão, revisor e limites de independência>

### 1. Resumo dos 5 Eixos

| Eixo | Status | Observação Objetiva |
| :--- | :---: | :--- |
| 1. Invariantes, Escopo e ADRs | `OK \| FALHA \| PENDENTE` | `<1 linha factual>` |
| 2. Fronteiras e Topologia | `OK \| FALHA \| PENDENTE` | `<1 linha factual>` |
| 3. Imutabilidade e Integridade | `OK \| FALHA \| PENDENTE` | `<1 linha factual>` |
| 4. Anti-Padrões e Segurança | `OK \| FALHA \| PENDENTE` | `<1 linha factual>` |
| 5. Prova e Árbitro Cego | `OK \| FALHA \| PENDENTE` | `<1 linha factual>` |

### 2. Achados Bloqueantes (Impedem Aprovação)
<!-- Se não houver nenhum, escreva apenas: "Nenhum achado bloqueante." -->
1. **`<arquivo:linha>`** — **Regra violada:** `<INV-XX ADR-NNN AP-XX Imutabilidade TOPO-XX |>`
   - **Evidência:** `<trecho ou descrição objetiva do desvio>`
   - **Correção exigida ao Builder:** `<ação verificável para resolver>`

### 3. Observações Menores (Não-Bloqueantes — Opcional)
- `<apenas riscos futuros ou sugestões pontuais, sem estilo pessoal>`

### 4. Evidência do Aceite
- `<comando/diretório/saída ou critério/trecho/fonte/revisor/versão; alcance e pendências>`

### 5. VEREDITO FINAL
> **`APROVADO`** *(pronto para `/fechar`; commit/publicação dependem de autorização)*
> — ou —
> **`REPROVADO`** *(devolver ao Builder para corrigir os `<N>` achados bloqueantes e re-auditar)*
```
