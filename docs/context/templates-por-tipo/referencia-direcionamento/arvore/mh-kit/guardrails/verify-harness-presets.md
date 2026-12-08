# Presets de Árbitro Cego — TypeScript, Node.js e Rust (MH v2)

> **Exemplos condicionais:** estas receitas demonstram barreiras para ferramentas específicas; não prescrevem stack. Selecione somente as aplicáveis e confira as opções contra a versão escolhida pelo cliente antes de instalar. Não são homologação de versões atuais nem autorização para adicionar dependências.


> **Propósito:** Configurações mecânicas estritas prontas para instanciar no projeto-alvo logo no **Anel 1** e expandir nos **Anéis 2 e 3**.
> **Regra da Hierarquia das Barreiras:** Tudo o que estiver travado aqui consome **`0 tokens`** em `.context/` e bloqueia violações deterministicamente com código de saída `!= 0`.

---

## Seleção e prova por contexto

**Desenvolvimento de sistemas:** obtenha stack/versões, arquitetura, manifestos, comandos e decisões do cliente; selecione família e opções cobertas. Cada preset exige caso inválido, controle válido, comando/diretório/saída e alcance. Configuração ausente ou dependência nova exige decisão; não instalar a lista toda.

**Produção editorial:** famílias abaixo são inaplicáveis à revisão de texto, mesmo quando a obra trata de programação. Um componente técnico pode usar preset se pertence a escopo decidido e tem ambiente próprio. Para a obra, fixe critérios, fontes/fichas, versão e revisão; automação escolhida só cobre formato/contagem/referências declarados. Sem runner, não invente comando. Registre seleção/inaplicabilidade, prova e manutenção no árbitro/estado.

## 1. Stack TypeScript + Node.js

Use esta família somente com TS/Node e regras de ambiente escolhidos; os exemplos não definem a stack. Cada subseção é condicional à ferramenta/decisão correspondente.

### 1.1 Perfis Estritos de Compilação (`tsconfig`)
Segregue o ambiente de tipos para impedir em tempo de compilação que módulos puros ou serviços/CLIs headless acessem `window` ou `document`.

#### `tsconfig.base.json` (Contratos puros / Domínio Zero-I/O)
```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "lib": ["ES2022"],
    "types": [],
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "exactOptionalPropertyTypes": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noPropertyAccessFromIndexSignature": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true,
    "declaration": true,
    "declarationMap": true
  }
}
```

#### `tsconfig.node.json` (Node.js / CLI / Daemon Headless — Sem DOM)
```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "extends": "./tsconfig.base.json",
  "compilerOptions": {
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2022"],
    "types": ["node"]
  }
}
```

#### `tsconfig.browser.json` (Frontend / Web / Extensões Visuais)
```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "extends": "./tsconfig.base.json",
  "compilerOptions": {
    "lib": ["ES2022", "DOM", "DOM.Iterable"]
  }
}
```

---

### 1.2 Linter e Formatador Estrito (`biome.json`)
Bloqueia `any`, coerções/asserções não-nulas (`!`), variáveis/imports mortos e exige imports tipados explícitos, ignorando artefatos de build de Node e Rust.

```json
{
  "$schema": "https://biomejs.dev/schemas/1.9.4/schema.json",
  "files": {
    "ignore": [
      "node_modules/**",
      "dist/**",
      "build/**",
      "coverage/**",
      ".turbo/**",
      "target/**"
    ]
  },
  "organizeImports": {
    "enabled": true
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "suspicious": {
        "noExplicitAny": "error",
        "noImplicitAnyLet": "error",
        "noConsoleLog": "warn"
      },
      "style": {
        "useImportType": "error",
        "noNonNullAssertion": "error"
      },
      "correctness": {
        "noUnusedVariables": "error",
        "noUnusedImports": "error"
      }
    }
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  }
}
```

> **Proteção extra contra supressões no CI/Árbitro Cego:** Combine o linter acima com a verificação no auditor de fronteiras (`boundary-audit-spec.md`) ou `grep` falhando se houver `@ts-ignore`, `@ts-nocheck` ou `biome-ignore` sem autorização explícita.

---

### 1.3 Testes em Nível de Tipo (`test-d/` com Vitest `expectTypeOf` ou `tsd`)
Impede que a IA enfraqueça assinaturas públicas ou esquemas de contrato com tipos soltos enquanto mantém testes funcionais verdes.

#### Exemplo com Vitest (`vitest typecheck` — sem ferramenta extra)
```typescript
// tests/contracts.test-d.ts
import { assertType, describe, expectTypeOf, it } from 'vitest';
import type { DomainResult, UserInput } from '../src/contracts.js';

describe('Contrato estático de domínio', () => {
  it('rejeita tipagem frouxa e preserva discriminação de resultado', () => {
    expectTypeOf<UserInput>().not.toBeAny();
    expectTypeOf<DomainResult>().toMatchTypeOf<
      { readonly ok: true; readonly data: unknown } | { readonly ok: false; readonly code: string }
    >();

    // Prova negativa: chamada inválida deve falhar em tempo de compilação
    // @ts-expect-error — campo obrigatório ausente não pode compilar
    assertType<UserInput>({});
  });
});
```

---

### 1.4 Scripts de Árbitro Cego (`package.json` — TypeScript / Node.js)

#### Anel 1 e Anel 2 (Enxuto)
```json
{
  "scripts": {
    "lint": "biome check .",
    "check": "tsc --noEmit",
    "test": "vitest run",
    "test:types": "vitest typecheck",
    "verify:harness": "pnpm lint && pnpm check && pnpm test:types && pnpm test"
  }
}
```

#### Anel 3 (Industrial — com Higiene de Contexto e Auditoria de Fronteiras)
```json
{
  "scripts": {
    "lint": "biome check .",
    "check": "tsc --noEmit",
    "test": "vitest run",
    "test:types": "vitest typecheck",
    "harness:hygiene": "node scripts/harness/check-context-hygiene.mjs",
    "harness:boundaries": "node scripts/harness/check-boundaries.mjs",
    "verify:harness": "pnpm harness:hygiene && pnpm lint && pnpm check && pnpm test:types && pnpm test && pnpm harness:boundaries"
  }
}
```

> **Node.js sem dependências externas (scripts/CLIs minimalistas):**
> Substitua `vitest run` pelo runner nativo `node --test` e mantenha `tsc --noEmit` + `biome check .` no `verify:harness`.

---

## 2. Stack Rust (Crate Único ou Workspace)

Selecione somente no componente Rust e conforme política de erros/testes aprovada. Conferir compatibilidade com a versão antes de usar; não instalar Rust para texto editorial.

### 2.1 Política Estrita no `Cargo.toml` (Raiz do Workspace ou Crate)
Nega em tempo de compilação os principais atalhos perigosos gerados por LLMs em Rust (`unwrap`, `expect`, `panic`, `todo`, `unimplemented`), forçando propagação explícita de `Result<T, E>`.

```toml
# Em workspace: use [workspace.lints.*] e adicione `[lints] workspace = true` em cada crate membro.
# Em crate único: troque `workspace.lints` por `lints`.

[workspace.lints.rust]
unsafe_code = "warn"
missing_debug_implementations = "warn"
unused_must_use = "deny"

[workspace.lints.clippy]
unwrap_used = "deny"
expect_used = "deny"
panic = "deny"
todo = "deny"
unimplemented = "deny"
dbg_macro = "deny"
print_stdout = "warn"
```

> **Nos testes unitários (`#[cfg(test)]`):** Se quiser permitir `expect`/`unwrap` apenas dentro de módulos de teste sem enfraquecer o código de produção, use um arquivo `clippy.toml` na raiz com:
> ```toml
> allow-unwrap-in-tests = true
> allow-expect-in-tests = true
> ```

### 2.2 Formatação Determinística (`rustfmt.toml`)
```toml
edition = "2021"
max_width = 100
newline_style = "Unix"
use_field_init_shorthand = true
use_try_shorthand = true
```

### 2.3 Comandos do Árbitro Cego em Rust
Encadeamento recomendado (em `Makefile`, `justfile` ou script de CI):

```bash
# Anel 1 / Anel 2 (Rust puro)
cargo fmt --all -- --check \
  && cargo clippy --workspace --all-targets -- -D warnings \
  && cargo test --workspace
```

```bash
# Anel 3 (Rust + Higiene de Contexto + Auditoria de Fronteiras)
node scripts/harness/check-context-hygiene.mjs \
  && cargo fmt --all -- --check \
  && cargo clippy --workspace --all-targets -- -D warnings \
  && cargo test --workspace \
  && node scripts/harness/check-boundaries.mjs
```

---

## 3. Stack Híbrida: Monorepo TypeScript/Node + Rust

Selecione somente quando os contratos cruzados e a organização híbrida existirem no cliente; ferramentas de geração exigem decisão. Para outro arranjo, mantenha os gates que cobrem os componentes reais.

### 3.1 Paridade Estática de Contratos (Rust $\rightarrow$ TypeScript)
Evite duplicar DTOs e envelopes IPC manualmente entre Rust e TypeScript. Exporte os tipos diretamente a partir das structs Rust usando `ts-rs` (ou `specta`) e valide no Árbitro Cego que os arquivos gerados não têm divergência:

```rust
use serde::{Deserialize, Serialize};
use ts_rs::TS;

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[ts(export, export_to = "../../shared/src/generated/")]
pub struct RpcErrorDto {
    pub code: String,
    pub message: String,
    pub recoverable: bool,
}
```

- **Gate de Paridade:** No comando do Árbitro Cego, execute `cargo test --workspace` (que regenera os `.ts` de `ts-rs`) seguido de `git diff --exit-code packages/*/shared/src/generated/` no CI para falhar se um tipo Rust foi alterado sem atualizar os contratos TypeScript.

### 3.2 Comando Único Unificado (`package.json` na raiz do Monorepo)
```json
{
  "scripts": {
    "lint:ts": "biome check .",
    "check:ts": "turbo run check",
    "test:types": "turbo run test:types",
    "test:ts": "turbo run test",
    "fmt:rust": "cargo fmt --all -- --check",
    "lint:rust": "cargo clippy --workspace --all-targets -- -D warnings",
    "test:rust": "cargo test --workspace",
    "harness:hygiene": "node scripts/harness/check-context-hygiene.mjs",
    "harness:boundaries": "node scripts/harness/check-boundaries.mjs",
    "verify:ts": "pnpm lint:ts && pnpm check:ts && pnpm test:types && pnpm test:ts",
    "verify:rust": "pnpm fmt:rust && pnpm lint:rust && pnpm test:rust",
    "verify:harness": "pnpm harness:hygiene && pnpm verify:ts && pnpm verify:rust && pnpm harness:boundaries"
  }
}
```

### 3.3 Isolamento de Diretórios entre Node e Rust
Garanta no `.gitignore` e em `biome.json` que as pastas de build nunca colidam nem sejam varridas por linters errados:
- **Node/TS:** `node_modules/`, `dist/`, `.turbo/`, `coverage/`
- **Rust:** `target/`

---

## 4. Checklist Rápido de Calibração do Preset

Marque só itens selecionados; os demais têm inaplicabilidade registrada. Os exemplos técnicos permanecem condicionais à stack e à versão escolhida. Em editorial, confira critério, evidência localizada, revisor/versão/resultado e alcance das ferramentas; pendência impede aprovação do item dependente.

- [ ] Compilador TS com `strict`, `exactOptionalPropertyTypes` e `noUncheckedIndexedAccess` ativos.
- [ ] Módulos Node/CLI/Daemon compilam sem `"DOM"` em `compilerOptions.lib`.
- [ ] `biome.json` rejeita `noExplicitAny`, `noNonNullAssertion` e imports não utilizados como `error`.
- [ ] `Cargo.toml` nega `unwrap_used`, `expect_used`, `panic`, `todo` e `unimplemented` em código de produção.
- [ ] O comando único `verify:harness` encadeia todas as etapas com `&&` (fail-fast) e retorna `exit 0` no estado limpo.
Após mudança de versão, arquitetura ou regra, rever opções e executar casos afetados; preservar prova anterior e atualizar árbitro/estado. Esta matriz não valida versões atuais de ferramentas nem substitui a documentação da versão adotada.
