import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { baseline, caminho, git, raiz, originais, lerMapa } from './inventario.mjs';
export const hash = texto => createHash('sha256').update(texto).digest('hex');
export const lerConservacao = () => JSON.parse(readFileSync(join(raiz, 'docs/context/conservacao-refino.json'), 'utf8'));
export function projetar(origem, p) {
  const fonte = [...origem];
  const [inicio, fim] = p.recorte;
  assert(Number.isInteger(inicio) && Number.isInteger(fim) && inicio >= 0 && fim <= fonte.length && fim >= inicio);
  let texto = fonte.slice(inicio, fim);
  let limite = texto.length;
  for (const e of [...p.edicoes].sort((a, b) => b.inicio - a.inicio)) {
    assert(Number.isInteger(e.inicio) && Number.isInteger(e.fim) && e.inicio >= 0 && e.fim >= e.inicio && e.fim <= limite, 'edições sobrepostas ou inválidas');
    assert.equal(hash(texto.slice(e.inicio, e.fim).join('')), e.antesSha256, 'âncora de edição divergente');
    texto.splice(e.inicio, e.fim - e.inicio, ...e.texto); limite = e.inicio;
  }
  return texto.join('');
}
export function conferirAtual(ler = p => readFileSync(join(raiz, p), 'utf8')) {
  const registro = lerConservacao(); const ajustes = new Set(lerMapa().ajustes.map(a => a.id));
  assert.equal(registro.baseline, baseline);
  assert.deepEqual(registro.fontes.map(f => f.origem).sort(), originais().sort());
  for (const f of registro.fontes) {
    assert(f.projecoes.length, `origem sem projeção: ${f.origem}`);
    const origem = git('show', `${baseline}:${f.origem}`);
    for (const p of f.projecoes) {
      caminho(p.destino);
      assert(p.revisao?.trim(), 'revisão ausente');
      for (const e of p.edicoes) assert(ajustes.has(e.ajuste), 'ajuste inexistente');
      assert.equal(hash(ler(p.destino)), hash(projetar(origem, p)), `conteúdo divergente: ${p.destino}`);
    }
  }
}
