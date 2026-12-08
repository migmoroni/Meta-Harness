import {lerReferencia} from './referencia-direcionamento.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { baseline, git, raiz, originais } from './inventario.mjs';
import { hash, conferirAtual, projetar } from './conservacao.mjs';

test('recuperação histórica integral permanece verificável', () => {
  for (const p of originais()) {
    let original = git('show', `${baseline}:${p}`);
    if (p === 'mh-kit/README.md') original = original.replace('├── MANUAL.md', '├── README.md');
    assert.equal(hash(git('show', `76c90c0:${p}`)), hash(original), `recuperação divergente: ${p}`);
  }
});
test('destinos históricos reproduzem origem mais deltas explicitamente revisados', () => conferirAtual());
for (const [nome, mudar] of [
  ['truncamento', t => t.slice(0, 200)],
  ['alteração não inventariada', t => t + '\nregra estranha'],
]) test(`rejeita ${nome}`, () => assert.throws(() => conferirAtual(p => {
  const t = lerReferencia(p); return p.endsWith('01-descobrir.md') ? mudar(t) : t;
}), /conteúdo divergente/));
test('rejeita arquivo ausente', () => assert.throws(() => conferirAtual(() => { throw new Error('arquivo ausente'); }), /arquivo ausente/));
test('rejeita edição sobreposta e âncora adulterada', () => {
  const p = { recorte: [0, 3], edicoes: [{ inicio: 1, fim: 4, texto: 'x', antesSha256: hash('bc') }] };
  assert.throws(() => projetar('abc', p), /inválidas/);
  p.edicoes[0].fim = 3; p.edicoes[0].antesSha256 = hash('outro');
  assert.throws(() => projetar('abc', p), /âncora/);
});
