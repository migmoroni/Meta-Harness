import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,cpSync,mkdtempSync,rmSync,unlinkSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {raiz,git} from './inventario.mjs';

const ler=p=>readFileSync(join(raiz,p),'utf8');
const guias=['mh-kit/configuracao/guia-instalacao.md','mh-kit/configuracao/protecao-dos-arquivos.md','template-base/configuracao/protecao-dos-arquivos.md'];

test('contrato declara caminhos do harness e preserva escopo do produto',()=>{
 const guia=ler(guias[1]),instrucao=ler(guias[2]);
 for(const p of ['AGENTS.md','README.md','.context/','mh-kit/','template-base/','docs/context/','docs/plan/'])assert(guia.includes('`'+p+'`'),'caminho da distribuição ausente: '+p);
 for(const p of ['AGENTS.md','.context/','scripts/harness/'])assert(instrucao.includes('`'+p+'`'),'caminho do cliente ausente: '+p);
 for(const t of [guia,instrucao]){
  for(const parte of ['ponteiros','produto','intencionais','leitura'])assert(t.includes(parte),'fronteira ausente: '+parte);
 }
 assert(instrucao.includes('pendente'),'ausência de verificação tratada como aprovação');
});
test('adoção alcança instrução autônoma e distribuição dispensa receitas por formatador',()=>{
 for(const p of ['README.md','mh-kit/README.md','template-base/README.md','mh-kit/bootstrap/01-ativar-anel-1.md'])assert(ler(p).includes('configuracao/'),'rota de configuração ausente: '+p);
 for(const p of guias)assert(ler(p).trim());
 assert(!/(?:mh-kit|docs\/(?:plan|context))\//.test(ler(guias[2])),'instrução da instância depende da matriz');
 assert.deepEqual(readdirSync(join(raiz,'template-base/configuracao')),['protecao-dos-arquivos.md']);
 for(const p of ['.prettierignore','tests/meta-harness/provar-prettier.mjs'])assert(!existsSync(join(raiz,p)),'artefato específico ainda distribuído: '+p);
 for(const p of guias)assert(!/prettier|catálogo|formatadores\//i.test(ler(p)),'receita ou catálogo residual: '+p);
});
test('proteção preserva todos os procedimentos das duas bases',()=>{
 for(const tipo of ['desenvolvimento-sistemas','producao-editorial']){
  const caminhos=git('ls-tree','-r','--name-only','4b5ceba',`template-base/${tipo}`).trim().split('\n');
  assert.equal(caminhos.length,25);
  for(const p of caminhos)assert.equal(ler(p),git('show',`4b5ceba:${p}`),`procedimento alterado fora do escopo: ${p}`);
 }
});
test('gate oficial detecta instrução ou guia de proteção ausente',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mh-configuracao-'));
 try{
  for(const p of ['mh-kit','template-base'])cpSync(join(raiz,p),join(dir,p),{recursive:true});
  const run=()=>{const r=spawnSync(process.execPath,['guardrails/verify-mh-kit.mjs','--strict'],{cwd:join(dir,'mh-kit'),encoding:'utf8'});assert.ifError(r.error);return r;};
  const ok=run();assert.equal(ok.status,0,ok.stdout+ok.stderr);
  for(const path of guias){
   const p=join(dir,path),antes=readFileSync(p);unlinkSync(p);assert.equal(run().status,1,'omissão ignorada: '+path);writeFileSync(p,antes);
  }
 }finally{rmSync(dir,{recursive:true,force:true});}
});
