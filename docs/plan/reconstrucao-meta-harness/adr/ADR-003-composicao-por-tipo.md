# ADR-003 — Complementar o núcleo com dois contextos de projeto

**Estado:** dois tipos definidos pelo usuário; integração detalhada no planejamento revisado, execução pendente.

## Contexto

O núcleo original já contém procedimentos úteis e será preservado. O usuário definiu dois contextos de uso: desenvolvimento de apps em monorepo poliglota e produção editorial de textos como livros, artigos científicos e blogs. A diferença entre eles afeta contratos, fontes de evidência e verificação. Os perfis complementam o método existente onde essa diferença for material.

## Decisão

Manter um **núcleo comum operacional** em `template-base/core/`, `protocols/` e `templates/`, com exatamente dois perfis em `template-base/tipos/`: `desenvolvimento-sistemas.md` e `producao-editorial.md`. O primeiro incorpora a coordenação de monorepo poliglota e trata interface, serviços, persistência, integrações e documentação conforme existam no projeto. O segundo trata objetivo editorial, público, fontes, estrutura, redação, revisão, atribuição e publicação conforme a entrega. App, biblioteca interna, livro, artigo e blog não se tornam perfis adicionais. Nenhum perfil fixa linguagem, stack, banco, formato editorial ou ferramenta de publicação.

A instância usa o núcleo, o tipo da entrega/escopo e os componentes opcionais pertinentes, conforme decisões locais. A entrega principal escolhe o perfil; documentação integrante de um sistema permanece no contexto de desenvolvimento. Se o mesmo repositório contiver entregas independentes dos dois tipos, cada escopo registra seu perfil. O perfil e seu escopo ficam em `.context/invariants.md`, com ponteiro para `.context/guides/<tipo>.md`. O `AGENTS.md` local roteia apenas para o perfil pertinente. Conflitos são resolvidos por decisão explícita; não há sobrescrita silenciosa nem cópia indiscriminada dos dois perfis. Essa seleção é conduzida pelo bootstrap original, sem motor de composição novo.

## Alternativas consideradas

- **Um único molde totalmente genérico:** reduz arquivos, mas omite contratos e formas de prova que o agente precisa no projeto real.
- **Uma árvore completa por tipo ou ferramenta:** oferece exemplos concretos, porém duplica núcleo e torna correções divergentes.
- **Regras específicas diretamente no núcleo comum:** impõe exigências indevidas a outros tipos de projeto.

## Consequências e prova

Os perfis são criados e verificados antes de integrar sua seleção ao bootstrap. Testes montam instâncias a partir dos arquivos reais e conferem registros de seleção, caminhos, escopos e conflitos. O uso pelo agente é observado na calibração. Um gate compartilhado no monorepo ou compilação editorial são válidos se escolhidos e adequados ao cliente; os negativos devem detectar imposição indevida. Livro, artigo e blog compartilham um único perfil com critérios locais distintos.

**Reavaliação:** refinar exemplos e procedimentos dentro dos dois contextos. Alterar a tipologia exige nova decisão do usuário, registrada em ADR.
