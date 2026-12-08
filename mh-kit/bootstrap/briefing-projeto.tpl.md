# Briefing de Projeto — Coordenadas de Arranque (MH v2)

## Contexto da entrega

- **Tipo:** desenvolvimento de sistemas ou produção editorial.
- **Escopo:** caminhos/entrega abrangidos; documentação técnica segue sistemas. Obra independente recebe escopo próprio decidido explicitamente.
- **Perfil existente:** caminho do guia local, se já adotado; regras e personalizações que devem ser preservadas.
- **Se sistemas:** componentes, contratos públicos, persistência e gates existentes, conforme aplicáveis.
- **Se editorial:** objetivo/público, gênero, unidade textual, política de fontes, critérios e revisão; ferramenta de publicação somente quando escolhida.

> **Como usar:** Inspecione primeiro arquivos/instruções existentes. Preencha os 6 blocos com fatos do contexto escolhido e origem/decisor; a adoção seleciona sua base completa, em texto direto (pode ser em tópicos curtos; se algo ainda estiver em aberto, escreva `A DEFINIR NO /descobrir; indique a decisão necessária`). Cole este bloco preenchido logo abaixo do prompt `bootstrap/01-ativar-anel-1.md`.

---

## 1. Identidade, Objetivo e Não-Objetivos

### Desenvolvimento de sistemas

- **Nome do projeto:** `<nome-do-projeto>`
- **Estado atual:** `[ ] Novo do zero` | `[ ] Repositório existente / legado`
- **Objetivo central (1–2 frases):** `<qual problema concreto resolve e para quem>`
- **Não-Objetivos explícitos (o que NÃO vamos construir agora):**
  - `<ex.: não criar painel admin web nesta fase>`
  - `<ex.: não suportar multi-tenant no MVP>`

### Produção editorial

- **Nome/estado da obra:** `<nome; nova ou texto existente; caminhos>`.
- **Propósito e leitor (1–2 frases):** `<o que comunicar a quem, segundo pauta/briefing>`.
- **Gênero/unidade/extensão:** `<livro/capítulo, artigo/seção, blog/post; limite decidido>`.
- **Fora do escopo:** `<unidades, reestruturações ou publicação não autorizadas>`.
- **Origem/continuidade:** `<pauta/texto existente/decisão; conflito de propósito pede esclarecimento>`.

## 2. Decisões de Produção e Ferramentas

### Desenvolvimento de sistemas

- **Linguagem(ns) e versão(ões):** `<ex.: TypeScript 5.x (Node 22), Rust 1.8x, Python 3.12, ou N/A (não-código)>`
- **Frameworks / Bibliotecas núcleo autorizadas:** `<ex.: Svelte 5, Zod, Vitest, Biome>`
- **Gerenciador de pacotes / build:** `<ex.: pnpm, cargo, uv, dotnet>`
- **Restrição de dependências:** `<ex.: proibido instalar bibliotecas de runtime sem aprovação via Stop & Ask>`

### Produção editorial

- **Idioma/voz/narrador:** `<decisão e exemplo aprovado; ausência explícita>`.
- **Convenções de produção:** `<nomes/termos, norma de citação/formatação quando escolhida>`.
- **Ferramentas/formatos autorizados:** `<editor, conversão, runner ou nenhum; versão/canal só se decidido>`.
- **Materiais externos:** `<fontes consultáveis, acesso/uso permitido e lacunas>`.
- **Origem:** `<pauta, diretriz, texto/ficha ou decisor>`; não inventar norma, SEO, pacote ou ambiente para preencher tabela.

## 3. Entregas e Ambiente

### Desenvolvimento de sistemas

- **Tipo de produto / arquétipos:** `<ex.: API REST, CLI, Web SPA, Desktop Tauri, Daemon headless, Monorepo, Pesquisa/Documento>`
- **Sistemas operacionais / alvos:** `<ex.: Linux/Windows/macOS, Browser, Android, Servidor OCI>`
- **Ferramenta de IA principal usada aqui:** `<ex.: Claude Code, Cursor, Copilot Agent, Windsurf, Gemini CLI, Chat Web>`

### Produção editorial

- **Tipo de trabalho:** `<ficção, não ficção, artigo científico ou blog; condições da obra>`.
- **Entrega/unidade e versões:** `<caminhos de texto, material, revisão e versão final se definidos>`.
- **Condições pertinentes:** `<ficção: cânone/cronologia; não ficção: argumento/apoio; artigo: questão/método/fontes reais; blog: leitor/atualidade/canal escolhido>`.
- **Ambiente de colaboração:** `<ferramenta de IA e acesso a arquivos/fontes; chat web requer pacote versionado>`.
- **Publicação:** `<destino/autorização existente ou pendente; redação não autoriza publicar>`.

## 4. Fronteiras e Restrições Invioláveis

### Desenvolvimento de sistemas

- **Camadas ou domínios principais (se já conhecidos):** `<ex.: domain/ não importa infra/; UI só consome sdk/>`
- **Regras invioláveis (segurança, dados, tipagem, performance):**
  - `<ex.: zero uso de any ou supressões de linter>`
  - `<ex.: toda entrada externa validada por schema estrito>`
  - `<ex.: segredos nunca gravados em logs ou arquivos versionados>`
- **Erros recorrentes da IA neste repo (apenas se projeto existente):**
  - `<ex.: IA costuma misturar regra de negócio dentro de componentes de UI>`

### Produção editorial

- **Fronteiras:** `<papel das unidades, relação de apoio/continuidade, material restrito e revisão>`.
- **Restrições invioláveis:** `<atribuição, limites da inferência, voz/cronologia fixadas, uso/permissões e entrega; fonte da decisão>`.
- **Política factual/ficcional:** `<o que exige fonte consultada e o que permite criação interna ao cânone>`.
- **Incidentes observados:** `<data, unidade/versão, trecho, critério e fonte/ficha; nenhum se não houve>`.
- **Conflitos/lacunas:** `<decisão necessária antes de alterar regra/estrutura>`; iteração de escrita/revisão não é import circular.

## 5. Árbitro Cego e Evidências de Aceite

### Desenvolvimento de sistemas

- **Comando desejado ou já existente:** `<ex.: pnpm verify:harness / make check / cargo clippy && cargo test / checklist binário>`
- **O que esse comando precisa barrar obrigatoriamente:** `<ex.: erros de tipo estrito, warnings de linter, falhas de teste unitário/contrato>`

### Produção editorial

- **Critérios da unidade:** `<4–8 critérios específicos; pauta, extensão, apoio, continuidade, voz e entrega conforme aplicáveis>`.
- **Prova por critério:** `<trecho/passagem/ficha, versão, quem revisa e como registrar resultado>`.
- **Revisão independente exigida:** `<critério de independência; revisor definido ou pendente>`.
- **Automação escolhida:** `<comando real/diretório/cobertura ou sem runner>`; contagem/formato/link não provam argumento/sustentação.
- **Pendência e publicação:** `<critério sem fonte/revisão fica pendente; autorização de publicação separada>`.

## 6. Primeiro Passo Atômico

### Desenvolvimento de sistemas

- **Por onde queremos começar após o Anel 1 ficar verde:**
  - `[ ] Modo Descoberta (/descobrir)` — ainda precisamos desenhar arquitetura/contratos.
  - `[ ] Modo Execução (/executar)` — escopo fechado: `<descreva a 1ª entrega atômica>`.

### Produção editorial

- **Descoberta:** `<pauta, argumento, voz, estrutura ou pesquisa a decidir>`.
- **Execução:** `<unidade/versão, arquivos, contrato/pauta já aprovado e prova de saída>`.
- **Estado para retomada:** `<insumos disponíveis, lacunas, próximo passo indivisível e quem decide>`.
