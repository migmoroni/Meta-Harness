import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,existsSync,rmSync,unlinkSync,mkdirSync,cpSync,mkdtempSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {raiz,git} from './inventario.mjs';
import {tiposBases,lerBase,independente,rotasBases} from './bases.mjs';
import {copiarBase,compararReaplicacao} from './instancias-bases.mjs';

function conferirCopia(dir,tipo){
 independente(readFileSync(join(dir,'AGENTS.md'),'utf8'),tipo);
 for(const p of ['invariants.md','arbiter-guide.md','state.md',`guides/${tipo}.md`,...['01-descobrir','03-diagnosticar','04-executar','07-fechar-e-podar','09-recusa-e-parada'].map(n=>`protocols/${n}.md`)])assert(existsSync(join(dir,'.context',p)),`essencial ausente: ${p}`);
 for(const p of ['INDEX.md','glossary.md','workflows/turn-templates.md'])assert(!existsSync(join(dir,'.context',p)),'opcional sem gatilho');
}
test('catálogo e bootstrap selecionam arquivos completos e os dois destinos',()=>{
 const catalogo=readFileSync(join(raiz,'template-base/README.md'),'utf8');
 const boot=readFileSync(join(raiz,'mh-kit/bootstrap/01-ativar-anel-1.md'),'utf8');
 for(const tipo of tiposBases){assert(catalogo.includes(`${tipo}/core/AGENTS.md`));assert(boot.includes(`template-base/${tipo}/perfil.md`));}
 assert(catalogo.includes('arquivos completos'));assert(!boot.includes('comum + variante'));
});
test('fallback local distingue cartão opcional de essencial ausente',()=>{
 for(const tipo of tiposBases){
  const texto=lerBase(tipo,'core/AGENTS.md');
  const fallback=texto.split('\n').find(l=>l.includes('**Fallback'));
  assert(fallback?.includes('opciona')&&fallback.includes('essencia'),'fallback deve distinguir essencial de opcional');
  for(const numero of ['01','03','04','07','09'])assert(fallback.includes(numero),'essencial omitido');
 }
});
test('Anel 1 copia somente essenciais, perfil e três artefatos; quebra de rota reprova',()=>{
 for(const tipo of tiposBases){const dir=copiarBase(tipo);try{
  conferirCopia(dir,tipo);unlinkSync(join(dir,'.context/protocols/04-executar.md'));assert.throws(()=>conferirCopia(dir,tipo),/essencial/);
 }finally{rmSync(dir,{recursive:true,force:true});}}
});
test('cliente existente preserva instruções e reaplicação sem delta não escreve',()=>{
 for(const tipo of tiposBases){const dir=copiarBase(tipo);try{
  const p=join(dir,'AGENTS.md'),personalizacao='\nRegra local: decisão de entrega pertence à responsável Ana.\n';
  const anterior=readFileSync(p,'utf8')+personalizacao;writeFileSync(p,anterior);
  // Revisão manual documentada: fonte não mudou; a diferença é personalização local.
  const fonte=lerBase(tipo,'core/AGENTS.md');assert.equal(anterior,fonte+personalizacao);
  const plano=compararReaplicacao(fonte,fonte,anterior);assert.equal(plano.acao,'preservar');assert.equal(plano.conteudo,anterior);
  const conflito=compararReaplicacao(fonte,fonte+'\nNova regra a revisar.\n',anterior);assert.equal(conflito.acao,'conflito');assert.equal(conflito.conteudo,anterior);
  assert.equal(compararReaplicacao(fonte,fonte+'\nNova regra.\n',fonte).acao,'propor_atualizacao');assert.equal(readFileSync(p,'utf8'),anterior);
  const validarPreservacao=t=>assert(t.endsWith(personalizacao),'personalização perdida');validarPreservacao(anterior);
  assert.throws(()=>validarPreservacao(fonte),/personalização/);
  const opc=join(dir,'.context/workflows/turn-templates.md');mkdirSync(dirname(opc),{recursive:true});writeFileSync(opc,lerBase(tipo,'templates/anel-3/turn-templates.tpl.md'));
  assert(!existsSync(join(dir,'.context/guides/introspection-mcp.md')));
  assert.throws(()=>conferirCopia(dir,tipo),/opcional sem gatilho/);
 }finally{rmSync(dir,{recursive:true,force:true});}}
});
test('distribuição ativa tem duas bases; scripts permanecem únicos e iguais ao commit',()=>{
 for(const p of ['core','protocols','templates','tipos'])assert(!existsSync(join(raiz,'template-base',p)),'árvore mista ainda ativa');
 for(const n of ['check-boundaries.mjs','check-context-hygiene.mjs']){
  const p=`template-base/guardrails/${n}`;assert.equal(readFileSync(join(raiz,p),'utf8'),git('show',`b584505:${p}`));
  for(const tipo of tiposBases)assert(!existsSync(join(raiz,'template-base',tipo,'guardrails',n)),'script duplicado');
 }
});
test('gate oficial confere cada base e rejeita arquivo, rota ou script adulterados',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mh-gate-bases-'));
 try{
  for(const p of ['mh-kit','template-base'])cpSync(join(raiz,p),join(dir,p),{recursive:true});
  const run=()=>{const r=spawnSync(process.execPath,['guardrails/verify-mh-kit.mjs','--strict'],{cwd:join(dir,'mh-kit'),encoding:'utf8'});assert.ifError(r.error);return r;};
  const ok=run();assert.equal(ok.status,0,ok.stdout+ok.stderr);for(const t of tiposBases)assert(ok.stdout.includes(t),'base não verificada');
  for(const tipo of tiposBases){
   const p=join(dir,'template-base',tipo,'perfil.md'),bytes=readFileSync(p);unlinkSync(p);assert.equal(run().status,1,'omissão não detectada');writeFileSync(p,bytes);
  }
  const core=join(dir,'template-base/producao-editorial/core/AGENTS.md'),texto=readFileSync(core,'utf8');writeFileSync(core,texto.replaceAll('04-executar.md','ausente.md'));assert.equal(run().status,1,'rota não detectada');writeFileSync(core,texto);
  const script=join(dir,'template-base/guardrails/check-boundaries.mjs');writeFileSync(script,readFileSync(script,'utf8')+'\n// alteração não revisada\n');assert.equal(run().status,1,'script adulterado não detectado');
 }finally{rmSync(dir,{recursive:true,force:true});}
});
