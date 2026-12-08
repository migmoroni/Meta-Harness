# Contrato do Anel 1 — lotes 2.1–2.3

**Data:** 2026-12-07. Especificação e contrato fechados antes dos testes e das fontes correspondentes. Aceite semântico: cada campo permite localizar fatos, escolher a variante e registrar valor, lacuna e prova sem inventar uma política.

## 2.1 Invariantes

Preservar as cinco seções numeradas. Campos comuns: perfil, escopo, guia local, IDs de regras e orçamento. Nas seções 1, 2, 3, 4 e 5, blocos `Desenvolvimento de sistemas` e `Produção editorial` explicitam, respectivamente: identidade/decisões; aceite; fronteiras; leis; convenções. Sistemas preserva os exemplos existentes. Editorial recebe objetivo/leitor/gênero/unidade, voz/idioma/formato/ferramentas decididas, relações entre unidade e fontes, regras de atribuição/continuidade/publicação e nomes/convenções textuais.

A montagem mantém conteúdo comum e variante selecionada. Comentários de montagem e exemplos não adotados saem; decisões e instruções locais de operação permanecem. A tabela de seleção registra seção de origem, trecho literal de orientação, destino e fatos usados. Uma ausência estrutural vira pendência, nunca valor inventado.

## 2.2 Árbitro

Preservar cinco seções: aceite, ordem, inventário, proteção e revisão. Toda linha do inventário distingue planejado, ativo e pendente; exemplos não chegam marcados ativos. Em sistemas, manter fail-fast, alvo rápido, tipos/linter/testes conforme ferramentas e leitura do log bruto. Editorial ordena escopo/extensão, sustentação/continuidade, conteúdo/voz e revisão da versão. Automação escolhida tem cobertura limitada declarada. Ausência de runner exige critérios, evidência localizada e revisor em sessão limpa; pendência impede aprovação.

Imutabilidade protege contratos/provas de ambos os tipos. Contestação requer decisão. Duas falhas consecutivas na correção do mesmo erro ou critério exigem handoff de até cinco linhas e sessão limpa; preferência indefinida pede esclarecimento do critério. Aprovação de texto não autoriza publicação.

## 2.3 Estado

Preservar seis seções numeradas, baseline compacto, próximo passo atômico, decisão e handoff. Sistemas registra componentes/contratos/gates; editorial registra unidade/versão/fontes/critério/revisor e autorização separada. Resultado não observado permanece pendente. Configuração do harness e conclusão do produto são marcos diferentes.

## Casos controlados

| ID | Entrada | Decisões e lacunas | Verificação |
| :--- | :--- | :--- | :--- |
| SIS | Utilitário local de normalização de títulos e documentação | JavaScript/Node nativo escolhidos no briefing; uma pasta de código, testes locais; AGENTS existente exige preservar cabeçalhos | Runner real de contrato, incluindo entrada inválida |
| LIV | Cena de ficção com protagonista e cronologia definidos | Português brasileiro, terceira pessoa; cenário ficcional; extensão decidida; formato final de publicação pendente | Revisão de continuidade e voz; sem runner |
| ART | Seção de discussão sobre corpus fornecido | Texto de fonte local F01 afirma observação descritiva; proibição de inferir causalidade; norma bibliográfica não decidida | Confronto texto/fonte e limites da inferência; sem runner |
| BLOG | Nota factual sobre o mesmo corpus F01 | Público leigo, extensão definida, atribuição obrigatória; Node escolhido para contar palavras | Contagem real + revisão factual independente, nunca uma substitui a outra |

Os casos são fixtures escritas pelo mantenedor. O teste confere seleções e provas rastreáveis, sem afirmar adoção autônoma. Afirmação factual sem fonte exigida reprova; cena ficcional autorizada é válida. Dados de briefing, arquivos e revisão têm origem explícita. Nada será publicado.

## Conservação incremental

As projeções existentes de `conservacao-refino.json` permanecem. Para cada par revisado, acrescentar `incrementos[]` com `ajuste`, `antesSha256`, `depoisSha256`, `recorte` e `edicoes` ancoradas sobre o resultado da projeção anterior. O teste reconstrói a origem, aplica deltas antigos e cada incremento em ordem, verificando todos os hashes e IDs. Isso preserva a prova do delta contra a distribuição de partida; não recalcula nem apaga os deltas antigos para acomodar o texto novo.

Negativos: base de incremento adulterada, corte/âncora inválida, incremento sem ajuste, fonte/fato/critério ausente, revisão sem evidência, comando inexistente, dois perfis no mesmo escopo e aprovação com pendência. Atualizar registro de conservação só após revisão do diff do par.
