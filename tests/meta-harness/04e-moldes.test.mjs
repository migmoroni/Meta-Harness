import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { raiz } from './inventario.mjs';

test('moldes opcionais não instalam políticas arquiteturais não decididas', () => {
  const estagio = readFileSync(join(raiz, 'template-base/desenvolvimento-sistemas/templates/anel-3/stage-evolution.tpl.md'), 'utf8');
  assert(!estagio.includes('O projeto inicia no estágio fundacional com travas ativas contra dependências pesadas de runtime/infraestrutura'));
  const topologia = readFileSync(join(raiz, 'template-base/desenvolvimento-sistemas/templates/anel-2/directory-topology.tpl.md'), 'utf8');
  assert(!topologia.includes('Dependências circulares entre camadas ou módulos são estritamente proibidas:'));
  const editorial = readFileSync(join(raiz, 'template-base/producao-editorial/templates/anel-2/directory-topology.tpl.md'), 'utf8');
  assert(editorial.includes('sustentação') && editorial.includes('continuidade'));
  assert(estagio.includes('cliente') && topologia.includes('decidida no cliente'));
});
test('schemas dos exemplos JSON usam URLs válidas, sem marcação Markdown', () => {
  const doc = readFileSync(join(raiz, 'mh-kit/guardrails/verify-harness-presets.md'), 'utf8');
  let schemas = 0;
  for (const m of doc.matchAll(/```json\n([\s\S]*?)```/g)) {
    const dado = JSON.parse(m[1]);
    if (dado.$schema) { const url = new URL(dado.$schema); assert(['http:', 'https:'].includes(url.protocol)); schemas++; }
  }
  assert(schemas >= 4, 'exemplos originais não devem ser apagados');
});
