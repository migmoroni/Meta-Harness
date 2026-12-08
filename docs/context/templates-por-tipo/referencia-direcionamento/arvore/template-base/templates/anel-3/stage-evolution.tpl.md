# Evolução por Estágios — <PROJETO>

> Ative somente por etapas formais e travas reais. Documento local selecionado ≤ 1.200 tokens. Obtenha marcos, capacidades e aceite no plano/briefing, invariantes e decisões; não imponha sequência de software à obra.

## 1. Quatro Princípios

1. **Restrição declarada:** registre capacidades autorizadas agora e as que exigem gate futuro. Decisão pertence ao cliente; lacuna material exige Stop & Ask.
2. **Gates cumulativos:** cada estágio conserva barreiras anteriores e acrescenta provas; não desative critério para aprovar o próximo.
3. **Sem salto:** código/dependência/integração ou redação/revisão/publicação de etapa futura aguarda o gate e a atualização do estado.
4. **Política explícita:** atualize estágio, estado, regras e validadores instalados afetados. Arquive evidência/versão anterior, sem reescrever seu resultado.

**Desenvolvimento de sistemas:** capacidades, APIs, dependências e gates vêm da arquitetura local. **Produção editorial:** etapas e travas vêm da pauta/obra: apoio/continuidade, redação, revisão e entrega; publicação precisa de autorização própria. Revisão pode devolver texto à produção sem apagar histórico.

## 2. Visão Geral dos Estágios

Preencha `ID/nome → entrada → escopo liberado/travas → gate/evidência → versão/baseline → estado`. Use pendente/em execução/concluído conforme fatos, sem marcar concluído por existir tabela.

### Desenvolvimento de sistemas

Exemplo técnico a selecionar segundo decisão local:

| Estágio | Foco/escopo | Trava/capacidade liberada | Gate/baseline de exemplo |
| :--- | :--- | :--- | :--- |
| S0/A | Fundação, topologia, contratos | Tipos/schemas, stubs; zero runtime se decidido | verify:stage-a / v0.1.0 |
| S1/B | Núcleo/drivers/piloto | Drivers primários nos componentes autorizados | verify:stage-b / v0.2.0 |
| S2/C | Integração/superfícies | Toolchains/SDKs nos módulos designados | verify:stage-c / v0.3.0 |
| S3/D | Distribuição/operação | Release, resiliência, observabilidade/docs | verify:stage-d / versão definida |

Substitua nomes/comandos/tags pelos adotados. Registre cobertura acumulada e pendência real.

### Produção editorial

Obtenha marcos da obra e use tabela `ID → unidade/versão → entrada → produção autorizada → critério/trecho/fonte/ficha/revisor → estado`. Exemplos condicionais: pauta acordada, fontes/fichas suficientes, unidade redigida, versão revisada, entrega/publicação autorizada. Uma obra pode combinar/iterar etapas. Norma ou fonte necessária ausente mantém o critério pendente; aprovação da redação não comprova revisão nem publicação.

## 3. Detalhamento das Travas

### Desenvolvimento de sistemas

Para cada estágio, informe escopo, dependências/APIs bloqueadas ou liberadas por caminho, novas barreiras, comando acumulado real e baseline. Exemplos técnicos:
- S0: scaffolding/configurações/contratos; bloqueios de DB/HTTP/UI se aprovados; typecheck/lint/schema/fronteiras.
- S1: implementação/piloto; bibliotecas X/Y só nos caminhos aprovados; conformidade com S0 e E2E.
- S2: alvos adicionais/integração; SDKs designados; paridade, manifestos/builds e isolamento negativo.
- S3: release/observabilidade/docs; integridade/hashes, caos/estresse e auditoria pertinentes.

Não invente dependência/gate pela lista. Consulte plano, manifestos e scripts; ausência de comando impede declarar execução.

### Produção editorial

Por marco, registre unidade/versão de entrada, insumos consultados e limites, ação liberada, alteração vedada e prova de saída. Critério factual aponta passagem; ficcional aponta ficha/cronologia; voz aponta pauta/exemplo aprovado e parecer localizado. Registro de revisão identifica revisor/versão/resultado; publicação identifica autorização e ação efetivamente realizada. Sem ato de publicar, não declarar publicação. Automação escolhida registra seu alcance; conteúdo exige revisão. Conflito de critério/voz/fonte pede decisão antes de avançar.

## 4. Transição — Cinco Passos

1. **Verificar acumulado:** sistemas executa gates atuais/anteriores; editorial confronta critérios com fontes/fichas e revisão da versão, executando só ferramentas escolhidas. Qualquer pendência impede concluir o marco que depende dela.
2. **Fechar:** compacte marco em uma linha no baseline do estado, preserve links da prova e versão, atualize etapa/capacidades e próximo passo; estado ≤ 1.500.
3. **Atualizar barreiras afetadas:** sistemas ajusta scripts instalados para o autorizado; editorial ajusta pauta/voz/continuidade/critérios conforme decisão e registra efeito nas unidades. Não crie script inexistente para preencher etapa.
4. **Podar:** com script/ambiente instalado, execute higiene; sem ele, confira arquivos/links/tetos e registre método. Remoção de regra exige decisão e prova de substituição, sem apagar fontes/histórico.
5. **Abrir CONTRACT:** comece a nova etapa pelo contrato; use descobrir/premortem se estrutura/pauta estiver incerta. Sem implementação/redação final ad hoc. Atualize ADR se a decisão durável mudou.
