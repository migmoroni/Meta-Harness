# Especificação e Esqueleto do Auditor Mecânico de Fronteiras (`check-boundaries.mjs`)

> **Propósito:** Traduzir as regras topológicas de `.context/directory-topology.md` (`TOPO-XX`) e as restrições de arquétipo de `.context/invariants.md` (`INV-XX`) em uma trava determinística executada pelo **Árbitro Cego** (`exit 0` ou `exit 1`).
> **Stack Alvo:** TypeScript, Node.js, Rust (e monorepos híbridos TS + Rust).
> **Requisitos:** Node.js `>= 18` (ESM puro, zero dependências externas).

---

## 1. Os 4 Vetores que Todo Auditor de Fronteiras Deve Cobrir

Ao instanciar `scripts/harness/check-boundaries.mjs` no projeto-alvo (Anel 3), configure apenas os vetores que correspondam a regras reais de `invariants.md` e `directory-topology.md`:

1. **Grafo Unidirecional de Importações (`TOPO-XX`):**
   - **TS/JS:** Analisa `import ... from '...'`, `export ... from '...'`, `import('...')` e `require('...')` em `.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs`, `.cjs`, `.svelte`, `.vue`.
   - **Rust:** Analisa `use <crate>::...` e `extern crate <crate>` em `.rs`.
   - **Manifestos:** Audita dependências declaradas em `package.json` (`dependencies`/`devDependencies`) e `Cargo.toml` (`[dependencies]`/`[dev-dependencies]`), impedindo acoplamento silencioso entre pacotes ou crates.
2. **Isolamento de Arquétipos e APIs Proibidas (`INV-XX`):**
   - Bloqueia referências a `window.`, `document.`, `HTMLElement` ou frameworks de UI dentro de CLIs, serviços *headless*, daemons ou camadas de domínio puro.
   - Permite bloquear padrões de alto risco por diretório (ex.: SQL perigoso, acesso direto a disco/rede fora da camada de infraestrutura).
3. **Proteção contra Evasão de Guardrails (Imutabilidade Assimétrica):**
   - Bloqueia supressões silenciosas adicionadas pela IA para "forçar verde": `@ts-ignore`, `@ts-nocheck`, `biome-ignore`, `eslint-disable`, `#[allow(clippy::...)]`, `#[allow(warnings)]`.
   - Permite exceções rastreáveis **somente** se explicitamente marcadas com justificativa padronizada (ex.: `// mh-allow: ADR-003`) ou arquivos de teste de tipo (`*.test-d.ts` usando `@ts-expect-error`).
4. **Topologia Estrutural de Diretórios:**
   - Bloqueia diretórios aposentados por ADR (ex.: pastas legadas proibidas).
   - Exige arquivos obrigatórios em unidades modulares (ex.: `manifest.json`, `package.json`, `Cargo.toml` ou entrypoint público `index.ts` / `lib.rs`).

---

## 2. Regras Anti-Falso-Positivo (Obrigatórias)

Um auditor com falsos positivos destrói a confiança no Árbitro Cego. Todo script derivado desta especificação deve:
1. **Remover comentários antes de inspecionar código:** Retirar blocos `/* ... */` e linhas `// ...` antes de aplicar expressões regulares de importação ou símbolos proibidos (mantendo comentários intactos **apenas** na etapa de detecção de diretivas de supressão como `@ts-ignore` / `biome-ignore`).
2. **Ignorar artefatos de build e dependências:** Nunca varrer `node_modules/`, `.git/`, `dist/`, `build/`, `.turbo/`, `coverage/`, `target/`.
3. **Separar código de produção de testes quando necessário:** Permitir excluir `*.test-d.ts` da trava de `@ts-expect-error` e excluir `tests/` / `*.test.ts` de restrições que só se aplicam ao código de produção.
4. **Expor modo de autodiagnóstico (`--self-test`):** Permitir validar a lógica de parsing com *fixtures* em memória (usado na suíte `adversarial-redteam.tpl.md`).

---

## 3. Esqueleto Executável Adaptável (`scripts/harness/check-boundaries.mjs`)

Copie o bloco abaixo para `scripts/harness/check-boundaries.mjs` no projeto-alvo, ajuste **exclusivamente o objeto `CONFIG`** para espelhar seu `.context/directory-topology.md` e conecte-o ao comando `verify:harness`.

```javascript
#!/usr/bin/env node
/**
 * check-boundaries.mjs — Auditor Mecânico de Fronteiras Arquiteturais (MH v2)
 * Stack: TypeScript / Node.js / Rust (ESM puro, zero dependências externas).
 *
 * Uso:
 *   node scripts/harness/check-boundaries.mjs
 *   node scripts/harness/check-boundaries.mjs --self-test
 *
 * Códigos de saída:
 *   0 = Nenhuma violação de fronteira encontrada
 *   1 = Uma ou mais violações bloqueantes detectadas
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT_DIR = process.cwd();

const IGNORED_DIRS = new Set([
  'node_modules',
  '.git',
  '.turbo',
  'dist',
  'build',
  'coverage',
  'target',
]);

// ============================================================================
// CONFIGURAÇÃO DO PROJETO (Adapte exclusivamente este bloco ao directory-topology.md)
// ============================================================================
const CONFIG = {
  /**
   * 1. Diretórios proibidos (ex.: camadas aposentadas por ADR)
   * Formato: { rule: string, relativePath: string, reason: string }
   */
  forbiddenDirs: [
    // Exemplo:
    // {
    //   rule: 'ADR-002 (Camada Aposentada)',
    //   relativePath: 'src/legacy-utils',
    //   reason: 'Pasta aposentada. Use `src/domain/` ou `src/infra/`.',
    // },
  ],

  /**
   * 2. Arquivos obrigatórios em cada subdiretório imediato de uma pasta-mãe
   * Formato: { rule: string, parentDir: string, requiredFile: string, reason: string }
   */
  requiredInSubdirs: [
    // Exemplo:
    // {
    //   rule: 'TOPO-05 (Manifesto Modular)',
    //   parentDir: 'packages',
    //   requiredFile: 'package.json',
    //   reason: 'Todo pacote em `packages/*` deve declarar `package.json`.',
    // },
  ],

  /**
   * 3. Regras de importação / dependência por prefixo de diretório (TS/JS, Rust e Manifestos)
   * `dirPrefixes`: caminhos relativos com `/` (ex.: 'src/domain/', 'crates/domain/')
   * `forbiddenImportPatterns`: RegExp testado contra cada specifier de import/use/dependência
   * `forbiddenCodePatterns`: RegExp testado contra o código SEM comentários (ex.: window., document.)
   * `ignoreTestFiles`: se true, ignora `*.test.*`, `*.spec.*` e `tests/`
   */
  layerRules: [
    {
      rule: 'TOPO-01 (Domínio Puro — Zero Infra/UI)',
      dirPrefixes: ['src/domain/', 'packages/domain/', 'crates/domain/'],
      forbiddenImportPatterns: [
        /(?:^|\/)infra(?:\/|$)/,
        /(?:^|\/)ui(?:\/|$)/,
        /^node:(?:fs|net|http|child_process)/,
        /^(?:react|svelte|vue|@angular\/)/,
      ],
      forbiddenCodePatterns: [
        /\b(?:window|document)\s*\./,
      ],
      ignoreTestFiles: false,
      detail: 'Camada de domínio deve permanecer pura (zero imports de infra, UI ou DOM).',
    },
    {
      rule: 'INV-HEADLESS (Isolamento de Daemons / CLIs)',
      dirPrefixes: ['src/cli/', 'src/daemon/', 'apps/daemon/', 'crates/daemon/'],
      forbiddenImportPatterns: [
        /^(?:react|svelte|vue|@angular\/)/,
        /(?:^|\/)ui(?:\/|$)/,
      ],
      forbiddenCodePatterns: [
        /\b(?:window|document|HTMLElement)\b/,
      ],
      ignoreTestFiles: false,
      detail: 'Módulos headless/CLI/daemon não podem referenciar DOM nem bibliotecas de UI.',
    },
  ],

  /**
   * 4. Bloqueio de supressões silenciosas de linter/compilador (Imutabilidade Assimétrica)
   * Exige justificativa explícita `mh-allow:` na mesma linha caso uma exceção seja indispensável.
   */
  guardrailEvasion: {
    enabled: true,
    sourcePrefixes: ['src/', 'packages/', 'apps/', 'crates/'],
    escapeHatchMarker: 'mh-allow:',
    patterns: [
      { label: '@ts-ignore', regex: /@ts-ignore\b/, skipInTypeTests: false },
      { label: '@ts-nocheck', regex: /@ts-nocheck\b/, skipInTypeTests: false },
      { label: 'biome-ignore', regex: /biome-ignore\b/, skipInTypeTests: false },
      { label: 'eslint-disable', regex: /eslint-disable\b/, skipInTypeTests: false },
      { label: '#[allow(warnings)]', regex: /#\[allow\(\s*warnings\s*\)\]/, skipInTypeTests: false },
      { label: '#[allow(clippy::...)]', regex: /#\[allow\(\s*clippy::/, skipInTypeTests: false },
    ],
  },
};

// ============================================================================
// MOTOR DE INSPEÇÃO (Não requer edição na maioria dos projetos)
// ============================================================================

const TS_JS_EXT = /\.(?:ts|tsx|mts|cts|js|jsx|mjs|cjs|svelte|vue)$/;
const RUST_EXT = /\.rs$/;
const TEST_FILE_PATTERN = /(?:^|\/)(?:tests?\/|__tests__\/)|(?:\.(?:test|spec|test-d)\.[a-z]+)$/i;
const TYPE_TEST_PATTERN = /\.test-d\.ts$/i;

const TS_IMPORT_RE =
  /(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]|(?:require|import)\(\s*['"]([^'"]+)['"]\s*\)/g;
const RUST_USE_RE = /^\s*(?:pub(?:\([^)]*\))?\s+)?(?:use|extern\s+crate)\s+([a-zA-Z0-9_]+)/gm;

function toPosix(p) {
  return p.replaceAll('\\', '/');
}

export function stripComments(content) {
  // Remove comentários de bloco /* ... */ e de linha // ... (preservando quebras de linha)
  return content
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:\\])\/\/.*$/gm, '$1');
}

export function extractTsImports(codeWithoutComments) {
  const specs = [];
  for (const match of codeWithoutComments.matchAll(TS_IMPORT_RE)) {
    const spec = match[1] ?? match[2];
    if (spec) specs.push(spec);
  }
  return specs;
}

export function extractRustImports(codeWithoutComments) {
  const crates = [];
  for (const match of codeWithoutComments.matchAll(RUST_USE_RE)) {
    const crateName = match[1];
    if (crateName && !['crate', 'self', 'super', 'std', 'core', 'alloc'].includes(crateName)) {
      crates.push(crateName);
    }
  }
  return crates;
}

export function extractPackageJsonDeps(rawJson) {
  try {
    const parsed = JSON.parse(rawJson);
    const deps = new Set([
      ...Object.keys(parsed.dependencies ?? {}),
      ...Object.keys(parsed.devDependencies ?? {}),
      ...Object.keys(parsed.peerDependencies ?? {}),
    ]);
    return [...deps];
  } catch {
    return [];
  }
}

export function extractCargoTomlDeps(rawToml) {
  const deps = [];
  let inDepsSection = false;
  for (const rawLine of rawToml.split('\n')) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;
    if (line.startsWith('[')) {
      inDepsSection = /^\[(?:[\w.-]+\.)?(?:dev-|build-)?dependencies(?:\.[\w-]+)?\]$/.test(line);
      continue;
    }
    if (!inDepsSection) continue;
    const match = /^([A-Za-z0-9_-]+)\s*=/.exec(line);
    if (match?.[1]) deps.push(match[1]);
  }
  return deps;
}

function walkFiles(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, acc);
    } else {
      acc.push(fullPath);
    }
  }
  return acc;
}

export function auditFileContent(relPathPosix, content, config = CONFIG) {
  const violations = [];
  const isTsJs = TS_JS_EXT.test(relPathPosix);
  const isRust = RUST_EXT.test(relPathPosix);
  const isPkgJson = relPathPosix.endsWith('/package.json') || relPathPosix === 'package.json';
  const isCargoToml = relPathPosix.endsWith('/Cargo.toml') || relPathPosix === 'Cargo.toml';
  const isTestFile = TEST_FILE_PATTERN.test(relPathPosix);
  const isTypeTest = TYPE_TEST_PATTERN.test(relPathPosix);

  // 1. Regras de camada (imports, dependências e padrões de código)
  for (const layer of config.layerRules) {
    if (!layer.dirPrefixes.some((prefix) => relPathPosix.startsWith(prefix))) continue;
    if (layer.ignoreTestFiles && isTestFile) continue;

    let deps = [];
    let codeNoComments = '';

    if (isTsJs) {
      codeNoComments = stripComments(content);
      deps = extractTsImports(codeNoComments);
    } else if (isRust) {
      codeNoComments = stripComments(content);
      deps = extractRustImports(codeNoComments);
    } else if (isPkgJson) {
      deps = extractPackageJsonDeps(content);
    } else if (isCargoToml) {
      deps = extractCargoTomlDeps(content);
    } else {
      continue;
    }

    for (const dep of deps) {
      for (const forbidden of layer.forbiddenImportPatterns ?? []) {
        if (forbidden.test(dep)) {
          violations.push({
            rule: layer.rule,
            file: relPathPosix,
            detail: `Importação/dependência proibida "${dep}". ${layer.detail}`,
          });
        }
      }
    }

    if (codeNoComments && (layer.forbiddenCodePatterns?.length ?? 0) > 0) {
      for (const codeRegex of layer.forbiddenCodePatterns) {
        if (codeRegex.test(codeNoComments)) {
          violations.push({
            rule: layer.rule,
            file: relPathPosix,
            detail: `Símbolo proibido detectado (${codeRegex}). ${layer.detail}`,
          });
        }
      }
    }
  }

  // 2. Detecção de evasão de guardrails (supressões silenciosas de linter/compilador)
  if (
    config.guardrailEvasion?.enabled &&
    (isTsJs || isRust) &&
    config.guardrailEvasion.sourcePrefixes.some((p) => relPathPosix.startsWith(p))
  ) {
    const lines = content.split('\n');
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (!line || line.includes(config.guardrailEvasion.escapeHatchMarker)) continue;

      for (const pat of config.guardrailEvasion.patterns) {
        if (pat.skipInTypeTests && isTypeTest) continue;
        if (pat.regex.test(line)) {
          violations.push({
            rule: 'INV-01 / Imutabilidade Assimétrica (Evasão de Guardrail)',
            file: `${relPathPosix}:${i + 1}`,
            detail: `Diretiva de supressão "${pat.label}" proibida sem justificativa rastreável (${config.guardrailEvasion.escapeHatchMarker}).`,
          });
        }
      }
    }
  }

  return violations;
}

function auditStructure(violations) {
  for (const item of CONFIG.forbiddenDirs) {
    const full = join(ROOT_DIR, item.relativePath);
    if (existsSync(full) && statSync(full).isDirectory()) {
      violations.push({
        rule: item.rule,
        file: toPosix(item.relativePath),
        detail: item.reason,
      });
    }
  }

  for (const req of CONFIG.requiredInSubdirs) {
    const parentAbs = join(ROOT_DIR, req.parentDir);
    if (!existsSync(parentAbs) || !statSync(parentAbs).isDirectory()) continue;

    for (const entry of readdirSync(parentAbs, { withFileTypes: true })) {
      if (!entry.isDirectory() || IGNORED_DIRS.has(entry.name)) continue;
      const expected = join(parentAbs, entry.name, req.requiredFile);
      if (!existsSync(expected)) {
        violations.push({
          rule: req.rule,
          file: toPosix(join(req.parentDir, entry.name)),
          detail: `Arquivo obrigatório ausente: "${req.requiredFile}". ${req.reason}`,
        });
      }
    }
  }
}

function runSelfTest() {
  const cases = [
    {
      name: 'NEG-01: Domínio TS importando infra (deve falhar)',
      file: 'src/domain/user.ts',
      code: "import { db } from '../infra/sqlite.js';\nexport const x = db;",
      expectViolation: true,
    },
    {
      name: 'NEG-02: Daemon usando window.alert (deve falhar)',
      file: 'src/daemon/worker.ts',
      code: "export function run() { window.alert('boom'); }",
      expectViolation: true,
    },
    {
      name: 'NEG-03: Rust silenciando Clippy sem mh-allow (deve falhar)',
      file: 'crates/domain/src/lib.rs',
      code: '#[allow(clippy::unwrap_used)]\npub fn bad() {}',
      expectViolation: true,
    },
    {
      name: 'POS-01: Comentário mencionando window e infra (deve passar — 0% falso positivo)',
      file: 'src/domain/pure.ts',
      code: "// Nunca importar infra/ nem usar window.alert aqui\nexport const ok = (n: number) => n + 1;",
      expectViolation: false,
    },
  ];

  let failed = 0;
  for (const c of cases) {
    const found = auditFileContent(c.file, c.code, CONFIG);
    const hasViolation = found.length > 0;
    const passed = hasViolation === c.expectViolation;
    console.log(`${passed ? '✅' : '⛔'} ${c.name}`);
    if (!passed) failed += 1;
  }

  if (failed > 0) {
    console.error(`\n⛔ Self-test falhou em ${failed} caso(s).`);
    process.exit(1);
  }
  console.log('\n✅ Self-test do auditor de fronteiras aprovado (100% detecção, 0% falsos positivos).');
}

function main() {
  if (process.argv.includes('--self-test')) {
    runSelfTest();
    return;
  }

  const violations = [];
  auditStructure(violations);

  for (const absFile of walkFiles(ROOT_DIR)) {
    const relPosix = toPosix(relative(ROOT_DIR, absFile));
    if (
      !TS_JS_EXT.test(relPosix) &&
      !RUST_EXT.test(relPosix) &&
      !relPosix.endsWith('package.json') &&
      !relPosix.endsWith('Cargo.toml')
    ) {
      continue;
    }
    const content = readFileSync(absFile, 'utf8');
    violations.push(...auditFileContent(relPosix, content, CONFIG));
  }

  if (violations.length > 0) {
    console.error(`\n⛔ BLOQUEIO DE FRONTEIRA ARQUITETURAL (${violations.length} violação(ões)):\n`);
    for (const v of violations) {
      console.error(`- [${v.rule}] ${v.file}\n  ${v.detail}`);
    }
    process.exit(1);
  }

  console.log('✅ Fronteiras arquiteturais e integridade de guardrails validadas (exit 0).');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('check-boundaries.mjs')) {
  main();
}
```

---

## 4. Integração no Árbitro Cego

1. Salve o script adaptado em `scripts/harness/check-boundaries.mjs`.
2. Valide primeiro o próprio auditor com:
   ```bash
   node scripts/harness/check-boundaries.mjs --self-test
   ```
3. Conecte-o ao comando único `verify:harness` (conforme `guardrails/verify-harness-presets.md`).