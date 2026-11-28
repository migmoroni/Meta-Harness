#!/usr/bin/env node
/** Teste de adoção sintética do Anel 1. Execute na raiz de mh-kit/. */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = process.cwd();
const core = readFileSync(join(root, 'core/AGENTS.md'), 'utf8');
const hygiene = join(root, 'guardrails/check-context-hygiene.mjs');
const fixtures = [
  { name: 'biblioteca Python plana', kind: 'software', tools: 'pytest existente', check: 'pytest e revisão da API', task: 'corrigir parse de entrada', holdout: false },
  { name: 'aplicação JavaScript simples', kind: 'software', tools: 'npm test existente', check: 'teste de fluxo e inspeção de UI', task: 'ajustar formulário', holdout: false },
  { name: 'monorepo TypeScript/Rust', kind: 'software', tools: 'scripts npm e Cargo existentes', check: 'testes dos pacotes afetados', task: 'revisar contrato compartilhado', holdout: false },
  { name: 'pesquisa documental', kind: 'pesquisa', tools: 'nenhum runner', check: 'fontes, links e cobertura conferidos', task: 'revisar relatório', holdout: false },
  { name: 'CLI Go', kind: 'software', tools: 'go test existente', check: 'go test e execução da CLI', task: 'corrigir saída', holdout: true },
  { name: 'tradução editorial', kind: 'documentação', tools: 'nenhum runner', check: 'consistência e revisão bilíngue', task: 'revisar tradução', holdout: true },
];
const temp = mkdtempSync(join(tmpdir(), 'mh-portability-'));
let failed = 0;
try {
  for (const [index, f] of fixtures.entries()) {
    const dir = join(temp, `case-${index}`);
    mkdirSync(join(dir, '.context'), { recursive: true });
    writeFileSync(join(dir, 'AGENTS.md'), core);
    const invariants = `# Invariantes — ${f.name}\n\n- Tipo: ${f.kind}.\n- Ferramentas observadas: ${f.tools}.\n- Entrega: ${f.task}.\n- Critério: ${f.check}.\n`;
    writeFileSync(join(dir, '.context/invariants.md'), invariants);
    writeFileSync(join(dir, '.context/state.md'), `# Estado\n\n- Anel: 1.\n- Próximo passo: ${f.task}.\n- Verificação prevista: ${f.check}.\n`);
    const forbidden = ['SQLite', 'P2P', 'daemon', 'domain/', 'infra/', 'schema obrigatório'];
    const leaked = forbidden.filter((word) => invariants.includes(word));
    if (leaked.length) { console.error(`FALHA ${f.name}: política herdada ${leaked.join(', ')}`); failed += 1; continue; }
    try {
      execFileSync(process.execPath, [hygiene, '--ring=1'], { cwd: dir, encoding: 'utf8', stdio: 'pipe' });
      console.log(`OK ${f.name}${f.holdout ? ' (reservado)' : ''}: Anel 1 sem regra alheia`);
    } catch (error) {
      console.error(`FALHA ${f.name}: ${error.stderr || error.message}`);
      failed += 1;
    }
  }
  // Mudança estrutural na biblioteca plana: ADR sem mapa de camadas deve ser válida.
  const pythonDir = join(temp, 'case-0');
  mkdirSync(join(pythonDir, '.context/adr'));
  writeFileSync(join(pythonDir, '.context/adr/ADR-001-api.md'), '# ADR-001 — API pública\n\nDecisão local sobre compatibilidade.\n');
  writeFileSync(join(pythonDir, '.context/state.md'), '# Estado\n\n- Anel: 2.\n- Próximo passo: validar compatibilidade da API.\n');
  try {
    execFileSync(process.execPath, [hygiene, '--ring=2'], { cwd: pythonDir, encoding: 'utf8', stdio: 'pipe' });
    console.log('OK promoção modular: ADR sem topologia');
  } catch (error) { console.error(`FALHA promoção modular: ${error.stderr || error.message}`); failed += 1; }
  // O verificador precisa detectar uma falha real de referência no índice.
  const docDir = join(temp, 'case-3');
  writeFileSync(join(docDir, '.context/INDEX.md'), '# Índice\n\n- `.context/invariants.md`\n- `.context/state.md`\n- `.context/ausente.md`\n');
  try {
    execFileSync(process.execPath, [hygiene, '--ring=3'], { cwd: docDir, encoding: 'utf8', stdio: 'pipe' });
    console.error('FALHA verificação negativa: link inexistente passou'); failed += 1;
  } catch (error) {
    if (String(error.stderr).includes('ausente.md')) console.log('OK verificação negativa: referência inexistente detectada');
    else { console.error(`FALHA verificação negativa: ${error.stderr || error.message}`); failed += 1; }
  }
  // Limites de tamanho são configuráveis e podem ser informativos.
  try {
    execFileSync(process.execPath, [hygiene, '--ring=2', '--budget-tier0=1'], { cwd: pythonDir, encoding: 'utf8', stdio: 'pipe' });
    console.error('FALHA orçamento: limite baixo deveria bloquear'); failed += 1;
  } catch (error) {
    if (String(error.stderr).includes('orçamento')) console.log('OK orçamento bloqueante configurável');
    else { console.error(`FALHA orçamento: ${error.stderr || error.message}`); failed += 1; }
  }
  try {
    execFileSync(process.execPath, [hygiene, '--ring=2', '--budget-tier0=1', '--advisory-budgets'], { cwd: pythonDir, encoding: 'utf8', stdio: 'pipe' });
    console.log('OK orçamento informativo configurável');
  } catch (error) { console.error(`FALHA orçamento informativo: ${error.stderr || error.message}`); failed += 1; }
} finally { rmSync(temp, { recursive: true, force: true }); }
if (failed) { console.error(`${failed} caso(s) falharam.`); process.exitCode = 1; }
else console.log('Adoção sintética aprovada. Não substitui execução do bootstrap com agente em projetos reais.');
