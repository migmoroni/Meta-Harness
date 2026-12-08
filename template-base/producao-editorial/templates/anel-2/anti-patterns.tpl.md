# Anti-Padrões Editoriais — <OBRA>

Inclua somente falhas reais via `/erro-regra`. Primeiro avalie contrato/estrutura, depois verificação disponível; registre texto aqui apenas para a parte não coberta. Cada entrada exige incidente, regra, par contrastante e prova. Não crie uma lista de recomendações genéricas.

## Índice de Incidentes Ativos

As três categorias abaixo são moldes; retenha somente as observadas na obra.

| ID | Unidade/domínio | Proibição | Incidente e data | Barreira objetiva avaliada |
| :--- | :--- | :--- | :--- | :--- |
| AP-01 | <fontes/argumento> | <falha concreta> | <registro> | <motivo de insuficiência> |
| AP-02 | <continuidade> | <falha concreta> | <registro> | <motivo de insuficiência> |
| AP-03 | <voz/escopo/revisão> | <falha concreta> | <registro> | <motivo de insuficiência> |

## 1. AP-01 — Sustentação e Atribuição

- **Incidente:** <texto/versão/passagem e fonte consultada>.
- **Dano:** <extrapolação ou atribuição que muda o sentido>.
- **Regra:** <INV/critério/ADR>.
- **Níveis anteriores:** <por que contrato ou automação não bastaram>.

```text
❌ PROIBIDO: <trecho real que excede a evidência ou omite atribuição>
<ressalva/condição da fonte que demonstra o erro>
✅ PERMITIDO: <formulação mínima que mantém alcance e atribuição>
```

- **Prova negativa e controle:** <critério, fonte:trecho, versão e parecer que distingue os dois casos>.

## 2. AP-02 — Continuidade e Relações entre Unidades

- **Incidente:** <cena/seção e ficha/cronologia/decisão contradita>.
- **Dano:** <inconsistência observável; não apenas preferência>.
- **Regra:** <TOPO/INV/ADR ou critério>.
- **Níveis anteriores:** <barreiras avaliadas e lacuna interpretativa>.

```text
❌ PROIBIDO: <trecho que contraria fato estabelecido na obra>
<localização da decisão ou ocorrência anterior>
✅ PERMITIDO: <solução que conserva continuidade ou explicita mudança autorizada>
```

- **Prova negativa e controle:** <comparação das passagens e resultado>.

## 3. AP-03 — Voz, Escopo e Integridade da Revisão

- **Incidente:** <trecho ou parecer que violou pauta/critério>.
- **Dano:** <efeito no leitor ou falsa aprovação>.
- **Regra:** <pauta, INV, critério ou ADR>.
- **Níveis anteriores:** <por que exige revisão localizada>.

```text
❌ PROIBIDO: <exemplo real de mudança de voz/escopo ou aceite sem prova>
✅ PERMITIDO: <trecho conforme a pauta ou registro honesto de pendência>
```

- **Prova negativa e controle:** <passagem, critério e parecer>.

## Nova Entrada e Poda

Para novo AP, copie a categoria pertinente com ID único, incidente/data, escopo, causa, regra, níveis descartados, par e prova. Se a barreira passar a detectar a falha objetivamente, proponha retirar a instrução ativa via `/podar`, após conferir negativo e controle. Preserve referência ao incidente; não elimine revisão semântica não coberta pela ferramenta.
