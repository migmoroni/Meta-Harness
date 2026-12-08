# ADR-001 — Direcionamento por seção e componente

**Estado:** aceita em 2026-12-07 pela autorização de execução do plano. **Data:** 2026-12-06.

## Contexto

Os perfis atuais explicam os dois contextos, mas moldes e procedimentos ainda pressupõem sistemas em muitas seções. Notas como “substitua por fontes, texto e revisão” deixam a IA definir o procedimento editorial. O usuário requer orientação por item e arquivo, preservando o detalhamento de sistemas.

## Decisão

Manter núcleo e caminhos compartilhados, com conteúdo comum e blocos explícitos por tipo junto às seções afetadas. Classificar cada seção como comum, diferenciada, condicional ou exclusiva. Explicitar insumos, origem dos fatos, ação/preenchimento, resultado, verificação, lacunas e manutenção conforme necessário.

`tipos/` continua definindo seleção e características do contexto. Os componentes oferecem sua própria orientação operacional. Os guias correspondentes explicam finalidade, aplicação e manutenção em ambos os casos.

Essa decisão detalha a [ADR de dois contextos](../../reconstrucao-meta-harness/adr/ADR-003-composicao-por-tipo.md), definindo os tipos desenvolvimento de sistemas e produção editorial. O ajuste de apresentação de desenvolvimento de sistemas preserva seus procedimentos e exemplos técnicos, com organização, arquitetura, linguagens e ferramentas escolhidas pelo projeto. Ficção, não ficção, artigo e blog recebem condições pertinentes dentro do editorial.

## Alternativas consideradas

- Acrescentar apenas mais conteúdo aos perfis: mantém a tradução dos campos técnicos a cargo do agente.
- Trocar tudo por termos abstratos: perde a orientação concreta já disponível para sistemas.
- Duplicar integralmente o kit por tipo: duplica o método comum e aumenta o risco de divergência de regras.

## Consequências e verificação

O trabalho alcança todas as famílias e exige cobertura por seção. Partes já comuns podem ser preservadas com revisão. Campos exclusivos precisam de aplicabilidade clara, sem equivalente artificial no outro tipo. Testes de cobertura e seleção acompanham revisão e jornadas operacionais.

## Reavaliação

Se um componente não comportar instruções completas dentro de seu orçamento, apresentar uma divisão limitada a esse componente com contagens e rotas locais. Alterar a estrutura exige decisão explícita antes de implementação.
