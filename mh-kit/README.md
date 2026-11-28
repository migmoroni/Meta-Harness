# mh-kit — manual da matriz Meta-Harness v2

Esta pasta contém o material que uma IA pode usar para montar um harness **local**. Copie somente o que corresponde ao repositório de destino. O ponto de partida é descobrir objetivo, regras vigentes, verificadores e dores reais antes de escrever novas instruções.

## Contrato de uso

- `core/AGENTS.md` fornece um método comum de investigação, execução, verificação e relato. Adapte o texto ao repositório; não mantenha referências a arquivos que não foram instalados.
- `.context/invariants.md` e `.context/state.md` guardam fatos e decisões **do projeto de destino**. Templates do kit são moldes vazios; exemplos especializados ficam em `presets/`.
- Verificadores devem corresponder ao trabalho. Para código, aproveite testes, build e lint existentes. Para documentação ou pesquisa, use critérios observáveis, fontes e revisão apropriada.
- Node.js 18 ou superior é necessário para rodar os scripts `.mjs` fornecidos. Não é requisito para instâncias que não os adotam.

## Anéis progressivos

| Anel | Problema que resolve | Componentes possíveis |
| :--- | :--- | :--- |
| 1 — início | Orientação e estado mínimo | `AGENTS.md`, invariantes, estado, verificação aplicável |
| 2 — coerência | Decisões ou erros se perdem; fronteiras ficam ambíguas | ADR, anti-padrões, topologia, auditoria independente |
| 3 — escala | Contexto difícil de localizar; fiscalização repetitiva custa caro | Índice, glossário, skills, scripts, calibração, CLI/MCP |

Anel 2 e Anel 3 são **modulares**. Uma ADR não obriga topologia; um índice não obriga MCP. Tamanho, duração e número de arquivos sinalizam que vale inspecionar o processo, mas não promovem o projeto automaticamente. Consulte [gatilhos de promoção](checklists/ring-promotion-triggers.md).

## Estrutura

```text
mh-kit/
├── README.md                              # Este readme mestre
├── core/                                  # Núcleo e ponteiros de ferramenta
├── bootstrap/                             # Briefing e ativação progressiva
├── templates/                             # Moldes neutros dos três anéis
├── protocols/                             # Nove cartões dos comandos do núcleo
├── guardrails/                            # Verificadores e receitas opcionais
├── presets/                               # Exemplos especializados, inativos por padrão
└── checklists/                             # Adoção, promoção e higiene
```

Os 11 comandos do núcleo usam os nove cartões de `protocols/` quando copiados. Na ausência do cartão, `core/AGENTS.md` define comportamento mínimo. `core/ide-pointers.md` mostra como apontar a ferramenta usada para o núcleo sem duplicar regras.

## Ativar o Anel 1

1. Preencha [briefing-projeto.tpl.md](bootstrap/briefing-projeto.tpl.md), se precisar explicar decisões que ainda não estão no repositório.
2. Use [01-ativar-anel-1.md](bootstrap/01-ativar-anel-1.md) no projeto de destino. O prompt orienta a inspecionar instruções e verificadores existentes antes de materializar arquivos.
3. Revise os arquivos locais produzidos: restrições precisam ter origem real, e cada critério de aceite precisa ter meio de verificação disponível.
4. Confira links e os verificadores aplicáveis. Registre o que foi e não foi testado. Para trabalho sem runner, marque critérios como conferidos, falhos ou pendentes.

Não é necessário copiar toda a matriz. O [checklist de homologação](checklists/kit-homologation.md) contém os passos de adoção e os limites de cada verificação.

## Escolher presets e guardrails

- [Receitas por stack](guardrails/verify-harness-presets.md) apresentam opções de comando para TS/JS, Rust, Python e trabalho documental. Adapte aos scripts reais.
- [Exemplo de arquitetura em camadas](presets/arquitetura-em-camadas.md), [exemplo local com serviço headless](presets/local-first-headless.md), [exemplo de estágios](presets/estagios-multissuperficie.md) e [preset TS/Node/Rust](presets/ts-node-rust-verificacao.md) preservam ideias especializadas sem ativá-las.
- [Auditor de fronteiras](guardrails/boundary-audit-spec.md) começa com configuração vazia. Seu motor inspeciona padrões literais de TS/JS e Rust; não resolve módulos completamente nem cobre Python. Instale regra somente com ID e caminho respaldados por política local, e teste caso inválido e válido.
- [Auditor de higiene](guardrails/check-context-hygiene.mjs) estima tamanho por caracteres e confere referências/índice. Os orçamentos padrão podem ser ajustados via `--budget-invariants=N`, `--budget-tier0=N`, `--budget-state=N`, `--budget-modular=N` e `--chars-per-token=N`; `--advisory-budgets` torna estouros informativos.
- [Calibração adversária](guardrails/adversarial-redteam.tpl.md) deve usar armadilhas derivadas de regras locais reais, junto de controles válidos.

## Verificar este kit

Na pasta `mh-kit/`, com Node.js disponível:

```bash
node guardrails/verify-mh-kit.mjs --strict
node guardrails/verify-portability.mjs
```

O primeiro comando confere o inventário de **41 arquivos**, comandos/protocolos, presença de ponteiros, tamanho aproximado dos cartões, padrões literais de vazamento, sintaxe e autodiagnóstico sintético do auditor de fronteiras. Ele não examina o significado de cada regra nem prova portabilidade.

O segundo monta seis instâncias temporárias do Anel 1, incluindo dois cenários reservados, testa uma promoção modular e duas falhas de verificação. Ele demonstra que esses exemplos não precisam apagar regra herdada para começar; não executa o bootstrap por agente em projetos reais nem mede qualidade de respostas de IA. Veja o [registro de homologação](../docs/context/homologacao-portabilidade.md).

## Manutenção

Use `/fechar` para registrar estado factual e `/podar` para retirar instruções obsoletas. Uma falha recorrente pode virar verificação ou instrução curta por `/erro-regra`, desde que a barreira detecte o caso errado e aceite um caso válido. Reavalie regras quando o projeto mudar. Retorne à matriz apenas lições transferíveis sem nomes de negócio ou topologia local.
