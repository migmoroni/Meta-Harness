# /premortem — Riscos de uma Decisão Editorial

- **Comando:** `/premortem <pauta, estrutura, pesquisa ou plano>`.
- **Modo:** DESCOBERTA adversa; **altitude:** N1–N2 ou N3 para fluxo crítico.
- **Trava:** não editar a obra; não suavizar riscos com elogios genéricos.

## 1. Inversão

Suponha que a iniciativa fracassou em **6 meses**: argumento sem sustentação, perda de continuidade, leitor mal atendido ou revisão inviável. Reconstrua mecanismos que poderiam produzir esse resultado a partir dos materiais reais. O cenário é hipotético; não apresente sua ocorrência como fato.

## 2. Quatro Passos

1. **Ancore o alvo:** identifique plano e versão. Confira invariantes, pauta, topologia e incidentes, se presentes. Alvo indefinido exige Stop & Ask.
2. Liste **5 causas** editoriais/operacionais distintas, com mecanismo específico. Ex.: conclusão que excede a amostra do estudo; duas cronologias incompatíveis; atualização de fonte sem revisar a afirmação dependente. “Texto ruim” e “falta de revisão” não explicam causa.
3. Para cada causa, proponha **1 mitigação verificável** nesta ordem: redesenhar recorte/processo para evitar o estado inválido → estruturar contrato/registros → usar verificação objetiva disponível → regra e revisão quando julgamento for indispensável. Não invente automação para avaliar voz ou veracidade.
4. Indique **Sinal precoce** observável, probabilidade/impacto como estimativa fundamentada e premissas ainda não verificadas. Submeta as mitigações à decisão antes de mudar pauta ou escopo.

## 3. Formulário de Saída

```markdown
## [PRE-MORTEM] <alvo e versão>
Premissa: a iniciativa fracassou em 6 meses; análise hipotética.
| # | Mecanismo de falha | Probabilidade / impacto e base | Sinal precoce | Mitigação verificável | Barreira |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | <passagem/processo afetado> | <estimativa e evidência> | <observação> | <ação e prova> | <estrutura/contrato/verificação/revisão> |
| 2 | <...> | <...> | <...> | <...> | <...> |
| 3 | <...> | <...> | <...> | <...> | <...> |
| 4 | <...> | <...> | <...> | <...> | <...> |
| 5 | <...> | <...> | <...> | <...> | <...> |
### Ponto cego
- <2–3 linhas sobre a falha mais silenciosa/difícil de reverter>
### Premissas não verificadas
- <suposição sobre fonte, leitor, continuidade ou processo; como conferir>
### Decisão
- <mitigações a incorporar, impacto na pauta e aprovação necessária>
```
