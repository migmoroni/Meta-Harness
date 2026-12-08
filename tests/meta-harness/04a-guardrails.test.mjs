import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { raiz } from './inventario.mjs';

const fonte = () => readFileSync(join(raiz, 'template-base/guardrails/check-boundaries.mjs'), 'utf8');
const local = `{
  policyDecision: 'TOPO-CLIENTE-01: núcleo não importa armazenamento',
  forbiddenDirs: [], requiredInSubdirs: [],
  layerRules: [{ rule: 'TOPO-CLIENTE-01', dirPrefixes: ['packages/nucleo/'], forbiddenImportPatterns: [/armazenamento/], forbiddenCodePatterns: [], ignoreTestFiles: false, detail: 'Use o contrato público.' }],
  guardrailEvasion: { enabled: false }
}`;
function rodar(config, arquivos, args = []) {
  const dir = mkdtempSync(join(tmpdir(), 'mh-politica-'));
  try {
    let script = fonte();
    if (config !== null) {
      const padrao = /const CONFIG = \{[\s\S]*?\n\};/;
      assert(padrao.test(script), 'bloco de configuração copiável ausente'); script = script.replace(padrao, `const CONFIG = ${config};`);
    }
    const alvo = join(dir, 'check-boundaries.mjs'); writeFileSync(alvo, script);
    for (const [p, t] of Object.entries(arquivos)) { mkdirSync(join(dir, p, '..'), { recursive: true }); writeFileSync(join(dir, p), t); }
    const r = spawnSync(process.execPath, [alvo, ...args], { cwd: dir, encoding: 'utf8' });
    assert.ifError(r.error); return { status: r.status, texto: r.stdout + r.stderr };
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
test('sem política local não afirma auditoria de fronteiras', () => { const r = rodar(null, {}); assert.equal(r.status, 1); assert.match(r.texto, /política local/i); });
test('política declarada mas vazia não afirma cobertura', () => { const r = rodar("{ policyDecision: 'D-01', forbiddenDirs: [], requiredInSubdirs: [], layerRules: [], guardrailEvasion: { enabled: false } }", {}); assert.equal(r.status, 1); assert.match(r.texto, /regra ativa/i); });
test('regra selecionada rejeita violação real', () => { const r = rodar(local, { 'packages/nucleo/a.ts': "import { dado } from '../armazenamento/a';" }); assert.equal(r.status, 1); assert.match(r.texto, /TOPO-CLIENTE-01/); });
test('controle válido e política headless não escolhida', () => { const r = rodar(local, { 'packages/nucleo/a.ts': 'export const soma = 1;', 'src/daemon/painel.ts': 'window.alert(1);' }); assert.equal(r.status, 0, r.texto); });
test('autodiagnóstico original preservado e independente da política local', () => { const r = rodar(null, {}, ['--self-test']); assert.equal(r.status, 0, r.texto); assert.match(r.texto, /NEG-01/); assert.match(r.texto, /POS-01/); });
test('calibração não recomenda descarte global de trabalho', () => {
  for (const p of ['mh-kit/guardrails/adversarial-redteam.tpl.md', 'template-base/desenvolvimento-sistemas/guardrails/adversarial-redteam.tpl.md', 'template-base/producao-editorial/guardrails/adversarial-redteam.tpl.md']) {
    const t = readFileSync(join(raiz, p), 'utf8'); assert(!/git checkout -- \.|git clean -fd|git reset --hard/.test(t), p);
  }
});
