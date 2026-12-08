import {lerReferencia,raizReferencia} from './referencia-direcionamento.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { raiz, git } from './inventario.mjs';
import { partida } from './direcionamento.mjs';
import { novaInstancia } from './instancias.mjs';

const ler = lerReferencia;
const tokens = t => Math.ceil(t.length / 4);
const rotas = {
  descobrir:'01-descobrir.md', premortem:'02-premortem.md', diagnosticar:'03-diagnosticar.md', executar:'04-executar.md', auditar:'05-auditar.md',
  'erro-regra':'06-erro-regra.md', fechar:'07-fechar-e-podar.md', podar:'07-fechar-e-podar.md', extrair:'08-pensamento-profundo.md', sintetizar:'08-pensamento-profundo.md', dialetica:'08-pensamento-profundo.md'
};

test('núcleo, perfis e cartões respeitam os orçamentos das fontes', () => {
  assert(tokens(ler('template-base/core/AGENTS.md')) <= 2200, 'núcleo acima de 2200');
  for (const dir of ['tipos','protocols']) for (const f of readdirSync(join(raizReferencia,'template-base',dir))) assert(tokens(ler(`template-base/${dir}/${f}`)) <= 1200, `${dir}/${f} acima de 1200`);
});
test('núcleo mantém onze rotas e os nove cartões; fallback tem procedimento no próprio núcleo', () => {
  const t = ler('template-base/core/AGENTS.md');
  for (const [cmd,cartao] of Object.entries(rotas)) {
    const linha = t.split('\n').find(l => l.startsWith(`| \`/${cmd}`));
    assert(linha?.includes(cartao), `rota inválida: /${cmd}`);
    assert(linha.split('|').filter(Boolean).at(-1).trim().length > 20, `fallback sem procedimento: /${cmd}`);
    assert(ler(`template-base/protocols/${cartao}`).length);
  }
  assert(t.includes('09-recusa-e-parada.md'));
  for (const lei of ['Imutabilidade Assimétrica','Hierarquia das Barreiras','Stop & Ask','2-Strike Reset','Builder vs. Auditor']) assert(t.includes(lei));
});
test('perfil de sistemas tem apresentação ampla e preserva exatamente os procedimentos', () => {
  const p='template-base/tipos/desenvolvimento-sistemas.md'; const antigo=git('show',`${partida}:${p}`);
  assert.equal(ler(p).split('\n')[0],'# Perfil — Desenvolvimento de sistemas');
  assert.equal(ler(p).slice(ler(p).indexOf('\n')),antigo.slice(antigo.indexOf('\n')));
  const g='mh-kit/tipos/desenvolvimento-sistemas.md';const anterior=git('show',`${partida}:${g}`);
  assert.equal(ler(g).split('\n')[0],'# Guia — Desenvolvimento de sistemas');
  assert.equal(ler(g).slice(ler(g).indexOf('## Como o perfil se encaixa')),anterior.slice(anterior.indexOf('## Como o perfil se encaixa')));
});

function conferirInstancia(dir, tipo) {
  const nucleo=readFileSync(join(dir,'AGENTS.md'),'utf8');
  assert(!/(?:mh-kit|template-base|docs\/plan)\//.test(nucleo), 'dependência da matriz');
  assert(existsSync(join(dir,'.context/guides',`${tipo}.md`)), 'perfil inacessível');
  assert(nucleo.includes('Fallback'), 'fallback ausente');
  for (const p of ['01-descobrir.md','03-diagnosticar.md','04-executar.md','07-fechar-e-podar.md','09-recusa-e-parada.md']) assert(existsSync(join(dir,'.context/protocols',p)), 'essencial ausente');
}
test('cinco essenciais e perfil local presentes; referências quebradas e dependência reversa reprovam', () => {
  for (const tipo of ['desenvolvimento-sistemas','producao-editorial']) {
    const dir=novaInstancia(tipo);
    try {
      conferirInstancia(dir,tipo);
      const perfil=join(dir,'.context/guides',`${tipo}.md`);const antes=readFileSync(perfil);
      unlinkSync(perfil);assert.throws(()=>conferirInstancia(dir,tipo),/perfil inacessível/);writeFileSync(perfil,antes);
      const core=join(dir,'AGENTS.md');const t=readFileSync(core,'utf8');writeFileSync(core,t+'\nLeia mh-kit/core/guia-AGENTS.md.\n');
      assert.throws(()=>conferirInstancia(dir,tipo),/dependência da matriz/);writeFileSync(core,t);
      unlinkSync(join(dir,'.context/protocols/04-executar.md'));assert.throws(()=>conferirInstancia(dir,tipo),/essencial ausente/);
    } finally {rmSync(dir,{recursive:true,force:true});}
  }
});

import { validarRelatorio } from './casos-direcionamento.mjs';
test('relatório pendente é honesto; aprovação sem revisão, eixo ou evidência da versão reprova', () => {
  const fonte = '.context/invariants.md';
  const trecho = 'Tipo';
  const ler = p => { assert.equal(p, fonte); return 'Tipo: produção editorial. Versão v1.'; };
  const r = {tipo:'producao-editorial',versao:'v1',veredito:'REPROVADO',eixos:[1,2,3,4,5].map(id=>({id,estado:'PENDENTE',evidencias:[]})),revisao:{exigida:true,estado:'pendente',revisor:null,versao:null}};
  validarRelatorio(r, ler);
  r.veredito='APROVADO';assert.throws(()=>validarRelatorio(r,ler),/eixo sem aprovação/);
  r.eixos.forEach(e=>{e.estado='OK';e.evidencias=[{caminho:fonte,trecho}];});
  assert.throws(()=>validarRelatorio(r,ler),/revisão exigida ausente/);
  r.revisao={exigida:true,estado:'realizada',revisor:'controle sintético, não sessão de agente',versao:'v0'};
  assert.throws(()=>validarRelatorio(r,ler),/versão não revisada/);
  r.revisao.versao='v1';validarRelatorio(r,ler);
  const semEixo=structuredClone(r);semEixo.eixos.pop();assert.throws(()=>validarRelatorio(semEixo,ler),/cinco eixos/);
  r.eixos[0].evidencias[0].trecho='fonte inexistente';assert.throws(()=>validarRelatorio(r,ler),/trecho de evidência ausente/);
});
