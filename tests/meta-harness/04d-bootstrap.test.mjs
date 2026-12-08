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
    assert(boot.includes(`template-base/${tipo}/perfil.md`), `rota ausente: ${tipo}`);
    assert(existsSync(join(raiz, `template-base/${tipo}/perfil.md`)));
  }
  assert(readFileSync(join(raiz, 'template-base/desenvolvimento-sistemas/core/AGENTS.md'), 'utf8').includes('.context/guides/'), 'núcleo sem rota de perfil');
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
test('dois escopos independentes usam bases próprias e exigem registro, sem terceiro tipo', () => {
  const sis = novaInstancia('desenvolvimento-sistemas');
  const ed = novaInstancia('producao-editorial');
  try {
    for (const [dir, tipo, escopo] of [[sis, tipos[0], 'apps/'], [ed, tipos[1], 'livro/']]) {
      invariantes(dir, tipo, [`D-02: ${escopo}: ${tipo}; escopo independente.`, 'Aceite local.', 'Fronteiras decididas.', 'Decisões preservadas.', 'Vocabulário local.']);
      const registro = {acao:'preservar',hashAntes:hash(readFileSync(join(dir,'AGENTS.md')))};
      verificar(dir, [{caminho:escopo,tipo}], registro);
      assert(readFileSync(join(dir,'AGENTS.md'),'utf8').includes(`.context/guides/${tipo}.md`));
      assert.throws(() => verificar(dir, [{caminho:escopo,tipo:'misto'}], registro), /tipo não aprovado/);
      assert.throws(() => verificar(dir, [], registro), /perfil instalado sem escopo/);
    }
  } finally { rmSync(sis,{recursive:true,force:true});rmSync(ed,{recursive:true,force:true}); }
});
