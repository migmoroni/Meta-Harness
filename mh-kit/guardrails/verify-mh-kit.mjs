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
 *   0 = verificações mecânicas descritas neste script aprovadas
 *   1 = Uma ou mais falhas bloqueantes encontradas
 */

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT_DIR = process.cwd();
const STRICT_MODE = process.argv.includes('--strict');

const EXPECTED_FILES = [
  'README.md',
  'configuracao/guia-instalacao.md',
  'configuracao/protecao-dos-arquivos.md',
  'core/AGENTS.md',
  'core/ide-pointers.md',
  'bootstrap/briefing-projeto.tpl.md',
  'bootstrap/00-triagem-e-posicionamento.md',
  'bootstrap/dossie-adocao.tpl.md',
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
  'guardrails/boundary-audit-spec.md',
  'guardrails/adversarial-redteam.tpl.md',
  'guardrails/verify-mh-kit.mjs',
  'checklists/ring-promotion-triggers.md',
  'checklists/context-hygiene-routine.md',
  'checklists/kit-homologation.md',
];

const TYPES = ['desenvolvimento-sistemas', 'producao-editorial'];
const BASE_FILES = [
  "core/AGENTS.md",
  "core/ide-pointers.md",
  "guardrails/adversarial-redteam.tpl.md",
  "perfil.md",
  "protocols/01-descobrir.md",
  "protocols/02-premortem.md",
  "protocols/03-diagnosticar.md",
  "protocols/04-executar.md",
  "protocols/05-auditar.md",
  "protocols/06-erro-regra.md",
  "protocols/07-fechar-e-podar.md",
  "protocols/08-pensamento-profundo.md",
  "protocols/09-recusa-e-parada.md",
  "templates/anel-1/arbiter-guide.tpl.md",
  "templates/anel-1/invariants.tpl.md",
  "templates/anel-1/state.tpl.md",
  "templates/anel-2/adr.tpl.md",
  "templates/anel-2/anti-patterns.tpl.md",
  "templates/anel-2/directory-topology.tpl.md",
  "templates/anel-3/INDEX.tpl.md",
  "templates/anel-3/glossary.tpl.md",
  "templates/anel-3/introspection-mcp.tpl.md",
  "templates/anel-3/skill.tpl.md",
  "templates/anel-3/stage-evolution.tpl.md",
  "templates/anel-3/turn-templates.tpl.md"
];
const SHARED_SCRIPTS = {
  "check-boundaries.mjs": "c2cdabea2b3bc5350f54da68e370680a5952d1032a47a4de0d6491668f44aa5e",
  "check-context-hygiene.mjs": "5ba2074b6eba4bc8d6805d17dabb1eb7e98bfaefc71611b02159da6800a9c551"
};
const COPY_FILES = [...TYPES.flatMap(tipo => BASE_FILES.map(p => `${tipo}/${p}`)), ...Object.keys(SHARED_SCRIPTS).map(p => `guardrails/${p}`), 'README.md', 'configuracao/protecao-dos-arquivos.md'];
function readOperational(p, tipo) { return readNormalized(`../template-base/${tipo}/${p}`); }
EXPECTED_FILES.push(...COPY_FILES.map(p => `../template-base/${p}`));
EXPECTED_FILES.push(...TYPES.map(tipo => `tipos/${tipo}.md`));
EXPECTED_FILES[EXPECTED_FILES.indexOf('core/AGENTS.md')] = 'core/guia-AGENTS.md';
EXPECTED_FILES[EXPECTED_FILES.indexOf('guardrails/check-context-hygiene.mjs')] = 'guardrails/check-context-hygiene.md';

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

const PROTOCOL_SOFT_MAX_TOKENS = 1200;
const PROTOCOL_HARD_MAX_TOKENS = 1600;
const AGENTS_MAX_TOKENS = 2200;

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

  // 1. Verificar completude da matriz e das duas bases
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
  const actualFiles = [...walkRepoFiles(ROOT_DIR), ...walkRepoFiles(join(ROOT_DIR, '../template-base'))];
  for (const f of actualFiles) {
    if (!expectedSet.has(f) && !ALLOWED_EXTRA_FILES.has(f)) {
      (STRICT_MODE ? errors : warnings).push(`Arquivo não catalogado no inventário oficial: \`${f}\`.`);
    }
  }

  for (const p of ['bootstrap/00-triagem-e-posicionamento.md', 'bootstrap/dossie-adocao.tpl.md']) {
    const triagem = readNormalized(p);
    if (triagem !== null && /(?:mh-kit|template-base|docs\/(?:plan|context))\//.test(triagem)) errors.push(`Material de triagem não autossuficiente: ${p}.`);
  }

  for (const tipo of TYPES) {
    // 2. Paridade `core/AGENTS.md` <-> `protocols/` <-> `templates/anel-3/INDEX.tpl.md`
    report.push(`Base: ${tipo}`);
    const agentsContent = readOperational('core/AGENTS.md', tipo);
    if (agentsContent !== null) {
      if (!agentsContent.includes(`.context/guides/${tipo}.md`)) errors.push(`Rota de perfil ausente: ${tipo}.`);
      const agentsTokens = estimateTokens(agentsContent);
      if (agentsTokens > AGENTS_MAX_TOKENS) {
        (STRICT_MODE ? errors : warnings).push(`\`core/AGENTS.md\` acima do recomendado (~${agentsTokens} tokens > ${AGENTS_MAX_TOKENS}).`);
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

    const indexTpl = readOperational('templates/anel-3/INDEX.tpl.md', tipo);
    if (indexTpl !== null) {
      const missingInIndex = EXPECTED_PROTOCOLS.filter((p) => !indexTpl.includes(p));
      if (missingInIndex.length > 0) {
        errors.push(`Protocolos ausentes em \`templates/anel-3/INDEX.tpl.md\`: ${missingInIndex.join(', ')}.`);
      } else {
        report.push(`✅ Paridade \`templates/anel-3/INDEX.tpl.md\`: todos os ${EXPECTED_PROTOCOLS.length} protocolos indexados`);
      }
    }

    // 3. Verificar padrão Ponteiro Único em `core/ide-pointers.md`
    const idePointers = readOperational('core/ide-pointers.md', tipo);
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

    // 4. Orçamento de tokens dos Cartões Cognitivos (`protocols/*.md`)
    let maxProtoTokens = 0;
    for (const proto of EXPECTED_PROTOCOLS) {
      const rel = `protocols/${proto}`;
      const content = readOperational(rel, tipo);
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

    const perfil = readOperational('perfil.md', tipo);
    if (perfil !== null && estimateTokens(perfil) > PROTOCOL_SOFT_MAX_TOKENS) errors.push(`Perfil acima do orçamento: ${tipo}.`);
    for (const p of BASE_FILES) {
      const t = readOperational(p, tipo); if (t === null) continue;
      if (/(?:mh-kit|template-base|docs\/(?:plan|context))\//.test(t) || t.includes(TYPES.find(x => x !== tipo))) errors.push(`Dependência externa à base: ${tipo}/${p}.`);
    }
    const pointers = idePointers === null ? [] : [...idePointers.matchAll(/```markdown\n([\s\S]*?)\n```/g)];
    if (pointers.length !== 7 || pointers.some(([, t]) => estimateTokens(t) > 150)) errors.push(`Ponteiros acima do teto ou incompletos: ${tipo}.`);
    for (const p of ['glossary', 'skill', 'turn-templates', 'introspection-mcp']) {
      const t = readOperational(`templates/anel-3/${p}.tpl.md`, tipo);
      if (t !== null && estimateTokens(t.replace(/<!--[\s\S]*?-->/g, '')) > 1200) errors.push(`Módulo acima do orçamento: ${tipo}/${p}.`);
    }
    const state = readOperational('templates/anel-1/state.tpl.md', tipo);
    if (state !== null && estimateTokens(state) > 1500) errors.push(`Estado acima do orçamento: ${tipo}.`);
    report.push(`Verificações executadas: ${tipo}`);
  }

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
    report.push('✅ Varredura dos padrões de literais conhecidos: nenhuma ocorrência (não é detector completo de segredos)');
  }

  // 6. Validação sintática (`node --check`) dos scripts executáveis `.mjs`
  const mjsFiles = ['guardrails/verify-mh-kit.mjs', ...COPY_FILES.filter(p => p.endsWith('.mjs')).map(p => `../template-base/${p}`)];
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

  // Os scripts compartilhados desta separação mantêm os bytes revisados de b584505.
  // Evolução futura exige revisão de contrato e atualização explícita desta referência.
  for (const [nome, esperado] of Object.entries(SHARED_SCRIPTS)) {
    const conteudo = readNormalized(`../template-base/guardrails/${nome}`);
    if (conteudo !== null && createHash('sha256').update(conteudo).digest('hex') !== esperado) errors.push(`Script compartilhado alterado sem revisão: ${nome}.`);
  }

  // 7. Executar a fonte única copiável do auditor de fronteiras.
  const boundaryScript = join(ROOT_DIR, '../template-base/guardrails/check-boundaries.mjs');
  try {
    runNodeCheck(boundaryScript);
    execFileSync(process.execPath, [boundaryScript, '--self-test'], { stdio: 'pipe', encoding: 'utf8' });
    report.push('✅ check-boundaries.mjs: sintaxe e self-test aprovados para os casos da suíte');
  } catch (err) {
    errors.push(`Falha no auditor de fronteiras: ${err.stderr || err.stdout || err.message}`);
  }

  // 8. Relatório final
  console.log(`\n🛡️  HOMOLOGAÇÃO DA MATRIZ GLOBAL — mh-kit (MH v2${STRICT_MODE ? ' — STRICT' : ''})\n`);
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

  console.log('\n🎯 Verificações mecânicas da distribuição aprovadas (exit 0); calibração operacional é separada.\n');
}

main();
