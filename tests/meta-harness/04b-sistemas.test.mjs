import test from 'node:test';
import assert from 'node:assert/strict';
import { rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { novaInstancia, gravar, invariantes, conferirComandos, conferirEscopos } from './instancias.mjs';

function cenario(compartilhado) {
  const dir = novaInstancia('desenvolvimento-sistemas');
  gravar(dir, 'apps/interface/contrato.json', '{"campo":"titulo"}');
  gravar(dir, 'servicos/catalogo/contrato.json', '{"campo":"titulo"}');
  gravar(dir, 'docs/integracao.md', 'Interface e catálogo trocam o campo titulo.');
  const validar = p => `import assert from 'node:assert/strict'; import {readFileSync} from 'node:fs'; assert.equal(JSON.parse(readFileSync('${p}','utf8')).campo,'titulo');`;
  gravar(dir, 'scripts/interface.mjs', validar('apps/interface/contrato.json'));
  gravar(dir, 'scripts/catalogo.mjs', validar('servicos/catalogo/contrato.json'));
  gravar(dir, 'scripts/todos.mjs', "import './interface.mjs'; import './catalogo.mjs';");
  const comandos = compartilhado ? ['scripts/todos.mjs'] : ['scripts/interface.mjs', 'scripts/catalogo.mjs'];
  invariantes(dir, 'desenvolvimento-sistemas', [
    'Perfil: desenvolvimento-sistemas; escopo: apps/interface/, servicos/catalogo/, docs/.',
    comandos.map(p => `node ${p}`).join('\n'),
    'D-01: interface depende do contrato do catálogo; documentação integra o sistema.',
    'INV-01: contrato público exige titulo; mudança exige revisão dos consumidores.',
    'Nomes de domínio definidos pelo cliente.',
  ]);
  return { dir, comandos };
}
for (const compartilhado of [false, true]) test(`instância com gate ${compartilhado ? 'raiz compartilhado' : 'por componente'}`, () => {
  const { dir, comandos } = cenario(compartilhado);
  try {
    conferirEscopos(dir, ['apps/interface/', 'servicos/catalogo/', 'docs/'], ['D-01']); conferirComandos(dir, comandos);
    assert(readFileSync(join(dir, '.context/guides/desenvolvimento-sistemas.md'), 'utf8').length > 0);
    gravar(dir, 'servicos/catalogo/contrato.json', '{"campo":"outro"}');
    assert.throws(() => conferirComandos(dir, comandos), /AssertionError/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('rejeita comando inexistente e arquitetura sem decisão local', () => {
  const { dir } = cenario(true);
  try { assert.throws(() => conferirComandos(dir, ['scripts/ausente.mjs']), /inexistente/); assert.throws(() => conferirEscopos(dir, [], ['HEADLESS-NAO-DECIDIDO']), /sem decisão local/); }
  finally { rmSync(dir, { recursive: true, force: true }); }
});
