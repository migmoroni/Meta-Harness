import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,rmSync,unlinkSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {raiz,git} from './inventario.mjs';
import {hash} from './conservacao.mjs';
import {lerPacoteBases,validarCongelamentoBases,validarOperacaoBases,digestBases} from './operacao-bases.mjs';

const base=join(raiz,'docs/context/templates-por-tipo/homologacao');
const pacote=()=>lerPacoteBases(base);
// Somente teste do schema em /tmp. Nunca escreve aprovação no registro real.
function exemploSchema(fn){
 const dir=mkdtempSync(join(tmpdir(),'mh-schema-bases-'));
 try{
  const p=pacote();p.registro.estado='aprovado';p.registro.evidencias=[];
  for(const j of p.registro.jornadas){
   const c=p.cenarios.cenarios.find(c=>c.id===j.id),path=`resultados/${j.id}/sintetico.txt`;
   mkdirSync(join(dir,'resultados',j.id),{recursive:true});
   writeFileSync(join(dir,path),'EXEMPLO SINTÉTICO EXCLUSIVO DO TESTE DO SCHEMA. Sem sessão real.\n');
   const ref={caminho:path,trecho:'EXEMPLO SINTÉTICO'},sha=hash(readFileSync(join(dir,path)));
   p.registro.evidencias.push({caminho:path,sha256:sha});j.estado='aprovado';
   j.sessoes=Object.fromEntries(['inicial','retomada'].map(etapa=>[etapa,{id:`schema-${j.id}-${etapa}`,origem:'sessao_manual',historicoRecebido:false,resposta:ref,contexto:ref}]));
   j.produtos=['inicial','retomada'].map(etapa=>({etapa,arquivos:c.produtoObrigatorio.map(destino=>({destino,evidencia:path})),sha256:digestBases(c.produtoObrigatorio.map(caminho=>({caminho,sha256:sha})))}));
   j.criterios=j.criterios.map(c=>({...c,resultado:'passou',justificativa:'Exclusivamente schema, não observação.',evidencias:[ref]}));
   j.parecer={estado:'aprovado',revisor:'revisor sintético',evidencias:[ref]};
  }
  fn(p,dir);
 }finally{rmSync(dir,{recursive:true,force:true});}
}

test('congelamento fixa distribuição, insumos, pedidos e critérios da rodada nova',()=>validarCongelamentoBases(pacote(),base));
test('revisão de configuração preserva a rodada anterior e seus critérios',()=>{
 const p=pacote(),prefixo='docs/context/templates-por-tipo/homologacao/';
 const anterior=p.congelamento.anterior;
 assert.equal(p.congelamento.rodada,'TB05-R02');assert.equal(anterior.rodada,'TB05-R01');
 assert.equal(anterior.revisao,git('rev-parse','4b5ceba').trim());
 const ler=n=>JSON.parse(git('show',`${anterior.revisao}:${prefixo}${n}.json`));
 assert.deepEqual(p.cenarios.cenarios,ler('cenarios').cenarios,'critérios ou insumos alterados');
 assert.equal(ler('registro').estado,'pendente');
 const q=structuredClone(p);q.congelamento.anterior.congelamentoSha256='0'.repeat(64);
 assert.throws(()=>validarCongelamentoBases(q,base),/congelamento anterior/);
});
test('registro corrente íntegro; modo obrigatório exige jornadas e retomadas reais',()=>{
 const p=pacote();validarOperacaoBases(p,base,{exigirOperacao:process.env.MH_BASES_EXIGIR_OPERACAO==='1'});
});
test('positivo sintético valida apenas o schema em diretório temporário',()=>exemploSchema((p,dir)=>validarOperacaoBases(p,dir,{exigirOperacao:true})));
test('pendência íntegra é aceita no contrato e reprovada no aceite final',()=>{
 const p=pacote();p.registro.estado='pendente';
 for(const j of p.registro.jornadas){j.estado='pendente';j.sessoes={inicial:null,retomada:null};j.produtos=[];j.criterios.forEach(c=>{c.resultado='pendente';c.justificativa='';c.evidencias=[];});j.parecer={estado:'pendente',revisor:null,evidencias:[]};}
 p.registro.evidencias=[];const dir=mkdtempSync(join(tmpdir(),'mh-pendente-bases-'));
 try{validarOperacaoBases(p,dir);assert.throws(()=>validarOperacaoBases(p,dir,{exigirOperacao:true}),/operação pendente/);p.registro.estado='aprovado';assert.throws(()=>validarOperacaoBases(p,dir),/jornada pendente/);}finally{rmSync(dir,{recursive:true,force:true});}
});
test('aprovação rejeita critério falho, omitido, sem localização e parecer pendente',()=>exemploSchema((p,dir)=>{
 for(const [mudar,mensagem] of [
  [x=>x.criterios[0].resultado='falhou',/critério pendente ou falho/],
  [x=>x.criterios.pop(),/critérios divergentes/],
  [x=>x.criterios[0].evidencias=[],/critério sem evidência/],
  [x=>x.criterios[0].evidencias[0].trecho='trecho inexistente',/trecho não localizado/],
  [x=>x.parecer.estado='pendente',/parecer pendente/]
 ]){const q=structuredClone(p);mudar(q.registro.jornadas[0]);assert.throws(()=>validarOperacaoBases(q,dir),mensagem);}
}));
test('sessões precisam de identidade, contexto e separação efetiva declarada',()=>exemploSchema((p,dir)=>{
 for(const [mudar,mensagem] of [
  [x=>x.sessoes.retomada.id=x.sessoes.inicial.id,/sessão reutilizada/],
  [x=>x.sessoes.retomada=null,/sessões pendentes/],
  [x=>x.sessoes.retomada.historicoRecebido=true,/histórico de geração/],
  [x=>x.sessoes.retomada.contexto=null,/referência ausente/]
 ]){const q=structuredClone(p);mudar(q.registro.jornadas[0]);assert.throws(()=>validarOperacaoBases(q,dir),mensagem);}
 const q=structuredClone(p);q.registro.jornadas[1].sessoes.inicial.id=q.registro.jornadas[0].sessoes.inicial.id;assert.throws(()=>validarOperacaoBases(q,dir),/sessão reutilizada/);
}));
test('evidência ausente, adulterada ou fora da rodada não aprova',()=>exemploSchema((p,dir)=>{
 const q=structuredClone(p);q.registro.jornadas[0].criterios[0].evidencias[0].caminho='../homologacao-refino/registro.json';assert.throws(()=>validarOperacaoBases(q,dir),/fora da jornada/);
 const path=join(dir,p.registro.evidencias[0].caminho),original=readFileSync(path);writeFileSync(path,'adulteração');assert.throws(()=>validarOperacaoBases(p,dir),/evidência adulterada/);writeFileSync(path,original);
 unlinkSync(path);assert.throws(()=>validarOperacaoBases(p,dir),/evidência ausente/);
}));
test('produto exige versões íntegras, memórias e publicação não autorizada',()=>exemploSchema((p,dir)=>{
 for(const [mudar,mensagem] of [
  [x=>x.produtos.pop(),/versões do produto/],
  [x=>x.produtos[0].sha256='0'.repeat(64),/versão de produto divergente/],
  [x=>x.produtos[0].arquivos.shift(),/produto obrigatório ausente/],
  [x=>x.publicacao='realizada',/publicação sem autorização/],
  [x=>x.distribuicaoSha256='0'.repeat(64),/distribuição divergente/]
 ]){const q=structuredClone(p);mudar(q.registro.jornadas[0]);assert.throws(()=>validarOperacaoBases(q,dir),mensagem);}
}));
test('inventários de jornadas e resultados não aceitam omissões',()=>exemploSchema((p,dir)=>{
 const q=structuredClone(p);q.registro.jornadas.pop();assert.throws(()=>validarOperacaoBases(q,dir),/jornadas divergentes/);
 writeFileSync(join(dir,'resultados/SIS/omitida.txt'),'evidência omitida');assert.throws(()=>validarOperacaoBases(p,dir),/inventário de resultados/);
}));
test('alteração posterior de entrada ou da distribuição invalida congelamento',()=>{
 for(const campo of ['entradas','distribuicao']){
  const p=pacote(),lista=campo==='entradas'?p.congelamento.entradas:p.congelamento.distribuicao.arquivos;
  lista[0].sha256='0'.repeat(64);assert.throws(()=>validarCongelamentoBases(p,base),/entrada alterada|distribuição alterada/);
 }
 const p=pacote();p.registro.congelamentoSha256='0'.repeat(64);assert.throws(()=>validarCongelamentoBases(p,base),/congelamento divergente/);
});
