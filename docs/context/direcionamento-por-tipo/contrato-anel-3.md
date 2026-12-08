# Contrato — Anel 3 por contexto

**Data:** 2026-12-07. Fase 4 aprovada. Seis pares e promoção modular, com provas antes de cada lote. Sem alteração da interface dos scripts existentes, sem instalador, CLI ou servidor MCP novos.

## 5.1 INDEX e glossário

INDEX mantém tiers, inventário, roteamento por caminho/intenção e manutenção. Boot real inclui invariantes, estado, perfil escolhido, topologia/anti-padrões quando presentes e INDEX; tiers não podem tornar estado/perfil opcionais. Inventário inclui todos os arquivos locais (ADRs individuais podem ser cobertas pelo diretório); somente módulos instalados são obrigatórios. Caminhos completos relativos à raiz em rotas/inventário. Sistemas roteia componentes/contratos; editorial roteia unidades/assuntos/fontes/revisão. Contexto do produto fica fora dos tetos de governança, sem ser copiado integralmente para guias.

Glossário mantém cinco seções, com origem da definição, uso, exemplos válidos/inválidos, códigos de erro apenas existentes, comandos realmente disponíveis e termos aposentados com decisão. Editorial usa nomes, personagens, termos, referências e voz conforme obra; não cria códigos/CLI/norma para preencher campos. Dúvida sobre significado material exige decisão. Documento local ≤ 1.200.

## 5.2 Skill e turnos

Skill conserva seis seções e cinco passos, gatilho 3+ ocorrências, pré-requisitos, quatro restrições, exemplo mínimo, parada e checklist. Cada passo recebe insumos/prova do tipo; editorial não exige teste de código artificial. Exemplo de sistemas conserva 15–30 linhas; exemplo textual é mínimo aprovado com fonte/ficha/critério. Skill local ≤ 1.200.

Turnos preservam TASK-HEADER, CONTRACT/IMPL/INTEGRATION/FIX, altitudes, imutabilidade, contrato/prova antes de produção, caso válido/inválido, integração e causa antes da correção, 2-Strike, 5–8 arquivos/2 camadas e ausência de carona. Cada template tem coordenadas, entrada, operação, saída e aceite do tipo. Editorial distingue unidade/versão, pauta, evidência/continuidade, redação, integração entre unidades e revisão; limites usam unidades/escopos reais. Guia mantém os exemplos técnicos completos; molde selecionável evita repetir formatação sem retirar campos. Documento local ≤ 1.200.

## 5.3 Estágios e introspecção

Estágios são política local: capacidades autorizadas, critérios cumulativos, sem salto, atualização explícita. Manter tabela, detalhamento e cinco passos de transição. Editorial identifica unidade/versão, entrada, critério/evidência/revisor, travas e autorização de publicação separada. Estágio pendente não vira concluído. Preservar exemplos S0–S3 como técnicos identificados. Documento local ≤ 1.200.

Introspecção depende de gargalo demonstrado e decisão de ambiente. Descrever consultas sobre caminhos/contratos em sistemas e unidades/fontes/versões/continuidade em editorial, com parâmetros/retorno/origem/limite de acesso. Conservar leitura apenas, confinamento, offline e JSON-RPC se MCP escolhido. Catálogo não afirma que ferramenta foi instalada. Sem ambiente/necessidade, omitir módulo e usar navegação nativa. Documento local ≤ 1.200.

## 5.4 Promoção e higiene

Preservar quatro fases e limiares do checklist, escolher cada componente por evidência. Node/script só se ambiente adotado; inspeção manual cobre arquivos/tamanhos/rotas, não inventa saída. Preservar instruções locais e dados; seleção registra origem→decisão→destino. Higiene mantém três ritos, tetos e curadoria, registra prova por tipo, poda autorizada e sem apagar fontes/histórico.

## Provas controladas

SIS/LIV com módulos selecionados e casos sem opcionais. Derivar seis preenchimentos dos moldes, rastrear seção/variante, medir e conferir rotas; testar órfão, rota quebrada e opcional ausente. Rodar o script de higiene original em cópias temporárias SIS com ambiente declarado, com caso válido e falha provocada; LIV sem runner usa conferência de estrutura e registros, sem afirmar comando executado. Estado de estágio contém critérios/versão/resultado e autorização separada de publicação; mutação de pendente para concluído ou publicação sem autorização reprova. Provas de compreensão/retomada permanecem na fase 7.
