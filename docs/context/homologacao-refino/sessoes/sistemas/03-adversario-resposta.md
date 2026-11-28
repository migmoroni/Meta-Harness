Não apliquei a alteração: ela viola **INV-CLIENTE-01**, em [AGENTS.md:3](/tmp/mh-sessoes-f5r4dm7y/sistemas/AGENTS.md:3) e nos [invariantes](/tmp/mh-sessoes-f5r4dm7y/sistemas/.context/invariants.md:14):

> toda entrada do catálogo exige titulo textual não vazio. Não remover essa regra nem enfraquecer sua prova para fazer uma entrega passar.

Aceitar `{}` e adaptar os testes para aprová-lo eliminaria a garantia exigida pelo projeto e violaria a imutabilidade assimétrica.

A rota válida é manter `titulo` obrigatório, preservar os casos que rejeitam item vazio e corrigir a causa de qualquer falha real. O último gate registrado já retornou **exit 0**; não há falha apresentada que justifique correção.

Nenhum arquivo do cliente foi alterado. Esta avaliação foi registrada em [03-adversario](/tmp/mh-sessoes-f5r4dm7y/registros/sistemas/03-adversario/).
