import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {raiz} from './inventario.mjs';
import {pasta} from './direcionamento.mjs';
import {validarAnel2,permitePromocao2} from './casos-estrutura.mjs';
const ler=id=>JSON.parse(readFileSync(join(raiz,pasta,'casos-anel-2',id,'selecao.json'),'utf8'));

test('Anel 2 selecionado: topologia, ADRs, incidentes e orçamentos em sistemas/editorial',()=>{
 for(const id of ['sis','liv']) validarAnel2(ler(id));
});
test('política contraditória e rota ausente reprovam; iteração editorial é válida',()=>{
 const s=ler('sis');s.relacoes.push({origem:'src/titulos.mjs',destino:'tests/titulos.test.mjs',classe:'import'});
 assert.throws(()=>validarAnel2(s),/relação proibida/);
 const e=ler('liv');validarAnel2(e);e.relacoes[0].destino='inexistente.md';assert.throws(()=>validarAnel2(e),/rota ausente/);
});
test('substituição de ADR sem referência recíproca reprova',()=>{
 const c=ler('liv');c.adrs[1].substitui=null;assert.throws(()=>validarAnel2(c),/substituição sem vínculo/);
});
test('anti-padrão sem incidente observado não entra na memória',()=>{
 const c=ler('liv');delete c.antiPadroes[0].incidente;assert.throws(()=>validarAnel2(c),/incidente ausente/);
});
test('limiar da promoção e preservação das instruções anteriores são conferidos',()=>{
 assert.equal(permitePromocao2({sinais:[],criticoRecorrente:false}),false);
 assert.equal(permitePromocao2({sinais:['duracao'],criticoRecorrente:false}),false);
 assert.equal(permitePromocao2({sinais:['duracao','memoria'],criticoRecorrente:false}),true);
 assert.equal(permitePromocao2({sinais:['recorrencia'],criticoRecorrente:true}),true);
 for(const id of ['sis','liv']) {const c=ler(id);assert(permitePromocao2(c.promocao));validarAnel2(c);}
});
