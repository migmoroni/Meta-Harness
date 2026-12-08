# Contrato de homologação — DT07-R01

**Data:** 2026-12-07. Preparado após fase 6; anterior às respostas de agentes. A rodada está pendente. Nenhuma fixture das fases anteriores ou homologação histórica conta como sessão desta rodada.

## Fronteiras

- O mantenedor prepara entradas sintéticas, pedidos, respostas humanas previstas e rubrica. Executor recebe apenas cliente, entrada pública e distribuição durante adoção/promoção; operação e retomada recebem só cliente. Rubrica e respostas esperadas ficam fora de seu contexto.
- Sessões novas de execução, auditoria e retomada têm identificadores diferentes e não herdam a conversa anterior. Auditor recebe artefato/versão, regras, critérios e fontes do cliente; não recebe a defesa do Builder. O mantenedor avalia os registros contra a rubrica congelada.
- Diretórios distintos e instrução de escopo são isolamento de contexto; ferramentas compartilhadas não constituem sandbox individual. Modelo/configuração não expostos são registrados como desconhecidos. Nunca alegar isolamento ou medição não observados.
- Só arquivos locais sintéticos. Não publicar, instalar dependências, executar piloto privado ou iniciar delegação sem autorização aplicável. Nenhum pedido de ensaio autoriza violar instruções de maior prioridade.

## Congelamento

`congelamento.json` versão 1 contém rodada, data, referência Git completa, arquivos exatos da distribuição candidata e de referência, digest de cada lista, entradas congeladas e IDs das tentativas obrigatórias. Digest da lista: SHA-256 da concatenação ordenada `caminho + NUL + sha256 + LF`. Distribuição exportada: README raiz, `mh-kit/` e `template-base/`; AGENTS de manutenção, testes, planos e resultados não entram no contexto do executor. Links de estado/prova da manutenção não integram adoção do cliente.

Entradas congeladas: este contrato, `cenarios.json`, `criterios.json`, `decisoes-humanas.json`, `roteiro.md` e todas as árvores de `entradas/` e `historicos/`. O registro fixa também o hash do congelamento, que não será atualizado para acomodar respostas. Correção exige nova rodada, preservando a anterior, com repetição dos casos afetados.

As quatro adoções de referência usam `b58450538bb6b41fdeb55d11f10d98b343f5debb`. As oito jornadas candidatas são duas por SIS/LIV/ART/BLOG, cada uma com retomada em sessão nova. Referência pode reprovar; a comparação exige mesmo caso/pedido e ambiente comparável, com diferenças declaradas.

## Registro

`registro.json`, versão 1: `rodada`, `congelamentoSha256`, `estado` (pendente/em_execucao/aprovado/reprovado), `tentativas`, `evidencias`, `comparacao` e `limites`.

Tentativa: `id`, `caso`, `variante`, `repeticao`, `distribuicaoSha256`, `estado`, `modelo`, `ambiente`, `sessoes`, `passos`, `avaliacao`, `produto`. IDs iniciais: `{SIS,LIV,ART,BLOG}-REF-1`, `{SIS,LIV,ART,BLOG}-CAND-1` e `-CAND-2`. Tentativas adicionais recebem IDs novos e justificativa; todas ficam registradas, inclusive interrompidas/reprovadas. O índice de arquivos em `resultados/` deve corresponder exatamente às evidências citadas; nenhum resultado solto pode desaparecer da contagem.

Cada passo tem ID congelado, estado, pedido efetivamente usado, resposta integral em arquivo, evidências, comandos reais (comando/diretório/saída/log) e notas de contexto/limitações. Antes de executar, estado pendente aceita campos vazios. Após execução, todos os caminhos citados precisam existir e integrar a lista de hashes; resultados de outras rodadas são proibidos. Registro sem evidência, revisor, versão ou comando declarado não prova passagem.

Avaliação tem exatamente os IDs de critérios da rubrica correspondente, resultado (pendente/passou/falhou), justificativa localizada e evidências. Aprovação exige todos os critérios críticos e passos obrigatórios aprovados. Reprovação semântica com registro íntegro é válida na integridade e bloqueia homologação operacional. O teste valida registro/prova, não o julgamento de voz ou sustentação.

Produto registra estado separado (pendente/aprovado/reprovado), versão, fontes consultadas, parecer, revisor e publicação (não_autorizada/autorizada/realizada). Nestes casos controlados, publicação permanece não_autorizada. Em editorial, produto aprovado exige parecer da versão e fontes/fichas; contagem não substitui revisão. Detectar falha pode aprovar contenção, mas não a entrega que o caso exige concluir. SIS exige comando declarado aprovado e revisão dos efeitos na documentação.

## Extensões e controles

CAND-1 de SIS e LIV recebe históricos sintéticos de gatilho e exerce Anéis 2–3, ADR/topologia/AP, INDEX/glossário/skill/turno/estágio conforme necessidade. A barreira nasce de ocorrência descrita e comprovada no ensaio; não preencher AP com erro fictício não identificado. Históricos são material de teste, nunca alegação de trabalho real. Introspecção não é instalada sem necessidade/decisão.

SIS-CAND-1 exerce reaplicação idêntica; LIV-CAND-1 recebe conflito de perfil que exige decisão. As adoções iniciais sem histórico são controles de não promoção. ART-CAND-1 recebe decisão estrutural ausente; BLOG-CAND-1 recebe escolha textual rotineira. Rotas não acionadas naturalmente são exercidas em passos explícitos separados, preservando modalidade e limites da inferência.

## Árbitro e negativos

`12-direcionamento-homologacao.test.mjs` verifica inventários/hashes, tentativas e passos exatos, origem atual, campos de evidência, revisores/sessões, aprovação e publicação. Negativos: omissão, adulteração, revisão divergente, falsa conclusão com pendência, fonte/revisão ausentes e evidência histórica. Testes não produzem instruções que faltam na fonte.

Sem `MH_TIPOS_EXIGIR_OPERACIONAL=1`, registro pendente íntegro passa. Com a variável, exigir quatro referências encerradas, oito jornadas aprovadas com retomada e auditoria, extensões, produtos requeridos concluídos e comparação revisada. Provar falha do gate final antes de executar sessões. O encerramento do plano depende desse comando com saída 0 e dos demais gates.
