# Fase 5 — Contexto seletivo e módulos do Anel 3

**Dependência:** fase 4 aprovada. **Contexto por lote:** pares indicados abaixo, promoção do Anel 3 e verificador de higiene quando sua interface for relevante.

## Especificação

Permitir que um sistema extenso ou uma obra extensa carregue a orientação adequada à tarefa, mantenha coerência e use opcionais somente quando houver necessidade. A classificação editorial deve alcançar os seis moldes do Anel 3.

## Contrato/Schema

- **INDEX:** rotas por caminho e intenção; componentes/contratos em sistemas, unidades/assuntos/fontes/revisão em editorial. Todo arquivo local obrigatório tem rota válida; opcionais não instalados não aparecem como exigência.
- **Glossário:** conceitos e convenções do cliente. Códigos de erro e comandos só entram quando existem; nomes, personagens, terminologia e voz entram conforme a obra.
- **Skill:** acionamento por tarefa recorrente, insumos, passos, exemplo e aceite específicos. Não tornar código ou imports obrigatórios em uma skill de revisão de capítulo.
- **Turnos:** preservar CONTRACT/IMPL/INTEGRATION/FIX com significado operacional explícito por tipo. Integração editorial verifica continuidade, estrutura e referências entre unidades conforme contrato.
- **Estágios:** entrada, saída, travas e evidências por marco local. Redação aprovada, revisão e publicação têm estados distintos. Nenhum estágio de software é imposto à obra.
- **Introspecção:** módulo opcional que descreve consultas pertinentes aos contratos e artefatos existentes. Leitura de fontes respeita acesso e proveniência. Não instalar MCP ou implementar CLI nesta fase.
- **Higiene:** manter os tetos e conferir as instâncias selecionadas. Sem ambiente escolhido para automação no cliente, orientar conferência e registro reais, sem inventar execução.

## Teste

Criar `tests/meta-harness/10-direcionamento-anel-3.test.mjs` por lote:

- Roteamento para componente e unidade editorial; detecção de arquivo órfão, rota quebrada e referência obrigatória a opcional ausente.
- Instâncias com e sem os módulos opcionais. Preservar a operação do Anel 1 e o fallback quando não promovido.
- Glossário, skills e turnos derivados dos moldes reais com entradas pertinentes; orçamento e referências verificados. Revisão separada avalia clareza dos procedimentos.
- Estágio com critérios pendentes não pode constar como concluído; publicação não autorizada não pode constar como feita.
- Executar o script de higiene real nas cópias temporárias que escolheram esse ambiente; caso válido retorna `0` e caso inválido retorna falha. Não ampliar a semântica do script para avaliar texto.

## Implementação mínima

### 5.1 INDEX e glossário

Fechar rotas e campos condicionais, criar provas e refinar um par de cada vez. Conferir o carregamento obrigatório do perfil e os caminhos relativos usados pelo script de higiene.

### 5.2 Skills e templates de turno

Definir procedimentos de tarefas recorrentes nos dois tipos, validar exemplos, refinar cada par. Verificar aplicação conjunta com `/executar`, `/diagnosticar` e `/auditar`.

### 5.3 Estágios e introspecção

Tratar cada módulo em ciclo próprio. Separar condição de instalação, configuração escolhida e operação. Preservar exemplos técnicos identificados e acrescentar instrução editorial completa apenas nos pontos aplicáveis.

### 5.4 Promoção modular

Refinar `03-promover-anel-3.md`, trechos dos gatilhos e guia de higiene conforme os contratos anteriores. Não promover todos os componentes em lote. Auditar o percurso de seleção → índice → tarefa → verificação → manutenção.

## Quality Gate

```bash
node --test tests/meta-harness/10-direcionamento-anel-3.test.mjs
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite:** saídas `0`; seis pares e promoção revisados; fontes e instâncias dentro dos tetos; rotas válidas; opcionais condicionais; nenhuma dependência operacional da matriz. Scripts existentes preservados salvo defeito concreto previamente reproduzido.

## Handoff

Atualizar registros por módulo e estado compacto. Próximo passo: fechar barreiras, adoção, reaplicação e todas as entradas públicas da distribuição.
