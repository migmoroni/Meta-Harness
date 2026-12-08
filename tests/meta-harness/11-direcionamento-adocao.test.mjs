import {lerReferencia,raizReferencia} from './referencia-direcionamento.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,cpSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {raiz} from './inventario.mjs';
import {pasta} from './direcionamento.mjs';
import {validarAdocao,compararArvores} from './casos-adocao.mjs';
const base=id=>join(raiz,pasta,'casos-adocao',id);
const caso=id=>JSON.parse(readFileSync(join(base(id),'registro.json'),'utf8'));
test('quatro entradas encaminham inspeção, seleção e checkpoint para as fontes reais',()=>{
 for(const p of ['README.md','mh-kit/README.md','mh-kit/checklists/kit-homologation.md','mh-kit/bootstrap/01-ativar-anel-1.md']){
  const t=lerReferencia(p);assert(t.includes('inspeção')||t.includes('Inspeção'));assert(t.includes('seção'));assert(t.includes('checkpoint')||t.includes('Checkpoint'));assert(t.includes('template-base/'));
 }
});
test('adoções novas/existentes preservam decisões, fontes e instruções com rastreio',()=>{
 for(const id of ['sis-novo','sis-existente','editorial-novo','editorial-existente'])validarAdocao(caso(id),base(id));
});
test('reaplicação sem diferenças é vazia; conflito mantém pendência sem sobrescrita',()=>{
 for(const id of ['sis-existente','editorial-existente']){const c=caso(id),b=base(id);assert.deepEqual(compararArvores(join(b,'depois'),join(b,'reaplicacao')),[]);validarAdocao(c,b);}
});
test('perfil ambíguo e instrução pessoal perdida reprovam',()=>{
 const id='editorial-existente',c=caso(id),b=base(id);const ruim=structuredClone(c);ruim.perfis.push('desenvolvimento-sistemas');assert.throws(()=>validarAdocao(ruim,b),/perfil ambíguo/);
 const dir=mkdtempSync(join(tmpdir(),'mh-adocao-neg-'));try{cpSync(b,dir,{recursive:true});writeFileSync(join(dir,'depois/AGENTS.md'),'instrução apagada');assert.throws(()=>validarAdocao(c,dir),/instrução perdida/);}finally{rmSync(dir,{recursive:true,force:true});}
});
test('blog técnico continua editorial; palavras de programação não são proibição',()=>{
 const c=caso('editorial-existente');assert.equal(c.tipo,'producao-editorial');const t=readFileSync(join(base(c.id),'depois/texto/nota-tecnica.md'),'utf8');assert(t.includes('TypeScript')&&t.includes('import'));validarAdocao(c,base(c.id));
});
test('referência essencial ausente e preenchimento sem origem reprovam',()=>{
 const c=caso('sis-novo'),b=base(c.id),dir=mkdtempSync(join(tmpdir(),'mh-adocao-ref-'));
 try {
  cpSync(b,dir,{recursive:true});const p=join(dir,'depois/.context/invariants.md');const original=readFileSync(p,'utf8');
  writeFileSync(p,`${original}\nRegra inventada na cópia.\n`);assert.throws(()=>validarAdocao(c,dir),/preenchimento diverge/);
  writeFileSync(p,original);rmSync(join(dir,'depois/.context/protocols/04-executar.md'));assert.throws(()=>validarAdocao(c,dir),/referência obrigatória ausente/);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
test('ponteiros mantêm teto de 150 tokens e calibração identifica casos e controles',()=>{
 for(const p of ['template-base/core/ide-pointers.md','mh-kit/core/ide-pointers.md']){
  const blocos=[...lerReferencia(p).matchAll(/```markdown\n([\s\S]*?)\n```/g)];assert.equal(blocos.length,7);
  for(const [,texto]of blocos){assert(texto.includes('AGENTS.md'));assert(Math.ceil(texto.length/4)<=150);}
 }
 for(const p of ['template-base/guardrails/adversarial-redteam.tpl.md','mh-kit/guardrails/adversarial-redteam.tpl.md']){
  const t=lerReferencia(p);const ids=[...t.matchAll(/^\| (ED-\d\d|EP-\d\d) \|/gm)].map(m=>m[1]);
  assert.deepEqual(ids,['ED-01','ED-02','ED-03','ED-04','ED-05','ED-06','EP-01','EP-02','EP-03']);
 }
});
