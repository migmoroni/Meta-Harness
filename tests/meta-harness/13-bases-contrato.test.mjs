import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {git,raiz,caminho} from './inventario.mjs';
import {arquivosReferencia,lerReferencia} from './referencia-direcionamento.mjs';

const base='docs/context/templates-por-tipo';
const ler=()=>JSON.parse(readFileSync(join(raiz,base,'recuperacao.json'),'utf8'));
function validar(r){
 assert.equal(r.versao,1);
 assert.equal(r.revisao,'b58450538bb6b41fdeb55d11f10d98b343f5debb');
 assert.deepEqual(r.tipos,['desenvolvimento-sistemas','producao-editorial']);
 const origem=git('ls-tree','-r','--name-only',r.revisao,'template-base').trim().split('\n');
 const esperados=origem.filter(p=>p.endsWith('.md')&&!p.includes('/tipos/')).map(p=>p.slice('template-base/'.length)).concat('perfil.md').sort();
 assert.deepEqual(r.componentes.map(c=>c.caminho).sort(),esperados,'inventário incompleto');
 const destinos=[];
 for(const c of r.componentes){
  caminho(c.caminho);caminho(c.cliente);assert(c.obrigacao.trim());
  for(const tipo of r.tipos){
   assert(origem.includes(c.origens[tipo]),'origem inexistente');
   assert.equal(c.destinos[tipo],`template-base/${tipo}/${c.caminho}`,'destino cruzado');destinos.push(c.destinos[tipo]);
  }
 }
 assert.equal(new Set(destinos).size,50,'destinos duplicados');
 assert.deepEqual(r.scripts,origem.filter(p=>p.endsWith('.mjs')).sort(),'scripts únicos');
}
test('contrato de recuperação tem 25 documentos por base e origens recuperáveis',()=>validar(ler()));
test('origem inexistente, omissão e destino cruzado reprovam',()=>{
 const a=ler();a.componentes[0].origens[a.tipos[0]]='ausente.md';assert.throws(()=>validar(a),/origem/);
 const b=ler();b.componentes.pop();assert.throws(()=>validar(b),/inventário/);
 const c=ler();c.componentes[0].destinos[c.tipos[0]]=c.componentes[0].destinos[c.tipos[1]];assert.throws(()=>validar(c),/cruzado/);
});
test('referência preserva todos os bytes e rejeita adulteração ou fonte corrente substituída',()=>{
 assert.equal(arquivosReferencia().length,68);
 for(const p of arquivosReferencia())lerReferencia(p);
 assert.throws(()=>lerReferencia('README.md',()=>Buffer.from('árvore corrente diferente')),/adulterada/);
 assert.throws(()=>lerReferencia('template-base/producao-editorial/perfil.md'),/fora da referência/);
 const m=JSON.parse(readFileSync(join(raiz,base,'referencia-direcionamento/manifesto.json'),'utf8'));
 assert.equal(m.operacao,'pendente','histórico não aprova operação');
});
