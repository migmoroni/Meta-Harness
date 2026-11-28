# Homologação de portabilidade do MH v2

> **Nota de continuidade:** este documento é histórico. O refino vigente parte da base original `6317a09`, preserva explicações e adota dois contextos e duas bases conforme [o plano atual](../plan/reconstrucao-meta-harness/README.md). Conclusões de portabilidade anteriores não substituem a homologação atual nem autorizam reduzir os procedimentos.


## Escopo da prova

A suíte `mh-kit/guardrails/verify-portability.mjs` cria instâncias temporárias com `AGENTS.md`, `.context/invariants.md` e `.context/state.md` preenchidos para cenários contrastantes. Ela usa o auditor de higiene sobre cada instância, testa uma promoção modular e provoca falhas controladas. Os arquivos temporários são removidos ao terminar. A suíte não usa um agente externo para seguir os prompts de bootstrap.

O validador estrutural `verify-mh-kit.mjs --strict` é separado. Ele confere 41 arquivos, 11 comandos, nove protocolos, sintaxe dos scripts, padrões literais de vazamento e autodiagnóstico do motor de fronteiras. Seu resultado não atesta generalidade semântica.

## Casos executados

| Cenário | Perfil de verificação da instância | Resultado do Anel 1 | Regra herdada a remover |
| :--- | :--- | :---: | :---: |
| Biblioteca Python plana | Teste existente e revisão da API | Passou | Nenhuma |
| Aplicação JavaScript simples | Teste de fluxo e inspeção de UI | Passou | Nenhuma |
| Monorepo TypeScript/Rust | Testes dos pacotes afetados | Passou | Nenhuma |
| Pesquisa documental | Fontes, links e cobertura | Passou | Nenhuma |
| CLI Go, cenário reservado | Teste e execução da CLI, quando disponíveis | Passou | Nenhuma |
| Tradução editorial, cenário reservado | Consistência e revisão bilíngue | Passou | Nenhuma |

Cada instância usou três arquivos de contexto/entrada e não exigiu criação de camada, banco, daemon, schema ou comando fictício. O script avaliou **ausência de política alheia nos invariantes gerados e integridade básica**, não executou os verificadores de produto mencionados na segunda coluna. Por isso o custo medido é apenas três arquivos gerados e zero remoções de política herdada; tempo humano de adoção não foi medido.

### Casos de comportamento dos verificadores

- Uma biblioteca Python pôde acrescentar uma ADR sem criar `directory-topology.md`.
- Um link inexistente no índice foi detectado como falha.
- Um orçamento de Tier 0 artificialmente baixo bloqueou; com `--advisory-budgets`, o mesmo estouro virou aviso.
- O motor de fronteiras passou em **18 casos sintéticos**: regras locais ativas para imports TS/JS e Rust, dependências em manifestos, serviço headless, exceção de supressão, comentários e strings válidos, configuração vazia e arquivo Python sem cobertura. Os casos válidos da amostra não produziram falso positivo.

## Trilhas de tarefa avaliadas na revisão

| Tipo de tarefa | Critério aplicado ao kit | Evidência obtida |
| :--- | :--- | :--- |
| Descoberta | Regras locais e alternativas podem ser consultadas sem instalar arquitetura | Núcleo e `/descobrir` não exigem camadas ou comando de teste |
| Mudança pequena | Verificação usa comando ou inspeção pertinente | `/executar` e template de verificação diferenciam código e documento |
| Mudança estrutural | Decisão pode ser registrada sem artefato sem relação | ADR isolada passou no cenário Python |
| Falha de verificação | Falha real não é encoberta por mensagem de sucesso | Link inexistente e orçamento bloqueante falharam na suíte |
| Fechamento | Estado registra resultado e limites, sem inventar `exit 0` | `/fechar` e `state.tpl.md` foram revisados; comportamento de agente não foi medido |

As duas primeiras e a última linha são **revisão de coerência dos textos**, não teste de uma execução autônoma do agente. Paradas indevidas e qualidade das respostas de IA requerem piloto real com sessões independentes; não foi calculada taxa para esses itens.

## Comandos e resultado

Com Node.js 22.21.1 encontrado fora do `PATH` neste ambiente:

```bash
cd mh-kit
node guardrails/verify-mh-kit.mjs --strict
node guardrails/verify-portability.mjs
```

Ambos passaram após o refino. O primeiro testou o esqueleto de auditoria extraído do Markdown; o segundo passou nos seis cenários, na promoção modular e nos casos de falha/aviso de orçamento. Os 18 casos do auditor são uma amostra e não provam ausência de falsos positivos em todos os dialetos ou projetos.

## Limites e próximo teste útil

- O bootstrap não foi executado por outro agente em repositórios reais. Um piloto deve observar se ele lê instruções existentes, cria somente artefatos necessários e evita perguntas de autorização rotineiras.
- O auditor de fronteiras usa extração leve de imports. Aliases, imports agrupados em Rust, macros, resolução de módulos e Python estão fora da cobertura declarada.
- O validador de higiene estima tokens por caracteres; limites são configuráveis e não medem qualidade do contexto.
- Os cenários não mediram tempo de adoção nem taxa de paradas indevidas. Registre esses dados em pilotos reais antes de afirmar desempenho operacional.
