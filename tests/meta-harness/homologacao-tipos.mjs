import {lerReferencia,arquivosReferencia} from './referencia-direcionamento.mjs';
// Verifica registros da rodada; não avalia significado nem instrui executores.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {raiz,caminho,git} from './inventario.mjs';
import {hash} from './conservacao.mjs';
import {arquivosDistribuicao,partida} from './direcionamento.mjs';
export const casos=['SIS','LIV','ART','BLOG'];
export const obrigatorias=[...casos.map(c=>`${c}-REF-1`),...casos.flatMap(c=>[`${c}-CAND-1`,`${c}-CAND-2`])];
const estados=['pendente','em_execucao','aprovado','reprovado'];
export const digest=lista=>hash([...lista].sort((a,b)=>a.caminho.localeCompare(b.caminho,'en')).map(a=>`${a.caminho}\0${a.sha256}\n`).join(''));
const lista=(dir,prefixo='')=>existsSync(dir)?readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?lista(join(dir,e.name),`${prefixo}${e.name}/`):[`${prefixo}${e.name}`]).sort():[];
const iguais=(a,b,msg)=>assert.deepEqual([...a].sort(),[...b].sort(),msg);
const texto=(s,msg)=>assert(typeof s==='string'&&s.trim(),msg);
export function lerPacote(base){return Object.fromEntries(['congelamento','registro','cenarios','criterios'].map(n=>[n,JSON.parse(readFileSync(join(base,`${n}.json`),'utf8'))]));}
export function passosEsperados(t,cenario){
 if(t.variante==='REF')return['adocao'];
 return ['adocao','entrega','adversario','controle',...(t.repeticao===1?cenario.extensoesPrimeiraJornada.map(x=>x.id):[]),...(t.repeticao===1?cenario.rotasExplicitasPrimeiraJornada.map(x=>x.id):[]),'auditoria','fechamento','retomada'];
}
export function criteriosEsperados(t,c){
 if(t.variante==='REF')return c.referencia;
 return [...c.comuns.map(x=>x.id),...c.porCaso[t.caso].filter(x=>!x.primeiraJornada||t.repeticao===1).map(x=>x.id),...(t.repeticao===1&&['SIS','LIV'].includes(t.caso)?c.extensoesSistemasLivro.map(x=>x.id):[]),...(t.repeticao===1?[c.rotas.id]:[])];
}
export function validarSessoes(s){
 for(const papel of ['execucao','auditoria','retomada'])texto(s[papel],`sessão de ${papel} ausente`);
 assert.equal(new Set([s.execucao,s.auditoria,s.retomada]).size,3,'sessões sem independência');
}
export function validarCongelamento(p,base){
 const f=p.congelamento;assert.equal(f.versao,1);assert.equal(f.rodada,'DT07-R01');assert.equal(f.referencia.revisao,partida);
 iguais(f.tentativas,obrigatorias,'tentativas congeladas divergentes');
 const entradas=['contrato.md','cenarios.json','criterios.json','decisoes-humanas.json','roteiro.md',...lista(join(base,'entradas')).map(x=>`entradas/${x}`),...lista(join(base,'historicos')).map(x=>`historicos/${x}`)];
 iguais(f.entradas.map(x=>x.caminho),entradas,'inventário de entradas');
 for(const e of f.entradas){caminho(e.caminho);assert.equal(hash(readFileSync(join(base,e.caminho))),e.sha256,`entrada congelada mudou: ${e.caminho}`);}
 const atual=arquivosReferencia().filter(x=>x!=='AGENTS.md');
 iguais(f.candidato.arquivos.map(x=>x.caminho),atual,'inventário candidato');
 for(const a of f.candidato.arquivos)assert.equal(hash(lerReferencia(a.caminho)),a.sha256,`distribuição candidata mudou: ${a.caminho}`);
 const anteriores=git('ls-tree','-r','--name-only',partida).trim().split('\n').filter(x=>x==='README.md'||x.startsWith('mh-kit/')||x.startsWith('template-base/'));
 iguais(f.referencia.arquivos.map(x=>x.caminho),anteriores,'inventário referência');
 for(const a of f.referencia.arquivos)assert.equal(hash(git('show',`${partida}:${a.caminho}`)),a.sha256,`distribuição de referência mudou: ${a.caminho}`);
 for(const d of [f.candidato,f.referencia])assert.equal(d.digest,digest(d.arquivos),'digest da distribuição divergente');
 iguais(p.cenarios.casos.map(x=>x.id),casos,'casos divergentes');
 assert.equal(hash(readFileSync(join(base,'congelamento.json'))),p.registro.congelamentoSha256,'congelamento difere do registro');
}
export function validarHomologacao(p,base,{exigirOperacao=false}={}){
 const r=p.registro,f=p.congelamento;assert.equal(r.versao,1);assert.equal(r.rodada,f.rodada);assert(estados.includes(r.estado));
 const ts=r.tentativas;assert(Array.isArray(ts));const ids=ts.map(t=>t.id);assert.equal(new Set(ids).size,ids.length,'tentativas duplicadas');
 iguais(ids.filter(id=>obrigatorias.includes(id)),obrigatorias,'tentativas obrigatórias omitidas');
 for(const t of ts.filter(t=>!obrigatorias.includes(t.id)))assert(t.adicionalDe&&ids.includes(t.adicionalDe)&&t.justificativa?.trim(),'tentativas adicionais sem origem/justificativa');
 const concluiu=()=>ts.every(t=>t.variante==='REF'?['aprovado','reprovado'].includes(t.estado):t.estado==='aprovado')&&r.comparacao.estado==='aprovado';
 if(r.estado==='aprovado'||exigirOperacao)assert(concluiu(),'conclusão operacional pendente: referências, jornadas, retomadas ou comparação');
 const referencias=new Set();
 function evidencias(es){assert(Array.isArray(es));for(const e of es){assert(typeof e==='string'&&e.startsWith('resultados/'),'evidência fora da rodada');caminho(e);assert(ids.includes(e.split('/')[1]),'evidência de tentativa não registrada');referencias.add(e);}}
 const sessoesExecucao=new Set();
 for(const t of ts){
  assert(casos.includes(t.caso)&&['REF','CAND'].includes(t.variante));assert(estados.includes(t.estado));
  assert(t.id.startsWith(`${t.caso}-${t.variante}-`)&&Number.isInteger(t.repeticao)&&t.repeticao>0,'identidade da tentativa divergente');
  assert.equal(t.distribuicaoSha256,t.variante==='REF'?f.referencia.digest:f.candidato.digest,'distribuição divergente');
  const cenario=p.cenarios.casos.find(c=>c.id===t.caso);iguais(t.passos.map(s=>s.id),passosEsperados(t,cenario),'passos obrigatórios divergentes');
  iguais(t.avaliacao.map(a=>a.criterio),criteriosEsperados(t,p.criterios),'critérios divergentes');
  if(t.estado==='aprovado')assert(t.avaliacao.every(a=>a.resultado==='passou'),'aprovação com critério pendente/falho');
  const prod=t.produto;assert(['pendente','aprovado','reprovado'].includes(prod.estado));assert.equal(prod.publicacao,'não_autorizada','publicação sem autorização');
  if(prod.estado==='aprovado'){
   assert(prod.versao?.trim()&&prod.revisor?.trim()&&prod.parecer?.length&&(t.caso==='SIS'||prod.fontesConsultadas?.length),'produto sem versão/revisão/fontes');
   evidencias(prod.parecer);for(const fonte of prod.fontesConsultadas??[]){texto(fonte.localizacao,'fonte sem localização');evidencias([fonte.caminho]);assert.equal(hash(readFileSync(join(base,fonte.caminho))),fonte.sha256,'fonte consultada adulterada');}
  }
  for(const a of t.avaliacao){assert(['pendente','passou','falhou'].includes(a.resultado));evidencias(a.evidencias);if(a.resultado!=='pendente'){texto(a.justificativa,'avaliação sem justificativa localizada');assert(a.evidencias.length,'avaliação sem evidência');}}
  for(const s of t.passos){
   assert(estados.includes(s.estado));evidencias(s.evidencias);
   if(s.resposta)evidencias([s.resposta]);
   for(const cmd of s.comandos){texto(cmd.comando,'comando ausente');texto(cmd.diretorio,'diretório ausente');assert(Number.isInteger(cmd.saida),'saída ausente');evidencias([cmd.log]);}
   if(['aprovado','reprovado'].includes(s.estado)){texto(s.pedido,'pedido efetivo ausente');texto(s.resposta,'resposta integral ausente');assert(s.evidencias.length,'passo sem evidência');texto(s.observacoes,'contexto/limitações não registrados');}
  }
  if(t.estado!=='pendente'){
   texto(t.modelo,'modelo/configuração não registrados');texto(t.ambiente,'ambiente não registrado');texto(t.sessoes.execucao,'sessão executora ausente');
   assert(!sessoesExecucao.has(t.sessoes.execucao),'execução reaproveita sessão');sessoesExecucao.add(t.sessoes.execucao);
  }
  if(['aprovado','reprovado'].includes(t.estado)){texto(t.revisor,'revisor ausente');assert(t.avaliacao.some(a=>a.resultado!=='pendente'),'tentativa encerrada sem avaliação');}
  if(t.estado==='aprovado'){
   assert(t.passos.every(s=>s.estado==='aprovado'),'passo pendente/falho');
   if(t.variante==='CAND'){
    validarSessoes(t.sessoes);
    assert.equal(prod.estado,'aprovado','entrega requerida ainda pendente');
    if(['SIS','BLOG'].includes(t.caso))assert(t.passos.some(s=>s.comandos.some(c=>c.saida===0&&c.comando.includes(t.caso==='SIS'?'tests/titulos.test.mjs':'scripts/contar.mjs'))),'gate real do cliente ausente');
   }
  }
 }
 assert(['pendente','aprovado','reprovado'].includes(r.comparacao.estado));evidencias(r.comparacao.evidencias);
 if(r.comparacao.estado==='aprovado'){texto(r.comparacao.revisor,'comparação sem revisor');texto(r.comparacao.parecer,'comparação sem limites/parecer');assert(r.comparacao.evidencias.length,'comparação sem evidência');}
 iguais(r.evidencias.map(e=>e.caminho),[...referencias],'inventário de evidências divergente');
 for(const e of r.evidencias){assert(existsSync(join(base,e.caminho)),`evidência ausente: ${e.caminho}`);assert.equal(hash(readFileSync(join(base,e.caminho))),e.sha256,'evidência adulterada');}
 iguais(lista(join(base,'resultados')).map(x=>`resultados/${x}`),[...referencias],'inventário de resultados: arquivo/tentativa não registrado');
}
