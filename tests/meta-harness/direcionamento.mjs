import {lerReferencia,arquivosReferencia} from './referencia-direcionamento.mjs';
// Contratos de auditoria do kit; nunca copiados para instâncias clientes.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { raiz, caminho, git } from './inventario.mjs';
import { hash } from './conservacao.mjs';

export const partida = 'b58450538bb6b41fdeb55d11f10d98b343f5debb';
export const rodada = 'direcionamento-por-tipo';
export const pasta = 'docs/context/direcionamento-por-tipo';
export const tipos = ['desenvolvimento-sistemas', 'producao-editorial'];
export const lerJSON = p => JSON.parse(readFileSync(join(raiz, pasta, p), 'utf8'));
export function listar(dir) {
  return readdirSync(join(raiz, dir), { withFileTypes: true }).flatMap(e => e.isDirectory() ? listar(`${dir}/${e.name}`) : [`${dir}/${e.name}`]).sort();
}
export const arquivosDistribuicao = () => ['AGENTS.md', 'README.md', ...listar('mh-kit'), ...listar('template-base')].sort();
export const arquivosManifesto = () => [...arquivosDistribuicao(), ...listar('tests/meta-harness'),
  ...listar('docs/context/templates-por-tipo').filter(p => !p.includes('/homologacao/')),
  `${pasta}/contrato-registros.md`, `${pasta}/amostras.json`, `${pasta}/cobertura.json`,
  `${pasta}/contrato-anel-1.md`, `${pasta}/revisao-anel-1.md`, ...listar(`${pasta}/casos-anel-1`),
  `${pasta}/contrato-nucleo-protocolos.md`, `${pasta}/revisao-nucleo.md`, `${pasta}/revisao-protocolos.md`, `${pasta}/casos-protocolos.json`,
  `${pasta}/contrato-anel-2.md`, `${pasta}/revisao-anel-2.md`, ...listar(`${pasta}/casos-anel-2`),
  `${pasta}/contrato-anel-3.md`, `${pasta}/revisao-anel-3.md`, ...listar(`${pasta}/casos-anel-3`),
  `${pasta}/contrato-adocao.md`, `${pasta}/revisao-adocao.md`, ...listar(`${pasta}/casos-adocao`),
  ...listar(`${pasta}/homologacao`).filter(p => !p.endsWith('/registro.json') && !p.includes('/resultados/')),
  'docs/context/mapa-refino.json', 'docs/context/contrato-mapa-refino.md', 'docs/context/conservacao-refino.json'].sort();

export function secoes(texto, arquivo) {
  if (!arquivo.endsWith('.md')) return [{ id: 'arquivo', titulo: 'Arquivo executável', sha256: hash(texto), texto }];
  const linhas = texto.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  const blocos = []; let atual = null; let cerca = null;
  for (const linha of linhas) {
    const fence = linha.trimEnd().match(/^\s*(`{3,}|~{3,})(.*)$/);
    const titulo = !cerca && linha.match(/^#{1,6} (.+?)\s*$/);
    if (titulo || atual === null) {
      atual = { id: `s${String(blocos.length + 1).padStart(3, '0')}`, titulo: titulo?.[1] ?? 'Preâmbulo', texto: '' }; blocos.push(atual);
    }
    atual.texto += linha;
    if (fence) {
      if (!cerca) cerca = fence[1];
      else if (fence[1][0] === cerca[0] && fence[1].length >= cerca.length && !fence[2].trim()) cerca = null;
    }
  }
  return blocos.map(b => ({ ...b, sha256: hash(b.texto) }));
}
function texto(v, campo) { assert(typeof v === 'string' && v.trim(), `${campo} ausente`); }
function mesmaLista(a, b, mensagem) { assert.deepEqual([...a].sort(), [...b].sort(), mensagem); }
function evidencia(p) { caminho(p); assert(existsSync(join(raiz, p)), `prova inexistente: ${p}`); }
export function validarCobertura(c, { arquivos = arquivosReferencia(), ler = lerReferencia, exigirAprovacao = false } = {}) {
  assert.equal(c.versao, 1); assert.equal(c.revisaoPartida, partida); assert.equal(c.rodada, rodada);
  mesmaLista(c.arquivos.map(f => f.caminho), arquivos, 'inventário de cobertura divergente');
  const porCaminho = new Map(c.arquivos.map(f => [f.caminho, f]));
  for (const f of c.arquivos) {
    caminho(f.caminho); assert(['guia', 'molde', 'verificador', 'manutencao'].includes(f.papel));
    if (f.destinoLocal !== null) caminho(f.destinoLocal); else texto(f.motivoSemDestino, 'destino');
    assert(Number.isInteger(f.fase) && f.fase >= 1 && f.fase <= 7); texto(f.ajuste, 'ajuste');
    const reais = secoes(ler(f.caminho), f.caminho);
    assert.deepEqual(f.secoes.map(s => [s.id, s.titulo, s.sha256]), reais.map(s => [s.id, s.titulo, s.sha256]), `seções divergentes: ${f.caminho}`);
    for (const s of f.secoes) {
      assert(['comum', 'diferenciada', 'condicional', 'exclusiva'].includes(s.classe)); texto(s.justificativa, 'justificativa');
      mesmaLista(Object.keys(s.orientacoes), tipos, 'tipos divergentes');
      for (const t of tipos) {
        const o = s.orientacoes[t]; assert.equal(typeof o.aplicavel, 'boolean');
        if (!o.aplicavel) { texto(o.motivo, 'inaplicabilidade'); continue; }
        const fonte = porCaminho.get(o.caminho); assert(fonte?.secoes.some(r => r.id === o.secao), `orientação sem seção: ${f.caminho}`);
        assert.equal(typeof o.lacuna, 'string');
      }
      const r = s.revisao;
      assert(['pendente', 'reprovado', 'aprovado'].includes(r.estado));
      if (exigirAprovacao) assert.equal(r.estado, 'aprovado', `seção pendente: ${f.caminho} ${s.id}`);
      if (r.estado !== 'pendente') { texto(r.revisor, 'revisão'); texto(r.parecer, 'revisão'); evidencia(r.prova); }
      if (r.estado === 'aprovado') {
        for (const t of tipos.filter(t => s.orientacoes[t].aplicavel)) {
          for (const k of ['insumos', 'origem', 'procedimento', 'saida', 'verificacao', 'lacunaManutencao']) {
            const ref = r.localizacoes?.[t]?.[k]; assert(ref, `revisão incompleta: ${k}`);
            caminho(ref.caminho); texto(ref.trecho, 'trecho');
            assert(secoes(ler(ref.caminho), ref.caminho).some(b => b.id === ref.secao && b.texto.includes(ref.trecho)), `localização não comprovada: ${ref.caminho} ${k}`);
          }
        }
      }
    }
  }
  return c;
}
export function validarHistorico(m) {
  const lista = git('ls-tree', '-r', '--name-only', partida).trim().split('\n').filter(p => ['README.md', 'AGENTS.md'].includes(p) || ['mh-kit/', 'template-base/', 'tests/meta-harness/'].some(d => p.startsWith(d)));
  mesmaLista(m.arquivos.map(a => a.caminho), lista, 'manifesto histórico incompleto');
  for (const a of m.arquivos) { caminho(a.caminho); assert.equal(hash(git('show', `${partida}:${a.caminho}`)), a.sha256, `hash histórico divergente: ${a.caminho}`); }
}
export function validarManifesto(m, { arquivos = arquivosManifesto(), ler = p => readFileSync(join(raiz, p)) } = {}) {
  assert.equal(m.versao, 1); assert.equal(m.algoritmo, 'sha256'); assert.equal(m.finalidade, 'integridade-corrente');
  assert.equal(m.revisaoPartida, partida);
  mesmaLista(m.arquivos.map(a => a.caminho), arquivos, 'manifesto corrente incompleto');
  for (const a of m.arquivos) { caminho(a.caminho); assert.equal(hash(ler(a.caminho)), a.sha256, `árvore corrente mudou: ${a.caminho}`); }
}
export function validarRegistroAtual(r) {
  assert.equal(r.versao, 1); assert.equal(r.rodada, rodada);
  assert(['em_execucao', 'concluida'].includes(r.estado));
  assert(Number.isInteger(r.faseConcluida) && r.faseConcluida >= 0 && r.faseConcluida <= 7);
  if (r.estado === 'concluida') {
    assert(r.faseConcluida === 7 && r.mecanica.estado === 'aprovado' && r.operacao.estado === 'aprovado', 'conclusão sem prova mecânica/operacional');
    validarCobertura(lerJSON('cobertura.json'), { exigirAprovacao: true });
  }
  for (const parte of [r.mecanica, r.operacao]) {
    assert(['pendente', 'reprovado', 'aprovado'].includes(parte.estado)); assert(Array.isArray(parte.evidencias));
    if (parte.estado === 'aprovado') {
      assert(parte.evidencias.length, 'aprovação sem evidência'); texto(parte.parecer, 'parecer');
      for (const e of parte.evidencias) { evidencia(e.caminho); assert.equal(hash(readFileSync(join(raiz, e.caminho))), e.sha256, 'evidência atual adulterada'); }
    }
  }
}
