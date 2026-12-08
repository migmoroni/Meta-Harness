# /extrair, /sintetizar e /dialetica — Análise Editorial

**Modo:** DESCOBERTA, N1–N2. Não editar a versão de entrega. Para corpus extenso, separe extração e síntese em turnos limpos, evitando omissão de condições no meio do material.

## Parte A — MAP: /extrair <fontes>

1. Delimite arquivos/edições e trechos realmente acessíveis. Extraia apenas fatos verificáveis, com localização exata (página, seção, parágrafo ou linha) e condições/exceções.
2. Não opine, recomende nem conclua. Não elimine ressalvas ao resumir. Informação ausente recebe **AUSENTE NA FONTE**; divergência recebe **CONFLITO ENTRE FONTES**.
3. Identifique citação literal e paráfrase. Se citar, preserve atribuição e limites aplicáveis. Em fichas de ficção, extraia decisões do universo, sem apresentá-las como fatos do mundo real.
4. Entregue tabela/JSON com IDs estáveis para a próxima sessão. Fonte inacessível fica como lacuna; não alegue leitura.

```markdown
## [EXTRAÇÃO — MAP] <corpus e versões>
| ID | Tema | Fato extraído / natureza | Condições e exceções | Origem exata |
| :--- | :--- | :--- | :--- | :--- |
| F-01 | <...> | <citação/paráfrase/decisão ficcional> | <ressalva> | <fonte:localização> |
### Lacunas/conflitos
- <AUSENTE NA FONTE ou divergência entre F-XX e F-YY>
```

## Parte B — REDUCE: /sintetizar <extração>

Receba a tabela extraída, idealmente sem o histórico de leitura do Builder.
1. Organize temas por **MECE**, sem repetir a mesma evidência como resultados independentes.
2. Cada conclusão cita IDs factuais. Diferencie observação registrada de inferência; explicite o raciocínio que conecta ambas.
3. Registre o que o corpus não sustenta. Não generalize população, período ou contexto além das condições extraídas.
4. Encerre com ações derivadas e **Premissas não verificadas**. Uma lacuna exige consulta adicional, não referência fabricada.

```markdown
## [SÍNTESE — REDUCE] <objetivo>
### Padrões por dimensão MECE
- <conclusão ou inferência, raciocínio e IDs F-XX>
### Limites da evidência
- <o que não pode ser concluído e material faltante>
### Ações derivadas
- <pesquisa, decisão ou mudança proposta sustentada>
### Premissas não verificadas
- <suposição e modo de conferir>
```

## Parte C — /dialetica <tese ou decisão>

Use em escolhas de argumento, estrutura, voz ou recorte com tensões reais.
1. **Primeiros princípios:** em 2–3 linhas, fixe objetivo, público, evidência disponível e limites; descarte convenção sem fundamento.
2. **Tese:** defenda a proposta na sua forma mais forte, com os melhores argumentos e cenários favoráveis.
3. **Antítese:** confronte a tese com invariantes, fontes contrárias, limites do corpus, continuidade e custos reais. Não invente objeção ou fonte.
4. **Síntese:** proponha solução que preserve os ganhos centrais e neutralize/contenha riscos identificados; indique trade-off residual.
5. Liste premissas e se a decisão exige ADR antes da execução.

```markdown
## [DIALÉTICA] <tema>
### Primeiros princípios
- <finalidade, leitor, restrições e evidências>
### Tese
- Proposta: <...>
- Argumentos fortes e fontes: <...>
### Antítese
- Onde quebra: <contraexemplo/restrição real>
- Conflitos/custos: <INV, continuidade ou evidência>
### Síntese
- Solução: <decisão concreta>
- Ganhos preservados: <...>
- Ataques tratados: <barreira/recorte/revisão>
- Trade-off aceito: <...>
### Premissas não verificadas
- <lacuna e conferência; ADR necessária ou não>
```
