import test from 'node:test';
import {readFileSync,existsSync,rmSync,mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {copiarBase,contratoBases} from './instancias-bases.mjs';
import {listarBase} from './bases.mjs';
test('base completa: 25 documentos, autonomia e limites dos módulos',()=>{
 assert.deepEqual(listarBase(tipo),contratoBases().componentes.map(c=>c.caminho).sort());
 for(const p of listarBase(tipo))independente(ler(p),tipo);
 for(const p of ['glossary','skill','introspection-mcp'])assert(tokens(ler(`templates/anel-3/${p}.tpl.md`))<=1200,`orçamento ${p}`);
 for(const completa of [false,true]){
  const dir=copiarBase(tipo,{completa});try{
   assert.equal(readFileSync(join(dir,'AGENTS.md'),'utf8'),ler('core/AGENTS.md'));
   for(const p of ['invariants.md','state.md','arbiter-guide.md','guides/desenvolvimento-sistemas.md','protocols/04-executar.md'])assert(existsSync(join(dir,'.context',p)));
   assert.equal(existsSync(join(dir,'.context/workflows/turn-templates.md')),completa);
   assert(!existsSync(join(dir,'template-base'))&&!existsSync(join(dir,'mh-kit')));
  }finally{rmSync(dir,{recursive:true,force:true});}
 }
});
test('adoção conserva duas organizações decididas pelo cliente sem impor pastas',()=>{
 for(const pastas of [['src','tests'],['componentes/interface','componentes/servico','documentacao']]){
  const dir=copiarBase(tipo);try{
   for(const p of pastas)mkdirSync(join(dir,p),{recursive:true});
   const inv=`# Invariantes\nPerfil: desenvolvimento-sistemas; guia: .context/guides/desenvolvimento-sistemas.md\nEscopo: ${pastas.join(', ')}.\nINV-01: interfaces públicas exigem revisão de consumidores.\nGate: pendente de contrato; não declarar entrega pronta.\n`;
   writeFileSync(join(dir,'.context/invariants.md'),inv);
   assert(tokens(inv)<=1000);for(const p of pastas)assert(existsSync(join(dir,p)));
   const core=readFileSync(join(dir,'AGENTS.md'),'utf8');assert(core.includes('Stop & Ask'));assert(!core.includes('packages/'));
   assert(readFileSync(join(dir,'.context/guides/desenvolvimento-sistemas.md'),'utf8').includes('não presuma stack'));
  }finally{rmSync(dir,{recursive:true,force:true});}
 }
});
test('2.4: guardrails/adversarial-redteam.tpl.md',()=>modulo("guardrails/adversarial-redteam.tpl.md",["ADV-06","POS-03","diretório temporário exclusivo","PENDENTE","sessão limpa"]));
test('2.4: templates/anel-3/introspection-mcp.tpl.md',()=>modulo("templates/anel-3/introspection-mcp.tpl.md",["Somente Leitura","Path Sandboxing","tools/list","tools/call","Gate de Aceite"]));
test('2.4: templates/anel-3/stage-evolution.tpl.md',()=>modulo("templates/anel-3/stage-evolution.tpl.md",["Gates Cumulativos","5 passos","Contract-First","S0","S3"]));
test('2.4: templates/anel-3/skill.tpl.md',()=>modulo("templates/anel-3/skill.tpl.md",["3 ou mais","Passo a Passo","15 a 30","Checklist","1.200"]));
test('2.4: templates/anel-3/glossary.tpl.md',()=>modulo("templates/anel-3/glossary.tpl.md",["Termos Proibidos","Exemplo Válido","Taxonomia","Aposentados"]));
test('2.4: templates/anel-3/INDEX.tpl.md',()=>modulo("templates/anel-3/INDEX.tpl.md",["Tier 0","1.200","Zero Órfãos","09-recusa-e-parada.md",".context/arbiter-guide.md",".context/guides/desenvolvimento-sistemas.md"]));
import {conferirTurnos} from './bases.mjs';
test('2.4: quatro formulários recuperados com coordenadas, critérios e granularidade',()=>conferirTurnos(ler('templates/anel-3/turn-templates.tpl.md')));
test('2.4: tabela resumida não substitui formulário preenchível',()=>assert.throws(()=>conferirTurnos(ler('templates/anel-3/turn-templates.tpl.md').replace(/```markdown\n[\s\S]*?\n```/, '| CONTRACT | definir |')),/formulários/));
test('2.3: topologia, ADR e pares de incidentes preservam os mecanismos',()=>{
 for(const p of ['directory-topology','adr','anti-patterns'])independente(ler(`templates/anel-2/${p}.tpl.md`),tipo);
 const top=ler('templates/anel-2/directory-topology.tpl.md');assert.equal((top.match(/^## \d+\./gm)||[]).length,6);assert(top.includes('exemplo de arquitetura'));assert(top.includes('TOPO-04'));
 const adr=ler('templates/anel-2/adr.tpl.md');assert.equal((adr.match(/^## \d+\./gm)||[]).length,6);assert(adr.includes('Superseded by'));
 const ap=ler('templates/anel-2/anti-patterns.tpl.md');assert(ap.includes('falha concreta'));for(const n of ['01','02','03'])assert(ap.includes(`AP-${n}`));assert.equal((ap.match(/\/\/ ❌ PROIBIDO/g)||[]).length,4);
});
test('2.2: 09-recusa-e-parada.md',()=>cartao("09-recusa-e-parada.md",["Stop & Ask","Passo 1","Passo 2","Passo 3","2-Strike"]));
test('2.2: 08-pensamento-profundo.md',()=>cartao("08-pensamento-profundo.md",["MAP","REDUCE","MECE","Antítese","AUSENTE NA FONTE"]));
test('2.2: 07-fechar-e-podar.md',()=>cartao("07-fechar-e-podar.md",["Parte A","Parte B","1.500","2.500","5 linhas","Órfãos"]));
test('2.2: 06-erro-regra.md',()=>cartao("06-erro-regra.md",["NÍVEL 1","NÍVEL 2","NÍVEL 3","Prova Negativa","AP-XX"]));
test('2.2: 05-auditar.md',()=>cartao("05-auditar.md",["Eixo 1","Eixo 2","Eixo 3","Eixo 4","Eixo 5","REPROVADO"]));
test('2.2: 04-executar.md',()=>cartao("04-executar.md",["Passo 1","Passo 2","Passo 3","Passo 4","Passo 5","Imutabilidade","2-Strike"]));
test('2.2: 03-diagnosticar.md',()=>cartao("03-diagnosticar.md",["OODA","exatamente 3 hipóteses","FALSIFICAR","5 linhas","regressão"]));
test('2.2: 02-premortem.md',()=>cartao("02-premortem.md",["6 meses","5 causas","exatamente 1 mitigação","Sinal Precoce","Checkpoint"]));
test('2.2: 01-descobrir.md',()=>cartao("01-descobrir.md",["Cynefin","MECE","exatamente 3","Premissas","Checkpoint"]));
import assert from 'node:assert/strict';
import {lerBase,conferirNucleo,independente,tokens} from './bases.mjs';
const tipo='desenvolvimento-sistemas',ler=p=>lerBase(tipo,p);
function cartao(p,marcadores){
 const t=ler(`protocols/${p}`);independente(t,tipo);assert(tokens(t)<=1200,`${p}: orçamento`);
 assert(t.includes('```markdown'),'formulário de saída ausente');
 for(const m of marcadores)assert(t.includes(m),`${p}: procedimento ausente ${m}`);
}
function modulo(p,marcadores){const t=ler(p);independente(t,tipo);for(const m of marcadores)assert(t.includes(m),`${p}: ${m}`);}
test('2.1: núcleo recupera leis, rotas, fallback e orçamento',()=>conferirNucleo(ler('core/AGENTS.md'),tipo));
test('2.1: perfil amplo, ponteiros e campos técnicos completos',()=>{
 assert.equal(ler('perfil.md').split('\n')[0],'# Perfil — Desenvolvimento de sistemas');assert(tokens(ler('perfil.md'))<=1200);
 const ponteiros=[...ler('core/ide-pointers.md').matchAll(/```markdown\n([\s\S]*?)\n```/g)];assert.equal(ponteiros.length,7);for(const [,t]of ponteiros)assert(tokens(t)<=150);
 for(const p of ['invariants','arbiter-guide','state'])independente(ler(`templates/anel-1/${p}.tpl.md`),tipo);
 for(const campo of ['Propósito','Stack','Fora de Escopo','Pode importar','INV-01','Padrão de Erros'])assert(ler('templates/anel-1/invariants.tpl.md').includes(campo),`campo perdido: ${campo}`);
 assert(!ler('templates/anel-1/arbiter-guide.tpl.md').includes('[x] Ativo'),'barreira fictícia ativa');
 assert(!ler('templates/anel-1/state.tpl.md').includes('validados no verde.'),'marco fictício aprovado');
});
test('2.1: omissão de lei e dependência cruzada reprovam',()=>{
 const t=ler('core/AGENTS.md');assert.throws(()=>conferirNucleo(t.replaceAll('Imutabilidade Assimétrica',''),tipo),/mecanismo/);
 assert.throws(()=>independente(t+'\n.context/guides/producao-editorial.md',tipo),/outra base/);
});
