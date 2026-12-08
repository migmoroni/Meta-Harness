# Fase 3 — Núcleo, perfis e procedimentos cotidianos

**Dependência:** fase 2 aprovada. **Contexto por lote:** núcleo/perfis ou protocolos indicados abaixo, seus guias, contrato, cobertura e testes pertinentes.

## Especificação

Fazer o tipo governar os procedimentos de trabalho e seus formatos de saída, inclusive o comportamento mínimo quando um cartão opcional não foi instalado. Preservar o método cognitivo e a precisão já disponíveis para sistemas.

## Contrato/Schema

- O núcleo seleciona escopo e perfil, diferencia as altitudes e aplica as leis aos artefatos daquele contexto. A tabela de onze comandos mantém correspondência com os nove cartões.
- Cada protocolo especifica entrada, ação, saída, evidência, falha e manutenção para ambos os tipos nas seções onde diferem. Exemplo de sistemas não ocupa o lugar da instrução editorial.
- Descoberta editorial compara decisões de argumento, estrutura ou pesquisa sem redigir uma entrega final não autorizada. Diagnóstico trabalha com trecho, fonte, critério e hipóteses verificáveis.
- Execução editorial fixa pauta/limites/critérios antes da redação. Auditor recebe fontes e versão necessárias para confrontar afirmações. Integração verifica continuidade e referências entre unidades quando aplicável.
- Recusa editorial tem situações e controles próprios: dado inventado, citação não consultada, alteração de voz proibida ou publicação sem autorização, conforme regras locais. Criação ficcional autorizada permanece um caso válido.
- Duas falhas, imutabilidade, segregação e handoff têm aplicação explícita; nenhum critério pode ser relaxado para aprovar a própria entrega.
- Os perfis explicam seleção e particularidades do contexto. O perfil de desenvolvimento de sistemas recebe os ajustes de título e apresentação previstos no contrato, preservando seus procedimentos e exemplos técnicos. As instruções específicas continuam nos componentes; não transferir toda a lacuna para `tipos/`.

## Teste

Criar `tests/meta-harness/08-direcionamento-protocolos.test.mjs` por lote:

- Paridade das onze rotas, existência dos nove cartões, seleção local e fallback do Anel 1 com apenas cinco essenciais.
- Provas estruturais de rotas, formatos e ordem obrigatória; exemplos de contrato e evidência para cada contexto.
- Instâncias selecionadas com protocolo faltante, perfil inacessível, dependência da matriz e relatório que omite a revisão exigida devem reprovar o contrato mecânico correspondente.
- Casos válidos/inválidos de recusa e execução preparados para avaliação operacional na fase 7; revisão agora confere que entradas e saídas estão descritas, sem simular uma decisão de agente.
- Orçamento das fontes e cópias locais; medição do núcleo completo e dos perfis. Não diluir um cartão em arquivos sempre carregados juntos para contornar seu teto.

## Implementação mínima

### 3.1 Núcleo e perfis

Fechar roteamento, altitudes, barreiras e seleção; validar o contrato, testar e refinar os três pares. Conciliar duplicações e referências para atingir ≤ 2.200 tokens no núcleo e ≤ 1.200 em cada perfil, preservando todos os procedimentos obrigatórios. Se faltar espaço após organização justificada, acionar a decisão prevista em `DT-07` antes de continuar.

No par de desenvolvimento de sistemas, aplicar o escopo pontual da tabela “Apresentação do tipo desenvolvimento de sistemas” do contrato. Conferir a preservação das seções operacionais e dos exemplos no diff.

### 3.2 Exploração e diagnóstico

Refinar, um a um, `01-descobrir`, `02-premortem` e `03-diagnosticar`. Manter Cynefin, alternativas ortogonais, premissas, inversão, OODA e contenção; explicitar o material editorial sobre o qual cada técnica opera.

### 3.3 Entrega, auditoria e recusa

Refinar `04-executar`, `05-auditar` e `09-recusa-e-parada`, um por ciclo. Verificar alinhamento com os três moldes da fase 2 e com o fallback do núcleo. Retirar a exigência universal de runtime, log de terminal ou erro canônico nos pontos em que a instrução editorial exige outra evidência.

### 3.4 Aprendizado, memória e síntese

Refinar `06-erro-regra`, `07-fechar-e-podar` e `08-pensamento-profundo`, um por ciclo. Orientar barreiras editoriais, preservação de fontes na poda, retomada por versão e distinção entre extração, inferência e síntese. Conferir os nove pares e a tabela final do núcleo.

## Quality Gate

```bash
node --test tests/meta-harness/08-direcionamento-protocolos.test.mjs
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite:** saídas `0`; onze comandos, nove cartões e respectivos fallbacks coerentes nos dois contextos; núcleo, perfis e cartões nos limites; revisão documentada de entradas, passos e saídas. Provas mecânicas não aprovam ainda o comportamento de agentes.

## Handoff

Atualizar rastreabilidade por protocolo, conservação, cobertura e estado. Registrar qualquer instrução transferida, com origem e destino exatos. Próximo passo: memória estrutural e promoção do Anel 2.
