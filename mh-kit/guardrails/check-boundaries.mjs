#!/usr/bin/env node
/**
 * check-boundaries.mjs — Auditor Mecânico de Fronteiras Arquiteturais (MH)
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
const SELF_TEST_CONFIG = {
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

  /**
   * 5. Bloqueio de atalhos / trapaça em testes (Imutabilidade Assimétrica)
   * Em TS/JS varre arquivos de teste; em Rust varre todo `.rs` (cobre `#[cfg(test)]` inline).
   * Exige justificativa explícita `mh-allow:` na mesma linha caso uma exceção seja indispensável.
   */
  testCheating: {
    enabled: true,
    sourcePrefixes: ['src/', 'packages/', 'apps/', 'crates/', 'tests/'],
    escapeHatchMarker: 'mh-allow:',
    patterns: [
      { label: '.skip(', regex: /\.(?:skip)\s*\(/, lang: 'ts' },
      { label: '.only(', regex: /\.(?:only)\s*\(/, lang: 'ts' },
      { label: 'xit(/xtest(/xdescribe(', regex: /\bx(?:it|test|describe)\s*\(/, lang: 'ts' },
      { label: 'it.todo(/test.todo(', regex: /\b(?:it|test)\.todo\s*\(/, lang: 'ts' },
      { label: '#[ignore]', regex: /#\[\s*ignore\b/, lang: 'rust' },
    ],
  },
};

// Configuração do cliente: preencha somente com regras decididas no projeto.
// SELF_TEST_CONFIG acima é didática e nunca é ativada numa auditoria normal.
const CONFIG = {
  policyDecision: '', // Referência à decisão local que autoriza estas regras.
  forbiddenDirs: [],
  requiredInSubdirs: [],
  layerRules: [],
  guardrailEvasion: { enabled: false },
  testCheating: { enabled: false },
};

function validateLocalPolicy(config) {
  if (typeof config.policyDecision !== 'string' || !config.policyDecision.trim()) {
    throw new Error('Política local não configurada: registre policyDecision e selecione as regras do cliente.');
  }
  for (const key of ['forbiddenDirs', 'requiredInSubdirs', 'layerRules']) {
    if (!Array.isArray(config[key])) throw new Error(`Política local inválida: ${key} deve ser uma lista.`);
  }
  const evasionActive = config.guardrailEvasion?.enabled === true && config.guardrailEvasion.patterns?.length > 0;
  const testCheatingActive = config.testCheating?.enabled === true && config.testCheating.patterns?.length > 0;
  if (
    config.forbiddenDirs.length + config.requiredInSubdirs.length + config.layerRules.length === 0 &&
    !evasionActive &&
    !testCheatingActive
  ) {
    throw new Error('Política local sem regra ativa: não há cobertura de fronteiras configurada.');
  }
}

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

  // 3. Detecção de atalhos / trapaça em testes (.skip, .only, xit, it.todo, #[ignore])
  if (
    config.testCheating?.enabled &&
    ((isTsJs && isTestFile) || isRust) &&
    config.testCheating.sourcePrefixes.some((p) => relPathPosix.startsWith(p))
  ) {
    const rawLines = content.split('\n');
    const cleanLines = stripComments(content).split('\n');
    const marker = config.testCheating.escapeHatchMarker;
    for (let i = 0; i < rawLines.length; i += 1) {
      const rawLine = rawLines[i] ?? '';
      const cleanLine = cleanLines[i] ?? '';
      if (!cleanLine || (marker && rawLine.includes(marker))) continue;

      for (const pat of config.testCheating.patterns) {
        if (pat.lang === 'ts' && !isTsJs) continue;
        if (pat.lang === 'rust' && !isRust) continue;
        if (pat.regex.test(cleanLine)) {
          violations.push({
            rule: 'Imutabilidade Assimétrica (Teste Ignorado / Focado)',
            file: `${relPathPosix}:${i + 1}`,
            detail: `Diretiva "${pat.label}" proibida sem justificativa rastreável (${marker}).`,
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
      name: 'NEG-04: Teste TS usando it.skip sem mh-allow (deve falhar)',
      file: 'src/domain/user.test.ts',
      code: "it.skip('valida email', () => {});",
      expectViolation: true,
    },
    {
      name: 'NEG-05: Teste Rust usando #[ignore] sem mh-allow (deve falhar)',
      file: 'crates/domain/src/lib.rs',
      code: '#[test]\n#[ignore]\nfn skipped() {}',
      expectViolation: true,
    },
    {
      name: 'POS-01: Comentário mencionando window, infra e it.skip (deve passar — 0% falso positivo)',
      file: 'src/domain/pure.test.ts',
      code: "// Nunca importar infra/, usar window.alert ou deixar it.skip() aqui\nexport const ok = (n: number) => n + 1;",
      expectViolation: false,
    },
    {
      name: 'POS-02: Teste TS com it.skip justificado via mh-allow (deve passar)',
      file: 'src/domain/user.test.ts',
      code: "it.skip('aguarda fixture', () => {}); // mh-allow: issue-42",
      expectViolation: false,
    },
  ];

  let failed = 0;
  for (const c of cases) {
    const found = auditFileContent(c.file, c.code, SELF_TEST_CONFIG);
    const hasViolation = found.length > 0;
    const passed = hasViolation === c.expectViolation;
    console.log(`${passed ? '✅' : '⛔'} ${c.name}`);
    if (!passed) failed += 1;
  }

  if (failed > 0) {
    console.error(`\n⛔ Self-test falhou em ${failed} caso(s).`);
    process.exit(1);
  }
  console.log(`\n✅ Self-test aprovado para os ${cases.length} casos da suíte; não certifica a política do cliente.`);
}

function main() {
  if (process.argv.includes('--self-test')) {
    runSelfTest();
    return;
  }

  try {
    validateLocalPolicy(CONFIG);
  } catch (error) {
    console.error(`⛔ ${error.message}`);
    process.exit(1);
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

  console.log('✅ Nenhuma violação detectada pelas regras locais selecionadas nas sintaxes suportadas (exit 0).');
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('check-boundaries.mjs')) {
  main();
}
