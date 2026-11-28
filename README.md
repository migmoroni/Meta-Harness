# mh-kit — Meta-Harness v2

O `mh-kit` é uma matriz para criar instruções, contexto e verificações locais para trabalho assistido por IA. Seu núcleo orienta o agente a descobrir as regras do repositório, executar a tarefa, verificar o resultado e registrar o que aprendeu. Linguagem, arquitetura e ferramentas de um produto ficam na instância local ou em presets opcionais.

O kit foi pensado principalmente para projetos de software e inclui um fluxo para documentação e pesquisa. A generalidade é uma meta de projeto que precisa ser aferida em cada adoção; os testes sintéticos do repositório não garantem comportamento em todo projeto.

## Como funciona

| Camada | Quando usar | O que entra |
| :--- | :--- | :--- |
| Anel 1 | Início da adoção | `AGENTS.md`, invariantes locais, estado e critérios de verificação |
| Anel 2 | Quando decisões, erros ou fronteiras exigirem memória | ADR, anti-padrões, topologia e revisão, somente conforme a necessidade |
| Anel 3 | Quando busca de contexto ou fiscalização virar gargalo | Índice, glossário, skills, auditorias e introspecção, cada peça sob demanda |

Os números de tokens e os gatilhos temporais são sinais para revisão, não leis universais. Um comando com saída `0` confirma apenas os verificadores que ele executou. Para trabalho sem runner, a instância define critérios observáveis e revisão apropriada.

## Começar

1. Leia o [manual da matriz](mh-kit/README.md) e preencha o [briefing](mh-kit/bootstrap/briefing-projeto.tpl.md) com o que souber.
2. No projeto de destino, inspecione as instruções, a estrutura e os verificadores já existentes.
3. Use o [bootstrap do Anel 1](mh-kit/bootstrap/01-ativar-anel-1.md) para integrar os [templates](mh-kit/templates/anel-1/) sem apagar regras locais válidas.
4. Ative [componentes do Anel 2](mh-kit/bootstrap/02-promover-anel-2.md) ou [do Anel 3](mh-kit/bootstrap/03-promover-anel-3.md) somente após identificar um problema que resolvam.

Os scripts executáveis do kit requerem Node.js 18 ou superior; a instância de um projeto não precisa de Node.js se não usar esses scripts.

## Verificar a matriz

```bash
cd mh-kit
node guardrails/verify-mh-kit.mjs --strict
node guardrails/verify-portability.mjs
```

O primeiro comando confere arquivos, referências internas essenciais, padrões literais de vazamento, sintaxe e autodiagnóstico do auditor. O segundo cria instâncias temporárias de cenários contrastantes para testar a adoção básica e algumas falhas. [Leia a cobertura e os limites](docs/context/homologacao-portabilidade.md) antes de interpretar os resultados.

## Mapa

- [Manual e inventário do kit](mh-kit/README.md)
- [Teses que orientam o refino](docs/context/teses-meta-harness.md)
- [Contrato de portabilidade](docs/context/contrato-portabilidade.md)
- [Plano e registro da execução](docs/plan/refino-meta-harness.md)
- [Presets opcionais](mh-kit/presets/)
- [Checklist de adoção](mh-kit/checklists/kit-homologation.md)

Este repositório contém modelos e verificadores para copiar seletivamente. As políticas de um produto devem permanecer no repositório desse produto.
