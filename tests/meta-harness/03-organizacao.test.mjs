import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { raiz, lerMapa } from './inventario.mjs';
import { novaInstancia, invariantes } from './instancias.mjs';

const essenciais = ['01-descobrir.md', '03-diagnosticar.md', '04-executar.md', '07-fechar-e-podar.md', '09-recusa-e-parada.md'];
function semDependenciaReversa(texto) {
  assert(!/(?:mh-kit|docs\/(?:plan|context)|template-base)\/[\w./-]+\.(?:md|mjs)/.test(texto), 'dependência reversa');
}
function links(texto, base) {
  for (const m of texto.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const alvo = m[1].split('#')[0];
    if (!alvo || /^(?:https?:|mailto:)/.test(alvo) || /[<>]/.test(alvo)) continue;
    assert(existsSync(resolve(base, alvo)), `referência quebrada: ${alvo}`);
  }
}
function pares(componentes) {
  for (const c of componentes) {
    if (!c.planejados.some(d => d.papel === 'molde' || d.papel === 'verificador' && d.cliente)) continue;
    assert(c.planejados.some(d => d.papel === 'guia' && existsSync(join(raiz, d.caminho))), `guia ausente: ${c.id}`);
    for (const d of c.planejados) assert(existsSync(join(raiz, d.caminho)), `destino ausente: ${d.caminho}`);
  }
}
test('grupo declarado possui pares reais e links locais válidos', () => {
  const m = lerMapa();
  const ids = new Set(m.organizados ?? []);
  if (process.env.MH_GRUPO_ATUAL === 'nucleo') for (const c of m.componentes) if (/mh-kit\/(core|protocols)\//.test(c.id)) ids.add(c.id);
  if (/^anel-[123]$/.test(process.env.MH_GRUPO_ATUAL ?? '')) for (const c of m.componentes) if (c.id.includes(`/templates/${process.env.MH_GRUPO_ATUAL}/`)) ids.add(c.id);
  if (process.env.MH_GRUPO_ATUAL === 'completo') for (const c of m.componentes) if (c.faseMovimentacao === 3) ids.add(c.id);
  assert(ids.size, 'nenhum componente organizado');
  const grupo = m.componentes.filter(c => ids.has(c.id)); pares(grupo);
  for (const c of grupo) for (const d of c.planejados) {
    if (d.caminho.endsWith('.md')) {
      const t = readFileSync(join(raiz, d.caminho), 'utf8');
      links(t, dirname(join(raiz, d.caminho)));
      if (d.papel === 'molde') semDependenciaReversa(t);
    }
  }
});
test('cópia isolada do núcleo e cartões opera sem matriz nem IDE obrigatória', () => {
  const temp = mkdtempSync(join(tmpdir(), 'mh-cliente-'));
  try {
    mkdirSync(join(temp, '.context/protocols'), { recursive: true });
    cpSync(join(raiz, 'template-base/desenvolvimento-sistemas/core/AGENTS.md'), join(temp, 'AGENTS.md'));
    for (const p of essenciais) cpSync(join(raiz, 'template-base/desenvolvimento-sistemas/protocols', p), join(temp, '.context/protocols', p));
    const nucleo = readFileSync(join(temp, 'AGENTS.md'), 'utf8'); semDependenciaReversa(nucleo);
    for (const p of essenciais) {
      assert(nucleo.includes(p), `rota ausente: ${p}`);
      semDependenciaReversa(readFileSync(join(temp, '.context/protocols', p), 'utf8'));
    }
    assert(!existsSync(join(temp, 'mh-kit')));
    assert(!existsSync(join(temp, 'CLAUDE.md')));
    assert(nucleo.includes('Fallback'), 'opcionais precisam de fallback explícito');
  } finally { rmSync(temp, { recursive: true, force: true }); }
});
test('rejeita dependência reversa, guia ausente e referência obrigatória quebrada', () => {
  assert.throws(() => semDependenciaReversa('Leia mh-kit/core/guia-AGENTS.md'), /dependência reversa/);
  assert.throws(() => pares([{ id: 'sem-guia', planejados: [{ caminho: 'template-base/desenvolvimento-sistemas/core/AGENTS.md', papel: 'molde' }] }]), /guia ausente/);
  assert.throws(() => links('[obrigatório](nao-existe.md)', raiz), /referência quebrada/);
});
test('scripts instalados têm fonte única e self-test executável fora da matriz', () => {
  const ids = new Set(lerMapa().organizados ?? []);
  const script = 'template-base/guardrails/check-boundaries.mjs';
  if (!ids.has('mh-kit/guardrails/boundary-audit-spec.md')) {
    assert(!existsSync(join(raiz, script)), 'extração presente sem contrato do grupo'); return;
  }
  assert(!/```javascript\n/.test(readFileSync(join(raiz, 'mh-kit/guardrails/boundary-audit-spec.md'), 'utf8')), 'implementação duplicada');
  assert(!existsSync(join(raiz, 'mh-kit/guardrails/check-context-hygiene.mjs')), 'script de higiene duplicado');
  const temp = mkdtempSync(join(tmpdir(), 'mh-scripts-'));
  try {
    const alvo = join(temp, 'scripts/harness/check-boundaries.mjs'); mkdirSync(dirname(alvo), { recursive: true }); cpSync(join(raiz, script), alvo);
    execFileSync(process.execPath, [alvo, '--self-test'], { cwd: temp, stdio: 'pipe' });
  } finally { rmSync(temp, { recursive: true, force: true }); }
});

test('higiene executa sobre instância preenchida e rejeita ausência de invariantes', () => {
  const temp = novaInstancia('desenvolvimento-sistemas');
  try {
    invariantes(temp, 'desenvolvimento-sistemas', ['Perfil: desenvolvimento-sistemas; escopo declarado no cliente.', 'node scripts/harness/check-context-hygiene.mjs', 'Fronteiras locais.', 'INV-01: preservar contrato.', 'Termos locais.']);
    const script = join(temp, 'scripts/harness/check-context-hygiene.mjs');
    mkdirSync(dirname(script), { recursive: true });
    cpSync(join(raiz, 'template-base/guardrails/check-context-hygiene.mjs'), script);
    execFileSync(process.execPath, [script, '--strict-tier1'], { cwd: temp, stdio: 'pipe' });
    rmSync(join(temp, '.context/invariants.md'));
    assert.throws(() => execFileSync(process.execPath, [script], { cwd: temp, stdio: 'pipe' }), error => error.status === 1 && /invariants.md/.test(error.stderr.toString()));
  } finally { rmSync(temp, { recursive: true, force: true }); }
});
