// Contratos da distribuição corrente; independente dos leitores históricos.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {raiz} from './inventario.mjs';
export const tiposBases=['desenvolvimento-sistemas','producao-editorial'];
export const lerBase=(tipo,p)=>readFileSync(join(raiz,'template-base',tipo,p),'utf8');
export const tokens=t=>Math.ceil(t.length/4);
export const rotasBases={descobrir:'01-descobrir.md',premortem:'02-premortem.md',diagnosticar:'03-diagnosticar.md',executar:'04-executar.md',auditar:'05-auditar.md','erro-regra':'06-erro-regra.md',fechar:'07-fechar-e-podar.md',podar:'07-fechar-e-podar.md',extrair:'08-pensamento-profundo.md',sintetizar:'08-pensamento-profundo.md',dialetica:'08-pensamento-profundo.md'};
export function independente(t,tipo){
 assert(!/(?:mh-kit|template-base|docs\/(?:plan|context))\//.test(t),'dependência da distribuição');
 assert(!t.includes(tiposBases.find(x=>x!==tipo)),'referência à outra base');
 assert(!/^### (?:Desenvolvimento de sistemas|Produção editorial)$/m.test(t),'seleção de blocos');
}
export function conferirNucleo(t,tipo){
 independente(t,tipo);assert(tokens(t)<=2200,'núcleo acima de 2200');
 assert(t.includes(`.context/guides/${tipo}.md`),'perfil local ausente');
 for(const [cmd,p]of Object.entries(rotasBases)){
  const l=t.split('\n').find(l=>l.startsWith(`| \`/${cmd}`));assert(l?.includes(p),'rota ausente');
  assert(l.split('|').filter(Boolean).at(-1).trim().length>20,'fallback sem procedimento');
 }
 for(const x of ['Imutabilidade Assimétrica','Hierarquia das Barreiras','Stop & Ask','2-Strike Reset','Builder vs. Auditor','1.000','2.500','1.500','Premissas não verificadas'])assert(t.includes(x),`mecanismo ausente: ${x}`);
 assert(/duas tentativas consecutivas/i.test(t));assert(/5 linhas/.test(t));
}
export function listarBase(tipo,dir=''){
 return readdirSync(join(raiz,'template-base',tipo,dir),{withFileTypes:true}).flatMap(e=>e.isDirectory()?listarBase(tipo,`${dir}${e.name}/`):[`${dir}${e.name}`]).sort();
}
export function conferirTurnos(t){
 assert(tokens(t.replace(/<!--[\s\S]*?-->/g,''))<=1200,'turnos acima de 1200');
 for(const x of ['TASK-HEADER','tipo_turno:','altitude:','camada_alvo:','alvo_execucao:','skills_carregadas:','quality_gate:','5–8','2 camadas','Stop & Ask'])assert(t.includes(x),`coordenada/regra ausente: ${x}`);
 const formularios=[...t.matchAll(/```markdown\n([\s\S]*?)\n```/g)].map(m=>m[1]);assert.equal(formularios.length,4,'quatro formulários completos');
 for(const [i,tipo]of ['CONTRACT','IMPL','INTEGRATION','FIX'].entries()){
  const f=formularios[i];assert(f.includes(`[${tipo}]`));assert(f.includes('Alvo:')&&f.includes('Altitude:')&&f.includes('Gate de saída:'),'formulário sem coordenadas/saída');assert((f.match(/<[^>]+>/g)||[]).length>=7,'formulário incompleto');
 }
 assert(t.includes('causa raiz'));assert(t.includes('2-Strike Reset'));assert(t.includes('Imutabilidade Assimétrica'));
}
