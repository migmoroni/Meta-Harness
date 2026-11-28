# Fase 2 — Separar matriz e material copiável

**Dependência:** fase 1 aprovada pelo gate. **Escopo:** arquivos neutros atuais, `template-base/`, manifesto e verificadores de caminhos.

## Especificação

Preservar o resultado útil do refino anterior como **versão inicial a reparar** e liberar `mh-kit/` para a reconstrução explicativa. A cópia não pode levar links ou imports para os arquivos exclusivos do guia. Scripts instaláveis têm uma implementação só; verificadores do próprio kit permanecem em `mh-kit/guardrails/`. Passar no teste de isolamento desta fase não significa que a base já ensina a IA a operar.

## Contrato/Schema

Para cada entrada instalável do manifesto: origem atual, destino em `template-base/`, transformação permitida, par explicativo futuro e fase de reparo. O layout instalável inclui `core/`, `protocols/`, `templates/`, os `guardrails/` úteis ao cliente e diretórios reservados para os dois perfis em `tipos/` e mecanismos opcionais em `capacidades/`. `bootstrap/`, checklists, presets e validadores da matriz permanecem fora da cópia padrão. A ausência de uma peça opcional não invalida o cliente; um arquivo instalado não pode depender de uma peça não instalada.

**Validação antes da implementação:** fechar e testar o mapa de caminhos da fase 1; qualquer script movido precisa ter entrada e saída definidas antes da movimentação.

## Teste

Criar primeiro `mh-kit/tests/02-isolamento.test.mjs`. O caso negativo copia um molde que referencia `mh-kit/` ou `docs/` e deve falhar. Outros negativos: par ausente no manifesto, link local quebrado e duas implementações instaláveis divergentes do mesmo script. O caso positivo copia somente `template-base/` para diretório temporário sem a matriz, verifica os caminhos internos e executa o auditor de higiene em uma instância mínima.

## Implementação mínima

Copiar os moldes neutros atuais para `template-base/` como ponto de partida rastreável; adaptar apenas caminhos que precisem mudar para o isolamento. **Mover**, sem deixar outra implementação no guia, os scripts instaláveis já usados nesta fase, como o auditor de higiene. O auditor opcional de fronteiras permanece em sua especificação atual até ser extraído na fase 9. Direcionar `verify-portability.mjs` para a base instanciável real e atualizar `verify-mh-kit.mjs` para distinguir arquivos do kit e da cópia. Registrar cada exceção à cópia literal e cada reparo pendente no inventário.

## Quality Gate

```bash
node --test mh-kit/tests/02-isolamento.test.mjs
node mh-kit/guardrails/verify-portability.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** todos retornam `0`; a cópia isolada roda sem acesso ao guia e os casos negativos falham como previsto. **Auditor:** comparar arquivos movidos com a versão neutra atual, conferir que nenhum arquivo do usuário foi sobrescrito e registrar que a suficiência operacional ainda será verificada nas fases 3 a 8. Atualizar `state.md` com o destino de cada grupo e próximo passo.
