# Auditor opcional de fronteiras (`check-boundaries.mjs`)

Copie o bloco JavaScript para `scripts/harness/check-boundaries.mjs` somente quando existir uma regra local de fronteira que ele consiga verificar. O `CONFIG` começa vazio: executar o script sem configurá-lo **não comprova** integridade arquitetural. Para ativar uma regra, registre-a primeiro em `.context/directory-topology.md` ou `.context/invariants.md`, copie o ID e os caminhos reais para o `CONFIG` e teste um caso proibido e um permitido.

## Cobertura e limites

- O motor procura imports literais em TS/JS (`.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs`, `.cjs`) e, de forma heurística, em `.svelte` e `.vue`. Não interpreta aliases, resolução de módulos, macros ou código gerado; use linter/compilador nativo quando precisar dessas garantias.
- Em Rust, procura `use caminho::simples` e `extern crate nome`; grupos de imports, macros e resolução de módulos exigem ferramenta adicional. Em `package.json` e `Cargo.toml`, lê nomes de dependências declaradas em seções comuns, sem resolver versões ou features.
- A detecção de diretivas de supressão é opcional e cobre apenas os padrões configurados em arquivos TS/JS/Rust. Não cobre Python nem documentos. A ausência de violação significa apenas que **as regras configuradas** não encontraram padrão correspondente nos arquivos cobertos.
- O parser é leve. Antes de usar para bloquear CI, confira casos válidos da stack real, inclusive strings, comentários, imports multiline e aliases relevantes. Se a cobertura não bastar, use ferramenta nativa.

## Esqueleto executável

```javascript
#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.cwd();
const IGNORE = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage', 'target', '.turbo']);
const TS_JS = /\.(?:ts|tsx|mts|cts|js|jsx|mjs|cjs|svelte|vue)$/;
const RUST = /\.rs$/;

// Configure só regras registradas no harness local. Sem regras, não há cobertura arquitetural.
const CONFIG = {
  forbiddenDirs: [], // { rule: 'TOPO-XX', relativePath: '...', reason: '...' }
  requiredInSubdirs: [], // { rule: 'TOPO-XX', parentDir: '...', requiredFile: '...', reason: '...' }
  layerRules: [], // { rule, dirPrefixes, forbiddenImportPatterns, forbiddenCodePatterns, ignoreTestFiles, detail }
  guardrailEvasion: {
    enabled: false,
    rule: '',
    sourcePrefixes: [],
    escapeHatchMarker: 'mh-allow:',
    patterns: [
      { label: '@ts-ignore', regex: /@ts-ignore\b/ },
      { label: '@ts-nocheck', regex: /@ts-nocheck\b/ },
      { label: 'biome-ignore', regex: /biome-ignore\b/ },
      { label: 'eslint-disable', regex: /eslint-disable\b/ },
      { label: '#[allow(warnings)]', regex: /#\[allow\(\s*warnings\s*\)\]/ },
      { label: '#[allow(clippy::...)]', regex: /#\[allow\(\s*clippy::/ },
    ],
  },
};

function posix(path) { return path.replaceAll('\\', '/'); }
function isTest(path) { return /(?:^|\/)(?:tests?|__tests__)\/|\.(?:test|spec|test-d)\.[a-z]+$/i.test(path); }
function hit(regex, text) { regex.lastIndex = 0; return regex.test(text); }

// Preserva posições; mascara comentários e strings para evitar que texto citado vire código.
function scan(source) {
  let noComments = '';
  let codeOnly = '';
  let mode = 'code';
  let quote = '';
  for (let i = 0; i < source.length; i += 1) {
    const c = source[i], n = source[i + 1];
    if (mode === 'line') {
      if (c === '\n') { mode = 'code'; noComments += c; codeOnly += c; }
      else { noComments += ' '; codeOnly += ' '; }
    } else if (mode === 'block') {
      if (c === '*' && n === '/') { noComments += '  '; codeOnly += '  '; i += 1; mode = 'code'; }
      else { noComments += c === '\n' ? '\n' : ' '; codeOnly += c === '\n' ? '\n' : ' '; }
    } else if (mode === 'quote' || mode === 'template' || mode === 'regex') {
      noComments += c;
      codeOnly += c === '\n' ? '\n' : ' ';
      if (c === '\\' && n !== undefined) {
        i += 1; noComments += source[i]; codeOnly += source[i] === '\n' ? '\n' : ' ';
      } else if ((mode === 'quote' && c === quote) || (mode === 'template' && c === '`')) {
        mode = 'code';
      } else if (mode === 'regex' && c === '/') {
        mode = 'code';
      }
    } else if (c === '/' && n === '/') {
      noComments += '  '; codeOnly += '  '; i += 1; mode = 'line';
    } else if (c === '/' && n === '*') {
      noComments += '  '; codeOnly += '  '; i += 1; mode = 'block';
    } else if (c === '"' || c === "'") {
      quote = c; mode = 'quote'; noComments += c; codeOnly += ' ';
    } else if (c === '`') {
      mode = 'template'; noComments += c; codeOnly += ' ';
    } else if (c === '/' && /[=(:,!\[?]/.test(codeOnly.trimEnd().at(-1) ?? '')) {
      mode = 'regex'; noComments += c; codeOnly += ' ';
    } else {
      noComments += c; codeOnly += c;
    }
  }
  return { noComments, codeOnly };
}

function quoted(source, start) {
  let i = start;
  while (/\s/.test(source[i] ?? '') && i < source.length) i += 1;
  const q = source[i];
  if (q !== '"' && q !== "'") return null;
  let value = '';
  for (i += 1; i < source.length; i += 1) {
    if (source[i] === '\\') { value += source[i + 1] ?? ''; i += 1; }
    else if (source[i] === q) return value;
    else value += source[i];
  }
  return null;
}

function extractTsImports(source) {
  const { noComments, codeOnly } = scan(source);
  const deps = [];
  const keywords = /\b(import|export|require)\b/g;
  for (const match of codeOnly.matchAll(keywords)) {
    const kind = match[1], start = match.index + kind.length;
    if (codeOnly[match.index - 1] === '.') continue;
    let next = start;
    while (/\s/.test(noComments[next] ?? '') && next < noComments.length) next += 1;
    if (codeOnly[next] === '(') {
      const dep = quoted(noComments, next + 1);
      if (dep !== null) deps.push(dep);
      continue;
    }
    if (kind === 'require') continue;
    if (codeOnly.slice(codeOnly.lastIndexOf('\n', match.index - 1) + 1, match.index).trim()) continue;
    if (kind === 'export' && !['{', '*'].includes(codeOnly[next])) continue;
    const direct = kind === 'import' ? quoted(noComments, next) : null;
    if (direct !== null) { deps.push(direct); continue; }
    const stop = Math.min(codeOnly.indexOf(';', next) < 0 ? codeOnly.length : codeOnly.indexOf(';', next), next + 600);
    const span = codeOnly.slice(next, stop);
    const from = /\bfrom\b/g.exec(span);
    if (from) {
      const dep = quoted(noComments, next + from.index + from[0].length);
      if (dep !== null) deps.push(dep);
    }
  }
  return deps;
}

function extractRustImports(source) {
  const { codeOnly } = scan(source);
  const deps = [];
  for (const m of codeOnly.matchAll(/^\s*(?:pub(?:\([^)]*\))?\s+)?use\s+([A-Za-z_][A-Za-z0-9_:]*)/gm)) deps.push(m[1]);
  for (const m of codeOnly.matchAll(/^\s*extern\s+crate\s+([A-Za-z_][A-Za-z0-9_]*)/gm)) deps.push(m[1]);
  return deps;
}

function packageDeps(source) {
  try {
    const p = JSON.parse(source);
    return [...new Set(['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'].flatMap(k => Object.keys(p[k] ?? {})))];
  } catch { return []; }
}
function cargoDeps(source) {
  let active = false;
  const result = [];
  for (const line of source.split('\n')) {
    const clean = line.replace(/#.*$/, '').trim();
    if (clean.startsWith('[')) { active = /^\[(?:[\w.-]+\.)?(?:dev-|build-)?dependencies(?:\.[\w-]+)?\]$/.test(clean); continue; }
    if (active) { const m = /^([A-Za-z0-9_-]+)\s*=/.exec(clean); if (m) result.push(m[1]); }
  }
  return result;
}

export function auditFileContent(path, source, config = CONFIG) {
  const issues = [];
  const ts = TS_JS.test(path), rust = RUST.test(path);
  const pkg = path === 'package.json' || path.endsWith('/package.json');
  const cargo = path === 'Cargo.toml' || path.endsWith('/Cargo.toml');
  for (const layer of config.layerRules ?? []) {
    if (!layer.dirPrefixes?.some(prefix => path.startsWith(prefix))) continue;
    if (layer.ignoreTestFiles && isTest(path)) continue;
    const deps = ts ? extractTsImports(source) : rust ? extractRustImports(source) : pkg ? packageDeps(source) : cargo ? cargoDeps(source) : [];
    for (const dep of deps) for (const re of layer.forbiddenImportPatterns ?? []) {
      if (hit(re, dep)) issues.push({ rule: layer.rule, file: path, detail: `Dependência proibida "${dep}". ${layer.detail ?? ''}` });
    }
    if (ts || rust) for (const re of layer.forbiddenCodePatterns ?? []) {
      if (hit(re, scan(source).codeOnly)) issues.push({ rule: layer.rule, file: path, detail: `Padrão proibido ${re}. ${layer.detail ?? ''}` });
    }
  }
  const evasion = config.guardrailEvasion;
  if (evasion?.enabled && (ts || rust) && evasion.sourcePrefixes.some(prefix => path.startsWith(prefix))) {
    source.split('\n').forEach((line, index) => {
      if (line.includes(evasion.escapeHatchMarker)) return;
      for (const pattern of evasion.patterns) if (hit(pattern.regex, line)) {
        issues.push({ rule: evasion.rule, file: `${path}:${index + 1}`, detail: `Diretiva ${pattern.label} sem justificativa local.` });
      }
    });
  }
  return issues;
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE.has(item.name)) continue;
    const full = join(dir, item.name);
    if (item.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}
function configErrors() {
  const errors = [];
  for (const item of [...CONFIG.forbiddenDirs, ...CONFIG.requiredInSubdirs, ...CONFIG.layerRules]) {
    if (!item.rule || typeof item.rule !== 'string') errors.push('Regra ativa sem ID local em CONFIG.');
  }
  if (CONFIG.guardrailEvasion.enabled && (!CONFIG.guardrailEvasion.rule || CONFIG.guardrailEvasion.sourcePrefixes.length === 0)) {
    errors.push('guardrailEvasion ativo exige ID de regra local e sourcePrefixes.');
  }
  return errors;
}
function structureIssues() {
  const issues = [];
  for (const item of CONFIG.forbiddenDirs) {
    const full = resolve(ROOT, item.relativePath);
    if (existsSync(full) && statSync(full).isDirectory()) issues.push({ rule: item.rule, file: item.relativePath, detail: item.reason });
  }
  for (const item of CONFIG.requiredInSubdirs) {
    const parent = resolve(ROOT, item.parentDir);
    if (!existsSync(parent)) continue;
    for (const child of readdirSync(parent, { withFileTypes: true })) {
      if (!child.isDirectory() || IGNORE.has(child.name)) continue;
      if (!existsSync(join(parent, child.name, item.requiredFile))) issues.push({ rule: item.rule, file: posix(join(item.parentDir, child.name)), detail: item.reason });
    }
  }
  return issues;
}

function selfTest() {
  const config = {
    forbiddenDirs: [], requiredInSubdirs: [],
    layerRules: [
      { rule: 'TOPO-TESTE', dirPrefixes: ['src/domain/', 'crates/domain/'], forbiddenImportPatterns: [/(?:^|\/|::)infra(?:\/|::|$)|bad_dep/], forbiddenCodePatterns: [/\bwindow\s*\./], detail: 'Regra local de teste.' },
      { rule: 'INV-TESTE-HEADLESS', dirPrefixes: ['src/daemon/'], forbiddenImportPatterns: [], forbiddenCodePatterns: [/\bwindow\s*\./], detail: 'Regra local de teste.' },
    ],
    guardrailEvasion: { ...CONFIG.guardrailEvasion, enabled: true, rule: 'INV-TESTE-SUPRESSAO', sourcePrefixes: ['src/', 'crates/'] },
  };
  const cases = [
    ['configuração vazia não ativa arquitetura', 'src/domain/x.ts', "import '../infra/db';", CONFIG, false],
    ['TS import proibido', 'src/domain/x.ts', "import '../infra/db';", config, true],
    ['TS import multiline proibido', 'src/domain/x.ts', "import {\n db\n} from '../infra/db';", config, true],
    ['TS reexport proibido', 'src/domain/x.ts', "export { db } from '../infra/db';", config, true],
    ['JS require proibido', 'src/domain/x.js', "const db = require('../infra/db');", config, true],
    ['JS import dinâmico proibido', 'src/domain/x.js', "const db = import('../infra/db');", config, true],
    ['TS import válido', 'src/domain/x.ts', "import './model';", config, false],
    ['TS comentário válido', 'src/domain/x.ts', "// import '../infra/db';\nexport const x = 1;", config, false],
    ['TS string válida', 'src/domain/x.ts', "const note = \"import '../infra/db'; window.alert()\";", config, false],
    ['TS expressão regular válida', 'src/domain/x.ts', "const note = /import '../infra\\/db' window\\.alert/;", config, false],
    ['headless ativo', 'src/daemon/x.ts', 'window.alert("x");', config, true],
    ['Rust use proibido', 'crates/domain/src/lib.rs', 'use crate::infra::db;', config, true],
    ['Rust use válido', 'crates/domain/src/lib.rs', 'use crate::model::Item;', config, false],
    ['Cargo dependência proibida', 'crates/domain/Cargo.toml', '[dependencies]\nbad_dep = "1"', config, true],
    ['package.json dependência proibida', 'src/domain/package.json', '{"dependencies":{"bad_dep":"1"}}', config, true],
    ['supressão sem exceção', 'src/x.ts', '// @ts-ignore', config, true],
    ['supressão justificada', 'src/x.ts', '// @ts-ignore mh-allow: INV-TESTE-SUPRESSAO', config, false],
    ['Python sem cobertura', 'src/domain/x.py', 'from infra import db', config, false],
  ];
  let failed = 0;
  for (const [name, path, source, rules, expected] of cases) {
    const actual = auditFileContent(path, source, rules).length > 0;
    if (actual !== expected) { failed += 1; console.error(`FALHA: ${name}`); }
  }
  if (failed) { console.error(`${failed} caso(s) falharam.`); process.exitCode = 1; }
  else console.log(`Autodiagnóstico aprovado: ${cases.length} casos, com regras sintéticas e configuração vazia.`);
}

function main() {
  if (process.argv.includes('--self-test')) { selfTest(); return; }
  const invalid = configErrors();
  if (invalid.length) { for (const message of invalid) console.error(`Configuração inválida: ${message}`); process.exitCode = 1; return; }
  const active = CONFIG.forbiddenDirs.length + CONFIG.requiredInSubdirs.length + CONFIG.layerRules.length + Number(CONFIG.guardrailEvasion.enabled);
  if (active === 0) { console.log('Nenhuma regra local ativa; nenhuma fronteira arquitetural foi verificada.'); return; }
  const issues = structureIssues();
  for (const file of walk(ROOT)) {
    const path = posix(relative(ROOT, file));
    if (!TS_JS.test(path) && !RUST.test(path) && !/(?:^|\/)(?:package\.json|Cargo\.toml)$/.test(path)) continue;
    issues.push(...auditFileContent(path, readFileSync(file, 'utf8')));
  }
  if (issues.length) {
    for (const issue of issues) console.error(`[${issue.rule}] ${issue.file}: ${issue.detail}`);
    process.exitCode = 1;
  } else console.log(`Regras locais verificadas: ${active}; nenhuma violação encontrada nos formatos cobertos.`);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
```

## Integração

1. Configure IDs e caminhos da instância; mantenha arrays vazios para vetores sem regra local.
2. Execute `node scripts/harness/check-boundaries.mjs --self-test` para testar o motor. Depois teste a **configuração local** com arquivo inválido e válido em ambiente descartável.
3. Só inclua o comando no gate do projeto quando a cobertura for adequada. Para Python e outras linguagens não cobertas, prefira ferramentas nativas ou documente a revisão manual.
