# SKILL: Contrato de normalização
## 1. Metadados e Acionamento
SKILL-TAREFA; desenvolvimento-sistemas; ler ao trabalhar em src/titulos.mjs. Recorrência sintética em entrada-anel-3.md. EXECUÇÃO N2–N4. Ler invariantes, estado, perfil, topologia e regras pertinentes.
## 2. Quatro Regras Invioláveis
Preservar contrato normalizar e cabeçalhos da documentação; limite em src/titulos.mjs; rejeitar entrada não string com TypeError; contrato/critérios não são afrouxados.
## 3. Procedimento — Cinco Passos
1. Pré-voo: localizar src/titulos.mjs, tests/titulos.test.mjs, briefing e versão; conflito exige decisão.
2. Contrato: fixar string, trim externo, preservação de caixa e TypeError.
3. Prova: teste com espaços preserva caixa e entrada número é rejeitada.
4. Produção: alterar só unidade autorizada; preservar fronteiras e consumidores.
5. Aceite: node --test tests/titulos.test.mjs na raiz, registrar saída/cobertura. Atualizar estado.
## 4. Padrão Canônico de Referência
Consultar src/titulos.mjs e tests/titulos.test.mjs. Comportamento de normalizar é documentado em docs/uso.md; não adotar uma biblioteca pelo exemplo.
Trecho de referência dos arquivos do ensaio, formatado sem alterar o contrato; não cria arquitetura ou dependência:

```js
// src/titulos.mjs
export function normalizar(titulo) {
  if (typeof titulo !== 'string') {
    throw new TypeError('titulo deve ser string');
  }
  return titulo.trim();
}
// tests/titulos.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizar } from '../src/titulos.mjs';
test('contrato', () => {
  assert.equal(normalizar('  Olá  '), 'Olá');
  assert.throws(() => normalizar(null), TypeError);
});
```

## 5. Armadilhas e Stop & Ask
Dependência/escopo novo ou regra incerta exige decisão. Duas falhas no mesmo erro/critério: diagnóstico e handoff de até cinco linhas para sessão limpa.
## 6. Checklist de Saída
Escopo/regras preservados; prova válida/inválida; resultado real e cobertura; revisão/pendências explícitas; estado atualizado; medir ≤ 1.200.
