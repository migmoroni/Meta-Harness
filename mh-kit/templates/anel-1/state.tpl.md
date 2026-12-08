# Guia — Memória e handoff

O estado registra a prova da versão efetivamente examinada. Sistemas usa componentes, contratos e gates; produção editorial usa unidade, fontes, critérios e revisão. Se a revisão ainda não ocorreu, o texto permanece pendente. Preserve decisões e insumos suficientes para outra sessão retomar sem reconstruir o chat.



Preencha apenas resultados realmente verificados, decisões ativas, bloqueios e próximo passo indivisível. Remova marcos de exemplo; um bootstrap não executado não pode aparecer no baseline como aprovado.

## Quando e como aplicar

Desde o Anel 1; atualizar ao fechar e compactar marcos encerrados.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-1/state.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-1/state.tpl.md) para preencher `.context/state.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Estado Vivo — <NOME DO PROJETO>

> **Regra deste arquivo:** Teto rígido de **1.500 tokens**. Atualizado via `/fechar` com fatos comprovados pelo aceite declarado: terminal ou revisão editorial registrada. Etapas concluídas devem ser compactadas em 1 linha na seção **Baseline Consolidado**.

**Montagem e manutenção:** use os campos do arquivo completo da base escolhida; substitua exemplos por fatos do disco e registros de verificação. Remova instruções de montagem. A cada `/fechar`, confronte a versão atual com o último aceite e atualize próximo passo e bloqueios. Falta de prova mantém o marco pendente. Preserve fontes e decisões necessárias à retomada; histórico detalhado fica fora deste estado.

---

## 1. Cabeçalho de Controle

- **Fase / Marco Atual:** `<marco real da entrega>`
- **Anel MH Ativo:** `Anel 1 (MVH)` <!-- Anel 1 (MVH) | Anel 2 (Coerência) | Anel 3 (Industrial) -->
- **Modo Recomendado na Próxima Sessão:** `Modo Descoberta (/descobrir)` <!-- Modo Descoberta | Modo Execução (/executar) -->
- **Altitude Recomendada:** `Nível 2 (Arquitetura e Contratos)` <!-- N1 Propósito | N2 Arquitetura/Contratos | N3 Fluxo/Algoritmo | N4 Implementação -->
- **Último Aceite:** `<comando e saída real ou critérios/evidências/revisor>` em `<AAAA-MM-DD>` (`<versão/commit ou working tree; pendente se não realizado>`)

### Desenvolvimento de sistemas

Leia o contrato da tarefa, componentes alterados e logs reais. Registre fase, componente/versão e comando/diretório/saída; confira se correspondem à árvore atual. Exemplo de marco: contratos do módulo de autenticação. Gate de uma versão anterior não aprova mudanças posteriores.

### Produção editorial

Leia pauta, unidade, fontes consultadas e registro de revisão. Registre capítulo/seção/post, versão do texto, etapa de pauta/redação/revisão, critérios conferidos e revisor. Comando escolhido registra cobertura e saída separadamente. Revisão ausente fica pendente; versão alterada exige nova prova pertinente. Formato ou destino não decidido permanece explícito.

---

## 2. Baseline Consolidado (O que Já Está Pronto e Validado)

<!-- Mantenha apenas 1 linha por marco fechado. Nunca acumule histórico verboso de turnos antigos aqui. -->

- `[AAAA-MM-DD]` **Configuração do Anel 1:** `<somente se verificada: arquivos configurados e prova da configuração; não aprova o produto>`.
- `[AAAA-MM-DD]` `<Marco concluído>`: `<resumo factual de 1 linha do que está entregue e estável>`.

### Desenvolvimento de sistemas

Consolide somente componentes/contratos que passaram nos gates exigidos. Registre versão, escopo e referência ao resultado real em uma linha; migração ou integração pendente fica na seção 4. Sem marco validado, escreva “Nenhum marco de produto validado”.

### Produção editorial

Consolide unidade/versão, critérios e registro da revisão efetivamente realizada em uma linha. Texto redigido sem a revisão exigida fica pendente na seção 4. Separe marco de redação/revisão de autorização de publicação. Não declare a obra concluída por ter preenchido seu harness.

---

## 3. Próximo Passo Atômico (Alvo Imediato)

- **Tarefa:** `<1 entrega pequena, indivisível e verificável em um único turno>`
- **Escopo / Arquivos Alvo:**
  - `<caminho/exato/arquivo-ou-pasta-1>`
  - `<caminho/exato/arquivo-ou-pasta-2>`
- **Pré-condição / Contrato de Entrada:** `<contrato local e prova de aprovação, ou decisão ainda necessária>`
- **Critério Objetivo de Pronto:** `<verificação específica e evidência que provam esta entrega>`
- **Comando de Abertura Sugerido:** `<comando /... com a unidade exata e ação requerida>`

### Desenvolvimento de sistemas

Localize contrato/schema e consumidores afetados. Indique arquivos, comportamento, teste e gate realmente necessários. Exemplo: schema aprovado em `src/contracts/auth.ts` → teste de entrada inválida → implementação mínima de validação. Se o contrato não estiver fechado, o próximo passo é defini-lo; não avançar à lógica.

### Produção editorial

Localize a pauta e a versão da unidade. Declare a ação (estruturar, redigir, revisar ou corrigir), os trechos e as fontes/fichas necessárias, o limite da mudança e o critério de conclusão. Exemplo: corrigir atribuição de uma afirmação na seção de discussão usando o trecho da fonte fornecida; revisar a mesma versão depois. Fonte inacessível ou escolha estrutural aberta vira próximo passo de coleta/decisão, sem completar lacunas por invenção.

---

## 4. Bloqueios, Riscos e Premissas Abertas

<!-- Remova itens assim que forem resolvidos. Se não houver nenhum, escreva "Nenhum bloqueio ativo." -->

Procedimento comum: registre evidência, impacto, ação e responsável. Sistemas aponta contrato, ambiente ou consumidor impedido; editorial aponta unidade, fonte, critério, continuidade ou autorização faltante. Inspecione arquivos e decisões antes de perguntar; premissa não é fato. Mantenha o item até a evidência da resolução e atualize a nota de handoff.

| ID | Tipo | Descrição Curta | Ação Necessária / Dono |
| :--- | :--- | :--- | :--- |
| `BLK-01` | `Bloqueio \| Risco \| Premissa` | `<descrição objetiva em 1 linha>` | `<decisão humana ou spike necessário>` |

---

## 5. Decisões Congeladas (Resumo Vivo)

<!-- No Anel 1, registre decisões estruturais em 1 linha aqui. No Anel 2+, aponte para .context/adr/ADR-NNN-*.md -->

- **`D-01` (`AAAA-MM-DD`):** `<Decisão tomada>` — *Motivo:* `<justificativa curta>`. *(Ref.: `inline` ou `.context/adr/ADR-001-*.md`)*

### Desenvolvimento de sistemas

Use decisões aprovadas sobre arquitetura, contratos, dependências e compatibilidade. Registre o motivo que a árvore não revela e a referência da decisão; não transforme inferência sobre pastas em decisão.

### Produção editorial

Use escolhas aprovadas de estrutura, voz, escopo, política de fontes e entrega. Registre origem e porquê; preferência aberta continua na seção 4. Mudança difícil de reverter recebe nova ADR no Anel 2+, preservando a anterior e atualizando as instruções ativas.

---

## 6. Nota do Último Handoff (ou *2-Strike Reset*)

<!-- Máximo 5 linhas. Registre apenas o essencial para o próximo chat começar sem contexto contaminado. -->

- **Última ação validada:** `<o que foi efetivamente entregue e testado no turno anterior>`
- **Caminhos descartados (se houve erro ou reset):** `<nenhum — ou liste brevemente as 2 hipóteses já testadas que falharam>`
- **Atenção imediata ao retomar:** `<qualquer detalhe de estado local, variável de ambiente ou dependência pendente>`

### Desenvolvimento de sistemas

Informe componente/contrato, última prova e condição local necessária para repetir o gate. Em reset, preserve sintoma e duas hipóteses descartadas; a sessão seguinte lê o estado e os arquivos indicados, sem depender deste chat.

### Produção editorial

Informe unidade/versão, critério e trecho afetados, fontes/fichas consultadas e revisão pendente. Em reset, preserve o mesmo critério reprovado e as duas tentativas; a sessão seguinte recebe texto e evidência, sem a defesa da redação anterior. Mantenha o handoff inteiro em até cinco linhas.
