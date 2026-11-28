# Preset opcional: verificação TypeScript, Node.js e Rust

Este perfil reúne exemplos de configuração que estavam dispersos na matriz antiga. Use somente se a instância adotar essas ferramentas e a política correspondente. Confira a versão instalada antes de copiar: flags, lints e formatos podem evoluir. Um projeto JavaScript puro, uma biblioteca Python ou um repositório documental não herda estas regras.

## TypeScript: perfis de tipos por ambiente

Se houver módulos executados em ambientes diferentes, considere separar as bibliotecas de tipos. A opção `lib` define quais APIs globais o compilador conhece; `DOM` inclui tipos de navegador. Isso ajuda a detectar uso acidental de `window` em código sem navegador, mas não substitui teste de runtime nem auditoria de imports. Veja a [referência oficial de `lib`](https://www.typescriptlang.org/tsconfig/lib.html) e das [opções de checagem](https://www.typescriptlang.org/tsconfig/).

`tsconfig.base.json`, exemplo de ponto de partida:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "strict": true,
    "exactOptionalPropertyTypes": true,
    "noUncheckedIndexedAccess": true
  }
}
```

Somente se existir uma parte headless e outra de navegador, `tsconfig.headless.json`:

```json
{
  "extends": "./tsconfig.base.json",
  "compilerOptions": { "lib": ["ES2022"] }
}
```

`tsconfig.browser.json`:

```json
{
  "extends": "./tsconfig.base.json",
  "compilerOptions": { "lib": ["ES2022", "DOM"] }
}
```

Inclua `include`, `references`, tipos de Node e opções de módulo conforme o projeto real. Não imponha `strict` a um legado sem avaliar o custo de migração; se essa for a direção escolhida, registre a transição e os gates por etapa.

## Node.js: runner existente ou nativo

Se a suíte usa `node:test`, `node --test` executa os arquivos de teste reconhecidos pelo runtime. Consulte a [documentação do runner](https://nodejs.org/api/test.html) para a versão instalada. Caso o projeto já use outro runner, preserve-o. Um script agregado só deve chamar comandos que existem:

```json
{
  "scripts": {
    "verify:harness": "npm run lint && npm run typecheck && npm test"
  }
}
```

## Rust: lints locais

Se a equipe decidir negar `unwrap` em código de produção, uma configuração de workspace pode ser:

```toml
[workspace]
members = ["crates/*"]

[workspace.lints.clippy]
unwrap_used = "deny"
```

Cada crate que herda a configuração precisa declarar:

```toml
[lints]
workspace = true
```

A [documentação de workspaces do Cargo](https://doc.rust-lang.org/cargo/reference/workspaces.html) descreve a herança e seus requisitos de versão; a [documentação do Clippy](https://doc.rust-lang.org/stable/clippy/) explica as lints disponíveis. Ajuste a política para testes e código legado; não negue `panic`, `unsafe` ou `expect` por regra do meta-harness. Um gate possível, se Cargo e Clippy estiverem instalados e configurados, é:

```bash
cargo fmt --all -- --check && cargo clippy --workspace --all-targets -- -D warnings && cargo test --workspace
```

## Monorepo TS/Rust

Execute os gates pertinentes de cada parte. Se um contrato for compartilhado entre linguagens, acrescente uma prova de paridade específica: geração de tipos, teste de serialização cruzada ou comparação de artefato gerado. A ferramenta e os caminhos dependem do repositório; a existência de TS e Rust no mesmo monorepo, por si só, não exige DTO compartilhado.

Ao ativar qualquer regra deste perfil, registre a decisão em `.context/invariants.md` ou na ADR local, configure o comando real e teste uma violação e um caso válido.
