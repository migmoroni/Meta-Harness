import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const raiz = fileURLToPath(new URL('../../', import.meta.url));
export const baseline = '6317a0945e14cdd43e5343024f662efef2fec0f2';
export const doador = 'ffdb287';
export const git = (...args) => execFileSync('git', args, { cwd: raiz, encoding: 'utf8' });
export const originais = () => git('ls-tree', '-r', '--name-only', baseline).trim().split('\n').filter(p => p.startsWith('mh-kit/') || p === 'README.md');
export const acrescimos = () => git('diff', '--diff-filter=A', '--name-only', baseline, doador, '--', 'mh-kit/').trim().split('\n').filter(Boolean);
export const lerMapa = () => JSON.parse(readFileSync(new URL('../../docs/context/mapa-refino.json', import.meta.url), 'utf8'));
export function caminho(p) {
  assert.equal(typeof p, 'string', 'caminho deve ser texto');
  assert(p && !p.startsWith('/') && !p.includes('\\') && !p.includes(':') && p.split('/').every(s => s && s !== '.' && s !== '..'), `caminho inválido: ${p}`);
}
function texto(v, campo) { assert(typeof v === 'string' && v.trim(), `campo vazio: ${campo}`); }
function unicos(ids, nome) { assert.equal(new Set(ids).size, ids.length, `${nome} duplicado`); }

export function validarMapa(m) {
  assert([1, 2].includes(m.versao));
  assert.equal(m.baseline, baseline);
  assert(Number.isInteger(m.faseConcluida) && m.faseConcluida >= 0 && m.faseConcluida <= 5);
  assert(Array.isArray(m.componentes) && Array.isArray(m.ajustes));
  unicos(m.componentes.map(c => c.id), 'componente');
  unicos(m.ajustes.map(a => a.id), 'ajuste');
  const ajustes = new Map(m.ajustes.map(a => [a.id, a]));
  const rodadas = new Map();
  if (m.versao === 2) {
    assert(Array.isArray(m.rodadas) && m.rodadas.length, 'rodadas obrigatórias na versão 2');
    unicos(m.rodadas.map(r => r.id), 'rodada');
    for (const r of m.rodadas) {
      texto(r.id, 'rodada'); caminho(r.plano); assert.match(r.revisaoPartida, /^[0-9a-f]{40}$/);
      assert(Number.isInteger(r.fases) && r.fases > 0, 'quantidade de fases inválida');
      assert(Number.isInteger(r.faseConcluida) && r.faseConcluida >= 0 && r.faseConcluida <= r.fases, 'fase da rodada inválida');
      assert(['em_execucao', 'concluida'].includes(r.estado));
      if (r.estado === 'concluida') assert(r.faseConcluida === r.fases && m.ajustes.filter(a => a.rodada === r.id).every(a => a.estado === 'concluido'), 'conclusão de rodada inconsistente');
      rodadas.set(r.id, r);
    }
  }
  for (const a of m.ajustes) {
    for (const k of ['id', 'trechoOrigem', 'problema', 'evidencia', 'mudancaMinima', 'justificativa', 'fase', 'casoValido', 'comando', 'revisao']) texto(a[k], k);
    if (a.rodada !== undefined) {
      assert(m.versao === 2 && rodadas.has(a.rodada), 'rodada de ajuste desconhecida');
      assert.match(a.fase, /^[1-9]\d*(?:\.[1-9]\d*)?$/, 'fase inválida');
      assert(Number(a.fase.split('.')[0]) <= rodadas.get(a.rodada).fases, 'fase fora da rodada');
    } else assert.match(a.fase, /^[1-5](?:\.[1-9])?$/);
    assert(['previsto', 'em_execucao', 'concluido'].includes(a.estado));
    assert(a.casoInvalido === null || typeof a.casoInvalido === 'string' && a.casoInvalido.trim());
    assert(Array.isArray(a.arquivos) && a.arquivos.length);
    a.arquivos.forEach(caminho);
    if (a.doador !== undefined) assert.match(a.doador, /^[0-9a-f]{40}$/);
  }
  for (const c of m.componentes) {
    texto(c.id, 'id');
    assert(['preservar', 'organizar', 'refinar', 'remover'].includes(c.tratamento));
    assert(Number.isInteger(c.faseMovimentacao) && c.faseMovimentacao >= 1 && c.faseMovimentacao <= 5);
    if (c.origem !== null) { assert.match(c.origem.commit, /^[0-9a-f]{40}$/); caminho(c.origem.caminho); }
    assert(Array.isArray(c.atuais) && Array.isArray(c.planejados) && c.planejados.length);
    for (const d of [...c.atuais, ...c.planejados]) {
      caminho(d.caminho);
      assert(['guia', 'molde', 'verificador', 'historico'].includes(d.papel));
      if (d.cliente !== undefined) caminho(d.cliente);
    }
    assert(Array.isArray(c.ajustes));
    for (const id of c.ajustes) assert(ajustes.has(id), `ajuste inexistente: ${id}`);
    if (c.tratamento !== 'preservar' || c.origem === null) assert(c.ajustes.length, `alteração sem evidência: ${c.id}`);
    if (c.tratamento === 'remover') {
      assert(c.planejados.every(d => d.papel === 'historico'), `remoção sem destino histórico: ${c.id}`);
      assert(typeof c.justificativaRemocao === 'string' && c.justificativaRemocao.trim(), `remoção sem justificativa específica: ${c.id}`);
    }
  }
  const fontes = m.componentes.filter(c => c.origem?.commit === baseline).map(c => c.origem.caminho);
  unicos(fontes, 'origem');
  assert.deepEqual([...fontes].sort(), originais().sort(), 'cobertura incompleta da origem');
  for (const p of acrescimos()) assert(m.componentes.some(c => c.origem?.caminho === p), `acréscimo sem reconciliação: ${p}`);
  return m;
}
