# Contrato de recuperação e referências

Plano aprovado pelo pedido de execução em 2026-12-07. Aplicam-se TB-01–TB-09 e os contratos do plano.

`recuperacao.json` contém versão 1, revisão Git `b58450538bb6b41fdeb55d11f10d98b343f5debb`, os dois tipos, 25 componentes e dois scripts compartilhados. Cada componente contém caminho relativo, origem Git por tipo, destino por tipo, destino no cliente, obrigação de conteúdo e estado da revisão. Destinos futuros são declarados, sem exigir sua existência antes da fase correspondente. Origens devem existir no Git; documentos omitidos, destinos cruzados ou scripts duplicados reprovam.

`referencia-direcionamento/manifesto.json` fixa os 68 arquivos da distribuição anterior por caminho e SHA-256. Os bytes ficam em `referencia-direcionamento/arvore/`, uma única cópia. Leitores históricos conferem o hash antes de devolver conteúdo. Nenhum leitor histórico pode servir como prova da distribuição corrente.

## Correspondência das asserções

| Prova existente | Tratamento | Prova corrente |
| :--- | :--- | :--- |
| Conservação 02 e projeções da rodada anterior | Referência preservada; negativos mantidos | Recuperação por componente, testes 13–15 e revisão registrada |
| Cobertura 06 e blocos por seção 07–11 | Fonte da referência; fixtures continuam no lugar | Inventário, conteúdo e formulários por base, 14–15 |
| Congelamento 12 | Candidato antigo lido da referência; operação pendente | Novo registro e gate 17 |
| Manifesto corrente 06 | Continua lendo arquivos em trabalho | Mesma prova com inventário corrente e hashes revisados |
| Pares, links, scripts e instâncias 03–05 | Continuam correntes, rotas serão migradas na fase 4 | Testes originais e teste 16 |
| Orçamento, rotas e independência 08 | Expectativas antigas mantidas na referência | Repetidas por base em 14–16 |

Hashes e títulos verificam integridade e estrutura. A suficiência exige comparação dos procedimentos e os preenchimentos da fase correspondente; comportamento exige as jornadas da fase 5.
