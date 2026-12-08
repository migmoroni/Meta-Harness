# Plano — Duas bases operacionais por tipo

## 1. Invariantes e fronteiras

| ID | Regra |
| :--- | :--- |
| `TB-01` | Recuperar os procedimentos, explicações e formulários da distribuição `b58450538bb6b41fdeb55d11f10d98b343f5debb`, preservando o método de `6317a0945e14cdd43e5343024f662efef2fec0f2`. Toda mudança tem problema, evidência, delta e verificação no mapa de refino. |
| `TB-02` | Distribuir duas bases completas: `desenvolvimento-sistemas` e `producao-editorial`. Cada arquivo operacional orienta diretamente seu contexto, com campos, procedimentos, exemplos e critérios próprios. |
| `TB-03` | Desenvolvimento de sistemas abrange as atividades de construção, evolução, documentação e manutenção de sistemas. Organização, arquitetura, linguagens, ferramentas e critérios são decisões do projeto cliente. Produção editorial abrange criação, pesquisa, redação, revisão e preparação de textos, conforme finalidade, público e gênero do cliente. |
| `TB-04` | `mh-kit/` explica o método, a adoção e a manutenção. As duas bases fornecem instruções completas para a operação local. A instância funciona com seus arquivos e recursos autorizados, sem depender da matriz, dos planos, dos testes ou da outra base. |
| `TB-05` | Escolher o tipo seleciona arquivos inteiros. A adaptação local preenche fatos e decisões do projeto; os procedimentos do tipo já vêm definidos. Anéis e módulos continuam sendo ativados conforme necessidade comprovada. |
| `TB-06` | Scripts copiáveis mantêm fonte única em `template-base/guardrails/`. Quando aplicáveis, são copiados para o cliente. Sua configuração depende das políticas locais. |
| `TB-07` | Preservar os limites de contexto e a regra de duas falhas. Medir fonte e instância; recuperar detalhamento sem eliminar passos necessários, aumentar tetos ou ocultar conteúdo sempre carregado em arquivos auxiliares. Conflito comprovado exige decisão antes da edição. |
| `TB-08` | Preservar personalizações do cliente, alterações existentes e evidências históricas. Uma prova anterior descreve a versão efetivamente avaliada. Resultado mecânico e avaliação do comportamento têm aceites próprios. |
| `TB-09` | Cada lote segue especificação → contrato/schema → teste → implementação mínima → quality gate. A revisão como Auditor antecede o encerramento registrado em `state.md`. |

**Situação:** plano aprovado pelo pedido de execução em 2026-12-07; fases 1–4 concluídas; fase 5 em validação. **Protocolo:** [meta-harness-simple.md](../meta-harness-simple.md). **Retomada:** [state.md](state.md).

## 2. Topologia proposta

As duas novas bases ficam dentro de `template-base/`, com a mesma organização interna. O diretório passa a ser o catálogo de distribuição.

```text
mh-kit/                                      matriz explicativa existente
template-base/
  README.md                                  escolha da base e mapa de cópia
  desenvolvimento-sistemas/
    perfil.md                                orientação operacional do contexto
    core/                                    AGENTS.md e ide-pointers.md
    protocols/                               nove cartões completos
    templates/anel-1/                        invariantes, árbitro e estado
    templates/anel-2/                        topologia, ADR e anti-padrões
    templates/anel-3/                        seis moldes de módulos opcionais
    guardrails/adversarial-redteam.tpl.md     calibração própria do contexto
  producao-editorial/
    perfil.md
    core/
    protocols/
    templates/anel-1/
    templates/anel-2/
    templates/anel-3/
    guardrails/adversarial-redteam.tpl.md
  guardrails/
    check-boundaries.mjs                      fonte única existente
    check-context-hygiene.mjs                 fonte única existente
docs/plan/templates-por-tipo/                 plano, contrato, estado e ADR
docs/context/templates-por-tipo/              evidências concisas da execução
tests/meta-harness/                          verificações do kit
cliente/
  AGENTS.md + .context/                      uma base preenchida para o projeto
  scripts/harness/                           scripts adotados, quando aplicáveis
```

Cada base terá os 25 documentos definidos no [contrato](contrato.md). Os dois scripts existentes permanecem em seus caminhos atuais. Documentos operacionais terão versões completas por tipo, inclusive quando parte do método coincidir. A matriz explica os conceitos comuns; isso não dispensa as instruções necessárias dentro de cada base.

As árvores antigas continuam disponíveis durante a construção. A fase 4 substitui suas rotas públicas e retira os documentos mistos da distribuição ativa, após preservação da referência e conferência dos destinos.

## 3. Grafo de dependências

```mermaid
flowchart TD
    O["Método 6317a09"] --> B["Distribuição b584505"]
    B --> S["Base desenvolvimento-sistemas"]
    B --> E["Base producao-editorial"]
    R["Refinos editoriais atuais revisados"] --> E
    M["mh-kit: explicação e adoção"] --> S
    M --> E
    S --> CS["Instância de sistemas"]
    E --> CE["Instância editorial"]
    G["Scripts únicos do template"] --> CS
    G --> CE
    T["Testes e auditoria do kit"] --> S
    T --> E
```

As setas de origem representam derivação; as da matriz representam referências de adoção. Os scripts só são copiados quando pertinentes. Nenhuma instância importa conteúdo do repositório distribuidor, da outra base ou dos testes. A topologia e as relações internas de cada projeto cliente são definidas por seus próprios contratos.

## 4. Resultado e limites do trabalho

O ponto de partida é o commit completo `b584505`, já identificado na avaliação anterior. Em particular, seu `turn-templates.tpl.md` contém quatro formulários completos; a versão em trabalho os resumiu. A base de sistemas recuperará esse nível de instrução. A base editorial receberá formulários igualmente completos, com semântica editorial e aproveitamento dos direcionamentos úteis produzidos na rodada anterior.

O refino inclui núcleo, perfil, nove protocolos, três anéis, calibração e adoção. As mudanças na matriz ficam ligadas a esses destinos: rotas, exemplos de preenchimento e procedimentos de adoção que precisem acompanhar a separação. Cada trecho já suficiente é preservado.

### Restrições negativas

- Não criar moldes com blocos alternados dos dois tipos, herança entre bases, fragmentos para recomposição ou instruções para a IA inventar a variante ausente.
- Não reduzir procedimentos a listas de conceitos nem transferir instruções operacionais essenciais exclusivamente para os guias.
- Não usar a versão compactada em trabalho como única fonte de recuperação.
- Não impor linguagem, stack, organização de repositório, gênero editorial, ferramenta, fonte ou política exemplificada.
- Não converter importações e compiladores em analogias editoriais artificiais; não inventar referências, critérios aprovados, resultados de testes ou autorização de publicação.
- Não instalar todos os módulos para provar completude nem duplicar a implementação dos scripts compartilhados.
- Não remover testes, ignorar falhas, usar supressões ou mudar expectativas apenas para aprovar o resultado. Mudança de contrato exige evidência e prova substituta equivalente.
- Não tratar hashes, presença de títulos ou contagem de palavras como prova de suficiência das instruções ou de qualidade do texto.
- Não criar instalador, motor de composição, biblioteca nova ou plataforma de avaliações. Verificadores usam Node >= 18 e bibliotecas nativas.
- Não expandir registros com cópias repetidas de trechos, multiplicar snapshots ou exigir comparações repetidas com a versão anterior. Preservar uma referência suficiente e registrar deltas localizados.
- Não usar reset, limpeza global ou sobrescrita indiscriminada. Commits, quando solicitados, incluem somente o escopo revisado.

## 5. Fases e gates

| Fase | Entrega | Dependência | Plano |
| :--- | :--- | :--- | :--- |
| 1 | Contrato de recuperação, preservação da referência e separação das provas históricas | Aprovação deste plano | [01](01-referencias-e-contratos.md) |
| 2 | Base completa de desenvolvimento de sistemas | 1 | [02](02-base-desenvolvimento-sistemas.md) |
| 3 | Base completa de produção editorial | 2 | [03](03-base-producao-editorial.md) |
| 4 | Adoção das duas bases, matriz alinhada e distribuição ativa migrada | 2 e 3 | [04](04-adocao-e-distribuicao.md) |
| 5 | Jornadas de uso e retomada, auditoria final e handoff | 4 | [05](05-validacao-e-handoff.md) |

Cada fase descreve lotes atômicos. Antes de começar um lote, fixar seus arquivos, critérios e casos negativos. Criar somente os testes do lote ativo; não deixar testes futuros ignorados ou aprovados sem implementação.

Os testes 13–17 foram entregues nas respectivas fases; o aceite operacional do teste 17 depende das sessões da fase 5. O gate de cada lote é o arquivo de teste da fase, com todos os casos já implementados. O encerramento de cada fase acrescenta, da raiz:

```bash
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

Todos devem retornar `0`. Até a migração da fase 4, o verificador estrito cobre a distribuição antiga; os testes 14 e 15 verificam diretamente as novas bases em construção. A partir da fase 4, o verificador estrito cobre ambas as bases e acusa ausência de qualquer artefato obrigatório. A fase 5 acrescenta o gate que exige as provas operacionais.

## 6. Execução, revisão e memória

1. Ler `state.md`, a fase ativa e os contratos/arquivos daquele lote. Consultar o commit de origem e as evidências somente dos componentes envolvidos.
2. Como Builder, especificar a mudança e validar o contrato; preparar uma prova que detecte a falha antes de implementar a correção mínima.
3. Como Auditor, comparar origem e destino: passos, condições, campos, exemplos, verificações e retomada. Conferir também restrições negativas, independência da instância e limites.
4. Executar os gates, registrar comando, diretório, saída e conclusão. Atualizar o mapa de refino com referências concisas e o estado com o próximo lote exato.
5. Preservar decisões duráveis na [ADR-001](adr/ADR-001-bases-completas.md). Remover instruções de próximo passo que tenham ficado obsoletas; manter resultados históricos identificados como tais.

**Stop & Ask:** parar diante de conflito entre invariantes, ambiguidade estrutural restante, necessidade de dependência nova ou impossibilidade demonstrada de conciliar detalhamento e orçamento. Citar o componente e a evidência. Para pedido que viole um invariante, citar seu ID e propor uma alternativa compatível.

As sessões da fase 5 podem ser conduzidas manualmente. Delegação a subagentes requer autorização explícita; a aprovação deste plano não concede essa autorização automaticamente.

## 7. Aceite final

- Duas bases completas, com orientação aplicável em cada arquivo e recuperação do detalhamento revisada contra `b584505`.
- Adoção por arquivos inteiros, instâncias independentes e personalizações preservadas.
- Matriz, rotas e verificadores alinhados; scripts com fonte única; regressões aprovadas.
- Uma jornada observada e uma retomada por tipo, com evidências da versão avaliada. Lacunas remanescentes explicitadas e nenhuma aprovação inventada.
- Estado e mapa coerentes com o resultado. A homologação pendente do plano anterior permanece histórica, sem ser contabilizada como prova das novas bases.
