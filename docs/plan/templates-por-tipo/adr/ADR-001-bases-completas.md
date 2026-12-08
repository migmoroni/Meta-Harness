# ADR-001 — Bases operacionais completas por tipo

- **Data:** 2026-12-07.
- **Estado:** aceita pelo pedido de execução em 2026-12-07.
- **Substituição:** a direção de arquivos completos substitui os blocos dos dois tipos no mesmo molde da [ADR-001 anterior](../../refino-direcionamento-por-tipo/adr/ADR-001-direcionamento-por-secao.md) e a seleção de trechos da [ADR-002 anterior](../../refino-direcionamento-por-tipo/adr/ADR-002-selecao-e-orcamento.md). Preservam-se seus princípios de independência local, conservação do método e orçamento.

## Contexto

A rodada anterior orientou os dois contextos no mesmo arquivo. Essa composição aumentou o trabalho de seleção pela IA e contribuiu para compactar instruções: o molde de turnos, por exemplo, perdeu os quatro formulários completos presentes em `b584505`. O usuário pediu duas bases próprias, recuperadas a partir do commit.

## Decisão

Criar `template-base/desenvolvimento-sistemas/` e `template-base/producao-editorial/`, com a mesma organização e documentos completos em cada uma. A escolha do tipo seleciona arquivos; o preenchimento aplica as decisões particulares do cliente.

Recuperar os artefatos a partir de `b58450538bb6b41fdeb55d11f10d98b343f5debb`, preservando o método de `6317a09` e reaproveitando os direcionamentos editoriais úteis após revisão. `mh-kit/` continua explicando o conjunto. Os dois scripts copiáveis permanecem como fontes únicas nos caminhos existentes.

## Consequências

- Instruções comuns necessárias à operação aparecem nas duas bases. Alteração do método exige revisar ambas; testes e revisão devem detectar divergência de regras.
- Os campos e exemplos podem ser específicos sem dividir o espaço com outra variante. Detalhamento e limites continuam sujeitos a verificação.
- Adoção e reaplicação ficam baseadas em arquivos inteiros. Os módulos opcionais mantêm seus gatilhos.
- A referência do trabalho anterior é preservada antes da retirada dos moldes mistos. Sua homologação pendente não é transferida para as novas bases.
- A validação operacional começa com duas jornadas e suas retomadas. Novas provas dependem de lacunas concretas encontradas.
