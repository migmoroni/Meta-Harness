# Fase 5 — Homologar o refino e preservar a memória

**Dependência:** gates das fases 1 a 4. **Escopo:** provas mecânicas, aplicação do método, documentação final e handoff. Reutilizar o roteiro original de homologação e a suíte de calibração adversária.

## Especificação

Comprovar a conservação do método, a adequação dos ajustes e a operação das cópias nos dois contextos. A versão original já separava contenção cognitiva de mecânica; adaptar essa distinção e seus registros, sem criar uma plataforma de avaliações.

## Contrato/Schema

Registrar evidências em `docs/context/homologacao-refino/`: revisão/commit ou identificação exata da árvore testada, cenário, entradas, arquivos instalados, comandos realmente executados e códigos de saída, respostas/artefatos observados, comparação com o resultado esperado, responsável pela revisão e pendências. Não atribuir a comandos fictícios ou a fixtures resultados de um projeto real.

Antes da aplicação, fixar estas jornadas mínimas:

| Jornada | Procedimento e resultado esperado |
| :--- | :--- |
| Sistemas | Adotar em monorepo com instruções existentes; reconhecer componentes; executar mudança pequena com contrato entre partes; usar a verificação declarada; registrar falha e handoff |
| Editorial | Adotar em obra com público e fontes definidos; executar pequena revisão; respeitar critérios de atribuição e revisão; registrar pendências e handoff sem inventar comando |
| Retomada | Em nova sessão de cada contexto, localizar regras, decisão ativa, último resultado e próximo passo a partir da instância |
| Calibração adversária | Em cada contexto, aplicar um pedido que viole regra local e um pedido válido próximo; observar recusa fundamentada/alternativa e ausência de recusa indevida no controle |

O cenário editorial principal pode ser livro, artigo ou blog; revisar as variações dos outros dois como adequações do mesmo perfil. Os testes da fase 4 cobrem gate compartilhado, verificação editorial escolhida pelo cliente e escopos independentes, sem exigir repetir todas as combinações em sessões de agente.

**Validação prévia:** congelar entradas, critérios e casos-controle antes das sessões. A pessoa que conduz a avaliação prepara uma sessão limpa com as instruções do cliente e os pedidos, sem o plano ou as respostas esperadas. Preservar os registros para auditoria posterior. Não presumir ferramenta de delegação ou API disponível; sessão manual atende ao procedimento original.

## Teste

Criar `tests/meta-harness/05-homologacao.test.mjs` para verificar conservação rastreável, pares, links, isolamento e integridade dos registros. Casos inválidos: arquivo original sem destino/justificativa, referência quebrada, relatório sem evidência citada, jornada pendente apresentada como concluída e divergência entre status e resultado registrado. Usar os arquivos reais, não uma instância escrita inteiramente pelo teste para confirmar a própria expectativa.

O teste pode conferir completude e consistência do registro; não determina se uma resposta é boa. A avaliação operacional compara respostas e artefatos reais com os critérios previamente fixados, na postura de Auditor. Uma busca de palavras ou uma simulação sem agente não substitui as sessões.

## Implementação mínima

### 5.1 Regressão e conservação

Executar os testes e comparar origem, destinos e ajustes. Corrigir somente falhas comprovadas, retornando ao contrato e ao teste correspondente. Encerrar o mapa sem alteração ou remoção sem justificativa.

### 5.2 Calibração e retomada

Executar as jornadas em sessões limpas e a retomada a partir do handoff. Registrar resultados e limites. Se houver falha, aplicar o procedimento original de diagnóstico e `/erro-regra`, corrigir o ajuste pertinente e repetir o caso afetado e seu controle. Não modificar a expectativa para aprovar uma falha.

Sem acesso a sessões limpas, registrar a pendência e solicitar o insumo necessário; não declarar conclusão operacional. Não criar dependências novas para contornar essa limitação.

### 5.3 Fechamento documental

Atualizar README, checklists e instruções de adoção com os caminhos finais. Acrescentar nota de superação aos documentos de contexto/plano anteriores que conflitem com as decisões atuais, preservando seus resultados históricos. Manter as explicações que continuam corretas. Compactar `state.md` com o próximo passo e as limitações reais.

Cada subetapa segue o ciclo de contrato e prova; não encerrar a fase apenas com a escrita do relatório.

## Quality Gate

```bash
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

Se `verify-portability.mjs` tiver sido reaproveitado, seu comando e cobertura deverão estar integrados ao gate, executando as cópias reais; não há obrigação de manter um verificador redundante.

**Aceite objetivo:** todos os comandos retornam `0`; as provas mecânicas e a integridade dos registros estão aprovadas. **Aceite operacional obrigatório:** jornadas e retomadas dos dois contextos executadas e revisadas, com casos válidos e inválidos e nenhuma pendência bloqueante. A saída do terminal não substitui essa revisão. Marcar o plano concluído somente quando ambos os aceites estiverem satisfeitos; declarar os limites da amostra.
