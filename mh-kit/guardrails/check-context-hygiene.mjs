#!/usr/bin/env node
/**
 * check-context-hygiene.mjs — Auditor Mecânico de Higiene de Contexto (MH v2)
 *
 * Requisitos: Node.js >= 18 (ESM puro, zero dependências externas).
 * Uso:
 *   node scripts/harness/check-context-hygiene.mjs
 *   node scripts/harness/check-context-hygiene.mjs --ring=2
 *   node scripts/harness/check-context-hygiene.mjs --strict-tier1
 *   node scripts/harness/check-context-hygiene.mjs --budget-invariants=1400 --advisory-budgets
 *
 * Códigos de saída:
 *   0 = Higiene aprovada (zero erros bloqueantes)
 *   1 = Violação bloqueante encontrada (estouro de teto, link quebrado ou arquivo órfão)
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT_DIR = process.cwd();
const CONTEXT_DIR = join(ROOT_DIR, '.context');

const BUDGETS = {
  RING_1_INVARIANTS_MAX: 1000,
  TIER_0_COMBINED_MAX: 2500,
  STATE_MAX: 1500,
  MODULAR_DOC_MAX: 1200, // Skills, guides, workflows, glossary, protocols
};
let CHARS_PER_TOKEN = 4;

const IDE_POINTER_CANDIDATES = [
  'AGENTS.md',
  'CLAUDE.md',
  '.cursorrules',
  '.cursor/rules/mh-core.mdc',
  '.github/copilot-instructions.md',
  '.windsurfrules',
  'GEMINI.md',
  '.clinerules',
  '.roo/rules/mh-core.md',
];

const FLUFF_PATTERNS = [
  /escreva c[oó]digo limpo/i,
  /siga (?:as )?boas pr[aá]ticas/i,
  /write clean code/i,
  /follow best practices/i,
  /mantenha alta qualidade/i,
];

function toPosix(p) {
  return p.replaceAll('\\', '/');
}

function estimateTokens(text) {
  // Heurística de tamanho, não contagem de um tokenizer real.
  return Math.ceil(text.length / CHARS_PER_TOKEN);
}

function parseArgs(argv) {
  let forcedRing = null;
  let strictTier1 = false;
  let advisoryBudgets = false;
  const overrides = {
    '--budget-invariants=': 'RING_1_INVARIANTS_MAX',
    '--budget-tier0=': 'TIER_0_COMBINED_MAX',
    '--budget-state=': 'STATE_MAX',
    '--budget-modular=': 'MODULAR_DOC_MAX',
  };

  for (const arg of argv.slice(2)) {
    if (arg.startsWith('--ring=')) {
      const value = Number(arg.split('=')[1]);
      if ([1, 2, 3].includes(value)) {
        forcedRing = value;
      } else {
        console.error(`Argumento inválido: ${arg}. Use --ring=1, --ring=2 ou --ring=3.`);
        process.exit(1);
      }
    } else if (arg === '--strict-tier1') {
      strictTier1 = true;
    } else if (arg === '--advisory-budgets') {
      advisoryBudgets = true;
    } else if (arg.startsWith('--chars-per-token=')) {
      const value = Number(arg.split('=')[1]);
      if (!Number.isFinite(value) || value <= 0) throw new Error(`Estimativa inválida: ${arg}`);
      CHARS_PER_TOKEN = value;
    } else if (Object.keys(overrides).some((prefix) => arg.startsWith(prefix))) {
      const prefix = Object.keys(overrides).find((key) => arg.startsWith(key));
      const value = Number(arg.slice(prefix.length));
      if (!Number.isInteger(value) || value <= 0) throw new Error(`Orçamento inválido: ${arg}`);
      BUDGETS[overrides[prefix]] = value;
    } else {
      throw new Error(`Argumento desconhecido: ${arg}`);
    }
  }

  return { forcedRing, strictTier1, advisoryBudgets };
}

function detectRing(forcedRing) {
  if (forcedRing !== null) return forcedRing;

  const indexPath = join(CONTEXT_DIR, 'INDEX.md');
  if (existsSync(indexPath)) return 3;

  const statePath = join(CONTEXT_DIR, 'state.md');
  if (existsSync(statePath)) {
    const stateContent = readFileSync(statePath, 'utf8');
    if (/Anel\s*3/i.test(stateContent)) return 3;
    if (/Anel\s*2/i.test(stateContent)) return 2;
  }

  const hasRing2Artifact =
    existsSync(join(CONTEXT_DIR, 'anti-patterns.md')) ||
    existsSync(join(CONTEXT_DIR, 'directory-topology.md')) ||
    existsSync(join(CONTEXT_DIR, 'adr'));

  return hasRing2Artifact ? 2 : 1;
}

function walkMarkdownFiles(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkMarkdownFiles(fullPath, acc);
    } else if (entry.name.endsWith('.md')) {
      acc.push(fullPath);
    }
  }
  return acc;
}

function stripCodeFences(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, '');
}

/**
 * Extrai referências concretas a arquivos do harness (ex.: `.context/invariants.md`,
 * `AGENTS.md`, `scripts/harness/check-boundaries.mjs`), ignorando placeholders (`<...>`, `*`).
 */
function extractHarnessPaths(markdown) {
  const cleaned = stripCodeFences(markdown);
  const refs = new Set();

  const pattern =
    /(?:`|\()((?:\.context\/[A-Za-z0-9._/-]+\.md)|(?:scripts\/harness\/[A-Za-z0-9._/-]+\.[A-Za-z0-9]+)|AGENTS\.md)(?:`|\))/g;

  for (const match of cleaned.matchAll(pattern)) {
    const candidate = match[1];
    if (!candidate) continue;
    if (candidate.includes('<') || candidate.includes('>') || candidate.includes('*')) continue;
    refs.add(candidate);
  }

  return [...refs];
}

function readOptional(relPath) {
  const fullPath = join(ROOT_DIR, relPath);
  if (!existsSync(fullPath) || !statSync(fullPath).isFile()) return null;
  return readFileSync(fullPath, 'utf8');
}

function main() {
  let options;
  try { options = parseArgs(process.argv); }
  catch (error) { console.error(`⛔ ${error.message}`); process.exit(1); }
  const { forcedRing, strictTier1, advisoryBudgets } = options;
  const errors = [];
  const warnings = [];
  const report = [];

  if (!existsSync(CONTEXT_DIR)) {
    console.error('⛔ Diretório `.context/` não encontrado na raiz do repositório.');
    process.exit(1);
  }

  const ring = detectRing(forcedRing);

  // 1. Verificar arquivos obrigatórios do Anel 1
  const invariantsContent = readOptional('.context/invariants.md');
  const stateContent = readOptional('.context/state.md');
  const topologyContent = readOptional('.context/directory-topology.md');

  if (invariantsContent === null) {
    errors.push('Arquivo obrigatório ausente: `.context/invariants.md`.');
  }
  if (stateContent === null) {
    errors.push('Arquivo obrigatório ausente: `.context/state.md`.');
  }

  // 2. Auditar orçamentos de tokens de Tier 0 e state.md
  if (invariantsContent !== null) {
    const invTokens = estimateTokens(invariantsContent);
    const topoTokens = topologyContent !== null ? estimateTokens(topologyContent) : 0;

    if (ring === 1) {
      const ok = invTokens <= BUDGETS.RING_1_INVARIANTS_MAX;
      report.push(
        `${ok ? '✅' : advisoryBudgets ? '⚠️' : '⛔'} Tier 0 (Anel 1 — invariants.md): ~${invTokens} / ${BUDGETS.RING_1_INVARIANTS_MAX} tokens`,
      );
      if (!ok) {
        (advisoryBudgets ? warnings : errors).push(
          `Estimativa acima do orçamento no Anel 1: \`.context/invariants.md\` (~${invTokens} tokens > teto ${BUDGETS.RING_1_INVARIANTS_MAX}).`,
        );
      }
    } else {
      const tier0Total = invTokens + topoTokens;
      const ok = tier0Total <= BUDGETS.TIER_0_COMBINED_MAX;
      report.push(
        `${ok ? '✅' : advisoryBudgets ? '⚠️' : '⛔'} Tier 0 (Anel ${ring} — invariants + topology): ~${tier0Total} / ${BUDGETS.TIER_0_COMBINED_MAX} tokens`,
      );
      if (!ok) {
        (advisoryBudgets ? warnings : errors).push(
          `Estimativa acima do orçamento no Tier 0: invariants.md (~${invTokens}) + directory-topology.md (~${topoTokens}) = ~${tier0Total} tokens > teto ${BUDGETS.TIER_0_COMBINED_MAX}.`,
        );
      }
    }

    // Verificar conselhos genéricos proibidos em invariants.md
    for (const pattern of FLUFF_PATTERNS) {
      if (pattern.test(invariantsContent)) {
        warnings.push(
          `Conselho genérico detectado em \`.context/invariants.md\` (${pattern}). Substitua por restrição objetiva ou remova.`,
        );
      }
    }
  }

  if (stateContent !== null) {
    const stateTokens = estimateTokens(stateContent);
    const ok = stateTokens <= BUDGETS.STATE_MAX;
    report.push(
      `${ok ? '✅' : advisoryBudgets ? '⚠️' : '⛔'} Livro-Razão (.context/state.md): ~${stateTokens} / ${BUDGETS.STATE_MAX} tokens`,
    );
    if (!ok) {
      (advisoryBudgets ? warnings : errors).push(
        `Estimativa acima do orçamento em \`.context/state.md\` (~${stateTokens} tokens > teto ${BUDGETS.STATE_MAX}). Compacte marcos concluídos em Baseline Consolidado.`,
      );
    }
  }

  // 3. Auditar orçamento de documentos modulares (Tier 1 / Tier 2)
  const modularPrefixes = [
    '.context/skills/',
    '.context/guides/',
    '.context/workflows/',
    '.context/protocols/',
  ];
  const allContextMd = walkMarkdownFiles(CONTEXT_DIR).map((abs) => toPosix(relative(ROOT_DIR, abs)));

  for (const relPath of allContextMd) {
    const isModular =
      relPath === '.context/glossary.md' || modularPrefixes.some((prefix) => relPath.startsWith(prefix));
    if (!isModular) continue;

    const content = readFileSync(join(ROOT_DIR, relPath), 'utf8');
    const tokens = estimateTokens(content);
    if (tokens > BUDGETS.MODULAR_DOC_MAX) {
      const msg = `Documento modular acima do teto recomendado: \`${relPath}\` (~${tokens} tokens > ${BUDGETS.MODULAR_DOC_MAX}).`;
      if (strictTier1 && !advisoryBudgets) {
        errors.push(msg);
      } else {
        warnings.push(msg);
      }
    }
  }

  // 4. Integridade referencial nos entrypoints de IA e em .context/INDEX.md
  const filesToAuditLinks = [...IDE_POINTER_CANDIDATES, '.context/INDEX.md'];
  let checkedPointers = 0;

  for (const relPath of filesToAuditLinks) {
    const content = readOptional(relPath);
    if (content === null) continue;
    checkedPointers += 1;

    // Entrypoints proprietários de IDE devem apontar para AGENTS.md
    if (relPath !== 'AGENTS.md' && relPath !== '.context/INDEX.md' && !content.includes('AGENTS.md')) {
      warnings.push(`Ponteiro de IDE \`${relPath}\` não referencia \`AGENTS.md\` (Padrão Ponteiro Único).`);
    }

    const refs = extractHarnessPaths(content);
    for (const ref of refs) {
      const targetAbs = resolve(ROOT_DIR, ref);
      if (relative(ROOT_DIR, targetAbs).startsWith('..')) {
        errors.push(`Referência fora da raiz do repositório em \`${relPath}\`: \`${ref}\`.`);
        continue;
      }
      if (!existsSync(targetAbs)) {
        // No Anel 1/2, referências condicionais ("Se existir .context/INDEX.md") em AGENTS.md são toleradas
        const isOptionalInAgents =
          relPath === 'AGENTS.md' &&
          (ref === '.context/INDEX.md' ||
            ref === '.context/directory-topology.md' ||
            ref === '.context/anti-patterns.md' ||
            ref.startsWith('.context/protocols/'));

        if (isOptionalInAgents) continue;
        errors.push(`Link quebrado em \`${relPath}\`: \`${ref}\` não existe no disco.`);
      }
    }
  }

  report.push(`✅ Entrypoints/Índices auditados para links: ${checkedPointers} arquivo(s)`);

  // 5. Detecção de arquivos órfãos no Anel 3 (.context/INDEX.md)
  const indexContent = readOptional('.context/INDEX.md');
  if (indexContent !== null) {
    const orphans = [];
    for (const relPath of allContextMd) {
      if (relPath === '.context/INDEX.md') continue;
      if (relPath.startsWith('.context/adr/')) continue; // ADRs individuais ficam sob a pasta .context/adr/

      // Aceita referência com prefixo `.context/` ou relativa dentro de `.context/` (ex.: `skills/foo.md`)
      const shortRel = relPath.replace(/^\.context\//, '');
      const isIndexed = indexContent.includes(relPath) || indexContent.includes(shortRel);
      if (!isIndexed) {
        orphans.push(relPath);
      }
    }

    if (orphans.length > 0) {
      for (const orphan of orphans) {
        errors.push(
          `Arquivo órfão fora de \`.context/INDEX.md\`: \`${orphan}\`. Registre-o na tabela de roteamento ou remova-o.`,
        );
      }
    } else {
      report.push(`✅ Integridade de índice (.context/INDEX.md): 0 arquivo(s) órfão(s)`);
    }
  }

  // 6. Emissão do Relatório Determinístico
  console.log(`\n🔍 HIGIENE DE CONTEXTO (Anel ${ring}; estimativa 1 token ≈ ${CHARS_PER_TOKEN} caracteres; orçamentos ${advisoryBudgets ? "informativos" : "bloqueantes"})\n`);
  for (const line of report) {
    console.log(`  ${line}`);
  }

  if (warnings.length > 0) {
    console.log(`\n⚠️  ALERTAS (${warnings.length}):`);
    for (const w of warnings) {
      console.log(`  - ${w}`);
    }
  }

  if (errors.length > 0) {
    console.error(`\n⛔ FALHAS BLOQUEANTES DE HIGIENE (${errors.length}):`);
    for (const e of errors) {
      console.error(`  - ${e}`);
    }
    process.exit(1);
  }

  console.log('\n✅ Higiene de contexto aprovada (exit 0).\n');
}

main();
