# Templates de Turno — <PROJETO>

> Uma entrega verificável por turno. Documento selecionado ≤ 1.200 tokens. Preencha coordenadas por árvore, INDEX, estado, perfil e contrato/pauta; dúvida estrutural exige decisão antes de editar.

## 1. TASK-HEADER Obrigatório

Se o pedido omitir coordenadas, resolva pelo contexto local e apresente antes da edição. Liste somente Skills instaladas pertinentes.

```yaml
# TASK-HEADER
 tipo_turno: CONTRACT | IMPL | INTEGRATION | FIX
 altitude: N2 | N3 | N4
 camada_alvo: <componente ou unidade/versão e caminhos reais>
 alvo_execucao: <ambiente do sistema ou entrega editorial acordada>
 skills_carregadas: [<caminhos instalados>]
 quality_gate: <comando real ou critérios/evidências/revisão da versão>
```

**Desenvolvimento de sistemas:** alvo e permissões vêm da topologia; ambiente/estágio são os aprovados. **Produção editorial:** unidade, versão e escopo vêm da pauta/texto; critérios, voz e fontes/fichas vêm das decisões. Não atribua runtime à redação.

Consistência: CONTRACT em N2 encerra sem produção final; IMPL/FIX em N3–N4 preservam contrato/prova. Alvo respeita topologia e estágio quando instalados. Arquivos externos ao escopo e seus testes/provas diretos exigem autorização antes de expandir.

## 2. Quatro Ordens de Serviço

Preencha os campos do template escolhido e mantenha as regras comuns. Na saída, identifique arquivos, versão, prova real, cobertura, pendências e próximo passo; não registre aceite ainda não obtido.

### Template 1 — CONTRACT

**Cabeçalho:** `<nome/objetivo; alvo; N2; Skills/referências instaladas>`.

| Campo | Desenvolvimento de sistemas | Produção editorial |
| :--- | :--- | :--- |
| Escopo do contrato | Operações, parâmetros/retornos, schema de fronteira, erros canônicos; paridade entre linguagens se aplicável | Propósito/leitor, unidade/versão, pauta/estrutura, extensão, voz, fontes/ficha e critérios |
| Restrições | Contratos/ADRs reais; exemplo para contrato puro: zero I/O/runtime/framework e sem any | Limite de alteração, atribuição/continuidade, revisão e autorização de entrega |
| Prova/gate | Typecheck/lint/testes de schema/tipo adotados | Exemplo conforme/violador com trecho/fonte/ficha; conferência de critérios e decisão |

Localize entradas e aprovações; contrato incerto exige esclarecimento. Encerre no contrato validado, antes da implementação/redação final.

### Template 2 — IMPL

**Cabeçalho:** `<unidade/componente; contrato imutável e provas; N3–N4; Skills/referências>`.

| Campo | Desenvolvimento de sistemas | Produção editorial |
| :--- | :--- | :--- |
| Comportamento mínimo | Requisitos do componente, borda/erro canônico e propagação | O que a unidade comunica, progressão/voz/apoio e continuidade |
| Fora de escopo | Componentes/refatorações não autorizados | Outras unidades, reestruturação ou mudança de pauta/voz |
| Prova prévia | Teste válido/inválido antes do código | Exemplo e critério antes da redação, sem teste de software fictício |
| Aceite | Gate do componente/consumidores e global, diretório/saída/cobertura | Critério/trecho/fonte/ficha, revisor/versão/resultado e automação escolhida/alcance |

Produza só o necessário; não afrouxe contrato, tipo/lint/teste, pauta ou critério para passar. Revisão ausente fica pendente.

### Template 3 — INTEGRATION

**Cabeçalho:** `<fluxo/unidades; contratos consumidos; N3–N4; Skills/referências>`.

- **Desenvolvimento de sistemas:** conecte módulos já testados por fachadas/portas permitidas. Registre entrada → processamento → saída, INV/TOPO, consumidores; prove integração/E2E, fronteiras e gate global. Exemplos: UI, wiring de adaptadores, build/empacotamento.
- **Produção editorial:** conecte unidades previamente revistas; declare sequência/argumento, transições, termos, referências e continuidade a preservar. Confronte unidades com pauta, fonte/ficha e critério; registre versão integrada, trechos, revisor e resultado. Mudança que invalida revisão anterior exige nova conferência pertinente.

Entrega crítica exige auditoria adversa prevista no contrato. Publicação editorial tem autorização separada.

### Template 4 — FIX

**Cabeçalho:** `<incidente; arquivos isolados; N3 diagnóstico → N4 correção; diagnosticar e erro-regra pertinentes>`.

- **Desenvolvimento de sistemas:** comando/passos de reprodução, log bruto, causa comprovada após falsificação; teste de regressão falha antes e passa depois; correção mínima e árbitro global.
- **Produção editorial:** unidade/versão, critério violado, trecho e fonte/ficha; três hipóteses e confronto discriminador via diagnosticar; causa comprovada antes de corrigir. Prove correção no critério e efeitos em continuidade/referências, com revisão da nova versão.

Sem editar antes de isolar causa. Ao passar, avaliar erro-regra; duas falhas no mesmo erro/critério exigem parar e handoff para sessão limpa. Preferência sem critério exige esclarecimento.

## 3. Granularidade e Memória

Um turno = um entregável. Fatie contrato → produção → integração quando necessário. Mais de 5–8 arquivos ou mais de duas camadas/unidades de escopo: peça decisão de fatiamento antes de editar. Zero carona; registre melhoria externa como pendência. Após aceite/pendência real, mantenha estado e referências para retomada sem reconstruir a conversa.
