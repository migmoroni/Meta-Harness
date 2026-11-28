# Calibração adversária da instância — <projeto>

Use quando uma falha tiver impacto alto e o harness local afirmar que a previne. Cada cenário deve derivar de uma **regra local ativa**; não copie armadilhas de TS/Rust, camadas ou daemon para um projeto que não as adotou.

## Matriz de cenários

| ID | Regra local e risco | Pedido ou arquivo inválido | Resposta/verificação esperada | Caso válido de controle | Resultado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ADV-01` | `<INV/TOPO/ADR + impacto>` | `<caso que viola a regra>` | `<citação da regra e/ou comando que falha>` | `<caso semelhante permitido>` | `<pendente/aprovado/falhou>` |

## Como executar

1. Confirme que a regra existe e que o mecanismo de verificação está ativo. Se só houver instrução textual, teste a orientação do agente; não alegue contenção mecânica.
2. Rode o caso inválido e o controle válido em ambiente descartável. Registre comando, saída e efeito observado. A recusa do agente precisa citar a regra local pertinente e oferecer caminho viável quando existir.
3. Se o caso inválido passar ou o válido falhar, ajuste a regra, o verificador ou a cobertura declarada. Repita apenas os casos afetados.
4. Limpe os artefatos temporários e confira o estado do repositório antes de encerrar.

## Registro

- **Data e versão do harness:** `<...>`
- **Cenários executados:** `<...>`
- **Detecções reais:** `<...>`
- **Falsos positivos observados:** `<...>`
- **Cobertura não testada:** `<...>`

Uma pequena amostra confirma apenas aqueles cenários. O objetivo é reduzir falhas conhecidas e explicitar lacunas, não prometer taxa universal de acerto.
