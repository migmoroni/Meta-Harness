# ADR-001 — Separar matriz explicativa e base instanciável

**Estado:** proposta; depende da aprovação do plano.

## Contexto

O refino anterior tornou muitos arquivos curtos e neutros, úteis como moldes de cliente, mas retirou explicações de operação da matriz. O verificador estrutural continuou passando porque não mede a capacidade de ensinar o método.

## Decisão proposta

Manter `mh-kit/` como fonte explicativa e criar `template-base/` para material copiável **reparado**. Os arquivos neutros atuais são preservados como ponto de partida, mas serão avaliados e completados com instruções operacionais suficientes. Um manifesto associa cada componente instalável ao guia que explica sua finalidade, ativação, aplicação, verificação e manutenção. O arquivo copiável chama-se `template-base/core/AGENTS.md`; seu guia chama-se `mh-kit/core/guia-AGENTS.md`, para que o guia não seja confundido com uma instrução `AGENTS.md` aplicável à manutenção da matriz. Prompts de bootstrap, checklists e verificadores exclusivos da matriz podem ficar apenas no guia. Scripts instaláveis terão uma única implementação em `template-base/guardrails/`.

## Alternativas consideradas

- **Só ampliar os arquivos atuais:** manteria no mesmo lugar explicação e instrução copiável, favorecendo cópia excessiva para o cliente.
- **Manter a versão curta como matriz única:** preservaria a portabilidade estrutural, mas não resolveria a lacuna de instrução apontada pelo usuário.

## Consequências e prova

Haverá dois percursos de leitura e alguns pares com nomes correspondentes. O manifesto e testes de isolamento devem detectar pares ausentes, referências reversas e scripts duplicados. A instância precisa ser operável sem o guia de origem; a qualidade das instruções locais e da explicação ainda exige auditoria de conteúdo e percursos de adoção. A composição por tipo está na [ADR-003](ADR-003-composicao-por-tipo.md).

**Reavaliação:** se o espelho causar divergência recorrente apesar do manifesto, considerar geração dos moldes a partir de contratos estruturados, com ADR substituta.
