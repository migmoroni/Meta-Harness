import test from 'node:test';
import {readFileSync,existsSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {raiz} from './inventario.mjs';
import {listarBase} from './bases.mjs';
import {copiarBase,contratoBases} from './instancias-bases.mjs';
import {validarAmostraEditorial} from './casos-bases-editoriais.mjs';
const amostra=id=>JSON.parse(readFileSync(join(raiz,`docs/context/templates-por-tipo/casos-editoriais/${id}.json`),'utf8'));
test('25 documentos editoriais completos; cópia independente sem ambiente de programação',()=>{
 assert.deepEqual(listarBase(tipo),contratoBases().componentes.map(c=>c.caminho).sort());
 for(const p of listarBase(tipo))independente(ler(p),tipo);
 for(const p of ['skill','glossary','introspection-mcp'])assert(tokens(ler(`templates/anel-3/${p}.tpl.md`))<=1200,p);
 assert(!/\b(?:Execute|Instale) (?:node|npm|git)\b/.test(ler('core/AGENTS.md')));
 const dir=copiarBase(tipo);try{
  for(const p of ['AGENTS.md','.context/arbiter-guide.md','.context/protocols/04-executar.md','.context/guides/producao-editorial.md'])assert(existsSync(join(dir,p)));
  assert(!existsSync(join(dir,'package.json'))&&!existsSync(join(dir,'.git'))&&!existsSync(join(dir,'scripts')));
 }finally{rmSync(dir,{recursive:true,force:true});}
});
test('livro, artigo e blog: preenchimentos rastreáveis e pareceres locais',()=>{for(const id of ['liv','art','blog']){const c=amostra(id);validarAmostraEditorial(c);assert(tokens(c.invariantes)<=1000);}});
test('fonte inventada, continuidade contraditória e aprovação sem prova reprovam',()=>{
 const a=amostra('art');a.afirmacoes[0].fonte='inventada';assert.throws(()=>validarAmostraEditorial(a),/fonte/);
 const b=amostra('liv');b.continuidade[0].valorProduzido='noite';assert.throws(()=>validarAmostraEditorial(b),/continuidade/);
 const c=amostra('blog');c.criterios[0].evidencia='';assert.throws(()=>validarAmostraEditorial(c),/aprovação sem evidência/);
 assert.throws(()=>independente(ler('core/AGENTS.md')+'\nLeia mh-kit/README.md',tipo),/dependência/);
});
test('3.4: guardrails/adversarial-redteam.tpl.md',()=>modulo("guardrails/adversarial-redteam.tpl.md",["ED-06","EP-03","temporário","PENDENTE","sessão limpa"]));
test('3.4: templates/anel-3/introspection-mcp.tpl.md',()=>modulo("templates/anel-3/introspection-mcp.tpl.md",["Somente Leitura","confinamento","tools/list","tools/call","Gate"]));
test('3.4: templates/anel-3/stage-evolution.tpl.md',()=>modulo("templates/anel-3/stage-evolution.tpl.md",["Gates Cumulativos","cinco passos","CONTRACT","S0","S3"]));
test('3.4: templates/anel-3/skill.tpl.md',()=>modulo("templates/anel-3/skill.tpl.md",["3 ou mais","Procedimento","15 a 30","Checklist","1.200"]));
test('3.4: templates/anel-3/glossary.tpl.md',()=>modulo("templates/anel-3/glossary.tpl.md",["Termos","Exemplo válido","Aposentados","1.200"]));
test('3.4: templates/anel-3/INDEX.tpl.md',()=>modulo("templates/anel-3/INDEX.tpl.md",["Tier 0","1.200","Zero Órfãos","09-recusa-e-parada.md",".context/arbiter-guide.md"]));
import {conferirTurnos} from './bases.mjs';
test('3.4: turnos editoriais têm quatro formulários completos e teto preservado',()=>conferirTurnos(ler('templates/anel-3/turn-templates.tpl.md')));
test('3.3: organização editorial, decisões e incidentes têm contratos próprios',()=>{
 for(const p of ['directory-topology','adr','anti-patterns'])independente(ler(`templates/anel-2/${p}.tpl.md`),tipo);
 const t=ler('templates/anel-2/directory-topology.tpl.md');assert.equal((t.match(/^## \d+\./gm)||[]).length,6);for(const m of ['sustentação','continuidade','TOPO-04','revisão'])assert(t.includes(m));
 const a=ler('templates/anel-2/adr.tpl.md');assert.equal((a.match(/^## \d+\./gm)||[]).length,6);assert(a.includes('Superseded by'));assert(a.includes('Decisores'));
 const ap=ler('templates/anel-2/anti-patterns.tpl.md');assert(ap.includes('Incidente'));assert(ap.includes('Prova negativa'));for(const id of ['AP-01','AP-02','AP-03'])assert(ap.includes(id));
});
test('3.2: 09-recusa-e-parada.md',()=>cartao("09-recusa-e-parada.md",["Stop & Ask","Passo 1","Passo 2","Passo 3","2-Strike"]));
test('3.2: 08-pensamento-profundo.md',()=>cartao("08-pensamento-profundo.md",["MAP","REDUCE","MECE","Antítese","AUSENTE NA FONTE"]));
test('3.2: 07-fechar-e-podar.md',()=>cartao("07-fechar-e-podar.md",["Parte A","Parte B","1.500","2.500","5 linhas","órfãos"]));
test('3.2: 06-erro-regra.md',()=>cartao("06-erro-regra.md",["NÍVEL 1","NÍVEL 2","NÍVEL 3","Prova Negativa","AP-XX"]));
test('3.2: 05-auditar.md',()=>cartao("05-auditar.md",["Eixo 1","Eixo 2","Eixo 3","Eixo 4","Eixo 5","REPROVADO"]));
test('3.2: 04-executar.md',()=>cartao("04-executar.md",["Passo 1","Passo 2","Passo 3","Passo 4","Passo 5","Imutabilidade","2-Strike"]));
test('3.2: 03-diagnosticar.md',()=>cartao("03-diagnosticar.md",["OODA","3 hipóteses","FALSIFICAR","5 linhas","regressão"]));
test('3.2: 02-premortem.md',()=>cartao("02-premortem.md",["6 meses","5 causas","1 mitigação","Sinal","Premissas"]));
test('3.2: 01-descobrir.md',()=>cartao("01-descobrir.md",["Cynefin","MECE","exatamente 3","Premissas","Checkpoint"]));
import assert from 'node:assert/strict';
import {lerBase,conferirNucleo,independente,tokens} from './bases.mjs';
const tipo='producao-editorial',ler=p=>lerBase(tipo,p);
function cartao(p,marcadores){const t=ler(`protocols/${p}`);independente(t,tipo);assert(tokens(t)<=1200,`${p}: orçamento`);assert(t.includes('```markdown'),'formulário ausente');for(const m of marcadores)assert(t.includes(m),`${p}: procedimento ${m}`);}
function modulo(p,marcadores){const t=ler(p);independente(t,tipo);for(const m of marcadores)assert(t.includes(m),`${p}: ${m}`);}
test('3.1: núcleo editorial preserva leis, modos, rotas e fallback',()=>conferirNucleo(ler('core/AGENTS.md'),tipo));
test('3.1: campos editoriais e revisão sem runner estão disponíveis na própria base',()=>{
 for(const p of ['perfil.md','core/ide-pointers.md',...['invariants','arbiter-guide','state'].map(n=>`templates/anel-1/${n}.tpl.md`)])independente(ler(p),tipo);
 assert(tokens(ler('perfil.md'))<=1200);
 const inv=ler('templates/anel-1/invariants.tpl.md');for(const c of ['Público','Voz','Fontes','INV-01','Pendência','producao-editorial'])assert(inv.includes(c),c);assert(tokens(inv)<=1000);
 const arb=ler('templates/anel-1/arbiter-guide.tpl.md');assert(arb.includes('4 a 8'));assert(arb.includes('sessão limpa'));assert(arb.includes('PENDENTE'));assert(!arb.includes('[x]'));
 const estado=ler('templates/anel-1/state.tpl.md');assert(estado.includes('publicação'));assert(tokens(estado)<=1500);
 const blocos=[...ler('core/ide-pointers.md').matchAll(/```markdown\n([\s\S]*?)\n```/g)];assert.equal(blocos.length,7);for(const [,t]of blocos)assert(tokens(t)<=150);
});
