# Ativar o Anel 1 neste repositório

Este pedido autoriza criar ou ajustar os arquivos de harness necessários para o Anel 1. Preserve conteúdo local válido e mostre o diff ao final. Não altere o produto fora do que for necessário para integrar verificações autorizadas.

## 1. Inspecionar

Leia as instruções já existentes, a árvore relevante, manifestos, scripts de verificação, documentação de arquitetura e histórico útil. Compare as evidências com o briefing. Identifique lacunas, conflitos e critérios de aceite.

## 2. Escolher a instância mínima

- Instale ou integre `AGENTS.md` sem apagar regras existentes.
- Crie `.context/invariants.md` somente com objetivo, restrições locais e verificação aplicável; crie `.context/state.md` com estado e próximo passo.
- Adicione ponteiro de IDE apenas se a ferramenta usada precisar dele. Copie protocolos essenciais para `.context/protocols/` apenas quando a instância os usar; os comandos têm fallback no núcleo.
- Reuse comandos de teste/build/lint existentes. Crie um comando agregado apenas quando simplificar o trabalho real. Para projeto sem runner, defina critérios observáveis e revisão apropriada.
- Não instale preset de stack, topologia ou auditor especializado sem regra local que o justifique.

Se faltar decisão material, conclua a preparação independente e faça pergunta específica. Não use um checkpoint de aprovação para operações reversíveis já pedidas aqui.

## 3. Materializar e verificar

Aplique os arquivos a partir dos templates do Anel 1. Confira referências e tamanho de contexto; os tetos sugeridos podem ser ajustados ao projeto. Execute verificadores pertinentes que existirem e registre resultados. Para trabalho documental, confira os critérios observáveis.

## 4. Relatar

Liste arquivos criados/alterados, decisões adotadas, verificações executadas, limites e próximo passo. Não declare `exit 0` se nenhum comando foi executado.

### Briefing

<!-- Cole aqui o briefing preenchido ou descreva o projeto livremente. -->
