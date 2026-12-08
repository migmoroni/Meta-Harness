import {lerReferencia} from './referencia-direcionamento.mjs';
// Leitor e auditor de fixtures manuais; não monta nem instala orientação no cliente.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { raiz, caminho } from './inventario.mjs';
import { pasta, tipos } from './direcionamento.mjs';
export const casosRaiz = join(raiz, pasta, 'casos-anel-1');
export const lerCaso = id => JSON.parse(readFileSync(join(casosRaiz, id, 'selecao.json'), 'utf8'));
export function validarCaso(c, dir = join(casosRaiz, c.id)) {
  assert(tipos.includes(c.tipo)); assert.deepEqual(c.perfis, [c.tipo], 'seleção de perfil ambígua');
  const texto = p => { caminho(p); return readFileSync(join(dir, p), 'utf8'); };
  for (const selecao of c.selecao) {
    caminho(selecao.fonte); const fonte = lerReferencia(selecao.fonte);
    const cabecalho = `## ${selecao.secao}\n`; assert(fonte.includes(cabecalho), 'seção de origem inexistente');
    const secao = fonte.slice(fonte.indexOf(cabecalho)).split(/\n(?=## \d+\. )/)[0];
    const variante = c.tipo === 'desenvolvimento-sistemas' ? 'Desenvolvimento de sistemas' : 'Produção editorial';
    assert.equal(selecao.variante, variante, 'variante incompatível');
    const blocos = secao.split(/(?=^### (?:Desenvolvimento de sistemas|Produção editorial)\s*$)/m);
    const aplicavel = blocos.filter(b => !b.startsWith('### ') || b.startsWith(`### ${variante}`)).join('\n');
    assert(aplicavel.includes(selecao.orientacao), 'orientação ausente na própria variante');
    const destino = texto(selecao.destino);
    assert(!/<[^>\n]+>/.test(destino), 'placeholder na instância');
    assert(!/mh-kit\/|template-base\/|docs\/plan\//.test(destino), 'dependência reversa');
    for (const f of selecao.fatos) {
      assert(texto(f.origem).includes(f.trecho), 'fato sem origem comprovada');
      assert(f.trecho.includes(f.valor), 'valor inventado');
      assert(destino.includes(f.valor), 'fato não preenchido');
    }
  }
  const inv = texto('.context/invariants.md'); assert(Math.ceil(inv.length / 4) <= 1000, 'teto de invariantes');
  if (existsSync(join(dir, '.context/state.md'))) assert(Math.ceil(texto('.context/state.md').length / 4) <= 1500, 'teto de estado');
  for (const a of c.afirmacoes) {
    assert(texto(a.artefato).includes(a.trecho), 'afirmação não localizada');
    if (a.classe === 'factual') {
      assert(a.fonte && a.trechoFonte && a.parecer, 'fonte exigida ausente');
      assert(texto(a.fonte).includes(a.trechoFonte), 'evidência da fonte ausente');
    } else {
      assert.equal(a.classe, 'ficcional'); assert(a.autorizacao && texto(a.autorizacao).includes('ficcional'), 'ficção sem autorização de escopo');
    }
  }
  if (c.runner !== null) {
    assert(Array.isArray(c.runner) && c.runner.length);
    for (const a of c.runner.filter(a => !a.startsWith('-'))) { caminho(a); assert(existsSync(join(dir, a)), 'comando inexistente'); }
  }
  const r = c.revisaoOperacional; assert(['pendente', 'reprovado', 'aprovado'].includes(r.estado));
  if (r.estado === 'aprovado') assert(r.revisor && r.versao && r.evidencias.length && r.criterios?.length && r.criterios.every(x => x.estado === 'aprovado'), 'aprovação sem prova');
  if (c.arbitro) {
    const a = c.arbitro; assert(a.criterios.length, 'critérios ausentes');
    for (const criterio of a.criterios) {
      assert(['pendente', 'reprovado', 'aprovado'].includes(criterio.estado));
      for (const p of criterio.evidenciasPrevistas) assert(existsSync(join(dir, p)), 'insumo do critério ausente');
    }
    if (a.estado === 'aprovado') assert(r.estado === 'aprovado' && a.criterios.every(x => x.estado === 'aprovado'), 'aceite com pendência');
  }
}

export function validarRelatorio(r, ler) {
  assert(tipos.includes(r.tipo)); assert(r.versao);
  assert(['APROVADO','REPROVADO'].includes(r.veredito));
  assert.deepEqual(r.eixos.map(e=>e.id).sort(),[1,2,3,4,5], 'cinco eixos exigidos');
  for (const e of r.eixos) {
    assert(['OK','FALHA','PENDENTE'].includes(e.estado));
    if (r.veredito==='APROVADO') assert(e.estado==='OK' && e.evidencias.length, 'eixo sem aprovação/evidência');
    for (const v of e.evidencias) { caminho(v.caminho); assert(v.trecho && ler(v.caminho).includes(v.trecho),'trecho de evidência ausente'); }
  }
  assert(r.revisao && typeof r.revisao.exigida==='boolean');
  if (r.veredito==='APROVADO' && r.revisao.exigida) {
    assert(r.revisao.estado==='realizada' && r.revisao.revisor, 'revisão exigida ausente');
    assert.equal(r.revisao.versao,r.versao,'versão não revisada');
  }
}
