# Plano em etapas para refinar o MH v2

> **Plano histórico:** a execução posterior deste refino reduziu instruções em excesso. Sua direção foi substituída pelo [refino sobre a base original](reconstrucao-meta-harness/README.md); resultados históricos permanecem registrados e podem fornecer correções mediante prova.


**Objetivo:** tornar a matriz reutilizável sem apagar suas partes fortes: anéis progressivos, contexto consultável, invariantes locais, verificação externa e aprendizagem com falhas. O registro ao final descreve a execução e seus limites.

**Base de decisão:** [teses para um meta-harness reutilizável](../context/teses-meta-harness.md). O resultado procurado é uma instância que herde o método, mas não a arquitetura ou a stack de um produto anterior.

## Regras de execução do plano

- Trabalhar em uma etapa por vez. Ao concluí-la, registrar decisões, arquivos alterados, verificações executadas e limites antes de iniciar a seguinte.
- Preservar a alteração já feita pelo usuário em mh-kit/README.md e reconciliar mudanças concorrentes antes de editar esse arquivo.
- Tratar exemplos TS/Node/Rust como material útil a ser identificado e isolado, não como conteúdo a eliminar indiscriminadamente.
- Quando um requisito estratégico estiver indefinido, registrar a hipótese adotada e pedir decisão apenas se ela bloquear uma escolha de produto.
- Não declarar portabilidade com base apenas no validador estrutural; comprovar adoção em cenários contrastantes.

## Etapa 1 — Definir o contrato de portabilidade

**Meta:** decidir o que a matriz promete universalmente e o que oferece como opção.

**Trabalho:**

1. Inventariar regras, exemplos e scripts existentes; marcar cada item como núcleo universal, decisão local, preset de stack, preset de arquitetura ou exemplo.
2. Definir a fronteira de escopo: projetos de software são o caso principal; a promessa atual de projetos sem código deve ser mantida com fluxo próprio ou retirada dos READMEs. Até essa decisão, tratá-la como capacidade declarada que precisa ser testada.
3. Definir uma matriz de compatibilidade inicial: tipo de projeto, ferramentas disponíveis, verificação possível e componentes do kit aplicáveis.
4. Escolher cenários de homologação que contrariem os pressupostos atuais: biblioteca Python sem camadas, aplicação simples sem domínio/infra, monorepo TS/Rust e, se mantido no escopo, projeto de documentação/pesquisa.
5. Registrar o estado inicial de adoção e de falsos positivos antes de mudar o kit.

**Entrega:** contrato de portabilidade e matriz de capacidades em documentação do repositório; lista de regras a mover ou condicionar.

**Aceite:** cada regra obrigatória do kit tem justificativa válida para todos os cenários declarados, ou foi classificada para adaptação nas etapas seguintes.

## Etapa 2 — Ajustar o núcleo e os protocolos

**Dependência:** etapa 1.

**Meta:** fazer o comportamento comum orientar a investigação, a execução e a prestação de contas sem impor um estilo único de implementação.

**Arquivos centrais:** [core/AGENTS.md](../../mh-kit/core/AGENTS.md), [core/ide-pointers.md](../../mh-kit/core/ide-pointers.md) e [protocols/](../../mh-kit/protocols/).

**Trabalho:**

1. Manter no núcleo: leitura de instruções aplicáveis, consulta seletiva do contexto, respeito a restrições locais, uso de evidência e relatório claro do resultado.
2. Reescrever exigências absolutas de schema, contrato, teste e código de saída zero como decisões condicionadas ao tipo de tarefa e às verificações realmente existentes. Para código, registrar comando e resultado; para trabalho sem runner, usar critérios observáveis e revisão apropriada.
3. Revisar modos, altitude, segregação Builder/Auditor, Stop & Ask e 2-Strike Reset para que controlem riscos sem interromper trabalho autorizado por rotina. Manter proteção contra enfraquecer testes ou ocultar falhas.
4. Harmonizar os nove protocolos com o novo núcleo, inclusive o comportamento mínimo dos comandos quando o protocolo completo não estiver instalado.
5. Conferir que ponteiros de IDE encaminham ao núcleo sem duplicar regras que possam divergir.

**Aceite:** os protocolos não se contradizem; uma tarefa documental, uma correção simples e uma mudança de contrato recebem critérios distintos e verificáveis; nenhum caso exige um comando inexistente.

## Etapa 3 — Neutralizar bootstrap e templates

**Dependência:** etapa 2.

**Meta:** fazer a instância local nascer das evidências do repositório.

**Arquivos centrais:** [bootstrap/](../../mh-kit/bootstrap/), [templates/](../../mh-kit/templates/) e [checklists/ring-promotion-triggers.md](../../mh-kit/checklists/ring-promotion-triggers.md).

**Trabalho:**

1. Fazer o bootstrap reconhecer stack, topologia, verificadores e instruções já existentes antes de propor novos arquivos.
2. Deixar os campos obrigatórios dos templates neutros; mover exemplos completos de local-first, daemon, TS/Rust, SQLite, P2P e estágios Zero-Runtime para perfis ou exemplos identificados.
3. Tornar opcionais mapas de camadas, códigos de erro, MCP, estágios formais e outros artefatos sem gatilho real.
4. Revisar promoção dos anéis para usar sinais observáveis de necessidade; duração, quantidade de arquivos e tokens podem orientar a inspeção, mas não obrigam promoção sozinhos.
5. Checar a coerência entre briefing, bootstrap, templates, protocolos e documentos gerados.

**Aceite:** os cenários da etapa 1 produzem planos de instância sem regras de arquitetura ou ferramentas irrelevantes; os presets especializados continuam fáceis de localizar e escolher.

## Etapa 4 — Separar motores de validação e presets

**Dependência:** etapa 3.

**Meta:** manter a força dos guardrails sem instalar políticas de um produto em todos os outros.

**Arquivos centrais:** [guardrails/boundary-audit-spec.md](../../mh-kit/guardrails/boundary-audit-spec.md), [guardrails/verify-harness-presets.md](../../mh-kit/guardrails/verify-harness-presets.md), [guardrails/check-context-hygiene.mjs](../../mh-kit/guardrails/check-context-hygiene.mjs) e [guardrails/verify-mh-kit.mjs](../../mh-kit/guardrails/verify-mh-kit.mjs).

**Trabalho:**

1. Fazer o auditor de fronteiras iniciar sem regras de domínio/infra/UI ou daemon ativas. Aplicar essas regras apenas por perfil escolhido e respaldado por invariantes locais.
2. Declarar com precisão quais linguagens e formatos cada auditor inspeciona; para outras stacks, indicar o verificador nativo ou a ausência de cobertura.
3. Separar checagem de estrutura e segredos da checagem de portabilidade. Evitar que a mensagem de homologação afirme ausência de pressupostos que o script não examina.
4. Revisar limiares de contexto e a estimativa de tokens como heurísticas do kit, com comportamento compreensível e possibilidade de ajuste quando necessário.
5. Testar regras ativas, exceções e caminhos sem cobertura com exemplos positivos e negativos relevantes.

**Aceite:** copiar o esqueleto de auditoria não ativa uma topologia por acidente; cada falha cita regra local aplicável; casos válidos das stacks cobertas passam sem falsos positivos conhecidos.

## Etapa 5 — Homologar a portabilidade e consolidar a documentação

**Dependência:** etapas 1 a 4.

**Meta:** verificar o kit como produto reutilizável e alinhar a promessa pública ao comportamento real.

**Trabalho:**

1. Instanciar o Anel 1 nos cenários definidos e promover ao Anel 2 ou 3 somente onde houver gatilho. Registrar arquivos gerados, regras ativadas e alterações manuais necessárias.
2. Executar tarefas representativas em cada instância: descoberta, mudança pequena, mudança estrutural, falha de verificação e fechamento. Medir cobertura, falsos positivos, paradas indevidas e esforço de adoção.
3. Manter casos positivos e negativos, inclusive cenários reservados que não tenham orientado as alterações. Documentar o que cada teste comprova; não extrapolar uma taxa de acerto pequena para qualquer projeto.
4. Rodar validação estrutural, checagem de links e scripts com Node.js disponível. Neste ambiente, a execução do validador depende de instalar ou disponibilizar Node.js; isso não impede as etapas documentais.
5. Atualizar README da raiz, mh-kit/README.md e checklists para informar núcleo, capacidades opcionais, stacks cobertas, exemplos e limites. Reconciliar a edição do usuário antes de tocar no README interno.

**Aceite:** nenhum cenário precisa remover regra herdada de outro produto para começar; verificações aplicáveis funcionam; limitações são declaradas; documentação e comportamento coincidem.

## Estado

| Etapa | Estado | Próximo marco |
| :--- | :--- | :--- |
| 1. Contrato de portabilidade | Concluída | Escopo e matriz registrados |
| 2. Núcleo e protocolos | Concluída | Regras condicionais implantadas |
| 3. Bootstrap e templates | Concluída | Moldes neutros e exemplos isolados |
| 4. Guardrails e presets | Concluída | Motor sem políticas ativas e cobertura declarada |
| 5. Homologação e documentação | Concluída com limite | Adoção sintética passou; piloto com agentes em projetos reais não foi medido |

## Registro da execução

### Etapa 1 — Contrato

- **Decisão:** manter projetos documentais e de pesquisa no escopo com critérios observáveis, sem exigir runner. O caso principal continua sendo software.
- **Arquivos:** [contrato de portabilidade](../context/contrato-portabilidade.md) e inventário inicial nele incluído.
- **Verificação:** quatro cenários principais e dois reservados foram definidos; o estado inicial do núcleo, auditor e validador foi registrado antes das alterações.
- **Limite:** a classificação é uma decisão de produto do kit, não uma norma externa de meta-harness.

### Etapa 2 — Núcleo e protocolos

- **Decisão:** verificação proporcional à entrega; modos e altitude orientam o trabalho sem separar turnos por obrigação. Duas falhas iguais pedem novo diagnóstico, não parada automática. Revisão independente é opcional conforme risco.
- **Arquivos:** `mh-kit/core/AGENTS.md`, `mh-kit/core/ide-pointers.md` e os nove arquivos em `mh-kit/protocols/`.
- **Verificação:** referências dos 11 comandos aos nove protocolos presentes no validador estrutural; revisão dos caminhos de tarefa documental, correção pequena e mudança de contrato.
- **Limite:** comportamento efetivo de agentes distintos depende de piloto real.

### Etapa 3 — Bootstrap e templates

- **Decisão:** inspeção precede criação; o pedido de bootstrap já autoriza arquivos reversíveis do harness. Anéis 2 e 3 são modulares. Campos obrigatórios dos moldes não impõem stack ou topologia.
- **Arquivos:** `mh-kit/bootstrap/`, `mh-kit/templates/`, `mh-kit/presets/` e `mh-kit/checklists/ring-promotion-triggers.md`.
- **Verificação:** leitura cruzada com o contrato; seis instâncias sintéticas do Anel 1 não precisaram remover política herdada; uma ADR foi acrescentada sem mapa de camadas.
- **Limite:** os templates são prompts e moldes; a suíte não observa sua execução por outro agente.

### Etapa 4 — Guardrails

- **Decisão:** `CONFIG` do auditor de fronteiras começa sem regras; exemplos de domínio puro, headless e estágios vivem em presets opcionais. A checagem estrutural do kit não afirma portabilidade semântica. Orçamentos de contexto são configuráveis ou informativos.
- **Arquivos:** `mh-kit/guardrails/boundary-audit-spec.md`, `verify-harness-presets.md`, `check-context-hygiene.mjs`, `verify-mh-kit.mjs`, `verify-portability.mjs` e `adversarial-redteam.tpl.md`.
- **Verificação:** 18 casos sintéticos do motor de fronteiras, incluindo regra ativa, exceção, string/comentário válido, configuração vazia e Python sem cobertura. Checagens de orçamento bloqueante e informativo passaram.
- **Limite:** o motor usa extração leve e não resolve todos os imports, aliases ou macros; versões de ferramentas externas devem ser conferidas na instância.

### Etapa 5 — Homologação e documentação

- **Decisão:** publicar duas verificações separadas e documentar precisamente o que cada uma demonstra. Preservada a linha `README.md` do mapa interno já corrigida pelo usuário.
- **Arquivos:** `README.md`, `mh-kit/README.md`, `mh-kit/checklists/` e [registro de homologação](../context/homologacao-portabilidade.md).
- **Verificação:** inventário 41/41, sintaxe de três scripts, seis cenários de adoção, promoção modular e falhas controladas. Links locais e diff conferidos ao final.
- **Limite:** descoberta, mudança pequena e fechamento foram revisados nos protocolos, mas não observados em sessões independentes de agente. Tempo de adoção, paradas indevidas e desempenho em projetos reais permanecem sem medida.
