import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,cpSync,mkdtempSync,rmSync,unlinkSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {raiz} from './inventario.mjs';
import {pasta} from './direcionamento.mjs';
import {validarAnel3,validarEstagios} from './casos-estrutura.mjs';
const base=id=>join(raiz,pasta,'casos-anel-3',id);
const caso=id=>JSON.parse(readFileSync(join(base(id),'selecao.json'),'utf8'));
test('seis módulos selecionados, rotas e orçamentos conferem em sistemas/editorial',()=>{for(const id of ['sis','liv'])validarAnel3(caso(id),base(id));});
test('arquivo órfão, rota quebrada e opcional ausente reprovam em cópia própria',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mh-tipos-a3-'));try{
 cpSync(base('sis'),dir,{recursive:true});const c=caso('sis');
 writeFileSync(join(dir,'.context/solto.md'),'arquivo sem rota');assert.throws(()=>validarAnel3(c,dir),/órfão/);unlinkSync(join(dir,'.context/solto.md'));
 const idx=join(dir,'.context/INDEX.md'),t=readFileSync(idx,'utf8');writeFileSync(idx,t+'\n`.context/inexistente.md`\n');assert.throws(()=>validarAnel3(c,dir),/rota quebrada/);writeFileSync(idx,t);
  unlinkSync(join(dir,'.context/guides/introspection-mcp.md'));assert.throws(()=>validarAnel3(c,dir),/rota quebrada/);
  writeFileSync(idx,t.replace('- `.context/guides/introspection-mcp.md`\n',''));
  c.modulos=c.modulos.filter(p=>!p.endsWith('introspection-mcp.md'));
  c.selecoes=c.selecoes.filter(s=>!s.destino.endsWith('introspection-mcp.md'));
  validarAnel3(c,dir); // opcional omitido com rota removida; não cria exigência nova.
 }finally{rmSync(dir,{recursive:true,force:true});}
});
test('estágio pendente e publicação sem autorização não viram concluídos',()=>{
 const c=caso('liv');validarEstagios(c.estagios);
 c.estagios[0].estado='concluido';assert.throws(()=>validarEstagios(c.estagios),/critério pendente/);
 c.estagios[0].estado='pendente';c.estagios[1].estado='concluido';assert.throws(()=>validarEstagios(c.estagios),/publicação sem autorização/);
});
test('higiene real passa e rejeita órfão; script original não é alterado',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mh-higiene-a3-'));try{
 cpSync(base('sis'),dir,{recursive:true});mkdirSync(join(dir,'scripts/harness'),{recursive:true});cpSync(join(raiz,'template-base/guardrails/check-context-hygiene.mjs'),join(dir,'scripts/harness/check-context-hygiene.mjs'));
 const run=()=>spawnSync(process.execPath,['scripts/harness/check-context-hygiene.mjs','--strict-tier1'],{cwd:dir,encoding:'utf8'});
 const ok=run();assert.equal(ok.status,0,ok.stdout+ok.stderr);
 writeFileSync(join(dir,'.context/solto.md'),'órfão deliberado');const ruim=run();assert.equal(ruim.status,1);assert.match(ruim.stderr,/órfão/i);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
