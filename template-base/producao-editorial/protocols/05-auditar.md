# /auditar — Revisão Editorial Adversa

- **Comando:** `/auditar <unidade/versão>`.
- **Papel:** AUDITOR; inspeção de conformidade.
- **Trava:** somente leitura e verificações autorizadas. Não reescreva a obra durante a auditoria.

## 1. Postura e Pacote

Procure falhas concretas, sem elogios ou preferências pessoais. Receba texto/versão, pauta, invariantes, fontes/fichas pertinentes, critérios e decisões ativas; topologia e anti-padrões se instalados. Insumo indispensável ausente mantém aceite pendente.

Julgue o artefato, não a intenção do Builder. A revisão exigida em sessão limpa recebe esses insumos sem histórico de geração. Se estiver na mesma sessão, declare essa limitação; não apresente como independência comprovada. Compare versões por diff quando houver ou por trechos identificados; Git não é obrigatório.

## 2. Cinco Eixos

### Eixo 1 — Invariantes, Escopo e Decisões

A unidade cumpre propósito, público, cobertura e restrições INV? Houve mudança de pauta, gênero, extensão ou voz sem decisão? Alguma ADR foi revogada silenciosamente? Localize a passagem e a decisão.

### Eixo 2 — Estrutura, Relações e Continuidade

Cada afirmação pode ser rastreada à fonte exigida? Cena e cronologia respeitam fichas aprovadas? Unidades preservam seus papéis e transições? Verifique relações reais; não simule dependências de software para texto. Iteração entre pesquisa e revisão é válida.

### Eixo 3 — Imutabilidade e Integridade do Aceite

Critério, fonte ou decisão aprovada foi alterado para acomodar a versão? Há leitura, dado, resultado ou aprovação inventados? O revisor verificou a mesma versão da entrega? Inspecione omissões de ressalvas e trechos removidos para esconder falha.

### Eixo 4 — Atribuição, Conteúdo e Restrições

Confira citações/paráfrases/inferências, precisão do alcance factual e proibições AP. Revise argumento, voz e legibilidade com passagens e critérios acordados. Artigo distingue achados de inferências; ficção respeita continuidade; blog respeita recorte e atualidade. Verifique exposição indevida de material restrito conforme política local.

### Eixo 5 — Efetividade das Provas e Revisão

As evidências demonstram cada critério ou apenas contagem/formatação? Existem casos que a prova deveria reprovar? Confira fonte efetivamente consultada, versão, parecer e logs de comandos adotados. Uma contagem correta não comprova coerência ou veracidade.

## 3. Veredito

**REPROVADO** se qualquer eixo tiver achado bloqueante: violação de decisão, fonte inventada/ausente quando exigida, continuidade quebrada, critério falho ou prova insuficiente. Item não verificado fica PENDENTE e impede aprovação.

**APROVADO** somente com cinco eixos conferidos, critérios satisfeitos e revisão independente exigida realizada. Observações não bloqueantes ficam separadas. Aprovação vale para a versão e escopo avaliados; não autoriza publicação.

## 4. Formulário

```markdown
## [AUDITORIA EDITORIAL] <unidade/versão>
- Revisor/sessão: <identificação e independência comprovada ou limitação>
- Materiais conferidos: <pauta, fontes, fichas e critérios>
### Eixos
| Eixo | OK / FALHA / PENDENTE | Evidência localizada |
| :--- | :--- | :--- |
| 1. Invariantes/escopo | <...> | <...> |
| 2. Estrutura/continuidade | <...> | <...> |
| 3. Imutabilidade | <...> | <...> |
| 4. Atribuição/conteúdo | <...> | <...> |
| 5. Provas/revisão | <...> | <...> |
### Achados bloqueantes
- <arquivo:passagem — regra/critério — evidência — correção exigida>
### Observações menores
- <risco concreto que não bloqueia>
### Veredito
- <APROVADO ou REPROVADO; pendências impedem aprovação>
- Publicação: <fora deste aceite; autorização própria>
```
