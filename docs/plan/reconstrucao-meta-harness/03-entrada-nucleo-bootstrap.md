# Fase 3 — Entrada, núcleo e bootstrap explicativos

**Dependência:** fase 2. **Escopo:** `README.md` da raiz, `AGENTS.md` da raiz, `mh-kit/README.md`, `mh-kit/core/`, `mh-kit/bootstrap/` e `template-base/core/`.

## Especificação

Ensinar o percurso completo de uma IA que chega ao kit: reconhecer matriz e instância, identificar se a entrega principal é desenvolvimento de sistemas em monorepo poliglota ou produção editorial, ler evidências do cliente, escolher o Anel 1, instalar só o necessário, verificar e registrar o estado. **Reparar o `AGENTS.md` copiável para que a IA do cliente saiba iniciar, escolher protocolo, obedecer contratos, verificar, reagir a erro e fazer handoff sem consultar a matriz.** Explicar por que existem anéis, modos, altitudes, cartões, barreiras e papéis; indicar quais são método geral e quais dependem do projeto. O README interno continua sendo `README.md`, conforme correção do usuário.

## Contrato/Schema

- O `AGENTS.md` da raiz instrui **quem mantém o kit**; não é o arquivo a copiar para o cliente.
- O guia em `mh-kit/` oferece um mapa de leitura progressiva e liga cada componente copiável ao par de `template-base/`.
- `mh-kit/core/guia-AGENTS.md` explica a constituição local, roteamento dos 11 comandos e fallbacks; `template-base/core/AGENTS.md` passa a ser um núcleo **operacional completo e modular**, com instruções de leitura, modos, contrato, gate, auditoria, erro e fechamento. O antigo `mh-kit/core/AGENTS.md` deixa de existir ao concluir a migração.
- A extensão do núcleo local é avaliada pela capacidade de orientar a tarefa e pelo roteamento para arquivos sob demanda. Um teto arbitrário de tokens não justifica retirar passos essenciais.
- Cada passo de bootstrap contém entrada, inspeção, decisão, arquivos produzidos, verificação e atualização de estado. A escolha de perfil usa a entrega principal; documentação de um sistema não ativa automaticamente produção editorial. Anéis 2 e 3 são modulares; idade ou tamanho isolado não obriga promoção.
- Um projeto editorial sem verificador automatizado não recebe comando fictício de compilação. Um projeto existente conserva regras válidas.

**Validação antes da implementação:** conferir essas responsabilidades no manifesto e em roteiros escritos para monorepo existente, novo trabalho editorial e projeto legado de cada tipo.

## Teste

Criar primeiro `mh-kit/tests/03-entrada.test.mjs`. Casos: entrada aponta à matriz e à base correta; todos os links locais resolvem; nenhum prompt manda copiar o guia inteiro; **o `AGENTS.md` copiado isoladamente dá rota para descoberta, execução, falha e handoff**; trabalho editorial não recebe `exit 0` inventado; monorepo carrega seu perfil sem escolher stack; projeto legado não perde instrução existente; promoção 1→2 e 2→3 exige gatilho observado. Preparar ao menos um caso negativo por regra de seleção e um núcleo deliberadamente incompleto que o teste rejeite.

## Implementação mínima

Reconstruir explicações e procedimentos nesses arquivos com apoio do inventário, sem copiar de volta obrigações de stack. **Completar o núcleo local** com as regras de operação ausentes e ponteiros para protocolos instalados. Marcar visivelmente a diferença entre "guia para operar" e "molde para instalar". Manter o ponto de entrada enxuto por roteamento, sem suprimir comportamento necessário. Atualizar `verify-mh-kit.mjs`: tamanho do `AGENTS.md` local vira sinal informativo de revisão, não falha que incentiva a retirar instruções.

## Quality Gate

```bash
node --test mh-kit/tests/03-entrada.test.mjs
node --test mh-kit/tests/02-isolamento.test.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** todos retornam `0`; rotas e links resolvem, casos negativos são rejeitados. **Auditor:** seguir o roteiro sem conhecimento implícito do refino anterior e listar qualquer decisão que o guia ainda não ensine a tomar. Atualizar `state.md` com a lacuna ou a evidência de fechamento.
