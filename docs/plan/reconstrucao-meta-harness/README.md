# Plano de reconstrução do MH v2: matriz explicativa e template base

**Estado:** proposta para aprovação. A criação destes documentos não inicia as fases de execução.

**Objetivo:** recuperar as instruções que ensinam uma IA a montar, operar, verificar e manter um harness local **e reparar a base instanciável**. Os arquivos neutros do refino anterior são insumo de recuperação, não a versão final aceita: alguns perderam instruções necessárias à operação. O [plano anterior](../refino-meta-harness.md) permanece como registro histórico; sua conclusão estrutural não comprova explicabilidade operacional.

**Fontes locais:** [teses](../../context/teses-meta-harness.md), [contrato de portabilidade](../../context/contrato-portabilidade.md), [homologação e seus limites](../../context/homologacao-portabilidade.md), arquivos atuais e a versão anterior no commit `476a6254bee6858b363a2956b22b9330dd43645e`. O inventário da fase 1 compara essa versão com o estado de trabalho sem descartar alterações não commitadas.

## 1. Invariantes e fronteiras

1. **A matriz é a autoridade sobre o método.** `mh-kit/` explica finalidade, gatilho, entradas, procedimento, saída, verificação, manutenção e limites dos componentes. Um texto curto só é suficiente quando cumpre essas funções.
2. **A instância é a autoridade sobre o projeto.** Arquitetura, fontes, dependências, ferramentas e critérios de aceite vêm das evidências e decisões locais. Nenhum preset ativa linguagem, stack, fluxo editorial ou ferramenta por presença no kit.
3. **A base instanciada é operacionalmente suficiente.** `template-base/` contém um núcleo comum com instruções concretas de leitura, decisão, execução, auditoria e handoff, complementado por um dos dois perfis de contexto: desenvolvimento de sistemas em monorepo poliglota ou produção editorial. O agente local não precisa consultar a matriz para trabalhar no dia a dia. Após copiar, arquivos e scripts funcionam sem importar `mh-kit/` ou `docs/` deste repositório.
4. **Cada componente copiável possui par explicativo rastreável.** O manifesto da fase 1 identifica ambos; componentes usados apenas para operar a matriz são marcados como tal. Guia e molde têm papéis distintos, e mudanças em regras compartilhadas exigem revisão dos dois.
5. **A recuperação é seletiva e rastreável.** Todo conceito relevante da versão anterior recebe destino e motivo: método geral, comportamento condicional, preset, exemplo ou descarte justificado. Contagem de linhas não substitui essa análise.
6. **A prova é proporcional ao que se afirma.** Saída `0` de um gate comprova as verificações executadas. Revisão adversa examina clareza e uso real do método; testes sintéticos não são anunciados como prova universal de comportamento de agentes.
7. **O protocolo de governança recebido rege esta reconstrução.** Seus exemplos de código, tipos e compilação não se tornam automaticamente leis de todos os projetos clientes, inclusive os documentais.
8. **Preservar trabalho e correções do usuário.** A correção de `MANUAL.md` para `README.md` é mantida. Nenhuma alteração não commitada é descartada ou sobrescrita sem reconciliação.

## 2. Topologia proposta

```text
AGENTS.md                                  entrada futura para agentes que mantêm o kit
docs/context/                              teses, portabilidade, inventário recuperado
docs/plan/reconstrucao-meta-harness/       este plano, state.md e ADRs
mh-kit/                                    matriz explicativa e verificadores do kit
  README.md
  core/ bootstrap/ protocols/ templates/
  checklists/ tipos/ guardrails/ [presets/ se justificados]
  manifesto-componentes.json              pares, condição de uso e destino
  tests/                                   casos objetivos do contrato e da adoção
template-base/                             núcleo reparado, perfis e scripts instaláveis
  core/ protocols/ templates/ guardrails/
  tipos/                                   desenvolvimento-sistemas, producao-editorial
  capacidades/                             mecanismos opcionais justificados localmente
projeto cliente                            instância externa, criada a partir de seleção
```

`mh-kit/tipos/` explicará a escolha e a operação de **exatamente dois perfis** em `template-base/tipos/`: `desenvolvimento-sistemas` e `producao-editorial`. O primeiro cobre apps em monorepo poliglota, com escopos como interface, serviços, persistência e documentação; o segundo cobre livros, artigos científicos, blogs e outros textos, com escopos de pesquisa, redação, revisão e publicação. Esses exemplos são **contextos dentro dos perfis**, não novos tipos, linguagens, stacks ou ferramentas prescritas. A seleção parte da entrega principal; documentação de um sistema não ativa automaticamente o perfil editorial. Um repositório com entregas independentes dos dois tipos pode registrá-los por escopo, sem conflito silencioso. A [ADR-003](adr/ADR-003-composicao-por-tipo.md) registra a decisão.

O atual `mh-kit/core/AGENTS.md` fornece o ponto de partida do molde em `template-base/core/AGENTS.md`, que também será **reparado**. Seu par explicativo terá o nome `mh-kit/core/guia-AGENTS.md`, evitando que um guia seja lido como instrução operacional de `AGENTS.md` para quem edita a matriz. O `AGENTS.md` da raiz governa a manutenção do kit. `bootstrap/` e `checklists/` orientam a adoção e não precisam ser instalados. Scripts de uso local têm uma única implementação copiável em `template-base/guardrails/`; os verificadores exclusivos da matriz ficam em `mh-kit/guardrails/`. A [ADR-001](adr/ADR-001-duas-bases.md) registra a decisão proposta.

## 3. Grafo unidirecional de dependências

```text
teses + ADRs + evidências do repositório
                 ↓
       mh-kit/ (método, tipos e seleção)
                 ↓
       template-base/ (núcleo comum + tipos + capacidades)
                 ↓ + fatos e decisões locais
       projeto cliente (harness instanciado)

mh-kit/presets/ (se retidos) ── seleção explícita ──► projeto cliente
mh-kit/guardrails/verify-* ── leitura ──► matriz + template-base
```

- O guia pode referenciar o molde correspondente e presets opcionais.
- O molde não pode importar ou apontar para arquivos exclusivos do guia, do plano ou de um projeto anterior.
- A composição segue `comum → um dos dois tipos por entrega/escopo → capacidades opcionais → decisões locais`; conflitos não são resolvidos por sobrescrita silenciosa. Tipo e capacidade precisam de evidência e escopo registrados.
- Presets não são importados pela base por padrão; precisam de evidência e decisão local.
- Verificadores observam e testam as bases. Não definem política arquitetural para um cliente.
- O projeto cliente usa sua cópia e suas regras locais; não depende do repositório matriz em tempo de execução.
- Este grafo governa **o kit**. Um grafo de imports do cliente só existe se a arquitetura local o exigir.

## 4. Contrato editorial e de componentes

O manifesto proposto terá, por componente: `id` estável, `categoria`, `guia`, `molde` ou `null`, `anel`, `perfil`, `condicaoDeAtivacao`, `requer`, `conflitos` e `origem`. A fase 1 fixa o schema antes de mover arquivos. Um guia de componente instalável deve responder, com exemplos apropriados: **para que serve, quando usar, o que ler antes, como aplicar, qual saída esperar, como verificar, como manter e quando não usar**. O molde correspondente deve dar ao agente local instruções suficientes para agir, com campos a preencher apenas onde os fatos do cliente são indispensáveis. Perfil selecionado e escopo ficam registrados na instância.

Os testes verificam caminhos, cardinalidade, isolamento, roteamento, casos positivos e negativos e resultados de fixtures. A auditoria de conteúdo confere se as respostas acima ensinam efetivamente o procedimento; não se simula essa qualidade com uma simples busca de palavras.

## 5. Restrições negativas desta execução

- Não copiar a versão antiga integralmente: decisões anteriores sobre linguagem, ferramentas, arquitetura ou produto não viram padrão universal nem requisito dos perfis.
- Não aceitar o template atual só por ser neutro; não reduzir núcleo ou cartões a frases genéricas que deixam o agente sem procedimento, critério ou rota de manutenção.
- Não descartar conceitos explicativos para satisfazer orçamento de tokens. Tamanho é sinal de revisão, não critério que prevalece sobre suficiência; instruções extensas podem ser modularizadas e carregadas por contexto.
- Não criar uma cópia completa do template por linguagem, ferramenta ou forma de publicação. Os dois tipos e as capacidades opcionais têm escopo e regra de composição explícitos.
- Não instalar arquivo opcional por idade do projeto, quantidade de arquivos ou limiar de tokens isolado.
- Não criar duas implementações divergentes de um mesmo script copiável.
- Não inventar comando de teste, biblioteca, contrato ou schema que o cliente não tenha escolhido; não declarar cobertura que o verificador não possui.
- Não usar `any`, casts inseguros ou supressões de linter em código novo para forçar o gate; não enfraquecer testes, contratos, tipos ou critérios de aceite diante de falha.
- Não estabelecer importação reversa de `template-base/` para `mh-kit/` nem acoplamento indevido entre os papéis das duas bases.
- Não tratar o [validador estrutural atual](../../../mh-kit/guardrails/verify-mh-kit.mjs) ou fixtures criadas pelo próprio script como prova de que uma IA aprendeu a operar o kit.

## 6. Fases e ordem

| Fase | Entrega atômica | Plano |
| :--- | :--- | :--- |
| 1 | Inventário, schema e contratos de rastreabilidade | [01](01-contrato-e-inventario.md) |
| 2 | Separação física e isolamento provisório da base copiável | [02](02-separacao-fisica.md) |
| 3 | Entrada, núcleo e bootstrap; reparo do núcleo local | [03](03-entrada-nucleo-bootstrap.md) |
| 4 | Protocolos de descoberta e contenção nas duas bases | [04](04-protocolos-descoberta.md) |
| 5 | Protocolos de execução e manutenção nas duas bases | [05](05-protocolos-execucao-manutencao.md) |
| 6 | Guias e moldes reparados dos Anéis 1 e 2 | [06](06-templates-aneis-1-2.md) |
| 7 | Perfis operacionais por tipo de projeto | [07](07-perfis-por-tipo.md) |
| 8 | Artefatos do Anel 3 e capacidades opcionais | [08](08-anel-3-presets.md) |
| 9 | Guardrails, testes adversos e limites de cobertura | [09](09-guardrails.md) |
| 10 | Homologação do percurso completo e documentação final | [10](10-homologacao.md) |

## 7. Disciplina de turno, auditoria e handoff

Em cada fase: ler somente contrato, arquivos alvo e testes pertinentes; escrever primeiro especificação e contrato; validar o contrato; criar um teste que falhe pela lacuna real; implementar o mínimo para fazê-lo passar; revisar o diff na postura adversa de **Auditor**; executar todos os comandos do gate até obter saída `0`. Falha se corrige na causa raiz, sem relaxar o gate. O resultado e seus limites entram em [state.md](state.md) antes da fase seguinte. ADRs curtas são usadas para decisões estruturais ou substituição de decisão anterior; [ADR-002](adr/ADR-002-prova-e-cobertura.md) define o alcance dos gates.

Parar e pedir decisão apenas diante de ambiguidade estrutural não resolvida pelo plano aprovado, conflito com invariante ou necessidade de biblioteca nova. Uma instrução futura incompatível deve ser recusada com a regra citada e uma rota válida proposta. A aprovação deste plano autoriza executar as fases em sequência; não exige nova confirmação de rotina a cada gate.

## 8. Aceite final

O trabalho termina quando: os conceitos do inventário estão explicados, condicionados ou descartados com motivo; **o núcleo comum e os perfis selecionados produzem um harness local completo, específico e operável**; todos os moldes copiáveis têm par e funcionam isolados; o caminho de adoção, operação e gestão pode ser seguido nos cenários contrastantes; testes positivos e negativos passam; links e scripts passam; o diff foi auditado; `state.md` registra evidências e limites. Pilotos com agentes independentes em projetos reais permanecem uma prova separada se não forem executados.
