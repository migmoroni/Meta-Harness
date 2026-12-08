import {lerReferencia} from './referencia-direcionamento.mjs';
// Conferência de registros controlados, não decisão de agente nem instalador.
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {raiz,caminho} from './inventario.mjs';
import {pasta,tipos} from './direcionamento.mjs';
import {hash} from './conservacao.mjs';
export function permitePromocao2(p) { return new Set(p.sinais).size>=2 || (p.criticoRecorrente && p.sinais.includes('recorrencia')); }
export function validarAnel2(c) {
 assert(tipos.includes(c.tipo)); assert.equal(c.natureza,'fixture sintética identificada');
 const dir=join(raiz,pasta,'casos-anel-2',c.id);
 const ler=p=>{caminho(p);assert(existsSync(join(dir,p)),`rota ausente: ${p}`);return readFileSync(join(dir,p),'utf8');};
 const prova=r=>assert(r?.trecho && ler(r.caminho).includes(r.trecho),'evidência não localizada');
 for(const s of c.selecoes){
  const t=lerReferencia(s.fonte);assert(t.includes(s.secao),'seção de origem ausente');
  const b=t.slice(t.indexOf(s.secao)).split(/\n(?=## \d+\. )/)[0];
  const nome=c.tipo==='desenvolvimento-sistemas'?'Desenvolvimento de sistemas':'Produção editorial';
  const blocos=b.split(/(?=^### (?:Desenvolvimento de sistemas|Produção editorial)|^\*\*(?:Desenvolvimento de sistemas|Produção editorial):\*\*)/m);
  const aplicavel=blocos.filter(x=>x.startsWith(`### ${nome}`)||x.startsWith(`**${nome}:**`)).join('\n');
  assert(aplicavel.includes(s.orientacao),'orientação da variante ausente');assert(ler(s.destino).length);
 }
 assert(Math.ceil((ler('.context/invariants.md').length+ler('.context/directory-topology.md').length)/4)<=2500);
 assert(Math.ceil(ler('.context/state.md').length/4)<=1500);
 for(const p of c.preservados) {const t=ler(p.caminho);assert.equal(hash(readFileSync(join(raiz,p.origem))),p.sha256);assert(t.includes(readFileSync(join(raiz,p.origem),'utf8')),'instrução anterior perdida');}
 for(const r of c.relacoes) {
  ler(r.origem);ler(r.destino);
  assert(!c.proibidas.some(p=>p.origem===r.origem&&p.destino===r.destino&&p.classe===r.classe),'relação proibida pelos invariantes');
 }
 for(const p of c.proibidas) prova(p.decisao);
 for(const a of c.adrs){const t=ler(a.caminho);assert(t.includes(a.id));if(a.substituidaPor){const nova=c.adrs.find(x=>x.id===a.substituidaPor);assert(nova?.substitui===a.id && t.includes(`Superseded by ${nova.id}`),'substituição sem vínculo');assert(ler(nova.caminho).includes(`Substitui ${a.id}`),'substituição sem vínculo textual');}}
 for(const a of c.antiPadroes){assert(a.incidente,'incidente ausente');prova(a.incidente);prova(a.prova);const t=ler(a.caminho);assert(t.includes('❌ PROIBIDO')&&t.includes('✅ PERMITIDO'));assert(a.hierarquia,'hierarquia ausente');}
 assert(permitePromocao2(c.promocao),'promoção sem gatilho');for(const e of c.promocao.evidencias) prova(e);
 assert.equal(c.operacao,'pendente');
}

export function validarEstagios(es) {
 for(const e of es) {
  assert(['pendente','em_execucao','concluido'].includes(e.estado));
  if(e.estado==='concluido') {
   if(e.publicacao) assert(e.autorizacao && e.ato, 'publicação sem autorização/ato');
   assert(e.criterios.length && e.criterios.every(c=>c.estado==='aprovado' && c.evidencia),'critério pendente ou sem prova');
   assert(e.versao,'versão ausente');
  }
 }
}
export function validarAnel3(c,dir) {
 const ler=p=>readFileSync(join(dir,p),'utf8');
 const listar=p=>readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?listar(join(p,e.name)):[join(p,e.name)]);
 const idx=ler('.context/INDEX.md');const caminhos=[...idx.matchAll(/`(\.context\/[A-Za-z0-9._/-]+\.md)`/g)].map(x=>x[1]);
 for(const p of caminhos) assert(existsSync(join(dir,p)),`rota quebrada: ${p}`);
 for(const p of listar(join(dir,'.context')).filter(p=>p.endsWith('.md')&&!p.includes('/adr/'))) assert(caminhos.includes(p.slice(dir.length+1)),`arquivo órfão: ${p}`);
 for(const p of c.modulos) {
  assert(caminhos.includes(p),'módulo sem rota');
  if(p!=='.context/INDEX.md') assert(Math.ceil(ler(p).length/4)<=1200,`orçamento modular: ${p}`);
  assert(!/(?:mh-kit|template-base|docs\/plan)\//.test(ler(p)),'dependência reversa');
 }
 for(const s of c.selecoes) {const t=lerReferencia(s.fonte);assert(t.includes(s.secao)&&t.includes(s.orientacao),'origem da seleção ausente');assert(existsSync(join(dir,s.destino)));}
 validarEstagios(c.estagios);
}
