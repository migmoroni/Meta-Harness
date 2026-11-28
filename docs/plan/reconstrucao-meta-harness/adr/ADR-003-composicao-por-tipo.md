# ADR-003 — Compor a instância com núcleo, tipo e capacidades

**Estado:** proposta; os dois tipos foram definidos pelo usuário e dependem da aprovação do plano revisado.

## Contexto

Uma base inteiramente neutra perdeu procedimentos úteis. Uma cópia integral por linguagem, arquitetura ou forma de publicação criaria divergência. O usuário definiu dois contextos de uso: desenvolvimento de apps em monorepo poliglota e produção editorial de textos como livros, artigos científicos e blogs. A diferença entre eles afeta o fluxo, os contratos, as fontes de evidência e a forma de verificar o trabalho.

## Decisão proposta

Manter um **núcleo comum operacional** em `template-base/core/`, `protocols/` e `templates/`, com exatamente dois perfis em `template-base/tipos/`: `desenvolvimento-sistemas.md` e `producao-editorial.md`. O primeiro incorpora a coordenação de monorepo poliglota e trata interface, serviços, persistência, integrações e documentação conforme existam no projeto. O segundo trata objetivo editorial, público, fontes, estrutura, redação, revisão, atribuição e publicação conforme a entrega. App, biblioteca interna, livro, artigo e blog não se tornam perfis adicionais. Nenhum perfil fixa linguagem, stack, banco, formato editorial ou ferramenta de publicação.

A instância seleciona `comum → tipo da entrega/escopo → capacidades comprovadas → decisões locais`. A entrega principal escolhe o perfil; documentação integrante de um sistema permanece no contexto de desenvolvimento. Se o mesmo repositório contiver entregas independentes dos dois tipos, cada escopo registra seu perfil. O perfil e seu escopo ficam em `.context/invariants.md`, com ponteiro para o arquivo instalado em `.context/guides/`. O `AGENTS.md` local roteia apenas para o perfil pertinente. Conflitos são resolvidos por decisão explícita antes da aplicação; não há sobrescrita silenciosa nem cópia indiscriminada dos dois perfis.

## Alternativas consideradas

- **Um único molde totalmente genérico:** reduz arquivos, mas omite contratos e formas de prova que o agente precisa no projeto real.
- **Uma árvore completa por tipo ou ferramenta:** oferece exemplos concretos, porém duplica núcleo e torna correções divergentes.
- **Regras específicas diretamente no núcleo comum:** impõe exigências indevidas a outros tipos de projeto.

## Consequências e prova

O bootstrap deve reconhecer a entrega principal, seus escopos e as capacidades necessárias com evidência do projeto. Testes devem montar instâncias a partir dos arquivos reais, verificar escolha de um dos dois perfis, ausência de instruções do outro contexto, links locais, compatibilidade de escopos independentes e rejeição de conflitos. Também devem verificar que diferentes componentes de um monorepo não recebem automaticamente o mesmo gate e que livro, artigo e blog compartilham um único perfil editorial com critérios locais distintos.

**Reavaliação:** se um dos dois contextos exigir subdivisão por diferenças reais de procedimento ou se o custo de seleção superar o ganho, registrar a mudança em ADR substituta antes de alterar a tipologia.
