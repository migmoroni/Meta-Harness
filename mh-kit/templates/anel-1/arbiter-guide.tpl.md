# Guia — Contrato da verificação

Cada seção distingue a esteira de sistemas e a revisão editorial. Selecione o aceite pela entrega e pelas ferramentas existentes; o inventário registra a prova de ativação de cada barreira. Uma revisão ausente mantém o aceite pendente, mesmo quando a automação passa.



Escolha verificações existentes ou justificadas pelas regras do projeto. Registre cobertura e comandos reais; exemplos de ferramentas não autorizam instalação. O modo sem runner ao final já faz parte do método.

## Quando e como aplicar

No Anel 1, para registrar critérios, evidências e cobertura do aceite.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-1/arbiter-guide.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-1/arbiter-guide.tpl.md) para preencher `.context/arbiter-guide.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Contrato do Árbitro Cego (Blind Judge) — <NOME DO PROJETO>

> **Princípio:** A autoavaliação de um LLM sofre viés de confirmação. Toda afirmação de "pronto" exige evidência externa ao julgamento do Builder: gate automatizado quando aplicável; critérios e revisão independente em produção editorial sem runner, conforme a seção 5.

**Montagem:** use o arquivo completo do tipo registrado nos invariantes e preserve seus procedimentos. Inspecione contratos, pauta, ferramentas e decisões locais antes de preencher. Remova exemplos não adotados. Dado ausente permanece pendente; conflito de aceite exige decisão. Atualize este contrato quando uma regra mudar e registre o motivo no estado/ADR, preservando provas de versões anteriores.

---

## 1. Comando Oficial ou Aceite Editorial

### Desenvolvimento de sistemas

Localize scripts e contratos existentes; declare diretório, comando e cobertura de componentes/consumidores. Teste o comando antes de registrá-lo como ativo. Ferramentas abaixo são exemplos condicionais à stack escolhida.

```bash
<comando real do projeto e diretório de execução>
```

- **Execução Obrigatória:** Deve rodar ao final de todo turno em **Modo Execução** (`/executar`) e antes de qualquer atualização de conclusão em `.context/state.md` (`/fechar`).
- **Regra de Fail-Fast:** A esteira encadeia etapas com `&&` (ou equivalente da stack), interrompendo na primeira falha para expor o erro mais barato primeiro.
- **Tempo Alvo (DX):** A verificação local rápida deve executar idealmente em **< 30 segundos** (testes lentos de carga/E2E podem ficar em comando secundário de CI, mas nunca removem tipos, linter e testes de contrato do comando local).

### Produção editorial

Leia a pauta, a unidade, as fontes e os critérios aprovados. Defina 4–8 critérios verificáveis; registre requisito, evidência esperada e revisor. Voz/qualidade exigem justificativa sobre passagens, com critérios acordados. Preferência indefinida exige esclarecimento do contrato.

- **Unidade e versão:** `<caminho e versão/hash/data que identificam exatamente o texto>`
- **Aceite de conteúdo:** `<IDs dos critérios: pauta, sustentação/continuidade, convenções, extensão e revisão pertinentes>`
- **Automação escolhida:** `<comando/diretório/cobertura ou “sem runner”>`
- **Revisão independente:** `<registro local, responsável e insumos da seção 5>`

Execute os critérios ao final de `/executar` e antes de concluir em `/fechar`. Se houver runner, registre sua saída real e alcance; sem runner, registre a revisão. Critério não conferido fica pendente, violação fica reprovada. Aprovação exige todas as provas requeridas da mesma versão. Publicação exige autorização própria.

---

## 2. Ordem das Barreiras Aplicáveis na Esteira

### Desenvolvimento de sistemas

Ao montar ou evoluir o comando do Árbitro Cego, organize as verificações da mais rápida/estática para a mais profunda:

1. **Higiene e Formatação** *(opcional no Anel 1; obrigatório com `check-context-hygiene.mjs` no Anel 3)*: verifica formatação determinística e tetos de tokens de `.context/`.
2. **Análise Estática / Linter Estrito:** bloqueia variáveis mortas, imports inválidos, supressões de regra e armadilhas da linguagem (zero warnings ignorados em regras críticas).
3. **Compilação e Verificação Estrita de Tipos:** garante integridade de contratos sem tipagem implícita/solta (`strict`, `noImplicitAny`, `clippy -D warnings`, `pyright strict`, `TreatWarningsAsErrors`).
4. **Testes de Contrato / Nível de Tipo:** prova que interfaces públicas rejeitam entradas inválidas (ex.: `tsd` / `test-d/`, testes de schema Zod/Pydantic, contratos de serialização).
5. **Testes Unitários e de Regressão:** valida lógica de domínio e todas as regressões registradas via `/erro-regra`.
6. **Auditores de Fronteira e Manifestos** *(Anel 3)*: bloqueia importações ilegais entre camadas (`directory-topology.md`) e valida metadados de build.

### Produção editorial

Ordene a revisão do mais objetivo ao mais interpretativo, preservando a pauta e a política de fontes:

1. **Unidade e requisitos formais:** confirmar caminho/versão, cobertura da pauta e extensão. Comandos escolhidos podem contar palavras, compor o documento ou verificar links; declarar o que não conferem.
2. **Sustentação ou continuidade:** confrontar afirmações factuais com fonte consultada e localização; em ficção, conferir personagens, mundo e cronologia definidos. Registrar citação, paráfrase, inferência e criação ficcional como tais. Fonte inacessível deixa o item pendente.
3. **Argumento, estrutura e voz:** verificar progressão, contradições, transições, terminologia e voz acordada; anotar passagem e critério de cada achado. Artigo distingue método, observação e inferência; blog mantém limites das afirmações; livro aplica as regras de sua forma.
4. **Revisão independente e versão:** fornecer o pacote da seção 5 em sessão limpa; guardar parecer e evidências. Uma correção posterior invalida a aprovação das partes afetadas até nova revisão.
5. **Entrega ou publicação:** conferir formato/destino somente se escolhidos e autorização para a ação. Aprovação do texto não publica a obra.

Ao encontrar falha bloqueante, pare o aceite dessa unidade, registre o critério e devolva a correção ao Builder. Higiene de contexto continua obrigatória nos anéis pertinentes; execute automação somente com ambiente adotado.

---

## 3. Inventário das Barreiras Ativas Neste Repositório

> Atualize o inventário quando `/erro-regra`, uma decisão ou promoção adicionar/mudar uma verificação. Registre apenas barreiras efetivamente escolhidas; ative depois de executar a prova.

### Desenvolvimento de sistemas

| Ordem | Etapa | Comando / Ferramenta | O que Bloqueia Mecanicamente | Nível (Hierarquia) | Status |
| :---: | :--- | :--- | :--- | :---: | :---: |
| 1 | Linter / Formatação | `<ex.: pnpm biome check .>` | `<ex.: any explícito, imports não usados, formatação>` | Nível 2 (Linter) | `<planejado/ativo + prova>` |
| 2 | Typecheck / Build | `<ex.: pnpm tsc --noEmit>` | `<ex.: erros de contrato, nulidade não tratada>` | Nível 1 (Tipos) | `<planejado/ativo + prova>` |
| 3 | Testes de Contrato/Unit | `<ex.: pnpm vitest run>` | `<ex.: quebras de schema, regressões de domínio>` | Nível 2 (Testes) | `<planejado/ativo + prova>` |
| 4 | Fronteiras / Higiene | `<ex.: node scripts/harness/check-context-hygiene.mjs>` | `<ex.: imports ilegais, estouro de tokens>` | Nível 2 (Script) | `[ ] Anel 3` |

### Produção editorial

Transcreva os critérios da pauta e a política de fontes para a tabela. Para cada linha, indique como inspecionar e onde preservar a prova. Remova exemplos inaplicáveis com motivo no registro de adoção; não marque revisão ainda não realizada como ativa/aprovada.

| ID | Requisito local | Verificação / responsável | Evidência e alcance | Estado |
| :--- | :--- | :--- | :--- | :--- |
| `<CR-01>` | `<extensão/cobertura acordada>` | `<comando escolhido ou conferência>` | `<unidade/versão e resultado; não prova qualidade>` | `<pendente/reprovado/aprovado>` |
| `<CR-02>` | `<fonte ou continuidade exigida>` | `<confronto com trecho/ficha local>` | `<afirmação/cena → fonte/ficha → localização>` | `<pendente/reprovado/aprovado>` |
| `<CR-03>` | `<voz/argumento conforme pauta>` | `<revisor em sessão limpa>` | `<parecer localizado e versão>` | `<pendente/reprovado/aprovado>` |

Complete os demais critérios realmente necessários; não crie linhas de tipos ou imports para simular automação editorial.

---

## 4. Leis de Proteção do Próprio Árbitro Cego

### Desenvolvimento de sistemas

Para impedir que a IA "trapaceie" o validador sob pressão de entregar um código verde:

1. **Imutabilidade Assimétrica:** Em um turno de implementação de código, o agente **não pode**:
   - Afrouxar configurações de compilador ou linter (`tsconfig`, `biome.json`, `Cargo.toml`, `pyproject.toml`, `Directory.Build.props`);
   - Inserir diretivas de silenciamento (`@ts-ignore`, `@ts-expect-error` sem teste de tipo, `eslint-disable`, `biome-ignore`, `#[allow(...)]`, `# noqa`, `#pragma warning disable`);
   - Remover, pular (`skip`/`ignore`) ou enfraquecer asserções de testes existentes para forçar saída `0`.
2. **Protocolo de Contestações:** Se o agente acreditar genuinamente que um teste, contrato ou regra do Árbitro Cego está incorreto ou desatualizado, deve acionar **Stop & Ask**, apresentar a evidência técnica e aguardar autorização humana explícita antes de alterar a trava.
3. **Leitura Fiel do Log Bruto:** Diante de `exit != 0`, o agente deve diagnosticar a causa raiz diretamente a partir da saída real do terminal — nunca adivinhando correções em cascata (*shotgun debugging*).
4. **Disparo do *2-Strike Reset*:** Se duas tentativas consecutivas falharem em resolver o mesmo erro do Árbitro Cego, o agente deve **parar imediatamente**, resumir em até 5 linhas o sintoma e as 2 hipóteses já descartadas e solicitar abertura de sessão limpa.

### Produção editorial

1. **Imutabilidade Assimétrica:** durante redação/correção, não afrouxe pauta, critérios, política de fontes ou continuidade para aprovar a própria versão. Não oculte trecho problemático nem invente dado, referência consultada, parecer ou aprovação.
2. **Contestação:** se um critério ou decisão parecer incorreto, apresente a passagem, a regra e a evidência do conflito; acione **Stop & Ask** antes de mudar o contrato.
3. **Diagnóstico:** para uma reprovação, registre critério, trecho, fonte/ficha relevante e resultado observado; isole a causa antes de corrigir. Se a discordância for uma preferência sem critério, esclareça o contrato.
4. **Duas falhas:** duas tentativas consecutivas sem corrigir o mesmo critério reprovado exigem parar, resumir em até 5 linhas a evidência e as duas hipóteses descartadas e solicitar sessão limpa. Uma revisão ainda não feita permanece pendente.

---

## 5. Pacote de Revisão e Registro de Aceite

Reúna artefato/escopo, versão, invariantes, contrato e evidências pertinentes. O Auditor recebe esses insumos sem a defesa do Builder. Em sistemas, inclua diff, contratos afetados e logs; em produção editorial, inclua texto, critérios, fontes consultadas e continuidade aplicável. Aponte ausência de insumo antes de emitir veredito.

1. **Critérios verificáveis:** em editorial, checklist de 4–8 critérios (ex.: correspondência com fonte, progressão/continuidade e limite de palavras). Cada item registra `SIM` ou `NÃO`, passagem e evidência; se não foi verificado, registra `PENDENTE`, impedindo aprovação. Voz/qualidade exigem parecer localizado, além dos itens mecânicos.
2. **Sessão limpa de auditoria (`/auditar`):** novo chat sem o histórico de geração, emitindo `APROVADO` ou `REPROVADO` contra o pacote. Sem sessão realizada ou insumo indispensável, registrar aceite pendente; nunca fabricar veredito.
3. **Registro local:** `<data | artefato/versão | critério | evidência localizada | comando/saída quando houver | revisor | resultado | pendência>`. O estado aponta para esse registro e só consolida o marco aprovado. Preserve o registro de versões anteriores; uma mudança requer nova prova no escopo afetado.
