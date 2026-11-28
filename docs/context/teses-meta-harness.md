# Teses para um meta-harness reutilizável

> **Nota de continuidade:** este documento é histórico. O refino vigente parte da base original `6317a09`, preserva explicações e adota dois contextos e duas bases conforme [o plano atual](../plan/reconstrucao-meta-harness/README.md). Conclusões de portabilidade anteriores não substituem a homologação atual nem autorizam reduzir os procedimentos.


O MH v2 pretende gerar um ambiente de trabalho confiável para agentes em projetos diferentes. Para cumprir essa promessa, a matriz precisa orientar a descoberta das regras de cada repositório, oferecer mecanismos de verificação adequados e deixar escolhas de stack e arquitetura na instância local. As teses abaixo sintetizam fontes primárias e sua aplicação ao mh-kit; não tratam o caso de uma empresa como padrão obrigatório para todas as outras.

## Definição de trabalho

Um **harness de projeto** é o conjunto de instruções, contexto consultável, ferramentas, verificações e ciclos de feedback que permite ao agente trabalhar naquele projeto. **Meta-harness** é o kit que ajuda a criar e manter esses harnesses locais. Esta é uma definição operacional adotada aqui, não uma especificação formal das fontes.

Ser genérico significa **adaptar a instância às evidências do projeto**. Um preset especializado pode fazer parte do kit, desde que seja identificado, opcional e não instale regras sem confirmação de que se aplicam. O núcleo reutilizável define como descobrir, registrar, executar e verificar; a instância local define o que é correto para seu produto, equipe e stack.

## Teses extraídas e implicações

### 1. O ambiente faz parte da capacidade do agente

No relato de engenharia da OpenAI, dificuldades recorrentes levaram a melhorar ferramentas, estrutura, observabilidade e feedback disponíveis ao agente. O agente precisa conseguir inspecionar o estado real e observar o resultado do próprio trabalho. **Implicação:** o MH v2 deve produzir instruções acionáveis e caminhos de verificação, além de prompts. Um projeto sem interface executável não deve receber uma exigência fictícia de comando de teste. [Fonte: OpenAI, Harness engineering][openai-harness]

### 2. O ponto de entrada deve ser um mapa curto

A OpenAI relata que um arquivo de instruções monolítico perdeu utilidade e passou a usar um ponto de entrada curto ligado a documentos versionados. A Anthropic recomenda contexto de alto sinal e recuperação progressiva, com exemplos diversos e canônicos. **Implicação:** manter o núcleo pequeno, apontar para verdades locais e carregar protocolos apenas quando relevantes. Limites de tokens são instrumentos de higiene do kit, não números universais comprovados pelas fontes. [Fontes: OpenAI, Harness engineering][openai-harness]; [Anthropic, Context engineering][anthropic-context]

### 3. Fronteiras fortes devem nascer das decisões locais

No caso estudado pela OpenAI, camadas e direção de dependência são rigorosamente verificadas por linters. O artigo descreve a arquitetura daquele produto; não estabelece que todo repositório precise de domínio puro, adaptadores ou daemon. **Implicação:** o meta-harness pode ensinar a transformar invariantes locais em verificações mecânicas, mas não deve ativar um grafo de camadas como padrão global. [Fonte: OpenAI, Harness engineering][openai-harness]

### 4. Complexidade e intervenção humana dependem da tarefa

A Anthropic recomenda começar com a solução mais simples que funcione e acrescentar orquestração quando a tarefa justificar o custo. Workflows definidos servem a passos previsíveis; agentes precisam de margem para decidir em tarefas abertas. O estudo da OpenAI também descreve escalada humana quando há julgamento necessário. **Implicação:** os três anéis são uma boa hipótese de adoção gradual, mas seus gatilhos devem ser sinais observados, não apenas idade, número de arquivos ou um limiar de tokens. Paradas obrigatórias devem corresponder a decisões reais, riscos ou bloqueios. [Fontes: Anthropic, Building effective agents][anthropic-agents]; [OpenAI, Harness engineering][openai-harness]

### 5. Verificação deve usar evidência apropriada ao resultado

A Anthropic descreve agentes que consultam o ambiente em cada ciclo e usam feedback de ferramentas para avaliar progresso. Um comando com saída zero comprova que **aquelas verificações** passaram; sozinho, não comprova comportamento, utilidade ou correção semântica. **Implicação:** cada instância deve definir critérios observáveis e verificadores proporcionais: testes e linters quando cabem, inspeção da interface ou logs quando relevantes, e checklist verificável ou revisão humana para trabalho sem runner. [Fonte: Anthropic, Building effective agents][anthropic-agents]; [Fonte: OpenAI, Harness engineering][openai-harness]

### 6. Falhas devem melhorar o sistema sem acumular regras inúteis

A OpenAI descreve a incorporação contínua de princípios verificáveis e a limpeza de padrões que agentes tendem a copiar. A lição transferível é converter falhas recorrentes em melhor contexto, ferramenta ou teste, com mecanismo de manutenção. **Implicação:** preservar o ciclo erro → evidência → correção do MH v2, registrando apenas restrições locais demonstradas e retirando as obsoletas. A regra fixa de duas tentativas é uma política do kit que precisa ser avaliada, não uma conclusão das fontes. [Fonte: OpenAI, Harness engineering][openai-harness]

### 7. Ferramentas opcionais precisam ter função e retorno claros

A Anthropic recomenda ferramentas com finalidade distinta, instruções compreensíveis, respostas relevantes e avaliações em tarefas reais. **Implicação:** CLI ou MCP de introspecção só entram quando resolvem um gargalo observado. O runtime Node.js dos scripts da matriz pode continuar como requisito desses scripts; não deve virar requisito implícito de todos os projetos instanciados. [Fonte: Anthropic, Writing tools for agents][anthropic-tools]

### 8. A portabilidade se demonstra por uso em projetos contrastantes

A Anthropic recomenda avaliar ferramentas com tarefas representativas, casos válidos e conjunto reservado para detectar ajustes excessivos aos exemplos. A receita da OpenAI para workflows de desenvolvimento trata AGENTS.md e planos como convenções adaptáveis ao projeto. **Implicação:** a homologação da matriz precisa instanciar o kit em repositórios diferentes e medir regras indevidas, lacunas de cobertura, falsos positivos e custo de adoção. A aprovação de seis exemplos sintéticos de TS/Rust não demonstra portabilidade geral. [Fontes: Anthropic, Writing tools for agents][anthropic-tools]; [OpenAI, Iterating Development Workflows][openai-workflows]

## Diagnóstico do MH v2 antes do refino

| Área | O que vale preservar | O que precisa mudar para sustentar a promessa de generalidade |
| :--- | :--- | :--- |
| Três anéis e contexto em camadas | Adoção gradual e consulta sob demanda | Tratar tempos, tamanhos e tetos como heurísticas calibráveis; ativar componentes por necessidade observada |
| Núcleo e protocolos | Regras locais, estado, auditoria e feedback | Condicionar contrato, schema, teste, veredito e parada ao tipo de trabalho; não presumir código tipado em toda tarefa |
| Templates e bootstrap | Entrevista inicial e exemplos concretos | Separar campos neutros dos exemplos de desktop, daemon, TS/Rust, SQLite, P2P e topologia em camadas |
| Guardrails | Verificações mecânicas e autodiagnóstico | Iniciar sem regras arquiteturais ativas; declarar stack coberta por cada preset e caminho para outras stacks |
| Homologação | Checagens de estrutura, links e segredos | Acrescentar cenários de adoção e comportamento em projetos distintos; registrar limites dos resultados |

Há evidência local para essas distinções no [núcleo](../../mh-kit/core/AGENTS.md), no [template de invariantes](../../mh-kit/templates/anel-1/invariants.tpl.md), na [topologia](../../mh-kit/templates/anel-2/directory-topology.tpl.md), no [auditor de fronteiras](../../mh-kit/guardrails/boundary-audit-spec.md) e na [homologação da matriz](../../mh-kit/guardrails/verify-mh-kit.mjs).

## Critério adotado no refino

Uma instância nova deve conseguir adotar o Anel 1 sem remover regras de negócio, topologia, linguagem ou ferramentas que vieram prontas de outro produto. Componentes especializados só entram após a inspeção do repositório e com indicação explícita de suas condições de uso. A conclusão do trabalho deve citar a evidência obtida e o que ela efetivamente verificou.

## Fontes primárias

- [OpenAI, Harness engineering: leveraging Codex in an agent-first world][openai-harness] — relato de um repositório específico, publicado em 11 de fevereiro de 2026.
- [Anthropic, Building effective agents][anthropic-agents] — princípios de simplicidade, workflows, agentes e feedback; publicado em 19 de dezembro de 2024. A própria página informa que parte das ferramentas descritas mudou desde então.
- [Anthropic, Effective context engineering for AI agents][anthropic-context] — contexto de alto sinal, recuperação progressiva e exemplos; publicado em 29 de setembro de 2025.
- [Anthropic, Writing effective tools for agents][anthropic-tools] — desenho e avaliação de ferramentas para agentes; publicado em 11 de setembro de 2025.
- [OpenAI, Iterating Development Workflows with Codex][openai-workflows] — receita de planejamento em fases e adaptação da estrutura ao projeto; publicada em 3 de agosto de 2026.

[openai-harness]: https://openai.com/index/harness-engineering/
[anthropic-agents]: https://www.anthropic.com/research/building-effective-agents
[anthropic-context]: https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
[anthropic-tools]: https://www.anthropic.com/research/writing-tools-for-agents
[openai-workflows]: https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
