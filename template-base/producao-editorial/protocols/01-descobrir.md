# /descobrir — Abordagem Editorial e Alternativas

- **Comando:** `/descobrir <tema, pauta ou decisão>`.
- **Modo:** DESCOBERTA; **altitude:** N1 propósito ou N2 estrutura/contrato.
- **Trava:** não alterar a versão de entrega. Amostra exploratória só com autorização e identificação como descartável.

## 1. Blindagem Contra Viés

1. Trate a sugestão do responsável como hipótese; examine fragilidades com o mesmo rigor das alternativas.
2. Leia invariantes, pauta, texto existente, topologia e ADRs pertinentes, se instaladas. Descarte opção que viole decisão ativa e cite a regra.
3. Separe fatos consultados, preferências declaradas e suposições. Fonte inacessível não vira evidência. Registre **Premissas não verificadas**.

## 2. Cinco Passos

1. **Cynefin:** claro/complicado (pauta e método conhecidos) → fechar contrato e executar; complexo (argumento, recepção ou estrutura incertos) → Sondar → Sentir → Responder com uma amostra autorizada e critério de aprendizado; caótico (erro grave já divulgado) → conter dano dentro da autorização antes de reorganizar a obra.
2. **MECE:** problema multifacetado exige 2–4 subproblemas mutuamente exclusivos e coletivamente exaustivos. Ex.: cobertura temática, evidência e progressão; não repita o mesmo problema com outros nomes.
3. Gere **exatamente 3 alternativas ortogonais**: A mínima (menor mudança na unidade); B extensível (estrutura que sustenta desenvolvimento posterior); C contraintuitiva (reexaminar premissa, público ou recorte). Alterar palavras mantendo a mesma abordagem não cria alternativa.
4. Compare as três sob os mesmos critérios: esforço, reversibilidade, aderência à pauta/invariantes, manutenção das fontes/continuidade e maior risco. Exponha limites e condições em que cada uma vence.
5. **Checkpoint:** liste premissas com modo de verificação e devolva a escolha ao responsável. Decisão difícil de reverter pode exigir `/premortem` e ADR. Não redija a versão final antes da escolha.

## 3. Formulário de Saída

```markdown
## [DESCOBERTA] <tema/unidade>
### Enquadramento
- Cynefin e estratégia: <domínio, evidência e rota>
- Restrições: <pauta, INV, TOPO ou ADR>
- Dimensões MECE: <2–4 dimensões quando necessário>
### Alternativa A — Mínima
- Como funciona: <2–4 linhas>
- Quando vence / onde quebra: <condições e limite>
### Alternativa B — Extensível
- Como funciona: <2–4 linhas>
- Quando vence / onde quebra: <condições e limite>
### Alternativa C — Contraintuitiva
- Como funciona: <2–4 linhas>
- Quando vence / onde quebra: <condições e limite>
### Comparação
| Critério | A | B | C |
| :--- | :--- | :--- | :--- |
| Esforço | <...> | <...> | <...> |
| Reversibilidade | <...> | <...> | <...> |
| Invariantes/pauta | <...> | <...> | <...> |
| Manutenção | <...> | <...> | <...> |
| Maior risco | <...> | <...> | <...> |
### Premissas não verificadas
- <suposição → fonte/pergunta/amostra que a verifica>
### Checkpoint
- <decisão necessária, alternativa recomendada e motivo>
- <premortem/ADR pertinente antes de executar>
```
