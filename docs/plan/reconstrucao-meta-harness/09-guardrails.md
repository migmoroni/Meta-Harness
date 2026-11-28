# Fase 9 — Guardrails e alcance das verificações

**Dependência:** fase 8. **Escopo:** `mh-kit/guardrails/`, scripts instaláveis em `template-base/guardrails/` e testes de cobertura por tipo/capacidade.

## Especificação

Ensinar como derivar uma barreira mecânica de uma regra local, configurá-la, provar que detecta o caso errado e aceita o válido, integrá-la ao gate e mantê-la. Separar verificação da matriz de verificação do cliente. No perfil de sistemas, verificar componentes e fronteiras apenas com ferramentas e sintaxes realmente suportadas no projeto; no editorial, verificar integridade de fontes, referências, estrutura e revisão pelos meios disponíveis. Declarar limites do auditor de fronteiras, da estimativa de tokens e da calibração adversária.

## Contrato/Schema

- O auditor de fronteiras inicia sem política ativa. Cada regra tem ID, fonte local, caminhos reais, condição, exceções e caso inválido/válido. A cobertura por linguagem é declarada.
- O verificador de higiene distingue erro de integridade referencial, orçamento configurável e aviso; não mede qualidade semântica.
- `verify-mh-kit.mjs` valida estrutura, pares, scripts e autodiagnóstico; `verify-portability.mjs` usa moldes reais e cenários contrastantes. Nenhum afirma uso bem-sucedido por outro agente.
- Código instalável existe em `template-base/guardrails/` uma única vez. Guia e receitas em `mh-kit/guardrails/` referenciam esse código, sem cópia divergente embutida em Markdown.
- Qualquer receita de ferramenta herdada é apenas exemplo condicionado a pré-requisitos observados; o kit não sugere comando, compilador, banco ou plataforma de publicação por padrão.

**Validação antes da implementação:** revisar as sintaxes e categorias realmente cobertas pelo motor atual; explicitar o que ele não analisa e decidir a migração do bloco executável sem criar dois donos do código. Não prometer auditoria universal de monorepos poliglotas.

## Teste

Criar primeiro `mh-kit/tests/09-guardrails.test.mjs`. Positivos: configuração vazia não acusa arquitetura; em sintaxe declaradamente suportada, violação local de fronteira é bloqueada e referência válida ou menção em comentário passa; orçamento informativo não bloqueia; uma obra editorial registra fontes e revisão sem comando fictício. Negativos: regra mal configurada, exceção ampla, link inexistente, orçamento bloqueante excedido, script instalável que exige caminho do repositório matriz, gate de ferramenta não declarada e auditor que afirma cobrir sintaxe não suportada. Usar autodiagnóstico real do auditor e fixture copiada de `template-base/`.

## Implementação mínima

Reescrever as explicações dos guardrails com procedimento, exemplos e limites; mover a implementação instalável para fonte única; ajustar os verificadores da matriz e seus nomes/caminhos. Corrigir somente causas demonstradas pelos testes, sem desabilitar linter, relaxar regra ou modificar caso esperado para obter verde.

## Quality Gate

```bash
node --test mh-kit/tests/09-guardrails.test.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
node mh-kit/guardrails/verify-portability.mjs
git diff --check
```

**Aceite objetivo:** comandos retornam `0`, positivos e negativos passam e não existe implementação instalável duplicada. **Auditor:** ler mensagens de sucesso dos verificadores e conferir se dizem apenas o que foi testado. Registrar cobertura e limites no `state.md`.
