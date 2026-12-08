// Montagem de fixtures para testes; não é instalador distribuído.
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {raiz} from './inventario.mjs';
import {lerBase} from './bases.mjs';
export const contratoBases=()=>JSON.parse(readFileSync(join(raiz,'docs/context/templates-por-tipo/recuperacao.json'),'utf8'));
// Modelo da comparação manual descrita no catálogo; não escreve no cliente.
export function compararReaplicacao(fonteAnterior,fonteNova,local){
 if(fonteAnterior===fonteNova||fonteNova===local)return {acao:'preservar',conteudo:local};
 if(fonteAnterior===local)return {acao:'propor_atualizacao',conteudo:fonteNova};
 return {acao:'conflito',conteudo:local};
}
export function copiarBase(tipo,{completa=false}={}){
 const dir=mkdtempSync(join(tmpdir(),'mh-base-'));
 const essenciais=['perfil.md','core/AGENTS.md','templates/anel-1/invariants.tpl.md','templates/anel-1/arbiter-guide.tpl.md','templates/anel-1/state.tpl.md',...['01-descobrir','03-diagnosticar','04-executar','07-fechar-e-podar','09-recusa-e-parada'].map(p=>`protocols/${p}.md`)];
 for(const c of contratoBases().componentes){
  if(c.caminho==='core/ide-pointers.md'||!completa&&!essenciais.includes(c.caminho))continue;
  const destino=c.cliente.replace('<tipo>',tipo).replace('<nome>','exemplo').replace('<numero>-<decisao>','001-exemplo');
  const p=join(dir,destino);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,lerBase(tipo,c.caminho));
 }
 return dir;
}
