# /erro-regra — Incidente Editorial para Barreira

- **Entrada:** falha real recém-observada, unidade, versão e critério violado.
- **Papel:** manutenção; altitude N2 contrato ou N3–N4 verificação.
- **Objetivo:** impedir recorrência com a menor memória necessária. Não criar catálogo de erros hipotéticos.

## 1. Hierarquia das Barreiras

Avalie nesta ordem; pare no primeiro nível que bloqueie a classe de erro com confiabilidade:

- **NÍVEL 1 — Contrato/estrutura dos dados:** há um requisito estrutural que torne a omissão detectável? Ex.: registro de afirmação exige fonte e localização. Um campo preenchido não comprova que a fonte sustenta a afirmação; essa parte continua sujeita a revisão.
- **NÍVEL 2 — Verificação objetiva:** ferramenta já adotada pode detectar a falha? Ex.: referência sem destino, unidade ausente ou limite formal violado. Defina prova negativa e controle válido. Não instale ferramenta sem decisão nem trate corretor como árbitro da voz.
- **NÍVEL 3 — Regra cognitiva localizada:** se depende de interpretação, registre um único par `❌ PROIBIDO` / `✅ PERMITIDO`, ID `AP-XX`, incidente e critério de revisão em `.context/anti-patterns.md`, ou uma regra localizada nos invariantes/skill.

No Anel 1, dois sinais de complexidade ou erro crítico recorrente justificam avaliar promoção ao Anel 2; não instalar módulos por antecipação.

## 2. Quatro Passos

1. **Classe da falha:** obtenha passagem e fonte/ficha. Diferencie extrapolação factual, atribuição defeituosa, continuidade, deriva de voz/escopo e falha de processo. Registre causa comprovada, não só sintoma.
2. **Escolha da barreira:** justifique níveis descartados. Ex.: registro já contém fonte, mas falta conferir ressalva; schema não resolve interpretação. Mudança fora do escopo ou ferramenta nova exige Stop & Ask; mudança de contrato ocorre em turno próprio.
3. **Prova Negativa:** confronte o exemplo errado e um válido com a trava proposta. Em automação, erro deve falhar e caso válido passar; rode o aceite completo pertinente. Em revisão, registre passagem, critério e parecer que discrimina os casos. Não fabrique resultado ou independência. Respeite os tetos da memória.
4. **Retorno opcional:** se o mecanismo for reutilizável em outras obras, registre candidato de melhoria da distribuição mantenedora. A operação local não depende desse retorno.

## 3. Formulário de Saída

```markdown
## [ERRO-PARA-REGRA] <incidente>
### Diagnóstico
- Unidade/versão e passagem: <evidência>
- Classe/causa: <factual, atribuição, continuidade, voz, escopo ou processo>
### Decisão
- NÍVEL 1: <aplicado ou motivo de insuficiência>
- NÍVEL 2: <aplicado ou motivo de insuficiência>
- NÍVEL 3: <AP-XX ou dispensado>
### Barreira
- Arquivo/regra: <caminho e ID>
- ❌ PROIBIDO: <trecho real errado e motivo>
- ✅ PERMITIDO: <trecho mínimo válido e motivo>
- Prova: <resultado negativo e controle; comando/parecer; versão>
- Cobertura residual: <o que ainda exige julgamento>
### Continuidade
- <atualização necessária no árbitro/INDEX/estado>
- Retorno reutilizável: <não ou candidato com motivo>
```
