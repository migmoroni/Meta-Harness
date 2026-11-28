import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { raiz } from './inventario.mjs';
import { novaInstancia, gravar, invariantes } from './instancias.mjs';

const hash = t => createHash('sha256').update(t).digest('hex');
const tipos = ['desenvolvimento-sistemas', 'producao-editorial'];
function verificar(dir, escopos, registro) {
  const inv = readFileSync(join(dir, '.context/invariants.md'), 'utf8');
  const usados = new Set();
  for (const e of escopos) {
    assert(tipos.includes(e.tipo), 'tipo não aprovado'); usados.add(e.tipo);
    assert(inv.includes(e.caminho) && inv.includes(e.tipo), 'escopo/perfil sem registro');
    assert(existsSync(join(dir, '.context/guides', `${e.tipo}.md`)), 'perfil sem arquivo');
    if (e.documentacaoTecnica) assert.equal(e.tipo, 'desenvolvimento-sistemas');
  }
  assert.deepEqual(readdirSync(join(dir, '.context/guides')).sort(), [...usados].map(t => `${t}.md`).sort(), 'perfil instalado sem escopo');
  if (registro.acao === 'preservar') assert.equal(hash(readFileSync(join(dir, 'AGENTS.md'))), registro.hashAntes, 'personalização sobrescrita');
}
test('bootstrap e núcleo contêm rotas existentes para ambos os perfis', () => {
  const boot = readFileSync(join(raiz, 'mh-kit/bootstrap/01-ativar-anel-1.md'), 'utf8');
  for (const tipo of tipos) {
    assert(boot.includes(`template-base/tipos/${tipo}.md`), `rota ausente: ${tipo}`);
    assert(existsSync(join(raiz, `template-base/tipos/${tipo}.md`)));
  }
  assert(readFileSync(join(raiz, 'template-base/core/AGENTS.md'), 'utf8').includes('.context/guides/'), 'núcleo sem rota de perfil');
});
test('documentação técnica usa sistemas e reaplicação registrada preserva AGENTS', () => {
  const dir = novaInstancia('desenvolvimento-sistemas');
  try {
    const agentes = readFileSync(join(dir, 'AGENTS.md'), 'utf8') + '\nRegra local: revisar compatibilidade de dados antes de publicar.\n';
    gravar(dir, 'AGENTS.md', agentes);
    const registro = { acao: 'preservar', hashAntes: hash(agentes) };
    invariantes(dir, tipos[0], ['desenvolvimento-sistemas: apps/, docs/; docs/ é documentação técnica do sistema.', 'Gate local registrado pelo cliente.', 'Fronteiras locais.', 'Decisões locais preservadas.', 'Vocabulário local.']);
    const escopos = [{ caminho: 'docs/', tipo: tipos[0], documentacaoTecnica: true }];
    verificar(dir, escopos, registro);
    gravar(dir, 'AGENTS.md', 'Novo arquivo sem personalizações');
    assert.throws(() => verificar(dir, escopos, registro), /personalização sobrescrita/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('dois escopos independentes exigem registro, sem terceiro tipo', () => {
  const dir = novaInstancia('desenvolvimento-sistemas');
  try {
    const registro = { acao: 'preservar', hashAntes: hash(readFileSync(join(dir, 'AGENTS.md'))) };
    gravar(dir, '.context/guides/producao-editorial.md', readFileSync(join(raiz, 'template-base/tipos/producao-editorial.md')));
    invariantes(dir, tipos[0], ['apps/: desenvolvimento-sistemas; livro/: producao-editorial; escopos independentes por D-02.', 'Aceite por escopo.', 'Conflito de escopo exige decisão.', 'D-02: a obra não é documentação do aplicativo.', 'Vocabulário por escopo.']);
    verificar(dir, [{ caminho: 'apps/', tipo: tipos[0] }, { caminho: 'livro/', tipo: tipos[1] }], registro);
    assert.throws(() => verificar(dir, [{ caminho: 'apps/', tipo: tipos[0] }], registro), /sem escopo/);
    assert.throws(() => verificar(dir, [{ caminho: 'livro/', tipo: 'misto' }], registro), /tipo não aprovado/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
