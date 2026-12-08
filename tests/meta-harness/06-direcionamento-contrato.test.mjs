import {arquivosReferencia} from './referencia-direcionamento.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { raiz, git, lerMapa, validarMapa } from './inventario.mjs';
import { hash } from './conservacao.mjs';
import { partida, lerJSON, arquivosDistribuicao, arquivosManifesto, secoes, validarCobertura, validarManifesto, validarHistorico, validarRegistroAtual } from './direcionamento.mjs';

test('cobertura inclui cada arquivo e seção, com orientação pendente explícita', () => {
  validarCobertura(lerJSON('cobertura.json'));
});
test('cobertura rejeita omissões, duplicações, seção inexistente e arquivo novo sem classificação', () => {
  const c = lerJSON('cobertura.json');
  const semArquivo = structuredClone(c); semArquivo.arquivos.pop();
  assert.throws(() => validarCobertura(semArquivo), /inventário/);
  const duplicado = structuredClone(c); duplicado.arquivos.push(duplicado.arquivos[0]);
  assert.throws(() => validarCobertura(duplicado), /inventário/);
  const semSecao = structuredClone(c); semSecao.arquivos[0].secoes.pop();
  assert.throws(() => validarCobertura(semSecao), /seções/);
  const inexistente = structuredClone(c); inexistente.arquivos[0].secoes[0].titulo = 'seção inventada';
  assert.throws(() => validarCobertura(inexistente), /seções/);
  assert.throws(() => validarCobertura(c, { arquivos: [...arquivosReferencia(), 'template-base/extra.md'] }), /inventário/);
});
test('rejeita equivalência sem motivo e aprovação sem prova; revisão genérica continua reprovada', () => {
  const c = lerJSON('cobertura.json');
  const semMotivo = structuredClone(c); semMotivo.arquivos[0].secoes[0].classe = 'comum'; semMotivo.arquivos[0].secoes[0].justificativa = '';
  assert.throws(() => validarCobertura(semMotivo), /justificativa/);
  const semProva = structuredClone(c); semProva.arquivos[0].secoes[0].revisao = { estado: 'aprovado' };
  assert.throws(() => validarCobertura(semProva), /revisão|prova/);
  assert.equal(lerJSON('amostras.json').revisaoInsuficiente.estado, 'reprovado');
});
test('mapas v1 histórico e v2 com rodada própria mantêm contratos distintos', () => {
  validarMapa(JSON.parse(git('show', `${partida}:docs/context/mapa-refino.json`)));
  const m = lerMapa(); assert.equal(m.versao, 2); validarMapa(m);
  const semRodadas = structuredClone(m); delete semRodadas.rodadas;
  assert.throws(() => validarMapa(semRodadas), /rodadas/);
  const desconhecida = structuredClone(m); desconhecida.ajustes.at(-1).rodada = 'inexistente';
  assert.throws(() => validarMapa(desconhecida), /rodada/);
  const fase = structuredClone(m); fase.ajustes.at(-1).fase = '8.1';
  assert.throws(() => validarMapa(fase), /fase/);
  const antiga = structuredClone(m); antiga.rodadas[0].estado = 'concluida'; antiga.rodadas[0].faseConcluida = 5;
  assert.throws(() => validarMapa(antiga), /conclusão/);
});
test('manifesto histórico corresponde ao commit congelado e rejeita hash ou lista adulterados', () => {
  const h = JSON.parse(readFileSync(join(raiz, 'docs/context/homologacao-refino/arvore.json'), 'utf8'));
  validarHistorico(h);
  const errado = structuredClone(h); errado.arquivos[0].sha256 = '0'.repeat(64);
  assert.throws(() => validarHistorico(errado), /histórico/);
  const omitido = structuredClone(h); omitido.arquivos.pop();
  assert.throws(() => validarHistorico(omitido), /histórico/);
});
test('manifesto corrente detecta alteração sem aproveitar aprovação histórica', () => {
  const m = lerJSON('manifesto-atual.json'); validarManifesto(m);
  assert.throws(() => validarManifesto(m, { ler: p => p === 'AGENTS.md' ? Buffer.from('delta legítimo ainda não registrado') : readFileSync(join(raiz, p)) }), /árvore corrente/);
  assert.throws(() => validarManifesto(m, { arquivos: [...arquivosManifesto(), 'template-base/extra.md'] }), /manifesto corrente/);
});
test('registro pendente não se apresenta como homologação completa', () => {
  const a = lerJSON('amostras.json');
  validarRegistroAtual(a.registroPendente);
  assert.throws(() => validarRegistroAtual(a.conclusaoInvalida), /conclusão/);
  validarRegistroAtual(lerJSON('registro.json'));
});
test('seções incluem tabelas e exemplos, sem transformar títulos de código em novas seções', () => {
  const t = '# A\n\n```md\n## Exemplo\n```\n\n## B\n\n| campo | valor |\n';
  const s = secoes(t, 'teste.md');
  assert.deepEqual(s.map(x => x.titulo), ['A', 'B']);
  assert.equal(s[0].sha256, hash('# A\n\n```md\n## Exemplo\n```\n\n'));
});
