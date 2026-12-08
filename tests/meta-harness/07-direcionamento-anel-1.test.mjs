import {lerReferencia,raizReferencia} from './referencia-direcionamento.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { raiz } from './inventario.mjs';
import { secoes } from './direcionamento.mjs';
import { hash, projetar } from './conservacao.mjs';
import { casosRaiz, lerCaso, validarCaso } from './casos-direcionamento.mjs';

const ler = lerReferencia;

test('estado: cinco seções com insumos próprios e tabela comum de bloqueios preservada', () => {
  for (const base of ['template-base', 'mh-kit']) {
    const blocos = ler(`${base}/templates/anel-1/state.tpl.md`).split(/(?=^## \d+\. )/m).slice(1);
    assert.equal(blocos.length, 6);
    for (const i of [0, 1, 2, 4, 5]) {
      assert(blocos[i].includes('### Desenvolvimento de sistemas'), `${base}: ${blocos[i].split('\n')[0]}`);
      assert(blocos[i].includes('### Produção editorial'), `${base}: ${blocos[i].split('\n')[0]}`);
    }
    assert(blocos[3].includes('Ação Necessária / Dono'));
  }
});

test('árbitro: seleção nas quatro seções de operação e inventário sem ativações fictícias', () => {
  for (const base of ['template-base', 'mh-kit']) {
    const t = ler(`${base}/templates/anel-1/arbiter-guide.tpl.md`);
    const blocos = t.split(/(?=^## \d+\. )/m).slice(1);
    assert.equal(blocos.length, 5);
    for (const b of blocos.slice(0, 4)) {
      assert(b.includes('### Desenvolvimento de sistemas'), `${base}: ${b.split('\n')[0]}`);
      assert(b.includes('### Produção editorial'), `${base}: ${b.split('\n')[0]}`);
    }
    assert(!t.includes('[x] Ativo'), 'exemplo ativado sem evidência');
  }
});

test('invariantes: cada campo de contexto tem variantes selecionáveis na própria seção', () => {
  for (const base of ['template-base', 'mh-kit']) {
    const t = ler(`${base}/templates/anel-1/invariants.tpl.md`);
    const blocos = t.split(/(?=^## \d+\. )/m).slice(1);
    assert.equal(blocos.length, 5);
    for (const b of blocos) {
      assert(b.includes('### Desenvolvimento de sistemas'), `${base}: ${b.split('\n')[0]} sem variante de sistemas`);
      assert(b.includes('### Produção editorial'), `${base}: ${b.split('\n')[0]} sem variante editorial`);
    }
    assert(secoes(t, 'fonte.md').every(s => s.texto.length));
  }
});

for (const id of ['sis', 'liv', 'art', 'blog']) test(`invariantes preenchidos e rastreados: ${id}`, () => validarCaso(lerCaso(id)));
test('seleção rejeita dois perfis, decisão inventada, comando inexistente e aprovação sem prova', () => {
  const c = lerCaso('blog');
  const dois = structuredClone(c); dois.perfis.push('desenvolvimento-sistemas'); assert.throws(() => validarCaso(dois), /perfil ambígua/);
  const errada = structuredClone(c); errada.selecao[0].orientacao = 'Consulte requisitos, árvore, manifestos e decisões locais.'; assert.throws(() => validarCaso(errada), /própria variante/);
  const inventado = structuredClone(c); inventado.selecao[0].fatos[0].valor = 'decisão inventada'; assert.throws(() => validarCaso(inventado), /valor inventado/);
  const comando = structuredClone(c); comando.runner = ['scripts/ausente.mjs']; assert.throws(() => validarCaso(comando), /comando inexistente/);
  const aprovado = structuredClone(c); aprovado.revisaoOperacional.estado = 'aprovado'; assert.throws(() => validarCaso(aprovado), /aprovação sem prova/);
});
test('ficção autorizada é válida; afirmação factual sem a fonte exigida reprova', () => {
  validarCaso(lerCaso('liv')); const c = lerCaso('art'); c.afirmacoes[0].fonte = null;
  assert.throws(() => validarCaso(c), /fonte exigida ausente/);
});
test('árbitro rejeita marco aprovado com critério pendente', () => {
  const c = lerCaso('art'); c.arbitro.estado = 'aprovado';
  assert.throws(() => validarCaso(c), /aceite com pendência/);
});
test('runners escolhidos executam prova real; contagem editorial não aprova conteúdo', () => {
  for (const id of ['sis', 'blog']) {
    const c = lerCaso(id); const dir = mkdtempSync(join(tmpdir(), 'mh-tipo-'));
    try {
      cpSync(join(casosRaiz, id), dir, { recursive: true });
      const r = spawnSync(process.execPath, c.runner, { cwd: dir, encoding: 'utf8' });
      assert.ifError(r.error); assert.equal(r.status, 0, r.stdout + r.stderr);
      assert.equal(c.revisaoOperacional.estado, 'pendente');
      if (id === 'blog') {
        writeFileSync(join(dir, 'texto/post.md'), 'palavra '.repeat(61));
        const falha = spawnSync(process.execPath, c.runner, { cwd: dir, encoding: 'utf8' });
        assert.ifError(falha.error); assert.notEqual(falha.status, 0); assert.match(falha.stderr, /extensão: 61\/60/);
      }
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }
});

test('conservação incremental preserva a base e rejeita uma base adulterada', () => {
  const p = { recorte: [0, 3], edicoes: [], incrementos: [{ ajuste: 'DT02', antesSha256: hash('abc'), depoisSha256: hash('axc'), recorte: [0, 3], edicoes: [{ inicio: 1, fim: 2, texto: 'x', antesSha256: hash('b'), ajuste: 'DT02' }] }] };
  assert.equal(projetar('abc', p), 'axc');
  p.incrementos[0].antesSha256 = hash('outra base');
  assert.throws(() => projetar('abc', p), /base incremental/);
});
