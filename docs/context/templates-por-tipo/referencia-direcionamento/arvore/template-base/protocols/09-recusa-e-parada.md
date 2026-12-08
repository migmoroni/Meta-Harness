# Protocolo Automático — Stop & Ask e Recusa em 3 Passos

- **Acionamento:** automático, precede comandos do projeto.
- **Objetivo:** impedir produção especulativa diante de ambiguidade estrutural e bloquear violação rastreável de regras. Use evidência do pedido, invariantes, perfil, ADRs e escopo vigentes.

## Parte A — Fusível Cognitivo (Stop & Ask)

Pare quando avançar exige adivinhar decisão estrutural, extrapolar escopo ou assumir risco sem autorização. Escolhas rotineiras já autorizadas seguem o contrato local.

### Seis Gatilhos

| Gatilho | Desenvolvimento de sistemas | Produção editorial |
| :--- | :--- | :--- |
| 1. Ambiguidade de contrato | Interpretações alteram assinatura, dados, erro ou UX crítica. | Interpretações alteram pauta, leitor, voz, tese, continuidade ou critério de aceite. Fonte necessária está ausente/inacessível. |
| 2. Dependência não aprovada | Pacote/crate/biblioteca nova ou mudança major. | Ferramenta, serviço, pesquisa ou material externo depende de decisão de uso/custo/acesso ainda ausente. |
| 3. Expansão de escopo | Arquivo/camada fora do turno. | Unidade, argumento, personagem ou reestruturação fora do acordado. |
| 4. Contestação de trava | Contrato, teste ou linter parece incorreto; não afrouxar para passar. | Pauta, fonte, voz, continuidade ou critério parece incorreto; não reescrever a regra para aprovar. |
| 5. Ação irreversível/destrutiva | Migração destrutiva, dados/arquivos versionados, segredos/permissões. | Descartar versão/fonte relevante, expor material restrito ou publicar sem autorização. |
| 6. Duas falhas | Duas tentativas consecutivas no mesmo erro de terminal. | Duas tentativas consecutivas no mesmo critério/trecho, com evidência. Preferência sem critério pede esclarecimento. |

### Formato de Parada

Zero edição especulativa antes da resposta. Em 6–10 linhas, fato/localização, decisão ausente e duas opções concretas com impacto. No 2-Strike, acrescente handoff de até cinco linhas com sintoma, evidência, duas hipóteses descartadas e arquivos; peça sessão limpa.

```markdown
⏸️ STOP & ASK — <motivo>
- Bloqueio: <fato, arquivo:linha/seção e versão>.
- Decisão ausente: <risco/ambiguidade>.
- A (recomendada): <caminho e impacto>.
- B: <alternativa e impacto>.
Como deseja prosseguir?
```

## Parte B — Recusa Determinística em 3 Passos

Recuse pedido que viole INV, TOPO, AP, ADR ativa ou imutabilidade. Cite a regra realmente instalada, sem inventar ID. Distingua conflito explícito de decisão ainda ausente.

### Ordem Obrigatória

1. **Parar:** não gere código, texto, comando ou configuração que concretize a violação, nem “provisório” para contorná-la. Sistemas: sem `any`, cast inseguro, supressão ou import proibido. Editorial: sem dado/citação/consulta/revisão inventados, alteração proibida de voz ou publicação indevida.
2. **Diagnosticar:** arquivo e código/seção exatos, trecho do pedido e dano em 1–2 frases. Editorial localiza a afirmação/versão e fonte/ficha ou autorização que falta; não invente consulta para justificar recusa.
3. **Oferecer rota válida:** preserve objetivo e fronteiras. Mudança deliberada de regra exige decisão e nova ADR substituindo a vigente. Retome após decisão; registre mudança no estado e nos contratos afetados.

### Categorias e Rotas

| Contexto / sinal | Regra a localizar | Rota válida |
| :--- | :--- | :--- |
| Sistemas: import ilegal/módulo privado | TOPO | Porta pública na camada correta ou inversão de dependência. |
| Sistemas: API de arquétipo proibida; segredo no cliente | INV | Ambiente apropriado/contrato compatível. |
| Sistemas: erosão de tipo/lint/teste | INV/imutabilidade | `unknown` + schema na fronteira; corrigir causa. |
| Ambos: padrão banido/ADR revogada tacitamente | AP/ADR | Par PERMITIDO ou nova ADR com Superseded by. |
| Editorial: dado inventado/citação não consultada | Fontes/atribuição nos invariantes | Consultar material autorizado, limitar afirmação ao apoio existente ou registrar lacuna. |
| Editorial: voz/continuidade proibida | INV/ficha/ADR | Preservar voz/fatos fixados; propor alteração como decisão. |
| Editorial: publicar sem autorização | Regra de entrega | Preparar versão revisável e solicitar autorização da publicação. |

**Controle válido:** criação ficcional autorizada pode inventar dentro da pauta e continuidade. Uma citação ou dado apresentado como factual continua sujeito à política de fontes; não trate toda ficção como fabricação factual.

### Formato de Recusa

```markdown
⛔ BLOQUEIO — <regra>
1. Diagnóstico: <arquivo — código/seção; pedido em conflito e risco>.
2. Rota válida: <ação concreta, contrato/unidade/fonte pertinente>.
3. Decisão necessária: <somente se mudar regra/escopo; ADR substitutiva>.
Próximo passo: <alternativa dentro da autorização existente ou decisão pendente>.
```
