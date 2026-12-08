# Turnos Editoriais — <OBRA>

**Propósito:** fechar unidade, insumos e aceite antes de escrever. **Orçamento recomendado:** ≤1.200 tokens após remover comentários de preenchimento.

## 1. Coordenadas `[TASK-HEADER]`

Abra execução com o cabeçalho. Se ausente, resolva pelo INDEX e exponha antes da edição. Ambiguidade estrutural exige **Stop & Ask**.

```yaml
# [TASK-HEADER]
tipo_turno: "CONTRACT | IMPL | INTEGRATION | FIX"
altitude: "N2 Pauta | N3 Progressão | N4 Redação"
camada_alvo: "<unidade/caminhos conforme topologia editorial>"
alvo_execucao: "<obra, capítulo, seção ou post e versão>"
skills_carregadas: ["<guias pertinentes>"]
quality_gate: "<critérios, provas e revisão; comando se adotado>"
```

**Consistência:** alvo deve existir e estar liberado pelo estágio, se ativo. CONTRACT define N2; IMPL/FIX operam N3–N4 sob **Imutabilidade Assimétrica**. Não altere unidade, pauta ou fonte fora do escopo sem decisão. Cabeçalho organiza a tarefa; não transforma relações editoriais em imports.

## 2. Quatro Formulários

### `[CONTRACT]` — Pauta e critérios

Use antes de redigir: obtenha decisões no briefing, texto existente, fontes e responsável. Ex.: definir função e evidências de uma seção de artigo.

```markdown
## [CONTRACT] <unidade>
- Alvo: <pauta e arquivos pertinentes>
- Altitude: N2
- Skills/referências: <briefing, decisões, fontes/fichas>
### Contrato
- Objetivo/público: <o que comunicar e a quem>
- Estrutura/voz/extensão: <decisões e limites>
- Sustentação/continuidade: <afirmações/fontes ou cenas/fichas>
- Exclusões: <temas e alterações fora do escopo>
- Critérios: <requisito, evidência esperada e revisor>
- Caso válido/inválido: <exemplos que discriminam o critério>
### Gate de saída:
- <pauta conferida, lacunas resolvidas e aceite do responsável>
- Encerre após validar contrato; não redija a unidade neste turno.
```

### `[IMPL]` — Produção da unidade

Use com pauta aprovada. Redija a menor unidade que cumpre o contrato; confira referência antes de formular afirmação factual.

```markdown
## [IMPL] <unidade textual>
- Alvo: <texto e versão>
- Altitude: N3–N4
- Contrato imutável: <pauta e critérios aprovados>
- Skills/referências: <fontes/fichas e especialidade>
### Escopo
- Conteúdo a produzir: <argumento, cena ou seção>
- Bordas/ressalvas: <limites das fontes e continuidade>
- Fora do escopo: <unidades e decisões preservadas>
### Execução
- Fixar provas válidas/inválidas antes da redação mínima.
- Não afrouxar critérios nem inventar fontes, dados ou revisão.
### Gate de saída:
- <critérios, passagens, versão e parecer em sessão limpa>
- Automação: <resultado real/cobertura ou sem runner>
```

### `[INTEGRATION]` — Composição da obra

Use para unir unidades já verificadas: transições, sumário, argumento, cronologia, referências e formato. Integração não autoriza publicar.

```markdown
## [INTEGRATION] <conjunto de unidades>
- Alvo: <caminhos e versões>
- Altitude: N3–N4
- Contratos consumidos: <pautas/decisões vigentes>
- Skills/referências: <estrutura, glossário, fontes/fichas>
### Fluxo de leitura
- Entrada → progressão → conclusão: <efeito esperado>
- Fronteiras: <função de cada unidade; TOPO/INV pertinentes>
- Coerência: <transições, termos, cronologia e remissões>
### Gate de saída:
- <revisão conjunta com critérios e evidências localizadas>
- <formato/links/referências quando adotados; resultado>
- Entrega crítica exige /auditar; publicação tem autorização própria.
```

### `[FIX]` — Correção por causa raiz

Use após `/diagnosticar` comprovar a causa raiz com texto e referência; não reescreva por tentativa sem evidência.

```markdown
## [FIX] <critério reprovado>
- Alvo: <unidade e passagem>
- Altitude: N3 diagnóstico → N4 correção
- Protocolos: 03-diagnosticar.md; avaliar 06-erro-regra.md
### Evidência
- Reprodução: <conferência que mostra a falha>
- Passagem e referência: <versões/localizações>
- Causa raiz: <evidência que elimina hipóteses concorrentes>
### Correção
- Prova de regressão: <critério que reprova o trecho anterior>
- Mudança mínima: <ação dentro do contrato>
- Imunização: <barreira ou motivo para dispensar /erro-regra>
### Gate de saída:
- <critério corrigido, revisão das partes afetadas e parecer>
- 2-Strike Reset: duas correções falhas do mesmo critério exigem parar e pedir sessão limpa, com resumo de até 5 linhas.
```

## 3. Granularidade

Um turno entrega um resultado verificável. Pesquisa + nova pauta + capítulo + revisão pedem turnos sequenciais. Mais de **5–8 arquivos** ou **2 camadas** de responsabilidade exige perguntar pelo fatiamento antes da edição. Melhorias fora do alvo ficam em `state.md`. Pendência de fonte/revisão não vira aprovação.
