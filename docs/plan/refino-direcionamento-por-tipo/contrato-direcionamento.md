# Contrato de direcionamento por tipo

**Estado:** aceito com a autorização de execução do plano; validado na fase 1 antes das alterações na distribuição. Rege o invariante `DT-03`. O estado corrente e as provas por fase constam em `state.md`.

## 1. Unidade de cobertura

A unidade é **arquivo → seção ou campo → tipo → orientação → resultado verificável**. Um arquivo mencionar “editorial” não demonstra cobertura de seus campos.

Cada seção recebe uma classificação:

| Classificação | Obrigação |
| :--- | :--- |
| Comum | O procedimento funciona nos dois contextos, com vocabulário e resultado inequívocos. Registrar a justificativa de equivalência. |
| Diferenciada | Explicitar as instruções de sistemas e de editorial junto ao campo ou passo afetado. |
| Condicional | Identificar gatilho, insumos, ação e aceite por contexto; informar quando não instalar ou preencher. |
| Exclusiva | Identificar o tipo aplicável e justificar a ausência no outro. Uma ferramenta técnica não precisa de uma equivalente editorial inventada. |

Seções de abertura e conclusão, exemplos, tabelas, formatos obrigatórios de saída e comentários de preenchimento também entram na revisão. Instruções contraditórias no corpo não são corrigidas por um aviso introdutório.

## 2. Conteúdo obrigatório da orientação

Para cada seção materialmente diferente, responder:

1. **O que obter:** fatos, decisões e artefatos necessários, distinguindo obrigatório, opcional e condicional.
2. **Onde procurar:** instruções locais, árvore, contratos, pauta, texto, fontes, decisões ou briefing. Inspecionar antes de perguntar.
3. **Como preencher ou agir:** passos específicos, granularidade e campos de saída.
4. **Como demonstrar:** referência ao artefato, comando real ou critério, evidência e revisor quando necessário.
5. **Como tratar ausência ou conflito:** omitir item inaplicável com justificativa no registro de adoção; registrar pendência não bloqueante; perguntar quando a decisão altera estrutura, contrato ou aceite.
6. **Como manter:** quando revisar o campo, onde guardar o porquê e o que levar para o handoff.

Essas respostas podem ser curtas e compartilhadas quando realmente iguais. Não criar seis parágrafos repetidos por campo. O [inventário da fase 1](01-contrato-cobertura-e-evidencias.md) registra onde cada resposta está.

## 3. Forma dos arquivos fonte e da instância

- Nas fontes, usar seções comuns e blocos identificados como **Desenvolvimento de sistemas** e **Produção editorial**, próximos do item afetado. Tabelas comparativas são adequadas para campos; passos próprios são adequados para procedimentos distintos.
- A instrução de preenchimento distingue orientação, exemplo e valor local. Exemplos nunca aparecem como decisão já tomada pelo cliente.
- O bootstrap seleciona o bloco aplicável, preenche fatos comprovados e mantém as instruções operacionais necessárias. Retira comentários de montagem, exemplos não adotados e a variante de outro tipo.
- Protocolos e núcleo também preservam, após seleção, ordem, leis, rotas e formatos do método. A seleção não autoriza resumi-los livremente.
- Não haverá ferramenta nova de composição. A transformação é descrita de forma revisável, com uma tabela de origem/seção → decisão de seleção → destino, conferida na adoção e na reaplicação.
- Componentes opcionais ausentes não deixam rotas obrigatórias quebradas. Referências ao arquivo de perfil escolhido permanecem locais.

### Apresentação do tipo desenvolvimento de sistemas

Aplicar a identificação **Desenvolvimento de sistemas** nos seguintes pontos. O ajuste desta definição abrange os títulos, a descrição introdutória e os campos de seleção indicados; preservar os procedimentos e exemplos técnicos existentes.

| Arquivo | Trecho | Redação prevista | Fase |
| :--- | :--- | :--- | :--- |
| `AGENTS.md` | Definição dos dois contextos | Desenvolvimento de sistemas e produção editorial | 1 |
| `template-base/tipos/desenvolvimento-sistemas.md` | Título do perfil | Perfil — Desenvolvimento de sistemas | 3 |
| `mh-kit/tipos/desenvolvimento-sistemas.md` | Título e parágrafo introdutório | Guia — Desenvolvimento de sistemas. Este contexto abrange o desenvolvimento de sistemas e sua documentação técnica, com organização, arquitetura e ferramentas definidas pelo projeto. | 3 |
| `README.md` | Linha de seleção do tipo | Desenvolvimento de sistemas, incluindo sua documentação técnica | 6 |
| `mh-kit/README.md` | Linha de seleção do tipo | Desenvolvimento de sistemas, incluindo sua documentação técnica | 6 |
| `mh-kit/bootstrap/01-ativar-anel-1.md` | Identificação do perfil na inspeção | Desenvolvimento de sistemas: `template-base/tipos/desenvolvimento-sistemas.md` | 6 |
| `mh-kit/bootstrap/briefing-projeto.tpl.md` | Campo Tipo | Desenvolvimento de sistemas ou produção editorial | 6 |

## 4. Contrato concreto para os invariantes

Em desenvolvimento de sistemas, preencher os campos a partir do escopo, dos artefatos e das decisões do projeto.

| Seção | Sistemas: direcionamento necessário | Editorial: direcionamento necessário |
| :--- | :--- | :--- |
| Identidade | Objetivo da atividade, problema, usuários, escopo, artefatos e componentes pertinentes | Objetivo, leitores, gênero, formato, extensão e unidade de trabalho conforme a obra |
| Decisões autorizadas | Ferramentas, linguagens, versões e infraestrutura constatadas ou aprovadas | Voz, idioma, estrutura, convenções, formato de entrega e ferramentas escolhidas; campos ausentes permanecem identificados |
| Fontes da decisão | Manifestos, contratos, árvore, requisitos, instruções e ADRs | Pauta, texto existente, briefing, referências, diretrizes da obra e decisões; distinguir preferência de fato |
| Fronteiras | Responsabilidade e dependências de componentes, contratos e dados | Escopo de capítulos/seções, sustentação de afirmações, material de pesquisa, versões em revisão e versão autorizada |
| Restrições | Regras locais de integridade, compatibilidade, segurança e dependências | Regras locais de atribuição, consistência, sustentação de afirmações, limites de alteração e autorização de publicação |
| Aceite | Critérios e verificações adequados à atividade; comandos reais e cobertura de componentes e integrações quando pertinentes, inclusive gate raiz quando suficiente | Critérios específicos da entrega, evidência por item, revisão requerida, comandos opcionais com alcance declarado |
| Convenções | Nomes e erros não inferíveis automaticamente, idioma e contratos públicos | Terminologia, nomes, citações, continuidade e convenções textuais pertinentes; tratamento de inconsistências e lacunas |

**Exemplo de orientação editorial para “propósito”:** localizar no briefing e na pauta o leitor e o objetivo da obra; registrar em até duas frases o que a unidade pretende comunicar e a quem; conferir compatibilidade com o texto existente; se houver objetivos incompatíveis, solicitar a decisão antes de redefinir a estrutura. O valor final é do cliente, não uma descrição fictícia escrita no template.

**Tratamento de “stack”:** a seção de sistemas mantém as instruções técnicas. A variante editorial apresenta suas próprias decisões de produção e entrega. Ferramentas editoriais só entram se escolhidas; esse espaço não recebe pacotes ou normas inventadas para completar a tabela.

## 5. Variações editoriais dentro do mesmo tipo

| Variação | Insumos e provas condicionais |
| :--- | :--- |
| Livro de ficção | Voz, personagens, cronologia, mundo e continuidade conforme o projeto; criação ficcional identificada. Fontes são exigidas nas afirmações factuais ou paratextos a que a política local se aplicar. |
| Livro de não ficção | Argumento, progressão entre capítulos, público, referências e sustentação das afirmações conforme a pauta. |
| Artigo científico | Questão, escopo, fontes consultadas, método quando pertinente e distinção entre evidência, inferência e resultado. Não inventar dados, execução de pesquisa ou norma bibliográfica. |
| Blog | Leitor, objetivo, voz, extensão, atualidade das afirmações e fontes quando exigidas. Requisitos de SEO, canal ou publicação somente se escolhidos. |

Estas condições orientam campos e passos; não criam quatro sub-harnesses. Obra híbrida tem suas condições registradas explicitamente. Uma rotina de revisão não impõe o mesmo contrato a toda forma de texto.

## 6. Contrato e teste no contexto editorial

Especificação define a unidade e seu propósito. Contrato fixa pauta, limites, fontes pertinentes e critérios antes da redação. A prova pode ser um exemplo aceito/rejeitado ou uma verificação de requisito contra fontes e texto; não exige um teste de software artificialmente vermelho.

Critérios binários precisam de fundamento observável: citação corresponde ao trecho consultado, seção cobre os itens da pauta, personagem respeita a continuidade declarada, extensão atende ao limite. Critérios de voz e qualidade exigem revisão com justificativa localizada; contagem de palavras não os substitui.

Revisão independente recebe artefato, versão, critérios, invariantes e fontes necessárias, sem a defesa do Builder. Resultado não verificado fica pendente. Aprovação de redação não autoriza publicação.

## 7. Aplicabilidade das barreiras e regra de falha

Manter tipos, testes e linters onde verificam as regras do sistema. Em editorial, indicar o que automação pode conferir e o que exige confronto com fonte ou revisão. Automação de links não verifica verdade; auditoria de imports não verifica sustentação de argumento.

Uma falha editorial informa critério violado, trecho, evidência e tentativa de correção. A mesma falha após duas tentativas aciona o procedimento de sessão limpa, preservando o limiar atual. Discordância subjetiva sem critério definido exige esclarecer o contrato; não inventar uma reprovação determinística.

## 8. Preservação e limites

Manter os limites já definidos: invariantes do Anel 1 ≤ 1.000 tokens; invariantes + topologia nos Anéis 2–3 ≤ 2.500; estado ≤ 1.500; cartões e perfis ≤ 1.200; demais limites conforme artefato. Usar o estimador existente nos gates e declarar seu caráter aproximado.

O núcleo atual tem alerta de 2.387/2.200 e o maior cartão tem 1.199/1.200 no registro anterior. A fase 3 deve trazer o núcleo ao recomendado de 2.200 conservando o método e manter os cartões dentro de 1.200. Não elevar limites nem esconder conteúdo obrigatório em documentos que sejam carregados juntos para contornar a medida. Medir fonte e instâncias selecionadas.

Se a organização em blocos não comportar instruções suficientes, parar com contagens e proposta concreta de separação por componente. Esse caso exige decisão; não remover conteúdo silenciosamente.

## 9. Revisão de suficiência

O Auditor verifica se alguém que conhece o tipo, mas não o histórico deste projeto, consegue identificar entradas, ação e evidência em cada seção. Registra lacuna, contradição ou aprovação fundamentada. Exemplos preenchidos ajudam a revisar; a observação de agentes em sessões limpas é uma prova separada.

Testes mecânicos verificam cobertura declarada, caminhos, seleção, tetos e integridade. Não aprovam suficiência contando palavras como “editorial”, “fonte” ou “revisão”.
