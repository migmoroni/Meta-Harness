# Guia — Limites invioláveis

> **Aplicação vigente:** o molde operacional admite aceite editorial por critérios, evidências e revisão em sessão limpa quando não houver runner. As referências técnicas abaixo explicam o caso de sistemas; não exigem comando fictício, tipos ou imports em escrita. O conteúdo original é mantido como referência, com a adaptação no molde.


Defina objetivo e não-objetivos, ferramentas autorizadas, fronteiras e aceite a partir da inspeção do cliente. Os exemplos de linguagens, arquitetura e persistência demonstram como preencher; não são políticas instaladas. Cada INV precisa de evidência local.

## Quando e como aplicar

Anel 1, com curadoria humana; detalhes extensos migram para topologia no Anel 2.

Use o [molde operacional](../../../template-base/templates/anel-1/invariants.tpl.md) para preencher `.context/invariants.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Invariantes do Projeto — <NOME DO PROJETO>

> **Regra deste arquivo:** Teto rígido de **1.000 tokens** no Anel 1 (ou **2.500 tokens** somados a `directory-topology.md` nos Anéis 2–3).
> Registre **apenas** verdades estruturais, fronteiras e proibições verificáveis que não podem ser inferidas olhando o código.
> **Proibido:** conselhos genéricos ("escreva código limpo", "use boas práticas", "seja modular").

---

## 1. Identidade, Objetivo e Não-Objetivos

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

---

## 2. Comando do Árbitro Cego (Gate Obrigatório)

Nenhuma alteração é considerada concluída sem executar o comando abaixo no terminal e obter código de saída **`0`**:

```bash
<ex.: pnpm verify:harness  |  make check  |  cargo clippy -- -D warnings && cargo test  |  ruff check . && pyright && pytest>
```

- **Regra de Validação:** Se o comando retornar saída diferente de `0`, corrija a causa raiz sem alterar contratos aprovados, sem relaxar tipagem e sem silenciar avisos do linter.
<!-- Para projetos não-código, substitua o bloco bash por 3 a 5 critérios binários (SIM/NÃO) verificáveis em sessão limpa de /auditar. -->

---

## 3. Fronteiras Estruturais e Direção de Dependências

<!-- No Anel 2+, detalhes extensos de pastas migram para .context/directory-topology.md -->

- **Direção Unidirecional Obrigatória:** `<ex.: UI/Adapters -> Aplicação -> Domínio (zero imports externos)>`
- **Mapa Rápido de Fronteiras:**
  - `<pasta/camada A>`: `<responsabilidade exata>` | **Pode importar:** `<...>` | **Proibido importar:** `<...>`
  - `<pasta/camada B>`: `<responsabilidade exata>` | **Pode importar:** `<...>` | **Proibido importar:** `<...>`
  - `<pasta/camada C>`: `<responsabilidade exata>` | **Pode importar:** `<...>` | **Proibido importar:** `<...>`

---

## 4. Leis Invioláveis (Restrições Negativas)

> Use os códigos `INV-XX` para rastreabilidade em recusas (Protocolo de Recusa) e auditorias (`/auditar`).

1. **`INV-01` (Integridade Estática):** `<ex.: Proibido uso de any, casts inseguros (as unknown as T) ou supressões de linter (@ts-ignore, eslint-disable, biome-ignore, #[allow(...)], # noqa).>`
2. **`INV-02` (Fronteira de Dados):** `<ex.: Toda entrada externa (HTTP, CLI, IPC, arquivo, env) deve ser validada por schema estrito na fronteira antes de alcançar a lógica de domínio.>`
3. **`INV-03` (Controle de Dependências):** `<ex.: Proibido instalar novas bibliotecas externas ou alterar versões major sem aprovação humana prévia via Stop & Ask.>`
4. **`INV-04` (Segurança e Segredos):** `<ex.: Chaves privadas, tokens e credenciais nunca podem ser hardcoded, logados ou gravados em arquivos versionados no Git.>`
5. **`INV-05` (Regra Específica de Domínio):** `<ex.: Módulos headless/daemon não podem referenciar DOM, window ou bibliotecas de UI.>`

---

## 5. Convenções Críticas de Nomenclatura e Erro

<!-- Liste apenas convenções que divergem do óbvio ou costumam gerar deriva semântica. No Anel 3, migre detalhes extensos para .context/glossary.md -->

- **Padrão de Nomes (Pacotes / Módulos / Arquivos):** `<ex.: kebab-case para arquivos, @escopo/<dominio>-<camada> para pacotes>`
- **Padrão de Erros:** `<ex.: Todos os erros de domínio retornam/lançam AppError com códigos canônicos ERR_<DOMINIO>_<MOTIVO>; proibido engolir exceções com catch vazio>`
- **Idioma do Código vs. Documentação:** `<ex.: Código, identificadores e commits em inglês; docs de .context/ em português>`

<!--
CHECKLIST DE CURADORIA HUMANA (remova este comentário após preencher):
[ ] Alguma regra acima já está 100% garantida pelo compilador ou linter? Se sim, encurte para 1 linha de referência.
[ ] Existe alguma frase vaga ("código limpo", "alta qualidade")? Apague.
[ ] O arquivo final tem menos de 1.000 tokens (~700 palavras)?
-->