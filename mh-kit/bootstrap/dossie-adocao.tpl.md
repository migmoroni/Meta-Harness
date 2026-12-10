# Dossiê de Adoção — <projeto ou escopo>

Preencha este registro durante a Fase 0 e atualize-o a cada lote. Salve na organização documental do projeto, fora do núcleo diário do harness; este é o registro da preparação, sem relatório paralelo. Retire orientações e linhas de preenchimento da cópia concluída. Informação desconhecida permanece pendente, com impacto e providência.

Registre conclusões pertinentes à adoção e referências localizadas; consulte as fontes para resolver dúvidas ou mudanças. Os documentos originais mantêm sua autoridade. O dossiê fornece dados do projeto; os procedimentos completos são obtidos das bases operacionais. Seus IDs identificam informações, sem renumerar decisões ou ADRs existentes.

## 1. Escopo e cobertura

- **Projeto e tipo:** <nome; desenvolvimento de sistemas ou produção editorial>.
- **Pedido e escopo:** <iniciativa/obra/unidade, caminhos, objetivo da adoção e limites de acesso/atuação>.
- **Instruções aplicáveis:** <origem, autoridade e personalizações a preservar>.
- **Preparação:** <em elaboração, pronta para bootstrap ou adoção registrada; data da última atualização>.

| Fonte / versão | Trecho ou conjunto examinado | Papel | Cobertura | Motivo da seleção e impacto do não examinado |
| :--- | :--- | :--- | :--- | :--- |
| <caminho atual e revisão/data disponível> | <seção/passagem ou recorte> | <governança, produto, fonte de apoio ou evidência; pode ter mais de um papel> | <examinado, parcial, não examinado, inacessível ou fora do escopo> | <limite e efeito na adoção> |

Agrupe fontes quando isso preservar a localização das informações importantes. Cobertura parcial não autoriza classificar o restante. Registre caminhos anteriores quando houver movimentação, relacionando-os aos atuais na parte 4.

## 2. Conhecimento qualificado

Crie uma entrada por informação aproveitável ou lacuna relevante, na menor unidade que permita definir natureza, alcance e uso. Use IDs C-001, C-002 etc.; mantenha-os entre lotes. Registre a relação entre informações substituídas, complementares ou dependentes.

Natureza e situação têm funções distintas. **Qualificar uma proposta não a aprova**; uma inferência qualificada continua identificada como inferência. Uma conclusão apenas declarada em outro documento permanece declaração não verificada até haver sustentação suficiente. Para usar uma decisão como regra vigente, localize sua autoridade/aprovação e seu alcance. Provas históricas, regras temporárias e fontes de outra versão conservam esses limites. Informação pendente ou conflitante não preenche campo como fato confirmado.

### C-<NNN>

- **Informação:** <conclusão curta ou lacuna, sem copiar o documento inteiro>.
- **Natureza:** <fato observado, declaração não verificada, decisão, proposta ou inferência>.
- **Autoridade e aprovação:** <decisor/instrução e situação da aprovação quando normativa; para observação, identifique a fonte/prova; não presumir aprovação pela existência do arquivo>.
- **Escopo e vigência:** <iniciativa/unidade/etapa/edição abrangida; atual, temporária, futura ou histórica>.
- **Origem e versão:** <arquivo/seção/passagem efetivamente consultada e revisão/data disponível; caminho atual>.
- **Evidência e ressalvas:** <prova localizada, verificação realizada e limites; indique a ausência quando pertinente>.
- **Situação:** <qualificada para uso, pendente de validação, conflitante ou histórica; justifique>.
- **Relações:** <IDs e fontes/decisões originais que substitui, complementa ou exige; nenhuma localizada se for o caso>.
- **Uso previsto:** <informação que pode alimentar o harness e condições; proposta/inferência conserva essa natureza>.

| Contexto | Informações a qualificar conforme o projeto |
| :--- | :--- |
| Desenvolvimento de sistemas | Objetivo/usuários, componentes/contratos, fronteiras, decisões de produção/ferramentas, implementação/configuração, verificações e cobertura. |
| Produção editorial | Propósito/leitor, gênero/unidade, pauta/voz, fontes consultadas e limites factuais, fichas/continuidade, versões, critérios e pareceres. Fontes/manuscritos conservam conteúdo e autoria; organização documental não autoriza reescrita substantiva. |

## 3. Posicionamento atual

| Iniciativa / unidade / etapa | Alvo ou decisão aprovada | Situação observada | IDs / evidência | Dependências e impacto |
| :--- | :--- | :--- | :--- | :--- |
| <recorte> | <o que foi decidido; proposta continua proposta> | <realizado com prova, declarado sem prova suficiente, em andamento, bloqueado ou futuro> | <C-XXX; prova e versão> | <limite de acesso, fonte, componente, revisor ou decisão> |

- **Próximo passo do produto:** <etapa de origem, entrega pequena, entradas, critério de pronto, modo/altitude e autorização existente ou decisão pendente>.
- **Próximo passo da adoção:** <preparação ainda necessária ou recorte pronto para o bootstrap>.

No editorial, distinga pesquisa, redação, revisão e aceite; em sistemas, implementação observada e alvo aprovado. A entrada no Anel 1 preserva o estágio do produto. Anéis/módulos adicionais exigem gatilhos demonstrados, mesmo que já existam planos, ADRs ou pareceres.

## 4. Organização realizada

Defina cada lote antes da escrita e complete seu resultado após verificar. Use o posicionamento preliminar para avaliar se a movimentação/consolidação é pertinente. Manter a organização também é uma ação justificável; não crie mudanças só para preencher o registro.

| Lote / ação e motivo | IDs / papel do material | Origem → destino | Preservação / referências | Situação e verificação |
| :--- | :--- | :--- | :--- | :--- |
| <ajuste ou manutenção justificada> | <C-XXX; governança/produto/fonte/evidência> | <caminhos ou sem movimentação> | <o que manter recuperável e links a conferir> | <previsto, executado, mantido ou pendente; resultado, prova e limites> |

Separe ajustes concluídos de propostas pendentes. Atualize caminhos nas partes 1–2 e no mapa após verificar os lotes. Preserve IDs/autoridade dos registros originais, autoria, versões e conteúdo relevante.

## 5. Mapa de preenchimento e prontidão

Relacione os campos particulares da base escolhida às informações da parte 2. Desdobre linhas quando um grupo contiver campos com prontidão distinta. O mapa orienta preenchimento e rastreabilidade; núcleo, perfil, cartões e procedimentos continuam vindo de seus arquivos completos.

| Campo / necessidade | Destino previsto | IDs | Prontidão | Condição de uso / verificação ou pendência |
| :--- | :--- | :--- | :--- | :--- |
| Propósito, escopo, não objetivos e perfil | `.context/invariants.md` | <C-XXX> | <Disponível / Não aplicável / Pendente> | <origem e suficiência por campo> |
| Decisões de produção, ferramentas e ambiente | `.context/invariants.md`; ponteiro local quando pertinente | <C-XXX> | <estado> | <decisão real ou lacuna; não inventar ferramenta> |
| Fronteiras e restrições vigentes | `.context/invariants.md` | <C-XXX> | <estado> | <alcance durável/temporário; condição de uso> |
| Situação atual, bloqueios e próximo passo | `.context/state.md` | <C-XXX> | <estado> | <estado com prova e etapa de origem> |
| Critérios de aceite, verificações, fontes e revisão | `.context/arbiter-guide.md`; síntese nos invariantes | <C-XXX> | <estado> | <comando/diretório/cobertura ou critérios/evidências editoriais; limites> |
| Instruções e personalizações locais | `AGENTS.md` e ponteiro local | <C-XXX> | <estado> | <reconciliação e preservação; conflito pendente> |
| Decisões e documentação estrutural existentes | Referências às fontes canônicas; módulos conforme gatilho | <C-XXX> | <estado> | <preservar IDs/localização atual; registrar gatilho ou manter referência> |

- **Disponível:** origem, autoridade, alcance e sustentação suficientes para o uso indicado. Proposta ou inferência pode ser registrada como tal, sem assumir o papel de regra aprovada ou fato observado.
- **Não aplicável:** motivo demonstrado pelo escopo/tipo; ausência de informação não basta. Editorial sem runner adotado pode ter critérios/revisão disponíveis; não invente comando.
- **Pendente:** detalhe a informação, prova ou decisão que falta, a providência, quem decide quando pertinente e os campos/ações bloqueados. Campo obrigatório pendente impede seu preenchimento; prossiga somente nas atividades independentes.

**Prontidão do recorte para adoção:** <apto, apto com pendências não bloqueantes ou bloqueado; escopo e justificativa>.

Para declarar aptidão, confira informação suficiente sobre objetivo/escopo, decisões/restrições vigentes, situação atual/próximo passo e critérios de aceite para o recorte encaminhado. Lacunas de instalação vão explicitamente ao checkpoint do bootstrap antes da escrita dependente. Fonte não examinada com possível impacto material mantém a aptidão desse recorte pendente. Pendência futura ou opcional não bloqueia o que for independente. A cobertura não precisa abranger todo o histórico.

## 6. Progresso e pendências

- **Último checkpoint:** <data; último lote verificado; IDs/fontes alcançados e resultado>.
- **Em análise / ainda não examinado:** <recorte restante e impacto, referenciando a cobertura>.
- **Premissas, conflitos e decisões necessárias:** <separe fatos, inferências e premissas; fontes/IDs, impacto e menor decisão necessária; até cinco perguntas por checkpoint, sem repetir respostas/autorização>.
- **Próxima ação:** <passo pequeno da preparação ou do bootstrap, entradas e verificação>.
- **Revisão como Auditor:** <preservação, referências, classificações, lotes, mapa e prontidão conferidos ou pendências localizadas>.
- **Consumo pelo bootstrap:** <pendente ou base/arquivo/versão + campo/destino local ← IDs; verificação e pendências por destino>.
- **Encerramento:** <quando a adoção terminar, data/versão e referências à memória corrente e às fontes canônicas>.

Atualize estas coordenadas a cada lote. Na retomada, leia escopo, progresso e linhas pertinentes do mapa; confira mudanças nas fontes e no pedido antes de reutilizar conclusões. Revalide apenas as informações e destinos afetados, conservando o que segue sustentado.

Após a instalação, mantenha o dossiê como registro de adoção. A memória corrente passa a ser mantida nos artefatos locais do harness e nas fontes canônicas do projeto; a operação diária não depende do dossiê. Correção posterior desta evidência deve registrar motivo, versão e impacto, sem apagar o que foi usado na adoção.
