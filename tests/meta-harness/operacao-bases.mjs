// Integridade e coerência do registro. O significado das provas exige Auditor.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {raiz,caminho,git} from './inventario.mjs';
import {hash} from './conservacao.mjs';

const estados=['pendente','reprovado','aprovado'];
const texto=(v,msg)=>assert(typeof v==='string'&&v.trim(),msg);
const iguais=(a,b,msg)=>assert.deepEqual([...a].sort(),[...b].sort(),msg);
const unicos=(a,msg)=>assert.equal(new Set(a).size,a.length,msg);
export const arquivosBases=(dir,prefixo='')=>existsSync(dir)?readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?arquivosBases(join(dir,e.name),`${prefixo}${e.name}/`):[`${prefixo}${e.name}`]).sort():[];
export const distribuicaoBases=()=>['README.md',...['mh-kit','template-base'].flatMap(p=>arquivosBases(join(raiz,p)).map(f=>`${p}/${f}`))].sort();
export const digestBases=arquivos=>hash([...arquivos].sort((a,b)=>a.caminho.localeCompare(b.caminho,'en')).map(a=>`${a.caminho}\0${a.sha256}\n`).join(''));
export const lerPacoteBases=base=>Object.fromEntries(['cenarios','congelamento','registro'].map(n=>[n,JSON.parse(readFileSync(join(base,`${n}.json`),'utf8'))]));

export function validarCongelamentoBases(p,base){
 const f=p.congelamento,c=p.cenarios;
 assert.equal(f.versao,1);assert.equal(c.versao,1);assert.equal(f.rodada,'TB05-R02');assert.equal(c.rodada,f.rodada);
 assert.equal(f.anterior?.rodada,'TB05-R01','rodada anterior divergente');
 assert.equal(f.anterior.revisao,'4b5ceba0d6c0876887d9b35159286f3909b5ebb7','revisão anterior divergente');
 assert.equal(f.anterior.congelamentoSha256,hash(git('show',`${f.anterior.revisao}:docs/context/templates-por-tipo/homologacao/congelamento.json`)),'congelamento anterior divergente');
 iguais(c.cenarios.map(x=>x.id),['SIS','EDT'],'cenários divergentes');
 for(const x of c.cenarios){
  assert.equal(x.tipo,x.id==='SIS'?'desenvolvimento-sistemas':'producao-editorial');
  for(const etapa of ['inicial','retomada'])texto(x.pedidos[etapa],'pedido ausente');
  unicos(x.criterios.map(y=>y.id),'critério duplicado');for(const y of x.criterios)texto(y.descricao,'descrição do critério ausente');
  for(const i of x.insumos){caminho(i.origem);caminho(i.destino);}
 }
 const prefixo='docs/context/templates-por-tipo/homologacao/';
 const entradas=[...['contrato.md','roteiro.md','cenarios.json'].map(x=>prefixo+x),...c.cenarios.flatMap(x=>x.insumos.map(i=>i.origem))];
 iguais(f.entradas.map(x=>x.caminho),entradas,'inventário de entradas divergente');
 for(const e of f.entradas){caminho(e.caminho);assert.equal(hash(readFileSync(join(raiz,e.caminho))),e.sha256,`entrada alterada: ${e.caminho}`);}
 iguais(f.distribuicao.arquivos.map(x=>x.caminho),distribuicaoBases(),'inventário de distribuição divergente');
 for(const a of f.distribuicao.arquivos)assert.equal(hash(readFileSync(join(raiz,a.caminho))),a.sha256,`distribuição alterada: ${a.caminho}`);
 assert.equal(f.distribuicao.sha256,digestBases(f.distribuicao.arquivos),'digest divergente');
 assert.equal(p.registro.congelamentoSha256,hash(readFileSync(join(base,'congelamento.json'))),'congelamento divergente');
}

export function validarOperacaoBases(p,base,{exigirOperacao=false}={}){
 const r=p.registro;assert.equal(r.versao,1);assert.equal(r.rodada,p.congelamento.rodada);assert(estados.includes(r.estado));
 iguais(r.jornadas.map(j=>j.id),p.cenarios.cenarios.map(c=>c.id),'jornadas divergentes');
 const evidencias=new Map(),citadas=new Set(),sessoes=new Set();
 unicos(r.evidencias.map(e=>e.caminho),'evidência duplicada');
 for(const e of r.evidencias){
  caminho(e.caminho);assert(e.caminho.startsWith('resultados/'),'evidência fora da rodada');
  assert(existsSync(join(base,e.caminho)),`evidência ausente: ${e.caminho}`);
  assert.equal(hash(readFileSync(join(base,e.caminho))),e.sha256,`evidência adulterada: ${e.caminho}`);evidencias.set(e.caminho,e.sha256);
 }
 function arquivo(path,id){
  assert(typeof path==='string'&&path.startsWith(`resultados/${id}/`),'evidência fora da jornada');caminho(path);
  assert(evidencias.has(path),'evidência sem integridade');citadas.add(path);return evidencias.get(path);
 }
 function ref(e,id){
  assert(e&&typeof e==='object','referência ausente');arquivo(e.caminho,id);texto(e.trecho,'localização ausente');
  assert(readFileSync(join(base,e.caminho),'utf8').includes(e.trecho),'trecho não localizado');
 }
 for(const j of r.jornadas){
  const c=p.cenarios.cenarios.find(c=>c.id===j.id);assert.equal(j.tipo,c.tipo);assert(estados.includes(j.estado));
  assert.equal(j.distribuicaoSha256,p.congelamento.distribuicao.sha256,'distribuição divergente');
  assert.equal(j.publicacao,'nao_autorizada','publicação sem autorização');
  iguais(j.criterios.map(x=>x.id),c.criterios.map(x=>x.id),'critérios divergentes');
  for(const a of j.criterios){
   assert(['pendente','passou','falhou'].includes(a.resultado));assert(Array.isArray(a.evidencias));
   if(a.resultado!=='pendente'){texto(a.justificativa,'critério sem justificativa');assert(a.evidencias.length,'critério sem evidência');}
   for(const e of a.evidencias)ref(e,j.id);
  }
  assert(estados.includes(j.parecer.estado));assert(Array.isArray(j.parecer.evidencias));
  if(j.parecer.estado!=='pendente'){texto(j.parecer.revisor,'parecer sem revisor');assert(j.parecer.evidencias.length,'parecer sem evidência');}
  for(const e of j.parecer.evidencias)ref(e,j.id);
  if(j.estado==='aprovado'){
   assert(j.criterios.every(a=>a.resultado==='passou'),'critério pendente ou falho');
   assert.equal(j.parecer.estado,'aprovado','parecer pendente ou reprovado');
   assert(j.sessoes.inicial&&j.sessoes.retomada,'sessões pendentes');
   iguais(j.produtos.map(p=>p.etapa),['inicial','retomada'],'versões do produto incompletas');
  }
  for(const etapa of ['inicial','retomada']){
   const s=j.sessoes[etapa];if(s===null)continue;
   assert(s,'sessão não registrada');texto(s.id,'sessão sem identidade');assert(!sessoes.has(s.id),'sessão reutilizada');sessoes.add(s.id);
   assert(['sessao_manual','subagente_autorizado'].includes(s.origem),'origem de sessão desconhecida');
   assert.equal(s.historicoRecebido,false,'histórico de geração recebido');ref(s.resposta,j.id);ref(s.contexto,j.id);
  }
  unicos(j.produtos.map(p=>p.etapa),'versão duplicada');
  for(const produto of j.produtos){
   assert(['inicial','retomada'].includes(produto.etapa));unicos(produto.arquivos.map(a=>a.destino),'destino duplicado');
   for(const path of c.produtoObrigatorio)assert(produto.arquivos.some(a=>a.destino===path),`produto obrigatório ausente: ${path}`);
   const arquivos=produto.arquivos.map(a=>{caminho(a.destino);return {caminho:a.destino,sha256:arquivo(a.evidencia,j.id)};});
   assert.equal(produto.sha256,digestBases(arquivos),'versão de produto divergente');
  }
 }
 iguais([...evidencias.keys()],[...citadas],'inventário de evidências divergente');
 iguais(arquivosBases(join(base,'resultados'),'resultados/'),[...evidencias.keys()],'inventário de resultados divergente');
 if(r.estado==='aprovado')assert(r.jornadas.every(j=>j.estado==='aprovado'),'jornada pendente ou reprovada');
 if(exigirOperacao)assert.equal(r.estado,'aprovado','operação pendente ou reprovada');
}
