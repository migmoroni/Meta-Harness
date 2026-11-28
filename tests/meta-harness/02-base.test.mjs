import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { baseline, git, raiz, originais } from './inventario.mjs';

const hash = texto => createHash('sha256').update(texto).digest('hex');
function esperado(p) {
  const texto = git('show', `${baseline}:${p}`);
  return p === 'mh-kit/README.md' ? texto.replace('├── MANUAL.md', '├── README.md') : texto;
}
function conferir(ler) {
  for (const p of originais()) assert.equal(hash(ler(p)), hash(esperado(p)), `conteúdo divergente: ${p}`);
}
test('conservação da base recuperada, com a única correção de nome registrada', () => conferir(p => readFileSync(join(raiz, p), 'utf8')));
for (const [nome, mudar] of [
  ['truncamento de protocolo', t => t.slice(0, 200)],
  ['alteração não inventariada', t => t.replace('3 alternativas', '2 alternativas') + '\nregra estranha'],
]) test(`rejeita ${nome}`, () => assert.throws(() => conferir(p => p.endsWith('01-descobrir.md') ? mudar(esperado(p)) : esperado(p)), /conteúdo divergente/));
test('rejeita arquivo ausente', () => assert.throws(() => conferir(() => { throw new Error('arquivo ausente'); }), /arquivo ausente/));
