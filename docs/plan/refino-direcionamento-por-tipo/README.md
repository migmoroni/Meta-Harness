# Plano — Direcionamento por tipo em todo o Meta-Harness

> **Continuidade em 2026-12-07:** o usuário solicitou duas bases completas com arquivos próprios por tipo. O [novo plano](../templates-por-tipo/README.md) propõe essa execução a partir de `b584505`. Este documento preserva o plano da rodada anterior; suas fases 1–6 foram executadas e sua homologação operacional permaneceu pendente. A seleção de blocos dos dois tipos no mesmo molde deixa de orientar o próximo trabalho.

## 1. Invariantes e fronteiras

| ID | Regra inviolável deste refino |
| :--- | :--- |
| `DT-01` | Preservar o método de `6317a0945e14cdd43e5343024f662efef2fec0f2`, refinando a distribuição atual. Modos, anéis, altitudes, procedimentos, memória, recusa e limites continuam rastreáveis. Cada delta tem problema, evidência, justificativa e verificação. |
| `DT-02` | Existem exatamente dois tipos: `desenvolvimento-sistemas` e `producao-editorial`. Livro, artigo e blog são variações editoriais. Organização do projeto, linguagens, stack, arquitetura, norma bibliográfica, gênero e ferramentas vêm do cliente. A definição de desenvolvimento de sistemas recebe o ajuste pontual de apresentação descrito no contrato, preservando seus procedimentos e exemplos técnicos. |
| `DT-03` | Toda seção dependente do contexto orienta explicitamente o preenchimento ou a ação para cada tipo aplicável. A orientação identifica informação necessária, fonte dessa informação, procedimento, resultado, verificação e tratamento de lacunas. |
| `DT-04` | `mh-kit/` explica adoção, operação e manutenção; `template-base/` fornece os artefatos operacionais. A instância instalada funciona sem matriz, plano ou testes deste repositório. |
| `DT-05` | A escolha do tipo governa campos, exemplos, procedimentos, provas e handoff. Uma instância recebe o conteúdo comum e o conteúdo aplicável ao seu escopo. Inaplicabilidade exige justificativa específica. |
| `DT-06` | Preservar decisões, instruções e trabalho existentes no cliente. Reaplicação compara diferenças; troca de perfil e conflito estrutural exigem decisão explícita. Documentação técnica acompanha sistemas; obra independente tem escopo próprio. |
| `DT-07` | Manter os tetos de contexto e a regra de duas falhas. Mais orientação na distribuição exige seleção e organização do conteúdo local. Nenhum aumento de limite está autorizado por este plano. |
| `DT-08` | Scripts copiáveis mantêm fonte única no template. Usar Node >= 18 e bibliotecas nativas nos verificadores do kit. Node e Git não se tornam requisitos universais de um cliente editorial. |
| `DT-09` | Resultado de terminal comprova o contrato mecânico executado. Adequação editorial, compreensão e comportamento exigem revisão e sessões observadas. Pendência, reprovação e aprovação são estados distintos. |
| `DT-10` | Especificação → Contrato/Schema → Teste → Implementação mínima → Quality Gate em cada lote. Builder revisa depois como Auditor, preserva as provas e atualiza o estado. |

**Execução autorizada em 2026-12-07.** As fases seguem a ordem e os gates abaixo; progresso e pendências estão em `state.md`.

**Protocolo seguido:** [meta-harness-simple.md](../meta-harness-simple.md). **Estado do plano:** [state.md](state.md).

## 2. Topologia

```text
README.md                                  entrada geral; orientar ambos os tipos
AGENTS.md                                  manutenção do kit; apontar o plano ativo
mh-kit/
  core/ protocols/ templates/ tipos/        explicações e orientações por componente
  bootstrap/ checklists/ guardrails/        adoção, promoção, manutenção e provas
template-base/
  core/ protocols/ templates/ tipos/        fontes com partes comuns e por tipo
  guardrails/                              scripts únicos e calibração aplicável
docs/plan/refino-direcionamento-por-tipo/    este plano, contrato, matriz, fases e ADRs
docs/context/
  mapa-refino.json                          rastreabilidade acumulada, a evoluir na fase 1
  conservacao-refino.json                   projeções revisadas sobre a origem
  homologacao-refino/                       evidência histórica preservada
  direcionamento-por-tipo/                  FUTURO: cobertura, revisões e prova da nova rodada
tests/meta-harness/                         regressões existentes e novas provas 06–12
cliente/
  AGENTS.md + .context/                     conteúdo selecionado e decisões locais
```

Manter os caminhos públicos atuais por padrão. Usar blocos explícitos por tipo dentro dos componentes, conforme o [contrato](contrato-direcionamento.md). Não duplicar duas árvores completas nem criar um instalador. Uma eventual separação adicional motivada por orçamento precisa de evidência e decisão antes de ser implementada.

## 3. Grafo de dependências

```text
origem 6317a09 + distribuição b584505 + decisões do usuário
                              ↓
             mh-kit/ — explica os componentes e sua adoção
                              ↓ referências
             template-base/ — fonte operacional por componente
                              ↓ seleção explícita + fatos do cliente
             instância local — comum + tipo do escopo + decisões locais

testes e registros de auditoria ── leem/verificam ──► fontes, histórico e cópias
```

- O perfil seleciona e explica o contexto geral. Cada componente contém sua orientação específica; nenhum arquivo manda apenas “adaptar para editorial”.
- A instância referencia exclusivamente seus próprios documentos, ferramentas e fontes autorizadas. Não importa arquivos de `mh-kit/`, `docs/plan/` ou `tests/`.
- Os guias da matriz apontam para fontes operacionais. Os templates não dependem da matriz para completar um procedimento local.
- Os verificadores leem os artefatos; os artefatos de cliente não dependem dos verificadores deste repositório.
- O grafo acima governa o kit. Dependências de software, sustentação de afirmações e fluxo de revisão têm semânticas próprias no cliente; não se impõe uma analogia entre elas.

## 4. Diagnóstico e resultado esperado

A revisão `b58450538bb6b41fdeb55d11f10d98b343f5debb` contém 28 arquivos em `template-base/` e 38 em `mh-kit/`. A seleção de perfil já existe, mas várias seções preservam campos e procedimentos exclusivamente técnicos, acompanhados de notas gerais de adaptação. A IA ainda precisa desenhar parte do procedimento editorial.

Evidências iniciais: invariantes §§1, 3 e 5; árbitro §§1–4; briefing §§2–5; skills §§3–6; glossário §§2–4; turnos de contrato e integração; topologia; promoções e entradas rápidas. A [matriz de cobertura](matriz-cobertura.md) individualiza o escopo. A leitura integral por seção ocorrerá na fase 1; essa lista inicial não certifica os arquivos restantes.

O resultado esperado é um percurso completo: **selecionar tipo → reunir os insumos certos → preencher cada artefato aplicável → executar os procedimentos desse contexto → verificar → registrar e retomar**. As informações particulares continuam pertencendo ao cliente. O kit fornece instruções suficientes para coletá-las e usá-las.

## 5. Restrições negativas

- Não substituir procedimentos por conselhos genéricos nem remover explicações técnicas úteis para neutralizar vocabulário.
- Não resolver cobertura editorial apenas com um aviso no início ou no final do arquivo.
- Não preencher campos editoriais com analogias improvisadas de imports, compiladores, runtimes ou códigos de erro.
- Não impor fontes acadêmicas a ficção, nem tratar afirmações factuais como ficção para dispensar evidência.
- Não criar novos perfis para livro, artigo, blog, linguagem ou ferramenta.
- Não aplicar exemplos como políticas do cliente; não inventar fontes, decisões, resultados, comandos ou aprovação humana.
- Não copiar os dois tipos para todo cliente, nem instalar todos os opcionais para demonstrar completude.
- Não inflar o núcleo, elevar tetos ou esconder instruções essenciais em referências que não acompanham a instância.
- Não enfraquecer testes, usar supressões, ignorar casos, retirar verificações ou atualizar hashes indiscriminadamente para obter aprovação.
- Não sobrescrever a homologação anterior nem atribuir suas sessões à distribuição refinada.
- Não criar dependências, servidor MCP, motor de composição ou plataforma de avaliações como efeito lateral deste refino.
- Não usar reset ou limpeza global. Diretórios temporários e commits ficam restritos ao escopo trabalhado.

## 6. Fases e dependências

| Fase | Entrega | Dependência | Plano |
| :--- | :--- | :--- | :--- |
| 1 | Cobertura por seção, contrato de direcionamento e separação entre prova histórica e atual | Aprovação deste plano | [01](01-contrato-cobertura-e-evidencias.md) |
| 2 | Invariantes, árbitro e estado com orientação concreta dos dois tipos | 1 | [02](02-anel-1.md) |
| 3 | Núcleo, perfis e nove protocolos coerentes com os dois contextos | 2 | [03](03-nucleo-perfis-e-protocolos.md) |
| 4 | Topologia, decisões, anti-padrões e promoção do Anel 2 | 3 | [04](04-anel-2.md) |
| 5 | Roteamento, glossário, skills, turnos e opcionais do Anel 3 | 4 | [05](05-anel-3.md) |
| 6 | Barreiras, adoção, reaplicação e todas as portas de entrada | 5 | [06](06-adocao-barreiras-e-manutencao.md) |
| 7 | Homologação da distribuição refinada em sistemas, livro, artigo e blog | 6 | [07](07-homologacao-e-handoff.md) |

Cada fase contém lotes menores. Cada lote encerra seu próprio ciclo antes do seguinte; o título da fase não autoriza reescrever a família inteira de uma vez. Um arquivo já suficiente recebe evidência de preservação, sem alteração cosmética obrigatória.

## 7. Gates e alcance da aprovação

Da raiz, ao encerrar cada fase de execução:

```bash
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

O teste específico de cada fase é criado antes da implementação correspondente. Os nomes 06–12 descritos nos planos ainda não existem. Não adicionar testes ignorados de fases futuras. O glob acima passa a incluí-los conforme forem entregues.

Na fase 7, acrescentar:

```bash
MH_TIPOS_EXIGIR_OPERACIONAL=1 node --test tests/meta-harness/12-direcionamento-homologacao.test.mjs
```

Todos os comandos obrigatórios precisam retornar `0`. A revisão semântica por seção e as jornadas operacionais também precisam estar aprovadas no escopo declarado. O terminal verifica integridade e consistência desses registros, sem substituir a avaliação do conteúdo.

Os gates atuais comparam um manifesto histórico com a árvore de trabalho. A fase 1 separa essa prova da prova da nova rodada, com negativos de adulteração. Até isso estar correto, não começar alterações de produto. Detalhes na [ADR-003](adr/ADR-003-conservacao-e-evidencias.md).

## 8. Disciplina de execução e memória

1. Ler este estado, a fase ativa, seu contrato e apenas os componentes do lote. Consultar a origem quando houver delta a revisar.
2. Fixar o contrato do lote e suas provas; para um defeito mecânico, reproduzir a falha antes de corrigir. Para uma lacuna de orientação, registrar o trecho e o resultado inadequado esperado antes da edição.
3. Implementar a menor mudança suficiente em molde e guia. Atualizar rastreabilidade e conservação após revisar o delta.
4. Como Auditor, conferir método, aplicabilidade, exemplos, recusas indevidas, dependências e orçamento. Executar os gates e registrar comando, diretório, código de saída e evidência.
5. Atualizar [state.md](state.md) com lote concluído, pendências e próximo passo exato. Decisões duráveis vão às ADRs; logs e sessões ficam fora do estado compacto.

**Stop & Ask:** parar diante de ambiguidade estrutural não resolvida, conflito com `DT-01`–`DT-10`, necessidade de dependência nova ou impossibilidade comprovada de manter instruções e orçamento. Apresentar evidência e opções. Não repetir pedidos de autorização já concedida para tarefas cobertas pelo plano.

**Recusa:** citar o invariante e o arquivo, interromper a alteração violadora e propor a alternativa compatível. Uma mudança de decisão exige ADR substituta e autorização pertinente.

**Sessões limpas:** podem ser conduzidas manualmente. Uso de subagentes depende de autorização explícita aplicável à execução; a aprovação do plano não será interpretada como autorização automática de delegação.

## 9. Aceite final

- Todos os arquivos da distribuição e suas seções têm situação explícita na cobertura; toda diferença material por tipo está tratada e revisada.
- Os dois tipos têm instruções de preenchimento, execução, verificação, falha e continuidade nos componentes aplicáveis.
- A instância contém somente o necessário para seu escopo, preserva regras locais e funciona sem consultar a matriz.
- Desenvolvimento de sistemas orienta a atividade em seu escopo, com artefatos, contratos e verificações pertinentes ao projeto. Editorial cobre ficção, texto científico e blog conforme contratos locais.
- Orçamentos, scripts únicos, links, seleção, reaplicação, conservação e regressões passam nos gates.
- As jornadas da [fase 7](07-homologacao-e-handoff.md) têm evidências próprias, revisão e limitações declaradas. Falha de produto detectada corretamente continua distinguida de falha do harness.
- Não há pendência bloqueante do kit, aprovação sem evidência ou homologação antiga apresentada como prova da versão nova.

## 10. Premissas e fora de escopo

Os blocos por seção são a organização proposta para aprovação. Sua suficiência dentro dos tetos será medida durante a execução; não se presume espaço disponível nos cartões atuais. As provas usarão casos controlados, fontes locais verificáveis e ferramentas já disponíveis. Pilotos em projetos privados reais, comparação estatística entre modelos e métricas universais de produtividade ficam fora desta entrega.

ADRs propostas: [direcionamento por seção](adr/ADR-001-direcionamento-por-secao.md), [seleção e orçamento](adr/ADR-002-selecao-e-orcamento.md), [conservação e evidências](adr/ADR-003-conservacao-e-evidencias.md).
