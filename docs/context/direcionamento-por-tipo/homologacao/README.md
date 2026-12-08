# Homologação por tipo — DT07-R01

**Estado:** preparação concluída; nenhuma sessão desta rodada foi executada. Autorização para delegar solicitada ao usuário; alternativa de condução manual. Consulte `preparacao.md` para o parecer e os gates.

## Pacote revisável

- `contrato.md`: registros, fronteiras e condições de conclusão.
- `cenarios.json` e `entradas/`: quatro clientes sintéticos e pedidos naturais, pela entrada pública designada.
- `criterios.json`: rubrica do avaliador; não fornecer aos executores.
- `decisoes-humanas.json`: respostas previstas a dúvidas; não antecipar.
- `historicos/`: material sintético de promoção, entregue somente no passo correspondente.
- `roteiro.md`: execução, isolamento de contexto, auditoria, retomada e preservação de tentativas.
- `congelamento.json`: hashes das entradas e distribuições; `registro.json`: progresso e resultados efetivos.

São quatro adoções de referência e oito jornadas candidatas. Cada jornada candidata inclui uma auditoria e uma retomada em sessões novas. Extensões e comandos explícitos ficam na primeira jornada de cada caso. Nenhuma sessão de desenvolvimento do kit conta como participante independente.

## Verificação

```bash
node --test tests/meta-harness/12-direcionamento-homologacao.test.mjs
MH_TIPOS_EXIGIR_OPERACIONAL=1 node --test tests/meta-harness/12-direcionamento-homologacao.test.mjs
```

O primeiro comando permite pendência íntegra. O segundo deve reprovar enquanto faltarem sessões, revisões ou comparação. Essa diferença é intencional e não pode ser contornada marcando resultados ainda não observados.

A fase 7 do plano exige autorização aplicável antes de delegar. Após autorização, as sessões recebem os pacotes definidos em `roteiro.md`, com diretórios separados e ferramentas compartilhadas identificadas como limite de isolamento. Também é possível conduzir as sessões manualmente, preservando os mesmos registros.
