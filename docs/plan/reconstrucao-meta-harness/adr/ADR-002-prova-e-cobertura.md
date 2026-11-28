# ADR-002 — Separar gate mecânico de avaliação operacional

**Estado:** proposta; depende da aprovação do plano.

## Contexto

Os testes atuais constatam arquivos, sintaxe, algumas referências e instâncias sintéticas geradas pelo próprio script. Eles não verificam se uma IA encontra as instruções certas nem se aplica corretamente as condições de uso.

## Decisão proposta

Cada fase termina com teste objetivo no terminal e revisão adversa do diff. Os testes devem incluir casos válidos e inválidos sobre o contrato da fase: paridade, isolamento, roteamento, seleção de artefatos e perfis, cobertura de scripts e percurso de adoção. A documentação declara exatamente o alcance de cada comando. O percurso deve usar os arquivos reais da instância e conferir suas referências e saídas; clareza e suficiência das instruções locais são auditadas por leitura e aplicação guiada. Nenhuma dessas evidências será atribuída a um `exit 0` que apenas buscou palavras.

## Alternativas consideradas

- **Somente verificador estrutural:** não detecta a perda de procedimento.
- **Somente revisão subjetiva:** não detecta regressões mecânicas e não produz um gate reproduzível.

## Consequências e prova

O aceite reúne duas evidências diferentes. O gate pode falhar objetivamente e impede avanço; a revisão adversa registra dúvidas ou lacunas que o script não cobre. Um piloto com agente independente e projeto real pode ser acrescentado depois, sem retroativamente apresentar fixtures como esse piloto.

**Reavaliação:** quando existir execução independente reproduzível, registrar seu protocolo e cobertura em ADR substituta.
