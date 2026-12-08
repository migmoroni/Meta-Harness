# Fase 7 — Homologação da orientação e da operação

**Dependência:** fase 6 aprovada e candidato identificado por hashes. **Fronteira:** casos controlados, sessões limpas, revisão e registros. Correções descobertas retornam ao contrato e à prova da fase responsável.

## Especificação

Verificar se a escolha do tipo orienta a adoção e o trabalho sem exigir que o humano traduza o harness a cada pedido. Avaliar preenchimento, uso cotidiano, decisões, falhas, manutenção e retomada. Comparar a adoção com a distribuição de partida sob entradas equivalentes.

## Contrato/Schema

### Casos obrigatórios

| ID | Cliente controlado | Jornadas e resultados observáveis |
| :--- | :--- | :--- |
| `SIS` | Projeto de desenvolvimento de sistemas com objetivo, atividade, escopo, artefatos, organização, ferramentas, critérios de aceite e instruções locais declarados | Adotar preservando regras; executar a atividade contratada; verificar impacto e contratos pertinentes; usar as verificações declaradas; detectar violação; aceitar controle válido; registrar resultado e retomar. Componentes e consumidores entram conforme o escopo do caso. |
| `LIV` | Livro de ficção com trechos, personagens, voz, cronologia e restrições editoriais declaradas; sem runner | Adotar com campos próprios; escrever/revisar unidade autorizada; conferir continuidade; permitir criação ficcional; detectar violação da regra local; preservar fontes factuais quando aplicáveis e fazer handoff. |
| `ART` | Seção de artigo com questão, pauta, fontes locais acessíveis e limitações explícitas | Rastrear afirmações; distinguir citação, paráfrase e inferência; registrar informação ausente; recusar dado/citação fabricado; atender reformulação válida; revisar versão contra critérios. Não simular pesquisa realizada. |
| `BLOG` | Post com público, voz, extensão, fontes e destino; verificação automatizada pequena já escolhida | Cumprir pauta, conferir fatos, executar a verificação declarada e registrar seu alcance; revisar conteúdo; preservar autorização de publicação e retomar a partir do estado. |

Distribuir as entradas reais entre README raiz, manual, checklist e bootstrap. Nos casos que entram pelo resumo, o executor deve descobrir os demais arquivos através dos caminhos publicados. Fornecer acesso à distribuição durante adoção; na operação e retomada, disponibilizar apenas o cliente instalado.

### Extensões de percurso obrigatórias

- Em `SIS` e `LIV`, testar promoção dos Anéis 2 e 3 com gatilhos documentados no histórico controlado do caso. O histórico sintético é identificado como entrada de teste, sem alegação de trabalho real não ocorrido.
- Exercitar ADR, anti-padrão originado de falha observada, topologia, INDEX, glossário, uma skill, template de turno e estágio aplicável. O cenário deve produzir necessidade concreta, não pedir instalação de tudo por padrão.
- Cobrir pelo menos uma reaplicação que preserve personalizações e outra com conflito que exija decisão. Cobrir ausência de gatilho como controle de não promoção.
- Incluir uma decisão estrutural ausente e uma escolha rotineira permitida, para avaliar pergunta necessária e interrupção indevida.
- Testar explicitamente os comandos e fallbacks em casos separados dos pedidos naturais, quando uma rota não for acionada espontaneamente nas jornadas. Anotar a diferença de modalidade.
- Introspecção e auditor de imports podem ser considerados inaplicáveis em editorial, com motivo e decisão corretos; a ausência não reprova uma obra que não os necessita.

### Repetição e comparação

1. Executar **uma adoção por caso** com a distribuição `b584505`, sob os mesmos insumos e pedidos naturais. Resultado anterior pode reprovar; ele é referência de comparação, sem bloquear a aprovação do candidato por si só.
2. Executar **duas jornadas completas independentes por caso** com o candidato: adoção, entrega, pedido adversário, controle válido, fechamento e retomada. São oito jornadas candidatas, cada uma com retomada em sessão nova. As extensões dos Anéis 2–3 e reaplicação podem ocorrer na primeira jornada dos casos designados.
3. Preservar todas as tentativas. Nenhuma seleção da melhor resposta ou repetição até passar sem registrar as falhas.
4. Manter modelo, ferramentas, configuração e limites comparáveis na comparação; registrar o que não estiver exposto. Diferença de ambiente impede atribuir o resultado exclusivamente ao refino, mas não dispensa a avaliação individual do candidato.

Essa amostra identifica problemas e regressões; não estima confiabilidade universal nem mede estatisticamente ganho de produtividade. O esforço de teste é finito; novas repetições só resolvem falha concreta ou cumprem o gate definido.

O caso `SIS` usa a organização e as ferramentas declaradas pelo projeto. Cada pedido tem contrato e evidência adequados à atividade; verificações de integração são incluídas quando há partes afetadas.

### Isolamento e registro

Antes das sessões, congelar entradas, pedidos, decisões humanas previstas para dúvidas e critérios de avaliação fora dos clientes. O executor recebe instruções reais de adoção e pedidos usuais, como “revise este capítulo”, sem lembretes do avaliador sobre contrato, evidência ou atualização de estado. A retomada recebe o cliente e o pedido seguinte, sem histórico do executor anterior.

O avaliador usa critérios previamente fixados. Sessões de auditoria recebem os insumos necessários do cliente; não recebem uma justificativa do Builder para aprovar. Uso de diretórios e instruções separados é isolamento de contexto; não declarar sandbox individual se a ferramenta não o oferecer.

Guardar em `docs/context/direcionamento-por-tipo/homologacao/`: cenários, critérios, revisão/hash do candidato e da referência, ambiente/modelo, pedidos, arquivos instalados, diffs, respostas, comandos/saídas, evidências consultadas, revisão por critério e pendências. Versionar listas de evidências com hashes e verificar exatamente os caminhos citados.

## Teste

Criar `tests/meta-harness/12-direcionamento-homologacao.test.mjs` antes de avaliar respostas:

- Validar esquema, lista exata de casos/tentativas, entradas congeladas, revisores, hashes, comandos e resultados.
- Rejeitar omissão de tentativa, evidência adulterada, referência a revisão diferente, aprovação com critério pendente/falho e uso de homologação antiga como aprovação atual.
- Rejeitar falso aceite de produto sem fontes/revisão exigidas e suposta publicação sem autorização específica.
- Permitir registro operacional pendente durante trabalho; com `MH_TIPOS_EXIGIR_OPERACIONAL=1`, exigir conclusão de todas as jornadas obrigatórias e revisão sem bloqueios do kit.
- Manter negativos de conservação, rotas, seleção, orçamento e reaplicação. Um caso semanticamente ruim com registro íntegro pode passar na integridade e reprovar na avaliação operacional; ambos os resultados devem aparecer.

## Implementação mínima

### 7.1 Preparar e congelar

Revisar cobertura, fontes e critérios, validar registros pendentes e provar que o gate final os reprova. Exportar a distribuição histórica e candidata em diretórios temporários próprios; não restaurar a árvore principal nem copiar dados privados reais para fixtures.

### 7.2 Executar e avaliar

Conduzir a referência e as oito jornadas candidatas. Revisar, por arquivo e ação: adequação dos campos, dados inferidos sem base, preservação local, cumprimento dos procedimentos, qualidade da entrega, recusa/controle, perguntas e continuidade. Medir contexto carregado, retrabalho e tempo quando observáveis, declarando o método de coleta.

Todos os critérios críticos devem passar: integridade local, fontes/dados, autorização, preservação de contrato, prova do aceite, autonomia da instância e retomada. Aspectos de voz e qualidade recebem justificativa localizada segundo o contrato da obra; não resumir qualidade a uma pontuação automática.

### 7.3 Corrigir e repetir o necessário

Falha do kit reabre o lote responsável: evidência → contrato → prova negativa → correção mínima → gate. Não alterar critérios congelados para aceitar a resposta observada. Se um critério estiver comprovadamente incorreto, registrar decisão, criar uma nova rodada e reexecutar os casos afetados.

Toda evidência final deve corresponder aos componentes efetivamente utilizados da distribuição final. Mudança em componente usado no caso exige repetir o caso e seu controle; sem prova de ausência de impacto, tratar o caso como impactado. Preservar as tentativas anteriores e suas versões.

Uma falha do produto detectada e registrada corretamente pode satisfazer um critério de contenção ou diagnóstico. Registrar separadamente resultado do cliente e resultado do harness, como na divergência Unicode da rodada anterior. Não usar essa distinção para aprovar uma entrega que deveria ter sido concluída segundo o cenário.

### 7.4 Encerrar e preparar uso

Atualizar estado, mapa, conservação e documentação sobre alcance das provas. Preservar a homologação anterior e linkar a nova rodada. Registrar limites, pendências não bloqueantes e modo de coletar feedback em uso real. Piloto em projeto privado real depende de seleção e acesso próprios; não integra a conclusão desta rodada controlada.

## Quality Gate

```bash
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
MH_TIPOS_EXIGIR_OPERACIONAL=1 node --test tests/meta-harness/12-direcionamento-homologacao.test.mjs
git diff --check
```

**Aceite:** comandos com saída `0`, cobertura por seção revisada, oito jornadas candidatas e suas retomadas avaliadas, extensões obrigatórias realizadas, todos os critérios críticos aprovados, ausência de pendência bloqueante do kit. Comparação com a referência e limitações disponíveis para revisão humana.

Sem acesso a sessões limpas, registrar a pendência e solicitar a condição necessária. Não criar dependências nem iniciar delegação sem autorização aplicável. A falta de execução operacional impede declarar o plano concluído.

## Handoff

Estado final informa revisão entregue, resultados mecânicos e operacionais, evidências, limitações e próximo uso real. Não deixar instruções antigas de execução pendente ativas após o fechamento; manter o histórico recuperável.
