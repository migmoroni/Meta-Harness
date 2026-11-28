# Guia — Vocabulário canônico

Registre termos que causam ambiguidade, nomes oficiais e sinônimos aposentados com substituto. Exemplos de erro e comando devem vir do projeto. Evite um dicionário genérico.

## Quando e como aplicar

Anel 3 quando nomenclatura diverge entre módulos, autores ou sessões.

Use o [molde operacional](../../../template-base/templates/anel-3/glossary.tpl.md) para preencher `.context/glossary.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Glossário e Taxonomia Canônica — <NOME DO PROJETO>

> **Propósito:** Eliminar deriva semântica (*semantic drift*) entre sessões, módulos e linguagens.
> **Orçamento:** Teto recomendado de **≤ 1.200 tokens**. Registre apenas termos de domínio com significado técnico estrito, convenções de nomeação não óbvias, códigos de erro oficiais e sintaxes canônicas de CLI/API.

---

## 1. Conceitos Canônicos de Domínio (Linguagem Ubíqua)

> A coluna **"Termos Proibidos"** bloqueia sinônimos ambíguos que costumam fazer a IA misturar conceitos distintos no código e nos nomes de variáveis.

| Termo Canônico | Definição Técnica Precisa (1–2 frases) | Termos Proibidos / Evitar |
| :--- | :--- | :--- |
| `<ex.: Entidade/Conceito A>` | `<significado exato e fronteira de responsabilidade>` | `<sinônimos ambíguos>` |
| `<ex.: Entidade/Conceito B>` | `<significado exato e fronteira de responsabilidade>` | `<sinônimos ambíguos>` |
| `<ex.: Superfície / Modo X>` | `<contexto exato de execução e privilégios>` | `<termos genéricos que geram confusão>` |

---

## 2. Convenções de Nomenclatura por Camada / Ecossistema

<!-- Remova linhas de linguagens/ecossistemas que o projeto não utiliza. -->

| Artefato / Ecossistema | Padrão Canônico | Exemplo Válido | Exemplo Inválido |
| :--- | :--- | :--- | :--- |
| **Arquivos e Diretórios** | `<ex.: kebab-case>` | `<ex.: user-session.ts>` | `<ex.: UserSession.ts>` |
| **Pacotes / Módulos (TS/JS)** | `<ex.: @escopo/<dominio>-<camada>>` | `<ex.: @app/auth-shared>` | `<ex.: authUtils>` |
| **Crates / Pacotes (Rust)** | `<ex.: <prefixo>-<dominio>-<camada>>` | `<ex.: app-storage-native>` | `<ex.: storage_lib>` |
| **Namespaces / Assemblies (.NET)** | `<ex.: <Prefixo>.<Dominio>.<Camada>>` | `<ex.: App.Storage.Native>` | `<ex.: StorageHelper>` |
| **Módulos (Python)** | `<ex.: <prefixo>_<dominio>>` | `<ex.: app_inference>` | `<ex.: AppInference>` |
| **Headers / FFI (C/C++)** | `<ex.: <prefixo>_<dominio>.h>` | `<ex.: app_crypto.h>` | `<ex.: cryptoApi.hpp>` |
| **Bancos / Persistência / Chaves** | `<ex.: <prefixo>_<escopo>.db>` | `<ex.: app_tenant.db>` | `<ex.: data.sqlite>` |
| **Variáveis de Ambiente** | `<ex.: <PREFIXO>_<SUBSISTEMA>_<NOME>>` | `<ex.: APP_DB_PATH>` | `<ex.: dbPath>` |

---

## 3. Taxonomia Canônica de Códigos de Erro

Todos os erros emitidos em fronteiras de contrato, API, IPC ou CLI devem utilizar exclusivamente códigos registrados nesta tabela (nunca strings livres ad hoc):

| Código Canônico | Domínio / Camada | Significado Exato | Recuperável? | Ação / Mapeamento Esperado |
| :--- | :--- | :--- | :---: | :--- |
| `ERR_INVALID_INPUT` | `<Fronteira / Schema>` | `<Payload falhou na validação de schema>` | Sim | `<Retornar erro tipado com detalhes do campo>` |
| `ERR_PERMISSION_DENIED` | `<Segurança / Policy>` | `<Operação bloqueada por permissão ou fronteira>` | Não | `<Rejeitar sem vazar detalhes internos>` |
| `ERR_NOT_FOUND` | `<Domínio / Storage>` | `<Recurso solicitado não existe no escopo atual>` | Sim | `<Propaga estado ausente sem exceção não tratada>` |
| `ERR_DEPENDENCY_UNAVAILABLE` | `<Infra / Rede / Runtime>` | `<Serviço, driver ou recurso externo indisponível>` | Sim | `<Retry controlado ou degradação segura>` |
| `ERR_INTERNAL_INVARIANT` | `<Núcleo>` | `<Estado teoricamente impossível alcançado>` | Não | `<Log estruturado + abortar operação com segurança>` |

---

## 4. Comandos Canônicos (CLI, Scripts e Árbitro Cego)

| Comando Oficial | Função Exata | Quando Executar |
| :--- | :--- | :--- |
| `<ex.: pnpm verify:harness>` | **Árbitro Cego único** (lint + tipos + testes + fronteiras + higiene) | Final de todo `/executar` e antes de `/fechar` |
| `<ex.: node scripts/harness/check-context-hygiene.mjs>` | Auditoria de tetos de tokens, links e arquivos órfãos em `.context/` | Em `/podar` e no Árbitro Cego |
| `<ex.: pnpm harness:inspect <subcomando>>` | Introspecção local de topologia e contratos (se ativo) | Antes de criar/integrar módulos |
| `<ex.: comando de build / dev / test>` | `<descrição objetiva>` | `<contexto de uso>` |

---

## 5. Termos Aposentados / Descontinuados (Proibido Ressuscitar)

> Sempre que uma ADR aposentar um nome, pasta ou arquitetura antiga, registre-o aqui em 1 linha para que a IA não tente recriá-lo.

| Termo / Conceito Aposentado | Substituído Por | Referência |
| :--- | :--- | :--- |
| `<ex.: camada legacy-utils/>` | `<ex.: contratos em shared/ + drivers em infra/>` | `ADR-00X` |