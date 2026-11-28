# Briefing de Projeto — Coordenadas de Arranque (MH v2)

## Contexto da entrega

- **Tipo:** desenvolvimento de sistemas em monorepo poliglota ou produção editorial.
- **Escopo:** caminhos/entrega abrangidos; documentação técnica segue sistemas. Obra independente recebe escopo próprio decidido explicitamente.
- **Perfil existente:** caminho do guia local, se já adotado; regras e personalizações que devem ser preservadas.
- **Se sistemas:** componentes, contratos públicos, persistência e gates existentes, conforme aplicáveis.
- **Se editorial:** objetivo/público, gênero, unidade textual, política de fontes, critérios e revisão; ferramenta de publicação somente quando escolhida.

As coordenadas abaixo continuam sendo o briefing comum. Campos de stack e build são preenchidos apenas quando aplicáveis; na escrita, registre ferramentas e aceite editorial em seu lugar.


> **Como usar:** Preencha os 6 blocos abaixo em texto direto (pode ser em tópicos curtos; se algo ainda estiver em aberto, escreva `A DEFINIR NO /descobrir`). Cole este bloco preenchido logo abaixo do prompt `bootstrap/01-ativar-anel-1.md`.

---

## 1. Identidade, Objetivo e Não-Objetivos
- **Nome do projeto:** `<nome-do-projeto>`
- **Estado atual:** `[ ] Novo do zero` | `[ ] Repositório existente / legado`
- **Objetivo central (1–2 frases):** `<qual problema concreto resolve e para quem>`
- **Não-Objetivos explícitos (o que NÃO vamos construir agora):**
  - `<ex.: não criar painel admin web nesta fase>`
  - `<ex.: não suportar multi-tenant no MVP>`

## 2. Stack, Runtimes e Dependências Autorizadas
- **Linguagem(ns) e versão(ões):** `<ex.: TypeScript 5.x (Node 22), Rust 1.8x, Python 3.12, ou N/A (não-código)>`
- **Frameworks / Bibliotecas núcleo autorizadas:** `<ex.: Svelte 5, Zod, Vitest, Biome>`
- **Gerenciador de pacotes / build:** `<ex.: pnpm, cargo, uv, dotnet>`
- **Restrição de dependências:** `<ex.: proibido instalar bibliotecas de runtime sem aprovação via Stop & Ask>`

## 3. Superfícies, Arquétipos e Ambiente de Execução
- **Tipo de produto / arquétipos:** `<ex.: API REST, CLI, Web SPA, Desktop Tauri, Daemon headless, Monorepo, Pesquisa/Documento>`
- **Sistemas operacionais / alvos:** `<ex.: Linux/Windows/macOS, Browser, Android, Servidor OCI>`
- **Ferramenta de IA principal usada aqui:** `<ex.: Claude Code, Cursor, Copilot Agent, Windsurf, Gemini CLI, Chat Web>`

## 4. Fronteiras Arquiteturais e Proibições Invioláveis
- **Camadas ou domínios principais (se já conhecidos):** `<ex.: domain/ não importa infra/; UI só consome sdk/>`
- **Regras invioláveis (segurança, dados, tipagem, performance):**
  - `<ex.: zero uso de any ou supressões de linter>`
  - `<ex.: toda entrada externa validada por schema estrito>`
  - `<ex.: segredos nunca gravados em logs ou arquivos versionados>`
- **Erros recorrentes da IA neste repo (apenas se projeto existente):**
  - `<ex.: IA costuma misturar regra de negócio dentro de componentes de UI>`

## 5. Comando do Árbitro Cego (Validação Objetiva)
- **Comando desejado ou já existente:** `<ex.: pnpm verify:harness / make check / cargo clippy && cargo test / checklist binário>`
- **O que esse comando precisa barrar obrigatoriamente:** `<ex.: erros de tipo estrito, warnings de linter, falhas de teste unitário/contrato>`

## 6. Primeiro Passo Atômico
- **Por onde queremos começar após o Anel 1 ficar verde:**
  - `[ ] Modo Descoberta (/descobrir)` — ainda precisamos desenhar arquitetura/contratos.
  - `[ ] Modo Execução (/executar)` — escopo fechado: `<descreva a 1ª entrega atômica>`.