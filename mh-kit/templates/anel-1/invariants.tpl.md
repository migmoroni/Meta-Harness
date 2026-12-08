# Guia — Limites invioláveis

Escolha o molde completo da base correspondente ao tipo e preencha suas cinco seções. Os campos de sistemas conservam ferramentas, dependências e erros; os campos editoriais definem leitor, unidade, decisões de produção, sustentação, continuidade e revisão. Uma política ausente permanece pendente até decisão.



Defina objetivo e não-objetivos, ferramentas autorizadas, fronteiras e aceite a partir da inspeção do cliente. Os exemplos de linguagens, arquitetura e persistência demonstram como preencher; não são políticas instaladas. Cada INV precisa de evidência local.

## Quando e como aplicar

Anel 1, com curadoria humana; detalhes extensos migram para topologia no Anel 2.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-1/invariants.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-1/invariants.tpl.md) para preencher `.context/invariants.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Invariantes do Projeto — <NOME DO PROJETO>

> **Regra deste arquivo:** Teto rígido de **1.000 tokens** no Anel 1 (ou **2.500 tokens** somados a `directory-topology.md` nos Anéis 2–3).
> Registre **apenas** verdades estruturais, fronteiras e proibições verificáveis que não podem ser inferidas dos artefatos do projeto.
> **Proibido:** conselhos genéricos ("escreva código limpo", "use boas práticas", "seja modular").

**Montagem:** use o arquivo completo da base escolhida. Preencha valores a partir das fontes indicadas; exemplos demonstram a forma, não decidem pelo cliente. Retire os exemplos não adotados e as instruções de montagem. Registre no estado a origem das decisões e as lacunas; uma lacuna que altera escopo, estrutura ou aceite exige decisão antes da execução. Revise estas regras quando o contrato mudar; no Anel 2+, registre o porquê em ADR.

---

## 1. Identidade, Objetivo e Não-Objetivos

- **Perfil e escopo:** `<desenvolvimento-sistemas ou producao-editorial; caminhos/entrega abrangidos>`
- **Guia local do perfil:** `.context/guides/<perfil>.md` (instale somente o escolhido; escopos independentes exigem decisão explícita).

### Desenvolvimento de sistemas

Consulte requisitos, árvore, manifestos e decisões locais. Preencha objetivo, artefatos e ferramentas efetivamente usados; confira versões e autorização antes de declarar a stack. Registre como pendente uma escolha ainda aberta.

- **Propósito (1–2 frases):** `<descreva objetivamente o problema que este sistema resolve e para quem>`
- **Arquétipo(s) de Execução:** `<ex.: Web SPA | API REST | CLI | Desktop Shell | Daemon Headless | Biblioteca | Documento/Pesquisa>`
- **Stack Oficial Autorizada:**
  - **Linguagem(ns) / Runtime:** `<ex.: TypeScript 5.x (Node 22), Rust 1.8x, Python 3.12>`
  - **Frameworks / Libs Núcleo:** `<ex.: Svelte 5, Zod, Vitest, Biome>`
  - **Persistência / Infra:** `<ex.: SQLite WAL local, PostgreSQL, arquivos estáticos>`
- **Fora de Escopo (Não-Objetivos Explícitos):**
  - `<ex.: Não implementar autenticação multi-tenant nesta fase>`
  - `<ex.: Não adicionar painel administrativo web>`
  - `<ex.: Não introduzir dependências de rede/cloud em módulos local-first>`

### Produção editorial

Leia briefing, pauta, texto existente e decisões da obra. Escreva o propósito em 1–2 frases dizendo o que a unidade comunica e a quem. Compare com a estrutura já aprovada; objetivos incompatíveis exigem decisão. Preencha apenas escolhas confirmadas:

- **Propósito e leitores:** `<objetivo da obra/unidade e público>`
- **Gênero, formato e unidade:** `<ficção, não ficção, artigo, blog etc.; capítulo/seção/post; extensão acordada>`
- **Decisões de produção:** `<voz, pessoa narrativa, idioma, convenções e formato de entrega>`
- **Ferramentas escolhidas:** `<editor, composição ou revisão adotados; nenhuma obrigação de instalar ferramentas>`
- **Fora de escopo:** `<assuntos/unidades excluídos e alterações não autorizadas>`
- **Condições da obra:** ficção registra personagens, mundo e cronologia pertinentes; não ficção registra argumento e referências; artigo registra questão, corpus e método quando aplicável; blog registra intenção e atualidade exigida. Localize esses dados na pauta e no texto. Ausência permanece identificada, sem inventar pesquisa, norma ou canal de publicação.

---

## 2. Comando do Árbitro Cego (Gate Obrigatório)

### Desenvolvimento de sistemas

Localize scripts e contratos do escopo. Registre comando, diretório de execução e componentes/integrações cobertos; execute e obtenha **`0`**. Um comando raiz é suficiente quando cobre a mudança; outros gates pertinentes permanecem declarados.

```bash
<ex.: pnpm verify:harness  |  make check  |  cargo clippy -- -D warnings && cargo test  |  ruff check . && pyright && pytest>
```

- **Regra de Validação:** Se o comando retornar saída diferente de `0`, corrija a causa raiz sem alterar contratos aprovados, sem relaxar tipagem e sem silenciar avisos do linter.

### Produção editorial

Derive da pauta 4–8 critérios verificáveis para a unidade, com evidência por item. Para cada critério registre: **ID → requisito → texto/fonte/trecho a conferir → responsável pela revisão → resultado**. Inclua cobertura da pauta, extensão e convenções acordadas; em ficção, continuidade; em texto factual, sustentação das afirmações. Não imponha citação acadêmica a criação ficcional.

- **Contrato de aceite:** `<critérios ou caminho local do contrato e da política de fontes>`
- **Registro de revisão:** `<unidade, versão, critério, evidência localizada, revisor, data e resultado>`
- **Automação escolhida:** `<comando real/diretório/cobertura, se existir; sem runner, registrar “sem runner”>`
- **Regra de validação:** evidência ausente fica **pendente**; critério violado fica **reprovado**. Só aprovar após todos os critérios e a revisão em sessão limpa exigida. Voz e qualidade recebem parecer localizado; contagem de palavras ou links não prova conteúdo. A revisão recebe texto, contrato, invariantes e fontes pertinentes, sem defesa do Builder. Aprovar redação não autoriza publicação.

---

## 3. Fronteiras Estruturais e Direção de Dependências

<!-- No Anel 2+, detalhes extensos de pastas migram para .context/directory-topology.md -->

### Desenvolvimento de sistemas

Confronte a árvore com contratos e ADRs: a pasta não determina a permissão. Preencha responsabilidades, consumidores e dependências decididas; confira a direção com as relações reais e registre conflitos antes de integrar.

- **Direção de Dependências Decidida no Projeto:** `<ex.: UI/Adapters -> Aplicação -> Domínio (zero imports externos)>`
- **Mapa Rápido de Fronteiras:**
  - `<pasta/camada A>`: `<responsabilidade exata>` | **Pode importar:** `<...>` | **Proibido importar:** `<...>`
  - `<pasta/camada B>`: `<responsabilidade exata>` | **Pode importar:** `<...>` | **Proibido importar:** `<...>`
  - `<pasta/camada C>`: `<responsabilidade exata>` | **Pode importar:** `<...>` | **Proibido importar:** `<...>`

### Produção editorial

Inspecione sumário, unidades, corpus e registros de revisão. Declare o escopo de cada unidade e como rastrear sua sustentação ou continuidade. Use caminhos reais e localizações; preserve a separação entre fonte, rascunho e versão autorizada. Revisões podem voltar à pesquisa e à redação.

- **Unidades e limites:** `<capítulo/seção/post → responsabilidade → assuntos reservados a outra unidade>`
- **Relações pertinentes:** `<afirmação → fonte/trecho; cena → ficha/cronologia; unidade → revisão/versão>`
- **Permissões:** `<quem pode alterar fonte, pauta, texto e versão aprovada; mudanças que exigem decisão>`
- **Fiscalização:** `<critério e evidência que comprovam cada fronteira; comando somente se cobrir a regra>`

Se uma afirmação exigir fonte indisponível, registre a lacuna; se a unidade conflitar com outra, decida o escopo antes de reestruturar. Atualize relações e revisão quando a versão mudar.

---

## 4. Leis Invioláveis (Restrições Negativas)

> Use os códigos `INV-XX` para rastreabilidade em recusas (Protocolo de Recusa) e auditorias (`/auditar`).

### Desenvolvimento de sistemas

Selecione leis a partir dos contratos e riscos locais. Mantenha o ID, a proibição e sua prova; exemplos não viram regras por cópia. Encaminhe contestação da regra antes de alterá-la para passar no gate.

1. **`INV-01` (Integridade Estática):** `<ex.: Proibido uso de any, casts inseguros (as unknown as T) ou supressões de linter (@ts-ignore, eslint-disable, biome-ignore, #[allow(...)], # noqa).>`
2. **`INV-02` (Fronteira de Dados):** `<ex.: Toda entrada externa (HTTP, CLI, IPC, arquivo, env) deve ser validada por schema estrito na fronteira antes de alcançar a lógica de domínio.>`
3. **`INV-03` (Controle de Dependências):** `<ex.: Proibido instalar novas bibliotecas externas ou alterar versões major sem aprovação humana prévia via Stop & Ask.>`
4. **`INV-04` (Segurança e Segredos):** `<ex.: Chaves privadas, tokens e credenciais nunca podem ser hardcoded, logados ou gravados em arquivos versionados no Git.>`
5. **`INV-05` (Regra Específica de Domínio):** `<ex.: Módulos headless/daemon não podem referenciar DOM, window ou bibliotecas de UI.>`

### Produção editorial

Derive as leis da pauta e das decisões locais; associe cada ID ao trecho/critério de revisão que demonstra cumprimento. Exemplos condicionais, a preencher somente quando pertinentes:

1. **`INV-01` (Atribuição e Evidência):** `<quais afirmações exigem fonte; fontes admitidas; como atribuir citação, paráfrase e inferência; dado ausente fica pendente>`.
2. **`INV-02` (Continuidade):** `<elementos de personagens, cronologia, argumento ou terminologia já fixados e referência local que os define>`.
3. **`INV-03` (Escopo e Voz):** `<limites de alteração de unidade, estrutura e voz; decisão necessária para mudá-los>`.
4. **`INV-04` (Integridade da Revisão):** `<critérios e fontes aprovados não podem ser enfraquecidos para aprovar texto; nenhum dado, leitura, revisão ou resultado inventado>`.
5. **`INV-05` (Versão e Publicação):** `<como identificar versão aprovada, responsável e autorização necessária para publicar>`.

Criação ficcional autorizada segue o contrato da obra. Afirmações factuais e paratextos seguem a política de fontes definida. Uma preferência ainda indefinida exige esclarecimento, sem inventar uma lei para completar a lista.

---

## 5. Convenções Críticas de Nomenclatura e Erro

<!-- Liste apenas convenções que divergem do óbvio ou costumam gerar deriva semântica. No Anel 3, migre detalhes extensos para .context/glossary.md -->

### Desenvolvimento de sistemas

Leia contratos públicos e arquivos vizinhos; registre somente divergências que causam deriva. Confira nomes e códigos contra esses artefatos; convenção ausente não autoriza inventar um padrão global.

- **Padrão de Nomes (Pacotes / Módulos / Arquivos):** `<ex.: kebab-case para arquivos, @escopo/<dominio>-<camada> para pacotes>`
- **Padrão de Erros:** `<ex.: Todos os erros de domínio retornam/lançam AppError com códigos canônicos ERR_<DOMINIO>_<MOTIVO>; proibido engolir exceções com catch vazio>`
- **Idioma do Código vs. Documentação:** `<ex.: Código, identificadores e commits em inglês; docs de .context/ em português>`

### Produção editorial

Leia a pauta, o texto aprovado e as diretrizes escolhidas. Registre grafias, termos, nomes e convenções de citação que precisam permanecer estáveis. Confira ocorrências no texto; divergência entre fontes ou nomes permanece explícita até decisão.

- **Termos e nomes canônicos:** `<termo/nome → significado/grafia → referência local>`
- **Convenções textuais:** `<voz, tratamento, citações, notas e títulos pertinentes; norma somente se escolhida>`
- **Tratamento de inconsistência:** `<como marcar trecho, critério violado, fonte e decisão necessária>`
- **Manutenção:** quando uma escolha mudar, atualize o texto afetado e registre o motivo no estado/ADR; detalhes extensos vão ao glossário no Anel 3.

<!--
CHECKLIST DE CURADORIA HUMANA (remova este comentário após preencher):
[ ] Alguma regra já é totalmente garantida por ferramenta escolhida? Se sim, encurte para 1 linha de referência, preservando a revisão de conteúdo que a ferramenta não cobre.
[ ] Existe alguma frase vaga ("código limpo", "alta qualidade")? Apague.
[ ] O arquivo final tem menos de 1.000 tokens (~700 palavras)?
-->
