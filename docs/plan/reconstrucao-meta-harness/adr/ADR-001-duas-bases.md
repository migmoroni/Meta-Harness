# ADR-001 — Separar matriz explicativa e base instanciável

**Estado:** direção aceita pelo usuário; planejamento revisado, execução pendente. A [ADR-004](ADR-004-base-original-e-refino.md) substitui a escolha anterior dos moldes reduzidos como ponto de partida.

## Contexto

O refino anterior tornou muitos arquivos curtos e neutros, úteis como moldes de cliente, mas retirou explicações de operação da matriz. O verificador estrutural continuou passando porque não mede a capacidade de ensinar o método.

## Decisão

Manter `mh-kit/` como fonte explicativa e criar `template-base/` para material copiável, ambos derivados do conteúdo recuperado de `6317a09`. Aproveitar os procedimentos e explicações existentes; cada divisão ou ajuste tem destino e justificativa no mapa de refino. O arquivo copiável chama-se `template-base/core/AGENTS.md`; seu guia chama-se `mh-kit/core/guia-AGENTS.md`, para que o guia não seja confundido com uma instrução `AGENTS.md` aplicável à manutenção da matriz. Prompts de bootstrap, checklists e verificadores exclusivos da matriz ficam na matriz. Scripts instaláveis terão uma única implementação em `template-base/guardrails/`.

A separação organiza responsabilidades e leitura. Não exige reescrever cada componente nem criar um instalador ou motor de composição. O mapa é um registro de origem, destinos e ajustes, utilizado na auditoria do refino.

## Alternativas consideradas

- **Só ampliar os arquivos atuais:** manteria no mesmo lugar explicação e instrução copiável, favorecendo cópia excessiva para o cliente.
- **Manter a versão curta como matriz única:** preservaria a portabilidade estrutural, mas não resolveria a lacuna de instrução apontada pelo usuário.

## Consequências e prova

Haverá dois percursos de leitura e pares rastreáveis. O mapa e testes de isolamento devem detectar pares ausentes, referências reversas e scripts duplicados. A instância precisa ser operável sem o guia de origem; a conservação das instruções exige comparação com o original e aplicação nos dois contextos. A seleção por tipo está na [ADR-003](ADR-003-composicao-por-tipo.md).

**Reavaliação:** se os pares divergirem, diagnosticar os casos e corrigir sua manutenção antes de propor geração automática ou outra estrutura.
