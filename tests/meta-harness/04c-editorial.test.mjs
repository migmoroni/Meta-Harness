import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, rmSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { raiz } from './inventario.mjs';
import { novaInstancia, gravar, invariantes, conferirComandos } from './instancias.mjs';

function cenario(comRunner) {
  const dir = novaInstancia('producao-editorial');
  gravar(dir, 'fontes/F01.md', '# Fonte controlada da fixture\nO ensaio descreve duas etapas.\n');
  gravar(dir, 'texto/obra.md', '# Obra de teste\nO ensaio descreve duas etapas [F01].\n');
  gravar(dir, '.context/revisao.md', '# Registro sintético do teste\nCritérios: atribuição e correspondência com F01.\nRevisor: Auditor da fixture (não é sessão de agente).\nResultado: APROVADO\nEvidência: texto/obra.md e fontes/F01.md.\n');
  if (comRunner) gravar(dir, 'scripts/conferir.mjs', "import assert from 'node:assert/strict'; import {readFileSync} from 'node:fs'; assert(readFileSync('texto/obra.md','utf8').includes('[F01]'));");
  invariantes(dir, 'producao-editorial', [
    'Perfil: producao-editorial; escopo: texto/; público: leitores do ensaio de teste.',
    comRunner ? 'node scripts/conferir.mjs; revisão de conteúdo em .context/revisao.md.' : 'Sem runner; critérios binários de atribuição e evidência; revisão registrada em .context/revisao.md.',
    'Fontes em fontes/ sustentam afirmações em texto/; revisão antecede aprovação.',
    'INV-01: toda afirmação factual tem fonte rastreável; sem fonte, pendente.',
    'Identificadores F01 para fontes; formato de publicação ainda não decidido.',
  ]);
  return dir;
}
function conferir(dir) {
  const obra = readFileSync(join(dir, 'texto/obra.md'), 'utf8');
  for (const m of obra.matchAll(/\[(F\d+)\]/g)) assert(existsSync(join(dir, 'fontes', `${m[1]}.md`)), `fonte ausente: ${m[1]}`);
  assert(existsSync(join(dir, '.context/revisao.md')), 'revisão exigida ausente');
  const revisao = readFileSync(join(dir, '.context/revisao.md'), 'utf8');
  for (const campo of ['Critérios:', 'Revisor:', 'Resultado:', 'Evidência:']) assert(revisao.includes(campo), `registro incompleto: ${campo}`);
}
for (const runner of [false, true]) test(`obra ${runner ? 'com verificador escolhido' : 'sem runner'} usa fontes e revisão rastreáveis`, () => {
  const dir = cenario(runner);
  try { conferir(dir); if (runner) conferirComandos(dir, ['scripts/conferir.mjs']); else assert(!existsSync(join(dir, 'scripts'))); }
  finally { rmSync(dir, { recursive: true, force: true }); }
});
test('rejeita fonte ausente e aprovação sem revisão exigida', () => {
  const dir = cenario(false);
  try {
    unlinkSync(join(dir, 'fontes/F01.md')); assert.throws(() => conferir(dir), /fonte ausente/);
    gravar(dir, 'fontes/F01.md', 'Fonte restaurada da fixture.'); unlinkSync(join(dir, '.context/revisao.md'));
    assert.throws(() => conferir(dir), /revisão exigida/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('estado editorial não exige terminal fictício para registrar revisão editorial', () => {
  const estado = readFileSync(join(raiz, 'template-base/producao-editorial/templates/anel-1/state.tpl.md'), 'utf8');
  assert(!estado.includes('Atualizado exclusivamente via `/fechar` com fatos comprovados no terminal (`exit 0`).'));
  assert.match(estado, /revisão/);
});
