// Utilitários exclusivos dos cenários de teste; não são instalador do produto.
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { raiz } from './inventario.mjs';

export function gravar(dir, p, texto) { mkdirSync(dirname(join(dir, p)), { recursive: true }); writeFileSync(join(dir, p), texto); }
export function preencherMolde(arquivo, titulo, secoes, tipo) {
  const t = readFileSync(join(raiz, `template-base/${tipo}/templates/anel-1`, arquivo), 'utf8');
  const partes = t.split(/(?=^## \d+\. )/m);
  assert.equal(partes.length - 1, secoes.length, 'contrato de seções do molde mudou');
  return `# ${titulo}\n\n` + partes.slice(1).map((parte, i) => `${parte.split('\n')[0]}\n\n${secoes[i]}\n\n`).join('');
}
export function novaInstancia(tipo) {
  const perfil = readFileSync(join(raiz, `template-base/${tipo}/perfil.md`), 'utf8');
  const dir = mkdtempSync(join(tmpdir(), 'mh-instancia-'));
  gravar(dir, 'CENARIO.txt', 'Fixture controlada de integridade. Não é prova de comportamento de agente.\n');
  mkdirSync(join(dir, '.context/protocols'), { recursive: true });
  cpSync(join(raiz, `template-base/${tipo}/core/AGENTS.md`), join(dir, 'AGENTS.md'));
  for (const p of ['01-descobrir.md', '03-diagnosticar.md', '04-executar.md', '07-fechar-e-podar.md', '09-recusa-e-parada.md']) cpSync(join(raiz, `template-base/${tipo}/protocols`, p), join(dir, '.context/protocols', p));
  gravar(dir, `.context/guides/${tipo}.md`, perfil);
  return dir;
}
export function invariantes(dir, tipo, secoes) {
  gravar(dir, '.context/invariants.md', preencherMolde('invariants.tpl.md', 'Invariantes — cenário controlado', secoes, tipo));
  const estado = ['Anel 1 (MVH); cenário controlado, sem sessão de agente.', 'Sem entrega operacional homologada.', 'Executar a próxima verificação declarada.', 'Calibração em sessão limpa pendente.', `Perfil: ${tipo}.`, 'Não inferir validação sem registro.'];
  gravar(dir, '.context/state.md', preencherMolde('state.tpl.md', 'Estado — cenário controlado', estado, tipo));
}
export function conferirComandos(dir, comandos) {
  const inv = readFileSync(join(dir, '.context/invariants.md'), 'utf8');
  for (const p of comandos) {
    assert(existsSync(join(dir, p)), `comando inexistente: ${p}`);
    assert(inv.includes(p), `comando não declarado: ${p}`);
    const r = spawnSync(process.execPath, [join(dir, p)], { cwd: dir, encoding: 'utf8' });
    assert.ifError(r.error); assert.equal(r.status, 0, r.stdout + r.stderr);
  }
}
export function conferirEscopos(dir, escopos, decisoes = []) {
  const inv = readFileSync(join(dir, '.context/invariants.md'), 'utf8');
  for (const p of escopos) { assert(existsSync(join(dir, p)), `escopo ausente: ${p}`); assert(inv.includes(p), `escopo não declarado: ${p}`); }
  for (const id of decisoes) assert(inv.includes(id), `política sem decisão local: ${id}`);
}
