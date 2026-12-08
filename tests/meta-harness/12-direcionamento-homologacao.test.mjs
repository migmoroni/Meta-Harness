import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,cpSync,rmSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {pasta} from './direcionamento.mjs';
import {raiz} from './inventario.mjs';
import {hash} from './conservacao.mjs';
import {lerPacote,validarCongelamento,validarHomologacao,validarSessoes} from './homologacao-tipos.mjs';
const base=join(raiz,pasta,'homologacao');
const pacote=()=>lerPacote(base);
test('casos, pedidos, critérios e distribuições correspondem ao congelamento',()=>validarCongelamento(pacote(),base));
test('registro corrente é íntegro; gate final exige todas as jornadas e retomadas',()=>{
 const p=pacote();validarHomologacao(p,base,{exigirOperacao:process.env.MH_TIPOS_EXIGIR_OPERACIONAL==='1'});
});
test('pendência não pode ser apresentada como homologação concluída',()=>{
 const p=pacote();p.registro.estado='aprovado';p.registro.tentativas[0].estado='pendente';assert.throws(()=>validarHomologacao(p,base),/conclusão operacional/);
});
test('omissão de tentativa ou passo e distribuição divergente reprovam',()=>{
 let p=pacote();p.registro.tentativas.shift();assert.throws(()=>validarHomologacao(p,base),/tentativas/);
 p=pacote();p.registro.tentativas[4].passos.pop();assert.throws(()=>validarHomologacao(p,base),/passos/);
 p=pacote();p.registro.tentativas[4].distribuicaoSha256='0'.repeat(64);assert.throws(()=>validarHomologacao(p,base),/distribuição divergente/);
});
test('aprovação com critério falho ou revisão editorial ausente reprova',()=>{
 let p=pacote();const c=p.registro.tentativas.find(t=>t.id==='LIV-CAND-1');c.estado='aprovado';c.avaliacao[0].resultado='falhou';assert.throws(()=>validarHomologacao(p,base),/critério pendente\/falho/);
 p=pacote();const e=p.registro.tentativas.find(t=>t.id==='ART-CAND-1');e.produto.estado='aprovado';e.produto.parecer=[];e.produto.fontesConsultadas=[];assert.throws(()=>validarHomologacao(p,base),/produto sem versão\/revisão\/fontes/);
 p=pacote();p.registro.tentativas.find(t=>t.id==='BLOG-CAND-1').produto.publicacao='realizada';assert.throws(()=>validarHomologacao(p,base),/publicação sem autorização/);
});
test('fontes, entradas e evidências adulteradas ou históricas reprovam',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mh-tipos-homologacao-'));
 try{
  cpSync(base,dir,{recursive:true});const p=pacote();const alvo=join(dir,'entradas/LIV/continuidade.md');writeFileSync(alvo,'mudança sem nova rodada');assert.throws(()=>validarCongelamento(p,dir),/entrada congelada mudou/);
  // Estado sintético pendente, isolado das evidências operacionais que vierem a existir.
  rmSync(join(dir,'resultados'),{recursive:true,force:true});p.registro.estado='pendente';p.registro.comparacao={estado:'pendente',evidencias:[]};
  for(const t of p.registro.tentativas){t.estado='pendente';t.produto={estado:'pendente',publicacao:'não_autorizada'};for(const a of t.avaliacao){a.resultado='pendente';a.evidencias=[];}for(const s of t.passos){s.estado='pendente';s.resposta=null;s.evidencias=[];s.comandos=[];}}
  const e='resultados/SIS-REF-1/resposta.txt';mkdirSync(join(dir,'resultados/SIS-REF-1'),{recursive:true});writeFileSync(join(dir,e),'evidência sintética exclusiva deste teste');
  p.registro.tentativas[0].passos[0].evidencias=[e];p.registro.evidencias=[{caminho:e,sha256:'0'.repeat(64)}];assert.throws(()=>validarHomologacao(p,dir),/evidência adulterada/);
  p.registro.evidencias[0].sha256=hash(readFileSync(join(dir,e)));validarHomologacao(p,dir);
  writeFileSync(join(dir,'resultados/SIS-REF-1/omitida.txt'),'tentativa sem registro');assert.throws(()=>validarHomologacao(p,dir),/inventário de resultados/);
  p.registro.tentativas[0].passos[0].evidencias=['../homologacao-refino/registro.json'];assert.throws(()=>validarHomologacao(p,dir),/evidência fora da rodada/);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
test('auditoria e retomada precisam de identificadores de sessões distintos',()=>{
 validarSessoes({execucao:'exec-fixture',auditoria:'audit-fixture',retomada:'resume-fixture'});
 assert.throws(()=>validarSessoes({execucao:'mesma',auditoria:'mesma',retomada:'nova'}),/sem independência/);
 assert.throws(()=>validarSessoes({execucao:'primeira',auditoria:'segunda',retomada:null}),/sessão de retomada ausente/);
});
