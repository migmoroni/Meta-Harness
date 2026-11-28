import test from 'node:test';
import assert from 'node:assert/strict';
import { baseline, originais, acrescimos, git, lerMapa, validarMapa } from './inventario.mjs';

function exemplo() {
  const ajuste = { id: 'A1', trechoOrigem: 'CONFIG', problema: 'Política ativa sem seleção', evidencia: 'Configuração do original', mudancaMinima: 'Exigir seleção local', justificativa: 'Preservar motor; remover automatismo desnecessário', arquivos: ['mh-kit/guardrails/boundary-audit-spec.md'], fase: '4.1', casoValido: 'Política escolhida', casoInvalido: 'Política não escolhida', comando: 'node --test', revisao: 'Comparar original e configuração', estado: 'previsto' };
  const componente = (p, commit) => ({ id: p, origem: { commit, caminho: p }, atuais: [{ caminho: p, papel: 'guia' }], planejados: [{ caminho: p, papel: 'guia' }], faseMovimentacao: 2, tratamento: 'preservar', ajustes: [] });
  return { versao: 1, baseline, faseConcluida: 0, componentes: [...originais().map(p => componente(p, baseline)), ...acrescimos().map(p => componente(p, git('rev-parse', 'ffdb287').trim()))], ajustes: [ajuste] };
}

test('contrato aceita preservação e destinos futuros declarados', () => {
  const m = exemplo(); m.componentes[0].planejados[0].caminho = 'template-base/futuro.md'; validarMapa(m);
});
for (const [nome, alterar, mensagem] of [
  ['omissão', m => m.componentes.shift(), /cobertura/],
  ['ID duplicado', m => m.componentes.push(m.componentes[0]), /duplicado/],
  ['escape da raiz', m => m.componentes[0].planejados[0].caminho = '../escape.md', /caminho inválido/],
  ['alteração sem evidência', m => m.componentes[0].tratamento = 'refinar', /sem evidência/],
  ['remoção sem justificativa', m => { const c = m.componentes[0]; c.tratamento = 'remover'; c.ajustes = ['A1']; c.planejados[0].papel = 'historico'; }, /sem justificativa/],
  ['evidência vazia', m => m.ajustes[0].evidencia = '', /campo vazio/],
  ['origem repetida', m => m.componentes[1].origem = m.componentes[0].origem, /origem duplicado/],
]) test(`rejeita ${nome}`, () => { const m = exemplo(); alterar(m); assert.throws(() => validarMapa(m), mensagem); });

test('inventário real cobre a origem e reconcilia os acréscimos', () => validarMapa(lerMapa()));
