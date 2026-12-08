# Fase 6 — Adoção, barreiras e manutenção por todas as entradas

**Dependência:** fase 5 aprovada. **Contexto por lote:** entradas, checklists, briefing/bootstrap, guias de barreiras e fontes operacionais pertinentes.

## Especificação

Fazer a escolha do tipo produzir os artefatos corretos a partir de qualquer entrada recomendada. Encerrar contradições entre README, manual, checklist, briefing e bootstrap; preservar instruções existentes e especializar cada componente instalado.

## Contrato/Schema

O percurso obrigatório de adoção é:

1. Inspecionar os fatos e as instruções existentes; identificar entrega e escopo.
2. Selecionar um tipo por escopo e coletar insumos com o briefing correspondente.
3. Apresentar pendências e diferenças materiais; respeitar autorizações já concedidas e o checkpoint de adoção.
4. Selecionar conteúdo comum e variante pertinente de cada componente, mantendo o método e preenchendo apenas fatos decididos.
5. Conferir preservação, fontes, caminhos, tetos e aceite. Registrar resultado real, pendências e próximo passo.

Na reaplicação, comparar distribuição e instância sem substituir personalizações. Mudança de tipo exige decisão explícita e migração revisada; não converter automaticamente sistemas em editorial ou vice-versa. Escopos independentes podem coexistir com fronteiras registradas, sem misturar políticas.

**Barreiras:** scripts permanecem únicos. Auditor de imports é condicional à cobertura técnica; higiene é compartilhável quando executável no cliente. Presets de ferramentas continuam exemplos. Calibração contém casos e controles editoriais explícitos, com revisão de conteúdo onde automação não comprova a regra. Nenhuma amostra limitada sustenta promessa universal de “0% de falsos positivos”.

## Teste

Criar `tests/meta-harness/11-direcionamento-adocao.test.mjs`:

- Contrato de seleção e rotas a partir de README raiz, manual, checklist e bootstrap; apontar fontes reais e destinos previstos, sem helpers que inventem o conteúdo faltante.
- Cliente novo e existente nos dois tipos; preservação de AGENTS, decisões, fontes e personalizações; reaplicação idempotente quando não há diferenças.
- Conflito de perfil e de regra local resulta em pendência explícita, sem sobrescrita. Documento técnico integrante de sistema permanece nesse escopo; obra independente exige escopo definido.
- Campos/rotas inaplicáveis não instalados; instruções obrigatórias preservadas. Termos técnicos em um blog sobre programação são conteúdo válido: não usar uma blacklist de palavras como prova de adequação.
- Scripts copiados realmente executados em ambientes declarados; controle de imports sem política continua reprovando, autodiagnóstico não vira aprovação de cliente.
- Integridade dos cenários e critérios de calibração; falhas e controles positivos editoriais preparados para sessões reais.

## Implementação mínima

### 6.1 Barreiras e calibração

Refinar guias de fronteira, higiene e presets e o par de calibração adversária, conforme aplicabilidade. Manter exemplos técnicos úteis e declarar limites. Alteração de script exige defeito reproduzido; não criar um validador semântico editorial fictício.

### 6.2 Briefing e bootstrap

Transformar campos do briefing em orientações próprias por tipo. Integrar a tabela de seleção de todos os componentes aprovados e as regras de preenchimento/reaplicação ao bootstrap. Preservar autorizações e fatos locais.

### 6.3 Entradas e manutenção

Refinar README raiz, manual, checklist de homologação, rotina de higiene e ponteiros. Revisar o corpo inteiro dos guias por seção; avisos de aplicabilidade não podem coexistir com obrigação universal incompatível. Atualizar instruções de promoção que dependam desse percurso.

Nas entradas que apresentam os tipos, aplicar a redação pontual registrada na tabela “Apresentação do tipo desenvolvimento de sistemas” do contrato, preservando os exemplos e procedimentos técnicos pertinentes.

### 6.4 Auditoria transversal

Conferir a matriz completa contra os arquivos finais, as instâncias dos dois tipos e o inventário do verificador. Verificar exemplos, formatos de saída, campos e caminhos opcionais. Corrigir só lacunas demonstradas, reabrindo contrato e prova do componente afetado.

## Quality Gate

```bash
node --test tests/meta-harness/11-direcionamento-adocao.test.mjs
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite:** saídas `0`; quatro entradas coerentes; cobertura por seção sem pendências bloqueantes; adoção, preservação e reaplicação verificadas no contrato mecânico e revisadas. Operação por agente permanece pendente até a fase 7.

## Handoff

Atualizar mapa, conservação, cobertura e manifesto. Congelar a distribuição candidata e as entradas de avaliação antes de abrir sessões; não ajustar critérios depois de observar respostas. Próximo passo: homologação operacional.
