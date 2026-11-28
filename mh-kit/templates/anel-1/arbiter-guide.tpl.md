# Guia — Contrato da verificação

> **Aplicação vigente:** o molde operacional admite aceite editorial por critérios, evidências e revisão em sessão limpa quando não houver runner. As referências técnicas abaixo explicam o caso de sistemas; não exigem comando fictício, tipos ou imports em escrita. O conteúdo original é mantido como referência, com a adaptação no molde.


Escolha verificações existentes ou justificadas pelas regras do projeto. Registre cobertura e comandos reais; exemplos de ferramentas não autorizam instalação. O modo sem runner ao final já faz parte do método.

## Quando e como aplicar

Quando o contrato do gate precisar de explicação além do comando nos invariantes.

Use o [molde operacional](../../../template-base/templates/anel-1/arbiter-guide.tpl.md) para preencher `.context/arbiter-guide.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Contrato do Árbitro Cego (Blind Judge) — <NOME DO PROJETO>

> **Princípio:** A autoavaliação de um LLM sofre viés de confirmação. Toda afirmação de "pronto" neste projeto é subordinada a um **Árbitro Cego determinístico**: uma esteira automatizada executada por um único comando raiz que retorna `0` (aprovado) ou `!= 0` (reprovado).

---

## 1. Comando Único Oficial

```bash
<COMANDO DO PROJETO check ex.: make pnpm verify:harness | ÚNICO —>
```

- **Execução Obrigatória:** Deve rodar ao final de todo turno em **Modo Execução** (`/executar`) e antes de qualquer atualização de conclusão em `.context/state.md` (`/fechar`).
- **Regra de Fail-Fast:** A esteira encadeia etapas com `&&` (ou equivalente da stack), interrompendo na primeira falha para expor o erro mais barato primeiro.
- **Tempo Alvo (DX):** A verificação local rápida deve executar idealmente em **< 30 segundos** (testes lentos de carga/E2E podem ficar em comando secundário de CI, mas nunca removem tipos, linter e testes de contrato do comando local).

---

## 2. Ordem Obrigatória das Barreiras na Esteira

Ao montar ou evoluir o comando do Árbitro Cego, organize as verificações da mais rápida/estática para a mais profunda:

1. **Higiene e Formatação** *(opcional no Anel 1; obrigatório com `check-context-hygiene.mjs` no Anel 3)*: verifica formatação determinística e tetos de tokens de `.context/`.
2. **Análise Estática / Linter Estrito:** bloqueia variáveis mortas, imports inválidos, supressões de regra e armadilhas da linguagem (zero warnings ignorados em regras críticas).
3. **Compilação e Verificação Estrita de Tipos:** garante integridade de contratos sem tipagem implícita/solta (`strict`, `noImplicitAny`, `clippy -D warnings`, `pyright strict`, `TreatWarningsAsErrors`).
4. **Testes de Contrato / Nível de Tipo:** prova que interfaces públicas rejeitam entradas inválidas (ex.: `tsd` / `test-d/`, testes de schema Zod/Pydantic, contratos de serialização).
5. **Testes Unitários e de Regressão:** valida lógica de domínio e todas as regressões registradas via `/erro-regra`.
6. **Auditores de Fronteira e Manifestos** *(Anel 3)*: bloqueia importações ilegais entre camadas (`directory-topology.md`) e valida metadados de build.

---

## 3. Inventário das Barreiras Ativas Neste Repositório

> Atualize esta tabela sempre que `/erro-regra` ou uma promoção de Anel adicionar uma nova trava mecânica.

| Ordem | Etapa | Comando / Ferramenta | O que Bloqueia Mecanicamente | Nível (Hierarquia) | Status |
| :---: | :--- | :--- | :--- | :---: | :---: |
| 1 | Linter / Formatação | `<ex.: pnpm biome check .>` | `<ex.: any explícito, imports não usados, formatação>` | Nível 2 (Linter) | `[x] Ativo` |
| 2 | Typecheck / Build | `<ex.: pnpm tsc --noEmit>` | `<ex.: erros de contrato, nulidade não tratada>` | Nível 1 (Tipos) | `[x] Ativo` |
| 3 | Testes de Contrato/Unit | `<ex.: pnpm vitest run>` | `<ex.: quebras de schema, regressões de domínio>` | Nível 2 (Testes) | `[x] Ativo` |
| 4 | Fronteiras / Higiene | `<ex.: node scripts/harness/check-context-hygiene.mjs>` | `<ex.: imports ilegais, estouro de tokens>` | Nível 2 (Script) | `[ ] Anel 3` |

---

## 4. Leis de Proteção do Próprio Árbitro Cego

Para impedir que a IA "trapaceie" o validador sob pressão de entregar um código verde:

1. **Imutabilidade Assimétrica:** Em um turno de implementação de código, o agente **não pode**:
   - Afrouxar configurações de compilador ou linter (`tsconfig`, `biome.json`, `Cargo.toml`, `pyproject.toml`, `Directory.Build.props`);
   - Inserir diretivas de silenciamento (`@ts-ignore`, `@ts-expect-error` sem teste de tipo, `eslint-disable`, `biome-ignore`, `#[allow(...)]`, `# noqa`, `#pragma warning disable`);
   - Remover, pular (`skip`/`ignore`) ou enfraquecer asserções de testes existentes para forçar saída `0`.
2. **Protocolo de Contestações:** Se o agente acreditar genuinamente que um teste, contrato ou regra do Árbitro Cego está incorreto ou desatualizado, deve acionar **Stop & Ask**, apresentar a evidência técnica e aguardar autorização humana explícita antes de alterar a trava.
3. **Leitura Fiel do Log Bruto:** Diante de `exit != 0`, o agente deve diagnosticar a causa raiz diretamente a partir da saída real do terminal — nunca adivinhando correções em cascata (*shotgun debugging*).
4. **Disparo do *2-Strike Reset*:** Se duas tentativas consecutivas falharem em resolver o mesmo erro do Árbitro Cego, o agente deve **parar imediatamente**, resumir em até 5 linhas o sintoma e as 2 hipóteses já descartadas e solicitar abertura de sessão limpa.

---

## 5. Adaptação para Projetos Não-Código (Pesquisa, Estratégia, Escrita)

Quando o projeto não possui compilador ou runner de testes automatizados, o **Árbitro Cego** é materializado por dois mecanismos combinados:

1. **Checklist Binário de Aceite (SIM/NÃO):** Lista de 4 a 8 critérios objetivos e verificáveis (ex.: *"Toda afirmação numérica cita fonte verificada?"*, *"Todos os trade-offs das 3 opções foram comparados sob os mesmos critérios?"*, *"Está dentro do limite de palavras?"*).
2. **Sessão Limpa de Auditoria (`/auditar`):** Executada em um novo chat (sem o histórico de geração do *Builder*) recebendo apenas o artefato produzido + `.context/invariants.md` + este checklist, emitindo veredito binário `APROVADO` ou `REPROVADO`.