# Fase 4 — Refino localizado e dois contextos de projeto

**Dependência:** gate da fase 3. **Escopo:** somente ajustes demonstrados no mapa e os dois perfis aprovados. Não há obrigação de reescrever protocolos, templates ou checklists que já funcionam.

## Especificação

Corrigir configurações ou instruções cuja aplicação universal seja inadequada, conservar o método original e acrescentar a orientação específica de desenvolvimento de sistemas e de produção editorial. Diferenciar sempre exemplo didático de regra instalada. Reaproveitar correções posteriores que tenham prova de utilidade.

## Contrato/Schema

Cada ajuste mantém o registro da fase 1 e acrescenta a condição de aplicação e a evidência de fechamento. Um perfil contém contexto de seleção, escopo, entradas, contratos pertinentes, procedimento, verificações, resposta a falha e handoff. Os arquivos serão:

- `mh-kit/tipos/desenvolvimento-sistemas.md` e `template-base/tipos/desenvolvimento-sistemas.md`;
- `mh-kit/tipos/producao-editorial.md` e `template-base/tipos/producao-editorial.md`.

O perfil selecionado é instalado em `.context/guides/<tipo>.md`; seu escopo é registrado nos invariantes e carregado pelo núcleo quando pertinente. A entrega principal define o tipo. Documentação integrante de um sistema segue o perfil de sistemas; obra editorial independente pode ter escopo próprio. Conflitos entre escopos exigem decisão explícita.

**Validação prévia:** conferir o contrato de cada subetapa com um caso válido e um inválido antes de escrever seu teste e sua implementação. Não alterar uma regra do método apenas porque ela é exigente ou usa um número fixo: demonstrar a inadequação no contexto de uso.

## Teste e implementação mínima por subetapa

Cada subetapa abaixo é uma unidade de execução: Especificação → Contrato/Schema → Teste → Implementação Mínima → Quality Gate. Concluir e auditar uma unidade antes da seguinte. Todos os testes usam arquivos reais e Node nativo; respostas de agentes são avaliadas na fase 5.

### 4.1 Regras ativas e correções comprovadas

**Contrato:** configurações de arquitetura são selecionadas a partir do cliente; exemplos podem continuar explicando opções. Declarar cobertura real de sintaxes e ferramentas. Os limites de contexto existentes são preservados salvo ajuste demonstrado. Uma configuração vazia não afirma que o projeto foi auditado quanto a fronteiras.

**Teste:** `tests/meta-harness/04a-guardrails.test.mjs` reaproveita autodiagnósticos e correções úteis do histórico. Verificar regra local selecionada, violação real, caso válido e ausência de política indevida. Reproduzir cada defeito antes de corrigi-lo. Não substituir testes existentes por cenários mais fracos.

**Implementação mínima:** condicionar, por exemplo, as regras ativas de domínio puro/headless à arquitetura local. Incorporar correções posteriores somente com origem e evidência registradas. Atualizar os guias apenas nos trechos afetados. Reaproveitar a calibração adversária original; substituir seu procedimento de descarte global de arquivos por testes em diretório temporário próprio.

**Gate:** `node --test tests/meta-harness/04a-guardrails.test.mjs`, seguido do gate comum abaixo.

### 4.2 Desenvolvimento de sistemas em monorepo poliglota

**Contrato:** orientar identificação de componentes, contratos entre partes, impacto de mudanças, ordem de trabalho e verificação. Interface, serviços, persistência, integrações e documentação entram conforme existam. Ferramentas e comandos vêm do projeto; um gate raiz compartilhado ou gates por componente são válidos quando declarados e adequados.

**Teste:** `tests/meta-harness/04b-sistemas.test.mjs` monta uma instância a partir do núcleo e do perfil reais. Confere caminhos, registro de escopos e referências a verificações locais. Casos controlados incluem componentes com verificações distintas e um comando raiz que cobre os escopos afetados; rejeitar comando inexistente ou regra de arquitetura ativada sem decisão local. O teste não afirma que a IA fez corretamente a análise de impacto.

**Implementação mínima:** escrever o perfil e seu guia complementando os protocolos preservados. Não duplicar todo o núcleo, escolher tecnologias ou criar um perfil por componente.

**Gate:** `node --test tests/meta-harness/04b-sistemas.test.mjs`, seguido do gate comum.

### 4.3 Produção editorial

**Contrato:** orientar objetivo, público, fontes, atribuição, estrutura, redação, revisão, continuidade e publicação conforme a obra. Contrato pode ser uma pauta, critérios de revisão ou política de fontes. Livro, artigo científico e blog usam o mesmo perfil, com critérios locais. Ferramenta de compilação/publicação é válida quando escolhida pelo projeto; sua ausência não autoriza comando fictício.

**Teste:** `tests/meta-harness/04c-editorial.test.mjs` usa os moldes reais para uma obra sem runner e outra com verificação local declarada. Confere rastreabilidade de fontes, referências e registro de critérios e pendências; rejeita fonte referenciada ausente ou aprovação sem registro da revisão exigida. Integridade de referência não prova verdade factual nem qualidade literária.

**Implementação mínima:** criar perfil e guia; ajustar somente os trechos comuns que imponham condições incompatíveis com o contexto editorial. Preservar disciplina de descoberta, contrato, revisão e handoff. Não criar schema de software para toda tarefa de escrita.

**Gate:** `node --test tests/meta-harness/04c-editorial.test.mjs`, seguido do gate comum.

### 4.4 Integrar seleção e operação

**Dependência interna:** os dois perfis já existem e seus gates passaram.

**Contrato:** o bootstrap original seleciona, instala e registra o perfil pertinente; o núcleo roteia para arquivo existente. Respeitar instruções locais na adoção e reaplicação. Não instalar os dois perfis por padrão nem gerar terceiro tipo para entregas mistas.

**Teste:** `tests/meta-harness/04d-bootstrap.test.mjs` verifica cópias produzidas a partir das bases reais, rotas locais, preservação de personalizações e conflitos explícitos. Incluir documento técnico dentro de sistema e entregas independentes dos dois contextos. Testes mecânicos verificam os artefatos e decisões registradas; a escolha feita por um agente será exercitada na calibração.

**Implementação mínima:** acrescentar a seleção aos passos de inspeção e materialização existentes. Integrar o roteamento e adaptar exemplos de operação e calibração somente onde a diferença entre contextos exigir. Qualquer outro reparo em protocolo ou template depende de ajuste inventariado e de seu próprio ciclo, sem reescrita geral.

**Gate:** `node --test tests/meta-harness/04d-bootstrap.test.mjs`, seguido do gate comum.

## Quality Gate comum

Após o teste específico de cada subetapa:

```bash
node --test tests/meta-harness/01-inventario.test.mjs tests/meta-harness/03-organizacao.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

No fechamento da fase, executar também todos os testes `04*.test.mjs` criados. **Aceite objetivo:** saída `0` em todos os comandos, casos inválidos rejeitados e nenhum teste ignorado para encobrir lacuna. **Auditor:** comparar cada delta com sua justificativa; verificar que procedimentos originais continuam utilizáveis e que exemplos de stack não viraram padrões obrigatórios. Registrar cada subetapa no `state.md` antes de prosseguir.
