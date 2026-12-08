# Turnos e Ordens de Serviço — <PROJETO>

**Propósito:** resolver escopo, alvo e aceite antes da edição. **Orçamento recomendado:** ≤ 1.200 tokens após remover comentários de preenchimento.

## 1. Coordenadas `[TASK-HEADER]`

Todo turno de execução inicia com este cabeçalho. Se omitido, resolva pelo INDEX e exponha antes de editar. Ambiguidade exige **Stop & Ask**.

```yaml
# [TASK-HEADER]
tipo_turno: "CONTRACT | IMPL | INTEGRATION | FIX"
altitude: "N2 Contratos | N3 Fluxo | N4 Implementação"
camada_alvo: "<caminho conforme directory-topology.md>"
alvo_execucao: "<ambiente: ex. servidor, navegador, CLI>"
skills_carregadas: ["<caminhos locais aplicáveis>"]
quality_gate: "<comando real, diretório e cobertura>"
```

**Consistência:** alvo deve existir na topologia e estar liberado pelo estágio, se ativo. CONTRACT opera em N2; IMPL/FIX em N3–N4 sob **Imutabilidade Assimétrica**. Alteração fora do alvo e seus testes exige decisão via Stop & Ask.

## 2. Quatro formulários

### `[CONTRACT]` — Interfaces, schemas e erros

Defina portas, parâmetros, retornos, validação e compatibilidade antes da implementação. Consulte requisitos e consumidores reais. Exemplo de alvo: contratos de autenticação; não impõe pastas nem linguagem.

```markdown
## [CONTRACT] <contrato ou domínio>
- Alvo: <caminhos e consumidores>
- Altitude: N2
- Skills/referências: <contratos e decisões consultados>
### Escopo
- Interfaces públicas: <operações, parâmetros, retornos tipados>
- Schemas de fronteira: <entrada externa e validação estrita>
- Erros canônicos: <códigos e tratamento esperado>
- Paridade entre linguagens, se aplicável: <DTOs/formatos envolvidos>
### Restrições
- <limites aprovados; ex. contrato puro sem I/O ou framework>
- Não enfraquecer tipos nem introduzir dependência não autorizada.
### Gate de saída:
- <typecheck/linter/testes de schema e tipo disponíveis; resultado>
- Validar o contrato e encerrar sem implementar comportamento.
```

### `[IMPL]` — Unidade isolada

Use após aprovação do contrato. Implemente o comportamento da camada, módulo ou driver com testes próprios; preserve interfaces já aprovadas.

```markdown
## [IMPL] <unidade ou caso de uso>
- Alvo: <caminho exato>
- Altitude: N3–N4
- Contrato imutável: <arquivo e testes aprovados>
- Skills/referências: <especialidade e anti-padrões aplicáveis>
### Escopo mínimo
- Comportamento: <requisitos deste turno>
- Bordas e erros: <tratamento/propagação de cada caso>
- Fora do escopo: <módulos e refatorações excluídos>
### Execução
- Escrever/confirmar provas válidas e inválidas antes da implementação.
- Imutabilidade Assimétrica: preservar contratos, testes, tipos e linter.
### Gate de saída:
- <testes da camada e comando completo do Árbitro Cego; exit 0>
```

### `[INTEGRATION]` — Composição e entrega

Conecte unidades já verificadas: por exemplo, interface consumindo API ou adaptador ligado a uma porta. A topologia determina os acessos permitidos.

```markdown
## [INTEGRATION] <fluxo ponta a ponta>
- Alvo: <caminhos de composição>
- Altitude: N3–N4
- Contratos/módulos: <fachadas e portas permitidas>
- Skills/referências: <especialidade e decisões>
### Fluxo
- Entrada → processamento → saída: <comportamento observável>
- Fronteiras: <TOPO/INV a preservar>
- Compatibilidade: <consumidores, dados e migrações afetados>
### Gate de saída:
- <integração/E2E, fronteiras e Árbitro Cego; resultados>
- Entrega crítica exige revisão adversa via /auditar.
```

### `[FIX]` — Correção por causa raiz

Use após `/diagnosticar` comprovar a causa raiz. O diagnóstico não autoriza refatorações paralelas.

```markdown
## [FIX] <incidente>
- Alvo: <arquivos isolados pelo diagnóstico>
- Altitude: N3 diagnóstico → N4 correção
- Protocolos: 03-diagnosticar.md; avaliar 06-erro-regra.md
### Evidência bruta
- Reprodução: <passos/comando exato>
- Log: <falha literal e localização>
- Causa raiz: <evidência após falsificar hipóteses>
### Correção
- Regressão: <teste que falha antes da correção>
- Mudança mínima: <ação localizada>
- Imunização: <barreira ou motivo para dispensar /erro-regra>
### Gate de saída:
- <regressão e Árbitro Cego passando; exit 0>
- 2-Strike Reset: duas correções falhas do mesmo erro exigem parar e pedir sessão limpa, com resumo de até 5 linhas.
```

## 3. Granularidade

Um turno entrega um resultado verificável. Contrato + driver + tela + migração exigem turnos sequenciais CONTRACT → IMPL → INTEGRATION. Mais de **5–8 arquivos** ou **2 camadas** exige perguntar pelo fatiamento antes da edição. Melhorias alheias ao escopo ficam como pendência em `state.md`; não entram no diff.
