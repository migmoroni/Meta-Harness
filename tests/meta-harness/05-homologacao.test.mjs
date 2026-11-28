import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { raiz, caminho, lerMapa } from './inventario.mjs';
import { hash, conferirAtual } from './conservacao.mjs';

const pasta = join(raiz, 'docs/context/homologacao-refino');
function arquivos(dir, prefixo = '') {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? arquivos(join(dir, e.name), `${prefixo}${e.name}/`) : [`${prefixo}${e.name}`]);
}
export function validarRegistro(r) {
  assert.equal(r.versao, 1);
  assert(['pendente', 'aprovada'].includes(r.mecanica.estado));
  if (r.mecanica.estado === 'aprovada') {
    assert(r.mecanica.comandos.length >= 3, 'gates sem evidência');
    for (const c of r.mecanica.comandos) {
      assert(c.comando && c.diretorio); assert.equal(c.saida, 0, 'gate falhou'); caminho(c.log);
      const log = readFileSync(join(pasta, c.log)); assert.equal(hash(log), c.sha256, 'log divergente');
    }
  }
  assert(['pendente', 'aprovada'].includes(r.operacao.estado));
  assert.deepEqual(r.operacao.jornadas.map(j => j.id).sort(), ['editorial', 'editorial-retomada', 'sistemas', 'sistemas-retomada']);
  for (const j of r.operacao.jornadas) {
    assert(['pendente', 'aprovada', 'reprovada'].includes(j.estado));
    if (j.estado !== 'pendente') {
      assert(j.revisor?.trim() && j.evidencias?.length, 'jornada sem evidência/revisor');
      for (const e of j.evidencias) { caminho(e); assert(existsSync(join(pasta, e)), `evidência ausente: ${e}`); }
      assert(j.criterios?.length && j.criterios.every(c => ['passou', 'falhou', 'pendente'].includes(c.resultado)));
      if (j.estado === 'aprovada') assert(j.criterios.every(c => c.resultado === 'passou'), 'aprovação com critério pendente/falho');
    }
  }
  if (r.operacao.estado === 'aprovada') assert(r.operacao.jornadas.every(j => j.estado === 'aprovada'), 'jornada pendente apresentada como concluída');
}
test('conservação e pares finais rastreáveis', () => {
  conferirAtual();
  for (const c of lerMapa().componentes) {
    if (c.tratamento === 'remover') { assert(c.justificativaRemocao); continue; }
    assert(c.atuais.length, `componente sem destino: ${c.id}`);
    for (const d of c.atuais) assert(existsSync(join(raiz, d.caminho)), `destino ausente: ${d.caminho}`);
    if (c.atuais.some(d => d.papel === 'molde')) assert(c.atuais.some(d => d.papel === 'guia'));
  }
});
test('links Markdown das bases e entradas apontam para arquivos reais', () => {
  const lista = ['README.md', 'AGENTS.md', ...['mh-kit', 'template-base'].flatMap(dir => arquivos(join(raiz, dir)).map(p => `${dir}/${p}`))];
  for (const p of lista.filter(p => p.endsWith('.md'))) {
    const t = readFileSync(join(raiz, p), 'utf8').replace(/```[\s\S]*?```/g, '');
    for (const m of t.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const alvo = m[1].split('#')[0]; if (!alvo || /^https?:/.test(alvo) || /[<>]/.test(alvo)) continue;
      assert(existsSync(resolve(dirname(join(raiz, p)), alvo)), `link quebrado: ${p} -> ${alvo}`);
    }
  }
});
test('manifesto identifica exatamente a árvore da distribuição e os testes', () => {
  const manifesto = JSON.parse(readFileSync(join(pasta, 'arvore.json'), 'utf8'));
  const lista = ['README.md', 'AGENTS.md', ...['mh-kit', 'template-base', 'tests/meta-harness'].flatMap(dir => arquivos(join(raiz, dir)).map(p => `${dir}/${p}`))].sort();
  assert.deepEqual(manifesto.arquivos.map(a => a.caminho).sort(), lista, 'manifesto incompleto');
  for (const a of manifesto.arquivos) { caminho(a.caminho); assert.equal(hash(readFileSync(join(raiz, a.caminho))), a.sha256, `árvore mudou: ${a.caminho}`); }
});
test('registros reais distinguem gate mecânico e operação pendente/aprovada', () => {
  const r = JSON.parse(readFileSync(join(pasta, 'registro.json'), 'utf8')); validarRegistro(r);
  if (lerMapa().faseConcluida === 5) assert.equal(r.operacao.estado, 'aprovada', 'plano concluído sem sessões');
  if (process.env.MH_EXIGIR_OPERACIONAL === '1') assert.equal(r.operacao.estado, 'aprovada', 'homologação operacional ainda pendente');
});
test('rejeita relatório sem evidência e jornada pendente declarada pronta', () => {
  const r = { versao: 1, mecanica: { estado: 'pendente', comandos: [] }, operacao: { estado: 'pendente', jornadas: ['editorial', 'editorial-retomada', 'sistemas', 'sistemas-retomada'].map(id => ({ id, estado: 'pendente' })) } };
  validarRegistro(r);
  r.operacao.estado = 'aprovada'; assert.throws(() => validarRegistro(r), /pendente apresentada/);
  r.operacao.estado = 'pendente'; r.operacao.jornadas[0].estado = 'aprovada'; assert.throws(() => validarRegistro(r), /sem evidência/);
});
