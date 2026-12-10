import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,mkdtempSync,cpSync,rmSync,unlinkSync,writeFileSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {raiz} from './inventario.mjs';
import {tiposBases} from './bases.mjs';
import {copiarBase} from './instancias-bases.mjs';

const roteiro='bootstrap/00-triagem-e-posicionamento.md';
const guia=`mh-kit/${roteiro}`;
const modelo='mh-kit/bootstrap/dossie-adocao.tpl.md';
const ler=p=>readFileSync(join(raiz,p),'utf8');

test('entradas e ativação encaminham a triagem com links existentes',()=>{
 for(const p of ['README.md','mh-kit/README.md','template-base/README.md','mh-kit/checklists/kit-homologation.md','mh-kit/bootstrap/01-ativar-anel-1.md']){
  const links=[...ler(p).matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)].map(m=>m[1]);
  assert(links.some(link=>resolve(raiz,dirname(p),link)===join(raiz,guia)),`entrada sem Fase 0: ${p}`);
 }
 for(const [,link] of ler(guia).matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g))assert(existsSync(resolve(raiz,dirname(guia),link)),`rota ausente: ${link}`);
 assert(ler(guia).includes('01-ativar-anel-1.md'),'handoff sem ativação');
 assert(ler('mh-kit/bootstrap/01-ativar-anel-1.md').includes('organização realizada'),'bootstrap não recebe a execução da Fase 0');
 for(const p of [guia,'mh-kit/bootstrap/01-ativar-anel-1.md'])assert([...ler(p).matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)].some(([,link])=>resolve(raiz,dirname(p),link)===join(raiz,modelo)),`adoção sem modelo comum: ${p}`);
});

test('roteiro único preserva procedimento, saída e critérios dos dois tipos',()=>{
 const texto=ler(guia);
 assert(!texto.includes('Trabalhe em **somente leitura**')&&!texto.includes('esta fase não realiza movimentações'),'Fase 0 limitada à leitura');
 assert(!/(?:mh-kit|template-base|docs\/(?:plan|context))\//.test(texto),'triagem depende de fonte operacional externa');
 for(const secao of ['## 1. Triagem do acervo','## 2. Avaliação de aproveitamento','## 3. Organização','## 4. Posicionamento','## 5. Dossiê e checkpoint','## 6. Conferência e encaminhamento'])assert(texto.includes(secao),`procedimento ausente: ${secao}`);
 for(const estado of ['Integral','Parcial','Dependente de validação','Histórico','Conflitante','não examinado'])assert(texto.includes(estado),`qualificação omitida: ${estado}`);
 for(const regra of ['pedido de adoção','sem pedir nova autorização por arquivo','Se o pedido limitar','a cada lote','conteúdo autoral'])assert(texto.includes(regra),`escopo, persistência ou fronteira ausente: ${regra}`);
 const organizacao=texto.split('## 3. Organização\n')[1]?.split('## 4. Posicionamento\n')[0];
 for(const regra of ['Execute','origem','destino','referências','verificação','pendente'])assert(organizacao?.includes(regra),`execução documental incompleta: ${regra}`);
 for(const regra of ['IDs','autoria','histórico','conflito material','limites de acesso'])assert(texto.includes(regra),`preservação ou fronteira ausente: ${regra}`);
 assert(texto.includes('nenhum conteúdo')&&texto.includes('apto com pendências'),'inaptidão ou pendência não representável');
 const sistemas=texto.split('### Desenvolvimento de sistemas\n')[1]?.split('### Produção editorial\n')[0];
 const editorial=texto.split('### Produção editorial\n')[1]?.split('## 3. Organização\n')[0];
 assert(sistemas&&editorial,'orientação por tipo ausente');
 for(const campo of ['contratos','implementação/configuração','comando existente','comando planejado','Prova histórica'])assert(sistemas.includes(campo),`critério de sistemas ausente: ${campo}`);
 for(const campo of ['pauta','passagens efetivamente consultadas','ficção','voz','continuidade','parecer','versão','sem runner','não exige fonte factual'])assert(editorial.includes(campo),`critério editorial ausente: ${campo}`);
 assert(!/\bExecute (?:node|npm|pnpm|cargo)\b/.test(editorial),'runner imposto ao editorial');
 assert(texto.includes('autorização de publicação'),'fronteira de publicação ausente');
});

test('modelo comum liga informações rastreáveis aos campos e permite retomada sem promover propostas',()=>{
 const texto=ler(modelo);
 assert(!/(?:mh-kit|template-base|docs\/(?:plan|context))\//.test(texto),'modelo depende de fonte externa de manutenção');
 assert.deepEqual([...texto.matchAll(/^## \d+\. (.+)$/gm)].map(m=>m[1]),['Escopo e cobertura','Conhecimento qualificado','Posicionamento atual','Organização realizada','Mapa de preenchimento e prontidão','Progresso e pendências']);
 const registro=texto.split('### C-<NNN>\n')[1]?.split('## 3.')[0];
 for(const campo of ['Informação','Natureza','Autoridade e aprovação','Escopo e vigência','Origem e versão','Evidência e ressalvas','Situação','Relações','Uso previsto'])assert(registro?.includes(`**${campo}:**`),`registro sem campo: ${campo}`);
 for(const papel of ['governança','produto','fonte de apoio','evidência'])assert(texto.includes(papel),`papel de material ausente: ${papel}`);
 const mapa=texto.split('## 5. Mapa de preenchimento e prontidão\n')[1]?.split('## 6.')[0];
 for(const campo of ['Campo / necessidade','Destino previsto','IDs','Prontidão','Disponível','Não aplicável','Pendente','invariants.md','state.md','arbiter-guide.md'])assert(mapa?.includes(campo),`mapa incompleto: ${campo}`);
 assert(texto.includes('Qualificar uma proposta não a aprova'),'qualificação confundida com aprovação');
 for(const regra of ['último lote verificado','próxima ação','mudanças nas fontes','consumo pelo bootstrap','memória corrente'])assert(texto.toLocaleLowerCase('pt-BR').includes(regra),`retomada ou encerramento ausente: ${regra}`);
 for(const tipo of ['Desenvolvimento de sistemas','Produção editorial'])assert(texto.includes(tipo),`orientação de tipo ausente: ${tipo}`);
 const bootstrap=ler('mh-kit/bootstrap/01-ativar-anel-1.md');
 for(const regra of ['IDs','mapa de preenchimento','dossiê'])assert(bootstrap.includes(regra),`bootstrap não consome o modelo: ${regra}`);
});

test('Fase 0 é material de adoção e não é instalada na rotina da instância',()=>{
 assert(!existsSync(join(raiz,'mh-kit/bootstrap/fase-0')),'roteiros paralelos mantidos');
 for(const tipo of tiposBases){
  assert(!existsSync(join(raiz,'template-base',tipo,'bootstrap')),'bootstrap pertence à matriz');
  const dir=copiarBase(tipo,{completa:true});
  try{
   for(const p of [roteiro,'bootstrap/dossie-adocao.tpl.md'])assert(!existsSync(join(dir,p))&&!existsSync(join(dir,'.context',p)));
   assert(!readFileSync(join(dir,'AGENTS.md'),'utf8').includes('00-triagem-e-posicionamento'),'rotina depende do bootstrap');
   assert(existsSync(join(dir,'.context/state.md')));
  }finally{rmSync(dir,{recursive:true,force:true});}
 }
});

test('gate real rejeita roteiro ou modelo ausente, vazio ou dependente de outra fonte',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mh-fase-0-'));
 try{
  for(const p of ['mh-kit','template-base'])cpSync(join(raiz,p),join(dir,p),{recursive:true});
  const run=()=>{const r=spawnSync(process.execPath,['guardrails/verify-mh-kit.mjs','--strict'],{cwd:join(dir,'mh-kit'),encoding:'utf8'});assert.ifError(r.error);return r;};
  const ok=run();assert.equal(ok.status,0,ok.stdout+ok.stderr);
  for(const fonte of [guia,modelo]){
   const p=join(dir,fonte),antes=readFileSync(p);unlinkSync(p);
   assert.equal(run().status,1,`omissão ignorada: ${fonte}`);
   writeFileSync(p,'\n');assert.equal(run().status,1,`arquivo vazio ignorado: ${fonte}`);
   writeFileSync(p,antes+'\nLeia template-base/README.md.\n');
   assert.equal(run().status,1,`dependência ignorada: ${fonte}`);
   writeFileSync(p,antes);
  }
 }finally{rmSync(dir,{recursive:true,force:true});}
});
