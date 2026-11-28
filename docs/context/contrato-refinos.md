# Contratos dos refinos localizados

## 4.1 — Seleção das regras mecânicas

Preservar motor e quatro autodiagnósticos do auditor de fronteiras. O bloco original de domínio/headless passa a ser configuração exclusiva dos autodiagnósticos. O bloco `CONFIG` do cliente começa sem política: `policyDecision` vazio, listas vazias e evasão desativada. Adoção preenche esse bloco com referência a decisão local e regras aplicáveis; não há biblioteca, instalador nem interpretador de arquitetura novo.

Execução normal sem decisão ou sem regra ativa retorna 1, declarando cobertura não configurada. Execução com configuração válida avalia somente regras selecionadas; violação retorna 1, controle válido retorna 0. `--self-test` continua executando a configuração didática, não certifica um projeto. Declarar cobertura heurística de importações TS/JS, Rust e manifestos suportados; outras sintaxes exigem verificadores locais. Os tetos de contexto não mudam.

Regressões: CLI real copiada para diretório temporário; sem política, política vazia, regra local violada, controle válido e código que seria proibido pelo exemplo headless mas não pela regra local. Limpeza remove apenas a cópia temporária criada pelo teste. Na calibração textual, substituir a receita de descarte global pelo mesmo procedimento; manter os seis cenários e controles como exemplos selecionáveis.

## 4.2 — Perfil de sistemas

O perfil local tem até 1200 tokens e é instalado em `.context/guides/desenvolvimento-sistemas.md`. Contém seleção por entrega, entradas, mapa de componentes, contratos entre partes, análise de impacto, ordem de implementação, gates declarados, falha e handoff. Pode usar gate raiz compartilhado ou gates por componente. Frontend, serviços, persistência, integrações e documentação entram somente quando existentes. Nenhuma linguagem ou ferramenta é prescrita.

O teste materializa invariantes e estado a partir dos moldes reais, conservando suas seções e preenchendo fatos de um cenário controlado. Copia núcleo, cartões e perfil reais. Valida escopos/caminhos e executa verificadores locais mínimos declarados pelo cenário, com saídas reais; rejeita comando ausente e arquitetura ativa sem referência a decisão local. Não simula uma análise de impacto feita pela IA.

## 4.3 — Perfil editorial

O perfil local tem até 1200 tokens e é instalado em `.context/guides/producao-editorial.md`. Define objetivo/público, critérios da obra, rastreio de afirmações e fontes, estrutura, escrita, revisão e publicação. Livro, artigo científico e blog variam os critérios do mesmo perfil. Não exigir schema de software ou comando fictício para texto.

Sem runner, registrar critérios binários, evidências e revisão em sessão limpa conforme o contrato original do árbitro; aprovação editorial não é `exit 0`. Com runner escolhido, executá-lo e registrar alcance, mantendo a revisão de conteúdo. Handoff distingue aprovado, pendente e não verificado. Ajustar somente cláusulas técnicas comuns incompatíveis, preservando as leis e os formatos do método.

Regressões usam cópias dos moldes reais preenchidas: obra sem runner com registro de fontes/revisão e obra com comando local escolhido. Rejeitar fonte ausente ou aprovação sem a revisão exigida. Integridade referencial não prova veracidade nem qualidade literária.

## 4.4 — Bootstrap e reaplicação

Somente após os dois perfis existirem: acrescentar seleção à inspeção, instalação à materialização e rota local ao núcleo. Invariantes registram perfil e escopo. Documentação de um sistema permanece no escopo de sistemas; obra independente pode ter perfil editorial em escopo explicitamente distinto. O padrão é um perfil por escopo, não ambos automaticamente.

Testes verificam os artefatos das decisões preenchidas, a existência das rotas e a preservação de personalizações em uma reaplicação registrada. Não criam um instalador de produção nem alegam que um agente escolheu corretamente o perfil. Escolha e comportamento serão observados na homologação em sessões limpas.

## Ajuste complementar demonstrado — moldes opcionais

A revisão antes da homologação encontrou três cláusulas incompatíveis com a seleção local: o molde de estágios ativa proibição de runtime/infraestrutura sem decisão; a topologia apresenta uma direção de dependências como universal; seus gates opcionais exigem terminal mesmo no contexto editorial. Condicionar essas cláusulas à política local e ao aceite do contexto, preservando os exemplos e o procedimento de promoção. Verificar que o molde copiável não contém as duas prescrições literais antigas; a adequação do restante depende de revisão, não dessa busca textual.

Também foram encontrados valores `$schema` contendo sintaxe de link Markdown dentro de JSON nos presets didáticos. O contrato desses campos é URL HTTP(S) simples. Testar os blocos JSON reais antes da correção; remover apenas a marcação de link, sem atualizar versões ou prescrever ferramentas. Os presets passam a se declarar exemplos condicionais sujeitos à versão escolhida pelo cliente.
