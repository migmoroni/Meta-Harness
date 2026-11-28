# Fase 1 — Base de referência e inventário dos ajustes

**Dependência:** autorização para executar o plano. **Escopo:** registro de preservação e seus testes; nenhum arquivo operacional do kit é alterado.

## Especificação

Comparar `6317a0945e14cdd43e5343024f662efef2fec0f2`, o estado atual e as correções posteriores. Partir da presunção de preservação. Identificar separadamente método existente, exemplo didático, configuração ativa e lacuna real para os dois contextos. Não inventar alterações para preencher todas as áreas do kit.

O original já contém bootstrap com destinos locais, calibração mecânica e cognitiva, rotina de manutenção e handoff. Registrar esses mecanismos como existentes. A mudança de modelo de IA não constitui evidência de defeito no conteúdo.

## Contrato/Schema

Definir `docs/context/mapa-refino.json`, sem biblioteca adicional:

- `baseline`: hash completo do commit original.
- `componentes`: ID único, origem (`commit` e `caminho`), destinos atuais e planejados, papel de cada destino (`guia`, `molde`, `verificador` ou `historico`), fase de movimentação, tratamento e IDs dos ajustes associados.
- `tratamento`: `preservar`, `organizar`, `refinar` ou `remover`. O último exige justificativa específica e evidência da ausência de necessidade; tamanho do texto não basta.
- `ajustes`: ID, trecho de origem, problema observado, evidência, mudança mínima, justificativa, arquivos afetados, fase/subetapa, caso válido, caso inválido quando aplicável, comando de verificação, revisão necessária e estado.

Cobrir os arquivos originais em `mh-kit/`, o README da raiz quando afetado e os arquivos acrescentados depois que precisem de reconciliação. Arquivos novos registram a lacuna que justificou sua criação; correções reaproveitadas indicam o commit doador e o teste pertinente. Caminhos não podem escapar do repositório. Destinos futuros são contratos, não arquivos cuja existência já possa ser cobrada.

**Validação prévia:** revisar exemplos de três entradas: protocolo preservado, configuração ativa a condicionar e perfil editorial novo. Conferir que exemplos de tecnologias não são classificados automaticamente como defeitos. Fixar o contrato antes de escrever o teste ou preencher o mapa completo.

## Teste

Criar `tests/meta-harness/01-inventario.test.mjs`, com Node nativo. Comparar a lista do mapa com `git ls-tree` da origem. Rejeitar omissão de arquivo, ID duplicado, caminho inválido, alteração sem evidência e remoção sem justificativa. Aceitar preservação integral e destinos futuros declarados. O teste valida rastreabilidade, não a qualidade do motivo escrito.

Executar primeiro os casos inválidos controlados; a ausência do mapa completo deve produzir falha antes de seu preenchimento. Não mexer no conteúdo do kit para satisfazer este teste.

## Implementação mínima

Preencher o mapa. Confirmar a correção de `MANUAL.md` para `README.md`. Registrar como candidatos os ajustes de configuração dos guardrails, adequação aos dois contextos e organização das bases. Cada candidato precisa de evidência antes de virar trabalho obrigatório. Os mecanismos originais já suficientes recebem `preservar`.

Registrar o estado de trabalho e conflitos de restauração, se houver. Se o usuário já tiver copiado a base, reconhecer a recuperação realizada e conferir o resultado; não repetir a cópia indiscriminadamente.

## Quality Gate

Da raiz do repositório, com Node disponível:

```bash
node --test tests/meta-harness/01-inventario.test.mjs
git diff --check
```

**Aceite objetivo:** ambos retornam `0`; cobertura dos caminhos originais completa, casos inválidos rejeitados e nenhum arquivo operacional alterado. **Auditor:** confrontar as justificativas com os trechos originais; rejeitar propostas de reescrita sem problema demonstrado. Atualizar `state.md` com os ajustes aceitos, dúvidas e próximo passo. Não declarar restauração ou homologação do kit nesta fase.
