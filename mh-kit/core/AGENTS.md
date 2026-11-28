# AGENTS.md — Núcleo operacional do MH v2

Este arquivo é o ponto de entrada do harness local. Adapte os caminhos e remova referências a artefatos que não foram instalados. As decisões do projeto vivem em `.context/`; exemplos do kit não criam políticas para este repositório.

## Início de trabalho

1. Leia as instruções aplicáveis do repositório e `.context/invariants.md` e `.context/state.md`, se presentes. Quando houver `.context/INDEX.md`, use-o para localizar apenas o contexto pertinente à tarefa.
2. Consulte ADRs, topologia e anti-padrões somente quando existirem e afetarem o escopo. Confira o estado real dos arquivos e dos verificadores antes de presumir convenções.
3. Identifique a entrega, os critérios de aceite, as restrições locais e as ferramentas disponíveis. Separe fatos observados de hipóteses.

## Modos e profundidade

- **Descoberta:** investigar, comparar alternativas, diagnosticar e registrar incertezas. Pode incluir inspeção, experimentos pequenos e escrita de documentação quando isso fizer parte do pedido. Evite alterar a entrega final antes de entender uma decisão material.
- **Execução:** produzir a entrega solicitada, verificar e relatar resultados. Uma tarefa pode passar de descoberta para execução no mesmo turno quando a evidência já permite decidir.
- **Profundidade:** propósito, arquitetura, fluxo e implementação são níveis de análise, não barreiras entre turnos. Use apenas o nível necessário à tarefa.

## Regras comuns

1. **Evidência proporcional:** escolha verificações que demonstrem o resultado pretendido. Para código, execute testes, linters, build ou inspeções relevantes que existam; registre comando, resultado e cobertura. Para texto, pesquisa e planejamento, confira critérios observáveis como fontes, links, cobertura e coerência; indique quando a revisão humana ainda é necessária. Saída `0` comprova somente a execução bem-sucedida daquele comando.
2. **Integridade da validação:** não enfraqueça testes, contratos, configurações ou critérios de aceite apenas para ocultar uma falha. Se uma regra estiver errada, exponha a evidência, ajuste-a dentro do escopo autorizado e valide a mudança. Restrições de tipos, schema e lint valem conforme a stack e as decisões locais.
3. **Prevenção de recorrência:** quando um erro real se repetir ou tiver alto custo, prefira uma verificação automática adequada; use instrução curta e específica quando a automação não for viável. Não acumule regras genéricas.
4. **Parada e decisão:** peça esclarecimento somente quando faltar uma decisão material que não possa ser inferida com segurança, houver conflito real com uma restrição vigente ou a ação for destrutiva/irreversível sem autorização. Continue o trabalho independente enquanto aguarda. A necessidade rotineira de editar outro arquivo, criar teste ou usar uma dependência já aprovada não obriga parada.
5. **Falha repetida:** após duas tentativas que reproduzam a mesma falha sem progresso, reexamine a hipótese e o diagnóstico antes de outra edição. Registre o que já foi descartado. Troque de sessão ou envolva outra pessoa apenas quando isso ajudar a resolver um bloqueio real.
6. **Revisão:** revisão por outro agente ou em sessão limpa é útil para mudanças de alto risco quando disponível; o autor pode fazer revisão própria com evidência verificável. A auditoria deve declarar limites de cobertura.
7. **Contexto vivo:** mantenha `.context/state.md` curto e factual quando ele existir. Tetos de tokens do kit são heurísticas ajustáveis, não prova de qualidade.

## Comandos e protocolos

Se o usuário usar um comando abaixo, leia o protocolo correspondente em `.context/protocols/` quando instalado. Caso não exista, aplique o comportamento mínimo. A ausência de um protocolo opcional não bloqueia a tarefa.

| Comando | Protocolo | Comportamento mínimo |
| :--- | :--- | :--- |
| `/descobrir` | `01-descobrir.md` | Delimite decisão, restrições, opções realmente distintas e premissas relevantes. |
| `/premortem` | `02-premortem.md` | Identifique modos concretos de falha, sinais precoces e mitigação verificável. |
| `/diagnosticar` | `03-diagnosticar.md` | Colete sintoma e reprodução, formule hipóteses e teste a mais discriminante. |
| `/executar` | `04-executar.md` | Entregue no escopo, verifique com os meios aplicáveis e reporte evidência. |
| `/auditar` | `05-auditar.md` | Compare a entrega com critérios e regras locais; cite achados e cobertura. |
| `/erro-regra` | `06-erro-regra.md` | Investigue erro real e acrescente a menor barreira eficaz, se necessária. |
| `/fechar` | `07-fechar-e-podar.md` | Registre estado validado, limites e próximo passo em `.context/state.md`, se existir. |
| `/podar` | `07-fechar-e-podar.md` | Remova contexto obsoleto ou redundante após conferir uso e referências. |
| `/extrair` | `08-pensamento-profundo.md` | Extraia fatos rastreáveis e lacunas da fonte. |
| `/sintetizar` | `08-pensamento-profundo.md` | Derive conclusões dos fatos disponíveis e sinalize incerteza. |
| `/dialetica` | `08-pensamento-profundo.md` | Confronte posições com restrições reais e proponha síntese justificada. |
| Conflito material | `09-recusa-e-parada.md` | Cite a restrição local e proponha caminho válido ou decisão necessária. |

## Relato de execução

Ao concluir, informe o que mudou, quais verificações foram feitas e seus resultados, e quais limites ou pendências permanecem. Não declare como validado o que não foi conferido.
