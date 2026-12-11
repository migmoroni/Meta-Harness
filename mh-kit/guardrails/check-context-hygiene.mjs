#!/usr/bin/env node
/**
 * check-context-hygiene.mjs — Auditor Mecânico de Higiene de Contexto (MH)
 *
 * Requisitos: Node.js >= 18 (ESM puro, zero dependências externas).
 * Uso:
 *   node scripts/harness/check-context-hygiene.mjs
 *   node scripts/harness/check-context-hygiene.mjs --ring=2
 *   node scripts/harness/check-context-hygiene.mjs --strict-tier1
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
  MODULAR_DOC_MAX: 1200, // Skills, guides, workflows, glossary
  PROTOCOL_DOC_MAX: 1400, // Cartões cognitivos em .context/protocols/
};

const ESSENTIAL_PROTOCOLS = [
  '.context/protocols/01-descobrir.md',
  '.context/protocols/03-diagnosticar.md',
  '.context/protocols/04-executar.md',
  '.context/protocols/07-fechar-e-podar.md',
  '.context/protocols/09-recusa-e-parada.md',
];

const OPTIONAL_RING_1_PROTOCOLS = new Set([
  '.context/protocols/02-premortem.md',
  '.context/protocols/05-auditar.md',
  '.context/protocols/06-erro-regra.md',
  '.context/protocols/08-pensamento-profundo.md',
]);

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
  // Regra conservadora padrão (~4 caracteres por token em Markdown/código)
  return Math.ceil(text.length / 4);
}

function parseArgs(argv) {
  let forcedRing = null;
  let strictTier1 = false;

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
    }
  }

  return { forcedRing, strictTier1 };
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
  const { forcedRing, strictTier1 } = parseArgs(process.argv);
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

  let presentEssentialProtos = 0;
  for (const protoPath of ESSENTIAL_PROTOCOLS) {
    if (readOptional(protoPath) === null) {
      errors.push(`Protocolo essencial ausente: \`${protoPath}\`.`);
    } else {
      presentEssentialProtos += 1;
    }
  }
  report.push(
    `${presentEssentialProtos === ESSENTIAL_PROTOCOLS.length ? '✅' : '⛔'} Protocolos essenciais (.context/protocols/): ${presentEssentialProtos} / ${ESSENTIAL_PROTOCOLS.length} presentes`,
  );

  // 2. Auditar orçamentos de tokens de Tier 0 e state.md
  if (invariantsContent !== null) {
    const invTokens = estimateTokens(invariantsContent);
    const topoTokens = topologyContent !== null ? estimateTokens(topologyContent) : 0;

    if (ring === 1) {
      const ok = invTokens <= BUDGETS.RING_1_INVARIANTS_MAX;
      report.push(
        `${ok ? '✅' : '⛔'} Tier 0 (Anel 1 — invariants.md): ~${invTokens} / ${BUDGETS.RING_1_INVARIANTS_MAX} tokens`,
      );
      if (!ok) {
        errors.push(
          `Estouro de orçamento no Anel 1: \`.context/invariants.md\` (~${invTokens} tokens > teto ${BUDGETS.RING_1_INVARIANTS_MAX}).`,
        );
      }
    } else {
      const tier0Total = invTokens + topoTokens;
      const ok = tier0Total <= BUDGETS.TIER_0_COMBINED_MAX;
      report.push(
        `${ok ? '✅' : '⛔'} Tier 0 (Anel ${ring} — invariants + topology): ~${tier0Total} / ${BUDGETS.TIER_0_COMBINED_MAX} tokens`,
      );
      if (!ok) {
        errors.push(
          `Estouro de orçamento no Tier 0: invariants.md (~${invTokens}) + directory-topology.md (~${topoTokens}) = ~${tier0Total} tokens > teto ${BUDGETS.TIER_0_COMBINED_MAX}.`,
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
      `${ok ? '✅' : '⛔'} Livro-Razão (.context/state.md): ~${stateTokens} / ${BUDGETS.STATE_MAX} tokens`,
    );
    if (!ok) {
      errors.push(
        `Estouro de orçamento em \`.context/state.md\` (~${stateTokens} tokens > teto ${BUDGETS.STATE_MAX}). Compacte marcos concluídos em Baseline Consolidado.`,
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
    const content = readFileSync(join(ROOT_DIR, relPath), 'utf8');
    const todoMatches = stripCodeFences(content).match(/TODO\(decidir\):/gi);
    if (todoMatches && todoMatches.length > 0) {
      warnings.push(
        `Marcador pendente \`TODO(decidir):\` em \`${relPath}\` (${todoMatches.length} ocorrência(s)). Resolva e remova o marcador.`,
      );
    }

    const isModular =
      relPath === '.context/glossary.md' || modularPrefixes.some((prefix) => relPath.startsWith(prefix));
    if (!isModular) continue;

    const isProtocol = relPath.startsWith('.context/protocols/');
    const maxTokens = isProtocol ? BUDGETS.PROTOCOL_DOC_MAX : BUDGETS.MODULAR_DOC_MAX;
    const tokens = estimateTokens(content);
    if (tokens > maxTokens) {
      const label = isProtocol ? 'Protocolo' : 'Documento modular';
      const msg = `${label} acima do teto recomendado: \`${relPath}\` (~${tokens} tokens > ${maxTokens}).`;
      if (strictTier1) {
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
      if (!targetAbs.startsWith(ROOT_DIR)) {
        errors.push(`Referência fora da raiz do repositório em \`${relPath}\`: \`${ref}\`.`);
        continue;
      }
      if (!existsSync(targetAbs)) {
        // No Anel 1/2, referências condicionais ("Se existir .context/INDEX.md") e protocolos opcionais em AGENTS.md são tolerados
        const isOptionalInAgents =
          relPath === 'AGENTS.md' &&
          (ref === '.context/INDEX.md' ||
            ref === '.context/directory-topology.md' ||
            ref === '.context/anti-patterns.md' ||
            OPTIONAL_RING_1_PROTOCOLS.has(ref));

        if (isOptionalInAgents) continue;
        errors.push(`Link quebrado em \`${relPath}\`: \`${ref}\` não existe no disco.`);
      }
    }
  }

  report.push(`✅ Entrypoints/Índices auditados para links: ${checkedPointers} arquivo(s)`);

  // 5. Detecção de arquivos órfãos no Anel 3 (.context/INDEX.md)
  const indexContent = readOptional('.context/INDEX.md');
  if (ring === 3 && indexContent === null) {
    errors.push('Anel 3 ativo, mas `.context/INDEX.md` não existe.');
  }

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
  console.log(`\n🔍 AUDITORIA DE HIGIENE DE CONTEXTO (MH — Anel ${ring} detectado)\n`);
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