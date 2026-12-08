import {lerReferencia} from './referencia-direcionamento.mjs';
// Auditoria de árvores preenchidas; não compõe orientação nem instala no cliente.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {raiz,caminho} from './inventario.mjs';
import {hash} from './conservacao.mjs';
const files=dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(dir,e.name)).map(p=>`${e.name}/${p}`):[e.name]).sort();
export function compararArvores(a,b){const aa=files(a),bb=files(b);return [...new Set([...aa,...bb])].filter(p=>!aa.includes(p)||!bb.includes(p)||!readFileSync(join(a,p)).equals(readFileSync(join(b,p))));}
export function validarAdocao(c,base){
 assert.deepEqual(c.perfis,[c.tipo],'perfil ambíguo');
 const depois=join(base,'depois'),ler=p=>{caminho(p);assert(existsSync(join(depois,p)),`referência obrigatória ausente: ${p}`);return readFileSync(join(depois,p),'utf8');};
 if(c.existente)assert(ler('AGENTS.md').includes(c.instrucaoPessoal),'instrução perdida');
 for(const p of c.preservados)for(const arvore of ['antes','depois'])assert.equal(hash(readFileSync(join(base,arvore,p.caminho))),p.sha256,`artefato/fonte alterado: ${p.caminho}`);
 for(const s of c.selecoes){
  const original=lerReferencia(s.fonte);assert.equal(hash(original),s.sha256,'fonte de seleção mudou');
  if(s.edicoes){let t=original;for(const e of [...s.edicoes].sort((a,b)=>b.inicio-a.inicio)){assert.equal(hash(t.slice(e.inicio,e.fim)),e.antes,'recorte divergente');assert(e.motivo);t=t.slice(0,e.inicio)+e.texto+t.slice(e.fim);}assert.equal(ler(s.destino),t,'seleção não reproduzida');}
  else {const r=JSON.parse(readFileSync(join(raiz,s.referencia),'utf8'));assert(r.selecao.some(x=>x.fonte===s.fonte&&x.secao===s.secao&&x.orientacao===s.orientacao));assert(original.includes(s.orientacao));assert.equal(ler(s.destino),readFileSync(join(raiz,dirname(s.referencia),s.destino),'utf8'),'preenchimento diverge da referência rastreada');}
 }
 assert(ler('.context/invariants.md').includes(c.tipo));assert(existsSync(join(depois,'.context/guides',`${c.tipo}.md`)));
 const core=ler('AGENTS.md');assert(!/(?:mh-kit|template-base|docs\/plan)\//.test(core));
 for(const name of ['01-descobrir.md','03-diagnosticar.md','04-executar.md','07-fechar-e-podar.md','09-recusa-e-parada.md'])ler(`.context/protocols/${name}`);
 assert(core.includes('Fallback'));
 assert(Math.ceil(core.length/4)<=2200);assert(Math.ceil(ler('.context/invariants.md').length/4)<=1000);assert(Math.ceil(ler('.context/state.md').length/4)<=1500);
 for(const f of files(join(depois,'.context/protocols')))assert(Math.ceil(ler(`.context/protocols/${f}`).length/4)<=1200);
 assert.deepEqual(compararArvores(depois,join(base,'reaplicacao')),[],'reaplicação alterou arquivos');
 for(const f of c.conflitos)assert(f.estado==='pendente'&&f.acao.startsWith('nenhuma escrita'),'conflito sobrescreve');
 assert.equal(c.produto,'pendente');assert.equal(c.operacao,'pendente');
}
