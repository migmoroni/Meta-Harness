# Fase 2 — Direcionamento dos moldes do Anel 1

**Dependência:** fase 1 aprovada. **Contexto:** contrato de direcionamento; três moldes de `template-base/templates/anel-1/`; seus três guias; cobertura e projeções correspondentes. Núcleo e protocolos serão tratados na fase 3.

## Especificação

Oferecer instruções concretas para definir invariantes, aceite e estado nos dois tipos. Começar pelo exemplo apontado pelo usuário e validar a forma adotada antes de aplicá-la a famílias maiores.

## Contrato/Schema

Usar as seções e respostas obrigatórias do [contrato](contrato-direcionamento.md). Para cada molde, registrar a tabela de seleção entre fonte e destino local e a relação entre campos preenchidos e evidência do cliente.

- **Invariantes:** identidade, decisões autorizadas, fronteiras, restrições e convenções próprias. Políticas de fontes e continuidade são condicionais à obra; não impor pesquisa acadêmica a ficção. Preservar regras de sistemas e campos de componentes, ferramentas e integração pertinentes.
- **Árbitro:** definir critérios, cobertura, execução/revisão, registro, falha e contestação nos dois contextos. Inventário de barreiras começa sem marcações fictícias de “ativo”. Revisão de texto tem versão e evidências, inclusive com runner existente.
- **Estado:** próximo passo e pré-condições específicos; distinguir entrega, unidade, revisão, fonte, contrato, pendência e resultado. Encerrar configuração do harness não aprova o produto.

Preparar quatro briefings controlados: atividade de desenvolvimento de sistemas com objetivo, escopo, organização e ferramentas declarados; livro de ficção; seção de artigo com fontes fornecidas; e blog factual. Ferramentas concretas dos casos são dados de teste, nunca padrões da distribuição. Um caso editorial não tem runner; outro tem uma verificação real escolhida. Incluir AGENTS prévio e informação estrutural faltante entre os casos.

## Teste

Criar `tests/meta-harness/07-direcionamento-anel-1.test.mjs` progressivamente por lote. Usar fontes reais e exemplos de seleção rastreados; nenhum helper pode escrever a orientação editorial que deveria existir no molde.

- Caminhos e campos selecionados, evidência de origem, instruções preservadas, ausência de placeholders e referências reversas.
- Invariantes e estado dentro dos tetos; combinação com topologia é testada na fase 4.
- Reprovar aprovação sem prova, comando inexistente, dado inventado apresentado como decidido, fonte exigida ausente e seleção de dois perfis no mesmo escopo sem decisão.
- Aceitar ficção criada no escopo contratado e reprovar afirmação factual sem sustentação quando a política local a exige.
- Verificação editorial automatizada real e caso sem runner; distinguir falha, pendência e aprovação.

A adequação dos campos e exemplos recebe revisão semântica separada. Uma fixture preenchida pelo mantenedor demonstra o contrato de seleção; não demonstra que a IA sabe adotá-lo sozinha.

## Implementação mínima

### 2.1 Invariantes

Fixar instruções por campo, construir provas e exemplos, refinar molde e guia, conferir a origem e auditar ambos. Medir o artefato preenchido nos quatro casos. Resolver os campos de stack, imports e erros de forma explícita para cada contexto.

### 2.2 Árbitro

Definir as duas formas de aceite e sua combinação, reproduzir os registros inválidos, refinar molde e guia. Preservar proteção das provas e contestação. A ausência de runner exige instrução completa de revisão.

### 2.3 Estado e revisão do conjunto

Definir handoff por tipo, testar referências e estados, refinar molde e guia. Conferir que objetivo → critério → resultado → próximo passo forma uma cadeia consistente nos três artefatos. Registrar lacunas dos demais componentes para suas fases, sem correção carona.

## Quality Gate

```bash
node --test tests/meta-harness/07-direcionamento-anel-1.test.mjs
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite:** saídas `0`; revisão de todas as seções dos três pares; quatro exemplos com fatos rastreáveis e tetos atendidos; preservação de sistemas e adequação editorial explícitas. Não marcar a adoção inteira como homologada nesta fase.

## Handoff

Atualizar cobertura, mapa, conservação, manifesto corrente e estado. Fixar o formato aprovado de orientação por seção para as próximas fases. Próximo passo: núcleo, perfis e protocolos.
