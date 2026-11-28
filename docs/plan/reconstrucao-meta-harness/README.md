# Plano de refino do MH v2 a partir da base original

**Estado:** planejamento revisado conforme a orientação aceita pelo usuário: partir da versão original e refiná-la. A execução das fases ainda não foi iniciada. O caminho desta pasta é mantido para preservar referências.

**Objetivo:** usar o commit `6317a0945e14cdd43e5343024f662efef2fec0f2` como base do método, preservar suas explicações e procedimentos e corrigir somente inadequações demonstradas. Organizar a matriz explicativa e o template operacional, com os dois contextos definidos pelo usuário. O [refino anterior](../refino-meta-harness.md) é histórico; suas alterações podem fornecer correções úteis, mediante comparação, mas os moldes reduzidos não são a base desta execução.

**Fontes:** o commit original, as decisões do usuário e as evidências do repositório. As [teses](../../context/teses-meta-harness.md), o [contrato anterior](../../context/contrato-portabilidade.md) e a [homologação anterior](../../context/homologacao-portabilidade.md) são subsídios históricos, sujeitos à orientação atual. O commit `476a6254bee6858b363a2956b22b9330dd43645e` contém a correção de `MANUAL.md` para `README.md`, que será preservada. O commit `ffdb287` contém o refino anterior; qualquer reaproveitamento dele exige justificativa e prova.

## 1. Invariantes e fronteiras

1. **Preservar por padrão; justificar cada alteração ou remoção.** Anéis, modos, protocolos, contratos, limites, calibração e manutenção existentes permanecem, salvo problema demonstrado e registrado. Reduzir texto ou trocar a autoria não é objetivo.
2. **A matriz explica o método; a instância registra o projeto.** `mh-kit/` ensina finalidade, uso, verificação e manutenção. Arquitetura, fontes, ferramentas e critérios locais vêm do cliente. Exemplo identificado como exemplo pode permanecer; configuração ativa requer aplicabilidade comprovada.
3. **O template mantém instruções suficientes para operar.** `template-base/` preserva os procedimentos do original e acrescenta apenas os ajustes necessários. O agente local consegue descobrir, executar, auditar e fazer handoff sem consultar a matriz. A cópia não depende dos arquivos deste repositório.
4. **Há exatamente dois tipos.** Desenvolvimento de sistemas em monorepo poliglota e produção editorial. Não se prescrevem linguagens, stacks ou ferramentas; livros, artigos e blogs são entregas do mesmo contexto editorial.
5. **Organização não autoriza perda de conteúdo.** Cada componente copiável tem guia correspondente e destino rastreável. Separação ou mudança de caminho preserva os conceitos e procedimentos; exclusões exigem justificativa específica.
6. **Reaproveitar antes de criar.** Bootstrap, calibração em sessão limpa, higiene, handoff e verificadores já existentes são o ponto de partida. Não criar um instalador, motor de composição ou plataforma de avaliações sem necessidade demonstrada e decisão explícita.
7. **A prova tem alcance declarado.** Um gate de terminal verifica seu contrato mecânico. Clareza e comportamento são avaliados por revisão e aplicação; a calibração original em sessão limpa será adaptada aos dois contextos. Não atribuir qualidade semântica a uma busca de palavras.
8. **Preservar trabalho e histórico.** Não executar reset global nem apagar alterações do usuário. A recuperação é limitada aos caminhos inventariados e reconciliada com o estado de trabalho. A correção do README e os documentos históricos permanecem.
9. **O protocolo de governança rege cada mudança.** Especificação → Contrato/Schema → Teste → Implementação Mínima → Quality Gate. Contratos editoriais usam critérios, fontes e revisão pertinentes à obra; não recebem contratos técnicos fictícios.

## 2. Topologia proposta

```text
AGENTS.md                              orientação para quem mantém o kit
docs/context/
  mapa-refino.json                     origem, destinos e alterações justificadas
  homologacao-refino/                  evidências produzidas na execução
docs/plan/reconstrucao-meta-harness/   este plano, state.md e ADRs
mh-kit/                                matriz explicativa, derivada do original
  README.md
  core/ bootstrap/ protocols/ templates/ checklists/ guardrails/
  tipos/                               guias dos dois contextos
template-base/                         material operacional derivado do original
  core/ protocols/ templates/ guardrails/
  tipos/                               desenvolvimento-sistemas.md, producao-editorial.md
tests/meta-harness/                    regressões das mudanças efetivamente feitas
projeto cliente                        instância externa, com fatos e decisões locais
```

Esta é a topologia final; cada fase valida somente os caminhos entregues até ela. A fase 2 recupera a árvore original antes da separação. Os perfis e sua integração aparecem na fase 4, depois de existir a base copiável.

O `AGENTS.md` original fornece o conteúdo operacional de `template-base/core/AGENTS.md`; seu guia será `mh-kit/core/guia-AGENTS.md`. O `AGENTS.md` da raiz orienta a manutenção do kit. Scripts instaláveis terão fonte única em `template-base/guardrails/`, com explicação na matriz. Os mecanismos opcionais existentes conservam suas condições de uso; uma nova pasta de capacidades ou de presets só será criada se um ajuste inventariado precisar dela. Não duplicar árvores inteiras por tipo.

## 3. Grafo unidirecional de dependências

```text
original 6317a09 + decisões do usuário + ajustes comprovados
                         ↓
               mh-kit/ (explica e orienta)
                         ↓
          template-base/ (instrui a operação local)
                         ↓ + fatos e decisões do cliente
                 harness do projeto cliente

tests/meta-harness/ + verificadores ── leitura/execução ──► bases e cópias temporárias
```

- Guias referenciam os moldes; moldes e cópias do cliente não importam guias, testes ou documentos do plano.
- Testes podem ler a origem Git, o mapa de refino e as duas bases. Arquivos de produção não dependem dos testes.
- Núcleo comum e um perfil por entrega/escopo orientam o trabalho. Componentes opcionais dependem dos gatilhos existentes, refinados somente quando necessário. Conflitos exigem decisão explícita.
- Documentação integrante de um sistema segue seu contexto. Entregas editoriais independentes podem registrar outro escopo, sem um terceiro tipo nem composição automática dos dois.
- Este grafo governa o kit. Fronteiras de código ou de produção editorial do cliente são definidas a partir de suas evidências.

## 4. Contrato de preservação e alteração

O mapa da fase 1 liga cada arquivo original a seus destinos e registra cada ajuste: **origem → problema comprovado → mudança mínima → justificativa → verificação**. É um registro de auditoria, não um motor de instalação. Um componente pode permanecer intacto; não é necessário encontrar algo para alterar em todas as famílias de arquivos.

Ao organizar guias e moldes, preservar as respostas existentes sobre finalidade, gatilho, entradas, procedimento, saída, verificação e manutenção. Acrescentar somente o que faltar para o uso nos dois contextos. Uma mudança textual precisa de revisão comparativa; uma regressão mecânica recebe teste que a reproduza. Nenhum teste atribui compreensão ao agente apenas por encontrar títulos ou palavras.

## 5. Restrições negativas desta execução

- Não reconstruir todas as famílias de arquivos por obrigação do plano nem adotar os moldes reduzidos como base.
- Não remover explicações, exemplos úteis, limites ou técnicas do método apenas para neutralizar vocabulário ou reduzir linhas.
- Não tratar exemplo identificado como política obrigatória; também não instalar configuração específica ativa sem verificar sua aplicabilidade.
- Não alterar automaticamente tetos de contexto, formatos dos protocolos ou regras de parada. Qualquer inadequação exige caso concreto e ajuste registrado.
- Não prescrever linguagem, stack, banco ou ferramenta editorial; não criar tipos além dos dois aprovados.
- Não proibir um gate compartilhado no monorepo ou compilação de uma obra quando o cliente os tiver escolhido. O defeito é a imposição sem fundamento local.
- Não duplicar implementações de scripts, criar dependências reversas ou sobrescrever instruções locais silenciosamente.
- Não inventar ferramentas, comandos executados ou resultados; não usar `any`, casts inseguros, supressões, testes ignorados ou critérios enfraquecidos para obter aprovação.
- Não usar `git reset --hard`, limpeza global de arquivos ou substituição integral do repositório para restaurar o kit. Testes trabalham em diretórios temporários próprios.

## 6. Fases e ordem

| Fase | Entrega e fronteira | Plano |
| :--- | :--- | :--- |
| 1 | Inventário dos ajustes e contrato de preservação; kit ainda intocado | [01](01-contrato-e-inventario.md) |
| 2 | Recuperação delimitada da base original e correções já confirmadas | [02](02-recuperacao-da-base.md) |
| 3 | Organização de matriz e template, conservando o método | [03](03-organizacao-das-bases.md) |
| 4 | Ajustes locais, dois perfis e integração com o bootstrap | [04](04-refinos-e-tipos.md) |
| 5 | Homologação mecânica e operacional, conservação e handoff | [05](05-homologacao.md) |

As fases 3 e 4 contêm subetapas com contratos e gates próprios. Cada componente ou ajuste percorre o ciclo completo antes do seguinte; a fase não autoriza um lote de reescritas. Itens já corretos são preservados e passam por regressão, sem fabricar uma falha inicial.

Os testes citados nas fases são **entregas futuras**, ainda não existentes nem executadas. Reutilizar os verificadores originais e acrescentar testes com Node nativo somente para lacunas demonstradas. Node é ferramenta do kit, não requisito universal do cliente. Comandos partem da raiz; os verificadores que usam o diretório atual são executados em `mh-kit/`, conforme indicado. Não adicionar bibliotecas.

## 7. Disciplina de turno, auditoria e handoff

Em cada subetapa, carregar o contrato, o trecho original, o ajuste inventariado, os arquivos alvo e seus testes. Validar o contrato antes de implementar; para defeitos, observar a falha de reprodução antes da correção. Depois de atuar como **Builder**, auditar o diff contra o original e as restrições negativas como **Auditor**, executar o gate e atualizar [state.md](state.md). Erros são corrigidos na causa; o contrato não é relaxado para passar.

Parar e perguntar diante de ambiguidade estrutural, conflito de requisitos ou biblioteca nova não resolvidos pelas decisões aceitas. Instrução incompatível com um invariante recebe recusa fundamentada e alternativa válida. A concordância com a direção deste refino autoriza revisar o planejamento; a execução do kit continua aguardando solicitação. Quando autorizada, segue pelos gates sem confirmações rotineiras repetidas.

As ADRs registram [duas bases](adr/ADR-001-duas-bases.md), [alcance das provas](adr/ADR-002-prova-e-cobertura.md), [dois contextos](adr/ADR-003-composicao-por-tipo.md) e [preservação da base original](adr/ADR-004-base-original-e-refino.md). Ao fechar uma fase, compactar o estado, manter decisões ativas e remover instruções superadas sem apagar a evidência histórica.

## 8. Aceite final

O trabalho termina quando o método original foi preservado com destinos rastreáveis; cada alteração ou remoção tem fundamento; as duas bases estão organizadas; os dois perfis orientam sua operação sem impor ferramentas; os gates mecânicos passam; a calibração em sessões limpas nos dois contextos foi realizada e revisada; e o estado registra resultados e limites. Sem a evidência operacional, a homologação permanece pendente, mesmo com testes mecânicos aprovados. Não se afirma eficácia universal a partir desses casos.
