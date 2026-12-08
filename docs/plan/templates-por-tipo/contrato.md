# Contrato — Conteúdo e adoção das duas bases

**Situação:** aprovado pelo pedido de execução em 2026-12-07. As fases validam os contratos de cada lote antes dos testes e da implementação correspondente.

## 1. Origens e recuperação

- **Fonte dos artefatos:** `b58450538bb6b41fdeb55d11f10d98b343f5debb:template-base/` e seus guias em `mh-kit/`.
- **Método preservado:** `6317a0945e14cdd43e5343024f662efef2fec0f2`; consultar quando houver dúvida sobre uma regra ou procedimento herdado.
- **Complemento editorial:** orientações existentes na árvore de trabalho, identificadas por caminho, seção e versão na fase 1. Incorporar o que explicita entradas, ações e provas editoriais.

Recuperação exige comparação do procedimento completo: gatilho, insumos, passos, decisões, saída, verificação e tratamento de falha/lacuna. Textos podem receber ajustes necessários ao contexto; exclusões e substituições exigem motivo localizado. Contagem de linhas e paridade literal não aprovam equivalência de método.

Sistemas parte dos arquivos do commit. Editorial parte do mesmo método e ganha instruções próprias; seus campos são desenhados para o trabalho editorial. O resultado esperado é um molde preenchível em cada base, acompanhado da orientação suficiente para executá-lo.

## 2. Inventário por base

Os caminhos abaixo são relativos a `template-base/<tipo>/`. A notação agrupada indica arquivos individuais, sem composição de fragmentos.

| Família | Arquivos | Origem/destino local |
| :--- | :--- | :--- |
| Perfil | `perfil.md` | Origem `tipos/<tipo>.md`; cliente `.context/guides/<tipo>.md` |
| Núcleo | `core/AGENTS.md`, `core/ide-pointers.md` | `AGENTS.md` na raiz; ponteiros escolhidos conforme o ambiente do cliente |
| Protocolos | `protocols/01-descobrir.md`, `02-premortem.md`, `03-diagnosticar.md`, `04-executar.md`, `05-auditar.md`, `06-erro-regra.md`, `07-fechar-e-podar.md`, `08-pensamento-profundo.md`, `09-recusa-e-parada.md` | Mesmos nomes em `.context/protocols/` |
| Anel 1 | `templates/anel-1/invariants.tpl.md`, `arbiter-guide.tpl.md`, `state.tpl.md` | `.context/invariants.md`, `arbiter-guide.md`, `state.md` |
| Anel 2 | `templates/anel-2/directory-topology.tpl.md`, `adr.tpl.md`, `anti-patterns.tpl.md` | `.context/directory-topology.md`, `adr/<numero>-<decisao>.md`, `anti-patterns.md` |
| Anel 3 | `templates/anel-3/INDEX.tpl.md`, `glossary.tpl.md`, `skill.tpl.md`, `turn-templates.tpl.md`, `stage-evolution.tpl.md`, `introspection-mcp.tpl.md` | `.context/INDEX.md`, `glossary.md`, `skills/<nome>.md`, `workflows/turn-templates.md`, `workflows/stage-evolution.md`, `guides/introspection-mcp.md` |
| Calibração | `guardrails/adversarial-redteam.tpl.md` | Roteiro de calibração aplicável, adotado em `.context/calibration/adversarial-redteam.md` quando necessário |

São **25 documentos por base**. Os destinos locais agrupados na tabela usam o prefixo `.context/` e preservam a organização existente. A fonte compartilhada contém somente os dois scripts já existentes; a cópia opcional usa `scripts/harness/<nome>.mjs`. O índice `template-base/README.md` explica a escolha e o mapa de cópia, sem ser uma dependência da instância.

O Anel 1 instala núcleo, perfil, três artefatos e os cinco cartões essenciais: 01, 03, 04, 07 e 09. A ativação dos demais cartões e módulos segue os gatilhos do método. Rotas para opcionais distinguem claramente ausência esperada de arquivo obrigatório faltante, preservando o fallback previsto no núcleo.

## 3. Suficiência por contexto

Cada seção aplicável orienta **o que obter, onde obter, como agir/preencher, qual saída produzir, como verificar e o que fazer diante de lacuna**. Essa exigência orienta a revisão; não impõe repetir seis subtítulos em todo documento.

| Componente | Desenvolvimento de sistemas | Produção editorial |
| :--- | :--- | :--- |
| Identidade e invariantes | Problema, usuários, entregas, ambientes, ferramentas autorizadas, fronteiras e restrições reais | Obra/entrega, finalidade, público, gênero/formato, voz, escopo, fontes pertinentes, consistência e restrições reais |
| Árbitro | Comandos disponíveis, contratos, verificações de comportamento e critérios de integração | Critérios editoriais localizados, sustentação factual quando pertinente, continuidade, atribuição e revisão; automação somente onde existir |
| Descoberta, risco e diagnóstico | Alternativas de solução, hipóteses, reprodução, falhas e dependências do sistema | Alternativas de abordagem, riscos de interpretação, lacunas de pesquisa, problemas de argumento/narrativa e evidências no texto/fontes |
| Execução e auditoria | Contrato, testes, implementação mínima, integração, revisão e resultados observados | Pauta/contrato editorial, amostra ou critério verificável, redação/revisão mínima, integração do texto e parecer fundamentado |
| Topologia, ADR e anti-padrões | Responsabilidades, dependências permitidas, decisões e recorrências demonstradas | Organização de materiais, relações entre fontes, texto e revisão, decisões editoriais e recorrências demonstradas |
| Turnos, skills e estágios | Quatro formulários completos de contrato, implementação, integração e correção, com coordenadas e gates | Quatro formulários completos para contrato editorial, produção da unidade, integração e correção, com coordenadas e provas editoriais |
| Memória e encerramento | Progresso, contratos vigentes, incidentes, evidências e próximo passo | Progresso da obra, decisões, fontes consultadas, pendências de revisão, evidências e próximo passo |

Livro, artigo e blog são variações dentro da produção editorial. Afirmações factuais pedem sustentação pertinente; ficção pede coerência com o material e as decisões da obra. Falta de fonte ou critério fica registrada como pendência. Uma verificação de contagem ou formato não substitui revisão de argumento, voz ou coerência.

Na base de sistemas, exemplos de organização, linguagens, interfaces, persistência e ferramentas permanecem didáticos e identificados. Na editorial, exemplos de normas, veículos, gêneros e instrumentos têm o mesmo caráter. A existência de documentação em um sistema ou de um trecho de código em um artigo não troca automaticamente o tipo do escopo.

## 4. Método a preservar

A revisão deve localizar nas duas bases: anéis e gatilhos de promoção; modos e altitudes; oito leis; onze comandos e nove protocolos; Cynefin e MECE; OODA; alternativas e trade-offs; premortem; diagnóstico por hipóteses; cinco eixos de auditoria; imutabilidade assimétrica; recusa, Stop & Ask e duas falhas; memória, decisões e higiene de contexto.

Preservar também as quantidades e condições prescritas em cada procedimento, inclusive três alternativas, cinco riscos e três hipóteses onde o método as exige. A nomenclatura operacional pode refletir o tipo, mantendo o mecanismo e sua finalidade. Divergência estrutural sem correspondência demonstrável exige decisão, não uma analogia improvisada.

O arquivo de turnos deve recuperar cabeçalho e regras de consistência, **quatro formulários preenchíveis completos**, critérios de saída, granularidade e regra de correção por causa raiz. Uma tabela que apenas nomeie os quatro turnos não cumpre o contrato.

## 5. Orçamento e adoção

Manter o estimador aproximado existente (`ceil(texto.length / 4)`) e registrar o que foi medido. Preservar: núcleo alvo de 2.200; perfis e protocolos de 1.200; invariantes do Anel 1 de 1.000; invariantes + topologia de 2.500; estado de 1.500 tokens; demais limites conforme o artefato original. Distinguir recomendação e teto rígido conforme seus contratos, sem rebaixar uma exigência vigente.

O núcleo de `b584505` tem cerca de 2.387 tokens pelo estimador. Recuperá-lo exige tratar essa dívida explicitamente: retirar duplicação verbal demonstrável e preservar todas as operações. Formular primeiro a proposta de texto e verificar conteúdo e orçamento; incompatibilidade restante aciona Stop & Ask. Os cartões continuam sujeitos ao modo estrito. Comentários de preenchimento de moldes são medidos separadamente quando o contrato original prevê sua remoção na instância.

A adoção consiste em selecionar uma base, copiar seus arquivos aplicáveis, preencher os campos com evidências do cliente e validar a cópia. A remoção prevista de comentários de preenchimento não pode apagar procedimentos. Reaplicação compara diferenças e preserva decisões e personalizações locais. Troca do tipo ou escopos independentes exigem decisão explícita.

## 6. Provas e registros

Usar o mapa de refino para problema, evidência, delta e comando. A fase 1 produzirá `docs/context/templates-por-tipo/recuperacao.md`, com uma linha por componente e referências às duas variantes, às seções de origem e à revisão. Registrar referências de caminho/commit/seção; evitar copiar trechos inteiros para cada associação.

Os testes verificam inventário, rotas, independência, limites, preservação na adoção e os casos negativos relevantes. A revisão compara procedimentos e formulários; as jornadas observam o uso real. Os três resultados ficam distintos.

Na fase 5, `docs/context/templates-por-tipo/homologacao/registro.json` terá contrato pequeno: versão da distribuição, dois cenários, versões dos produtos, identificadores das sessões de execução e retomada, critérios com evidência localizada, parecer do Auditor e estado `pendente`, `reprovado` ou `aprovado`. Arquivos referenciados terão integridade verificável. Alteração da versão avaliada invalida a conclusão até nova avaliação do impacto.

O gate operacional rejeita pendências, evidência ausente/adulterada, sessões de retomada sem separação da execução e aprovações incompatíveis com os critérios. O terminal valida os registros e artefatos observáveis; o parecer semântico continua obrigatório.
