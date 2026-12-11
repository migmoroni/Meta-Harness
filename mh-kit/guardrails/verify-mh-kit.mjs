#!/usr/bin/env node
/**
 * verify-mh-kit.mjs — Árbitro Cego de Homologação da Matriz Global (`mh-kit/`)
 *
 * Requisitos: Node.js >= 18 (ESM puro, zero dependências externas).
 * Uso (executar na raiz do repositório `mh-kit/`):
 *   node guardrails/verify-mh-kit.mjs
 *   node guardrails/verify-mh-kit.mjs --strict
 *
 * Códigos de saída:
 *   0 = Matriz Global homologada (100% íntegra)
 *   1 = Uma ou mais falhas bloqueantes encontradas
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT_DIR = process.cwd();
const STRICT_MODE = process.argv.includes('--strict');

const EXPECTED_FILES = [
  'README.md',
  'VERSION',
  'skills/mh-kit/SKILL.md',
  'skills/mh-planejar/SKILL.md',
  'skills/mh-executar-plano/SKILL.md',
  'core/AGENTS.md',
  'core/ide-pointers.md',
  'bootstrap/00-operar-harness.md',
  'bootstrap/00-triagem-e-ingestao.md',
  'bootstrap/01-ativar-anel-1.md',
  'bootstrap/02-promover-anel-2.md',
  'bootstrap/03-promover-anel-3.md',
  'templates/anel-1/invariants.tpl.md',
  'templates/anel-1/state.tpl.md',
  'templates/anel-1/arbiter-guide.tpl.md',
  'templates/anel-2/anti-patterns.tpl.md',
  'templates/anel-2/adr.tpl.md',
  'templates/anel-2/directory-topology.tpl.md',
  'templates/anel-3/INDEX.tpl.md',
  'templates/anel-3/glossary.tpl.md',
  'templates/anel-3/skill.tpl.md',
  'templates/anel-3/turn-templates.tpl.md',
  'templates/anel-3/stage-evolution.tpl.md',
  'templates/anel-3/introspection-mcp.tpl.md',
  'protocols/01-descobrir.md',
  'protocols/02-premortem.md',
  'protocols/03-diagnosticar.md',
  'protocols/04-executar.md',
  'protocols/05-auditar.md',
  'protocols/06-erro-regra.md',
  'protocols/07-fechar-e-podar.md',
  'protocols/08-pensamento-profundo.md',
  'protocols/09-recusa-e-parada.md',
  'guardrails/verify-harness-presets.md',
  'guardrails/check-context-hygiene.mjs',
  'guardrails/check-boundaries.mjs',
  'guardrails/boundary-audit-spec.md',
  'guardrails/adversarial-redteam.tpl.md',
  'guardrails/verify-mh-kit.mjs',
  'checklists/ring-promotion-triggers.md',
  'checklists/context-hygiene-routine.md',
  'checklists/kit-homologation.md',
];

const EXPECTED_COMMANDS = [
  '/descobrir',
  '/premortem',
  '/diagnosticar',
  '/executar',
  '/auditar',
  '/erro-regra',
  '/fechar',
  '/podar',
  '/extrair',
  '/sintetizar',
  '/dialetica',
];

const EXPECTED_PROTOCOLS = [
  '01-descobrir.md',
  '02-premortem.md',
  '03-diagnosticar.md',
  '04-executar.md',
  '05-auditar.md',
  '06-erro-regra.md',
  '07-fechar-e-podar.md',
  '08-pensamento-profundo.md',
  '09-recusa-e-parada.md',
];

const EXPECTED_IDE_MARKERS = [
  'CLAUDE.md',
  'mh-core.mdc',
  '.cursorrules',
  'copilot-instructions.md',
  '.windsurfrules',
  'GEMINI.md',
  '.clinerules',
];

const ALLOWED_EXTRA_FILES = new Set([
  '.gitignore',
  '.gitattributes',
  'LICENSE',
  'package.json',
  '.DS_Store',
]);

const IGNORED_DIRS = new Set(['.git', 'node_modules']);

const PROTOCOL_SOFT_MAX_TOKENS = 1400;
const PROTOCOL_HARD_MAX_TOKENS = 1600;
const AGENTS_MAX_TOKENS = 2500;

function toPosix(p) {
  return p.replaceAll('\\', '/');
}

function readNormalized(relPath) {
  const full = join(ROOT_DIR, relPath);
  if (!existsSync(full) || !statSync(full).isFile()) return null;
  return readFileSync(full, 'utf8').replaceAll('\r\n', '\n');
}

function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

function walkRepoFiles(dir, acc = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkRepoFiles(full, acc);
    } else {
      acc.push(toPosix(relative(ROOT_DIR, full)));
    }
  }
  return acc;
}

function runNodeCheck(filePath) {
  execFileSync(process.execPath, ['--check', filePath], {
    stdio: 'pipe',
    encoding: 'utf8',
  });
}

function main() {
  const errors = [];
  const warnings = [];
  const report = [];

  // 1. Verificar completude dos 42 arquivos oficiais
  let presentCount = 0;
  for (const relPath of EXPECTED_FILES) {
    const content = readNormalized(relPath);
    if (content === null) {
      errors.push(`Arquivo obrigatório ausente: \`${relPath}\`.`);
    } else if (content.trim().length === 0) {
      errors.push(`Arquivo vazio: \`${relPath}\`.`);
    } else {
      presentCount += 1;
    }
  }
  report.push(
    `${presentCount === EXPECTED_FILES.length ? '✅' : '⛔'} Inventário oficial: ${presentCount} / ${EXPECTED_FILES.length} arquivo(s) íntegros`,
  );

  // Detectar arquivos extras não catalogados
  const expectedSet = new Set(EXPECTED_FILES);
  const actualFiles = walkRepoFiles(ROOT_DIR);
  for (const f of actualFiles) {
    if (!expectedSet.has(f) && !ALLOWED_EXTRA_FILES.has(f)) {
      warnings.push(`Arquivo não catalogado no inventário oficial: \`${f}\`.`);
    }
  }

  const versionRaw = readNormalized('VERSION');
  const kitVersion = versionRaw ? versionRaw.trim() : 'desconhecida';
  if (versionRaw !== null) {
    if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(kitVersion)) {
      errors.push(`\`VERSION\` inválido: "${kitVersion}". Use formato SemVer (ex.: 0.2.0).`);
    } else {
      report.push(`✅ Versão da matriz (\`VERSION\`): v${kitVersion}`);
    }
  }

  // 2. Paridade `core/AGENTS.md` <-> `protocols/` <-> `templates/anel-3/INDEX.tpl.md`
  const agentsContent = readNormalized('core/AGENTS.md');
  if (agentsContent !== null) {
    const agentsTokens = estimateTokens(agentsContent);
    if (agentsTokens > AGENTS_MAX_TOKENS) {
      warnings.push(`\`core/AGENTS.md\` acima do recomendado (~${agentsTokens} tokens > ${AGENTS_MAX_TOKENS}).`);
    }

    const missingCmds = EXPECTED_COMMANDS.filter((cmd) => !agentsContent.includes(cmd));
    const missingProtos = EXPECTED_PROTOCOLS.filter((p) => !agentsContent.includes(p));

    if (missingCmds.length > 0) {
      errors.push(`Comandos ausentes em \`core/AGENTS.md\`: ${missingCmds.join(', ')}.`);
    }
    if (missingProtos.length > 0) {
      errors.push(`Protocolos ausentes em \`core/AGENTS.md\`: ${missingProtos.join(', ')}.`);
    }
    if (missingCmds.length === 0 && missingProtos.length === 0) {
      report.push(
        `✅ Paridade \`core/AGENTS.md\`: ${EXPECTED_COMMANDS.length} comandos e ${EXPECTED_PROTOCOLS.length} protocolos sincronizados (~${agentsTokens} tokens)`,
      );
    }
  }

  const indexTpl = readNormalized('templates/anel-3/INDEX.tpl.md');
  if (indexTpl !== null) {
    const missingInIndex = EXPECTED_PROTOCOLS.filter((p) => !indexTpl.includes(p));
    if (missingInIndex.length > 0) {
      errors.push(`Protocolos ausentes em \`templates/anel-3/INDEX.tpl.md\`: ${missingInIndex.join(', ')}.`);
    } else {
      report.push(`✅ Paridade \`templates/anel-3/INDEX.tpl.md\`: todos os ${EXPECTED_PROTOCOLS.length} protocolos indexados`);
    }
  }

  // 3. Verificar padrão Ponteiro Único em `core/ide-pointers.md`
  const idePointers = readNormalized('core/ide-pointers.md');
  if (idePointers !== null) {
    const missingIdes = EXPECTED_IDE_MARKERS.filter((m) => !idePointers.includes(m));
    if (!idePointers.includes('AGENTS.md')) {
      errors.push('`core/ide-pointers.md` não referencia `AGENTS.md`.');
    }
    if (missingIdes.length > 0) {
      errors.push(`Ponteiros de IDE ausentes em \`core/ide-pointers.md\`: ${missingIdes.join(', ')}.`);
    } else {
      report.push(`✅ Ponteiros de IDE (\`core/ide-pointers.md\`): ${EXPECTED_IDE_MARKERS.length} ambientes cobertos`);
    }
  }

  // 3b. Verificar integridade das Skills portáveis (`skills/*/SKILL.md`)
  const expectedSkills = [
    { name: 'mh-kit', requiredRefs: ['bootstrap/00-operar-harness.md'] },
    { name: 'mh-planejar', requiredRefs: ['01-descobrir.md', 'docs/plans/<slug>/'] },
    {
      name: 'mh-executar-plano',
      requiredRefs: ['04-executar.md', '05-auditar.md', '07-fechar-e-podar.md', '09-recusa-e-parada.md'],
    },
  ];
  let skillsOk = 0;
  for (const skill of expectedSkills) {
    const rel = `skills/${skill.name}/SKILL.md`;
    const skillContent = readNormalized(rel);
    if (skillContent === null) continue;
    const hasFrontmatter = /^---\n[\s\S]*?\n---\n/.test(skillContent);
    const hasName = new RegExp(`^name:\\s*${skill.name}\\s*$`, 'm').test(skillContent);
    const hasDescription = /^description:\s*\S+/m.test(skillContent);
    const missingRefs = skill.requiredRefs.filter((ref) => !skillContent.includes(ref));
    if (!hasFrontmatter || !hasName || !hasDescription) {
      errors.push(`\`${rel}\` deve conter frontmatter YAML válido com \`name: ${skill.name}\` e \`description:\`.`);
    } else if (missingRefs.length > 0) {
      errors.push(`\`${rel}\` não referencia: ${missingRefs.join(', ')}.`);
    } else {
      skillsOk += 1;
    }
  }
  if (skillsOk === expectedSkills.length) {
    report.push(`✅ Skills portáveis (\`skills/*/SKILL.md\`): ${skillsOk} / ${expectedSkills.length} válidas e integradas`);
  }

  // 4. Orçamento de tokens dos Cartões Cognitivos (`protocols/*.md`)
  let maxProtoTokens = 0;
  for (const proto of EXPECTED_PROTOCOLS) {
    const rel = `protocols/${proto}`;
    const content = readNormalized(rel);
    if (content === null) continue;
    const tokens = estimateTokens(content);
    if (tokens > maxProtoTokens) maxProtoTokens = tokens;

    if (tokens > PROTOCOL_HARD_MAX_TOKENS || (STRICT_MODE && tokens > PROTOCOL_SOFT_MAX_TOKENS)) {
      errors.push(`Protocolo acima do orçamento: \`${rel}\` (~${tokens} tokens).`);
    } else if (tokens > PROTOCOL_SOFT_MAX_TOKENS) {
      warnings.push(
        `Protocolo levemente acima do teto alvo (${PROTOCOL_SOFT_MAX_TOKENS}): \`${rel}\` (~${tokens} tokens).`,
      );
    }
  }
  report.push(`✅ Orçamento dos protocolos: maior cartão com ~${maxProtoTokens} tokens (alvo ≤ ${PROTOCOL_SOFT_MAX_TOKENS})`);

  // 5. Auditoria de agnósticismo (zero vazamentos privados, citações residuais ou segredos)
  const leakChecks = [
    { label: 'Tag residual de citação', regex: new RegExp('\\[ci' + 'te:\\s*\\d'), mdOnly: true },
    { label: 'Caminho absoluto local (macOS/Linux)', regex: /(?:^|[\s(`"])(?:\/Users\/|\/home\/)[A-Za-z0-9._-]+/, mdOnly: false },
    { label: 'Caminho absoluto local (Windows)', regex: /[A-Z]:\\Users\\[A-Za-z0-9._-]+/, mdOnly: false },
    { label: 'Chave privada / segredo literal', regex: new RegExp('BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|gh' + 'p_[A-Za-z0-9]{20,}'), mdOnly: false },
  ];

  let leakCount = 0;
  for (const relPath of EXPECTED_FILES) {
    if (relPath === 'guardrails/verify-mh-kit.mjs') continue;
    const content = readNormalized(relPath);
    if (content === null) continue;
    const isMd = relPath.endsWith('.md');

    for (const check of leakChecks) {
      if (check.mdOnly && !isMd) continue;
      if (check.regex.test(content)) {
        leakCount += 1;
        errors.push(`Vazamento detectado em \`${relPath}\`: ${check.label}.`);
      }
    }
  }
  if (leakCount === 0) {
    report.push('✅ Higiene de Matriz Global: 0 vazamentos privados, segredos ou tags residuais');
  }

  // 6. Validação sintática (`node --check`) dos scripts executáveis `.mjs`
  const mjsFiles = [
    'guardrails/check-context-hygiene.mjs',
    'guardrails/check-boundaries.mjs',
    'guardrails/verify-mh-kit.mjs',
  ];
  let mjsOk = 0;
  for (const rel of mjsFiles) {
    const abs = join(ROOT_DIR, rel);
    if (!existsSync(abs)) continue;
    try {
      runNodeCheck(abs);
      mjsOk += 1;
    } catch (err) {
      errors.push(`Erro de sintaxe Node.js em \`${rel}\`: ${err.stderr || err.message}`);
    }
  }
  if (mjsOk === mjsFiles.length) {
    report.push(`✅ Sintaxe Node.js (\`node --check\`): ${mjsOk} / ${mjsFiles.length} scripts válidos`);
  }

  // 7. Validar `guardrails/check-boundaries.mjs` (`--self-test` + bloqueio de política vazia) e sua especificação
  const boundarySpec = readNormalized('guardrails/boundary-audit-spec.md');
  if (boundarySpec !== null && !boundarySpec.includes('check-boundaries.mjs')) {
    errors.push('`guardrails/boundary-audit-spec.md` não referencia `check-boundaries.mjs`.');
  }

  const boundaryScript = join(ROOT_DIR, 'guardrails/check-boundaries.mjs');
  if (existsSync(boundaryScript)) {
    try {
      execFileSync(process.execPath, [boundaryScript, '--self-test'], {
        stdio: 'pipe',
        encoding: 'utf8',
      });
      let blockedEmptyPolicy = false;
      try {
        execFileSync(process.execPath, [boundaryScript], {
          stdio: 'pipe',
          encoding: 'utf8',
        });
      } catch (err) {
        blockedEmptyPolicy = err.status === 1 && /Política local não configurada/.test(err.stderr || '');
      }
      if (!blockedEmptyPolicy) {
        errors.push('`guardrails/check-boundaries.mjs` não bloqueou execução sem política local configurada.');
      } else {
        report.push(
          '✅ Auditor `check-boundaries.mjs`: `--self-test` aprovado e política vazia bloqueada deterministicamente',
        );
      }
    } catch (err) {
      errors.push(
        `Falha ao validar \`guardrails/check-boundaries.mjs\`: ${err.stderr || err.stdout || err.message}`,
      );
    }
  }

  // 8. Relatório final
  console.log(`\n🛡️  HOMOLOGAÇÃO DA MATRIZ GLOBAL — mh-kit v${kitVersion}${STRICT_MODE ? ' (STRICT)' : ''}\n`);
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
    console.error(`\n⛔ FALHAS BLOQUEANTES (${errors.length}):`);
    for (const e of errors) {
      console.error(`  - ${e}`);
    }
    process.exit(1);
  }

  console.log('\n🎯 Matriz Global `mh-kit/` 100% homologada e pronta para instanciar projetos (exit 0).\n');
}

main();