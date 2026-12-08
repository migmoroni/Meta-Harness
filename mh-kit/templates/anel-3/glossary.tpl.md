# Guia — Vocabulário canônico

Registre termos que causam ambiguidade, nomes oficiais e sinônimos aposentados com substituto. Exemplos de erro e comando devem vir do projeto. Evite um dicionário genérico.

## Quando e como aplicar

Anel 3 quando nomenclatura diverge entre módulos, autores ou sessões.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-3/glossary.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-3/glossary.tpl.md) para preencher `.context/glossary.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Glossário e Taxonomia Canônica — <NOME DO PROJETO>

> **Propósito:** Eliminar deriva semântica (*semantic drift*) entre sessões, módulos e linguagens.
> **Orçamento:** Teto recomendado de **≤ 1.200 tokens**. Registre apenas termos de domínio com significado técnico estrito, convenções de nomeação não óbvias, códigos de erro oficiais e sintaxes canônicas de CLI/API.

---

**Montagem:** termos vêm de contratos/texto, pauta, fichas, normas escolhidas e decisões; cada linha registra origem e uso. Exemplos não viram política. Selecione o tipo, justifique campos inaplicáveis e esclareça conflito material. Documento local ≤ 1.200.

## 1. Conceitos Canônicos de Domínio (Linguagem Ubíqua)

> A coluna **"Termos Proibidos"** bloqueia sinônimos ambíguos que costumam fazer a IA misturar conceitos distintos no código e nos nomes de variáveis.

| Termo Canônico | Definição Técnica Precisa (1–2 frases) | Termos Proibidos / Evitar |
| :--- | :--- | :--- |
| `<ex.: Entidade/Conceito A>` | `<significado exato e fronteira de responsabilidade>` | `<sinônimos ambíguos>` |
| `<ex.: Entidade/Conceito B>` | `<significado exato e fronteira de responsabilidade>` | `<sinônimos ambíguos>` |
| `<ex.: Superfície / Modo X>` | `<contexto exato de execução e privilégios>` | `<termos genéricos que geram confusão>` |

---

**Produção editorial:** registre termo/nome, significado no escopo, variantes aceitas, confusão a evitar e origem/versão. Ficção segue cânone; não ficção/artigo/blog distingue termo da fonte e interpretação. Confira ocorrências e ressalvas, sem inventar definição.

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

**Produção editorial:** tabela de uso/artefato, convenção, exemplo válido/inválido e origem. Preencha nomes/personagens, títulos, siglas, atribuição, voz e formatação apenas definidos. Norma, SEO ou modelo bibliográfico não escolhido fica pendente quando necessário. Compare texto e fonte/ficha. Os exemplos de ecossistema acima são a variante de sistemas, selecionada conforme repositório.

## 3. Taxonomia Canônica de Códigos de Erro

**Desenvolvimento de sistemas:** registre a política de erros realmente aprovada nas fronteiras de contrato/API/IPC/CLI. A tabela abaixo exemplifica uma taxonomia, sem criar códigos adicionais para o cliente:

| Código Canônico | Domínio / Camada | Significado Exato | Recuperável? | Ação / Mapeamento Esperado |
| :--- | :--- | :--- | :---: | :--- |
| `ERR_INVALID_INPUT` | `<Fronteira / Schema>` | `<Payload falhou na validação de schema>` | Sim | `<Retornar erro tipado com detalhes do campo>` |
| `ERR_PERMISSION_DENIED` | `<Segurança / Policy>` | `<Operação bloqueada por permissão ou fronteira>` | Não | `<Rejeitar sem vazar detalhes internos>` |
| `ERR_NOT_FOUND` | `<Domínio / Storage>` | `<Recurso solicitado não existe no escopo atual>` | Sim | `<Propaga estado ausente sem exceção não tratada>` |
| `ERR_DEPENDENCY_UNAVAILABLE` | `<Infra / Rede / Runtime>` | `<Serviço, driver ou recurso externo indisponível>` | Sim | `<Retry controlado ou degradação segura>` |
| `ERR_INTERNAL_INVARIANT` | `<Núcleo>` | `<Estado teoricamente impossível alcançado>` | Não | `<Log estruturado + abortar operação com segurança>` |

---

**Produção editorial:** IDs de fontes/unidades/figuras/critérios só entram se adotados; ID, significado, uso e fonte/versão. Sem IDs, omita com justificativa; não invente erro de runtime. Confira unicidade e referências, sem inferir sustentação. Em sistemas, códigos e política vêm dos contratos reais; a taxonomia acima é exemplo selecionável.

## 4. Comandos Canônicos (CLI, Scripts e Árbitro Cego)

| Comando Oficial | Função Exata | Quando Executar |
| :--- | :--- | :--- |
| `<ex.: pnpm verify:harness>` | **Árbitro Cego único** (lint + tipos + testes + fronteiras + higiene) | Final de todo `/executar` e antes de `/fechar` |
| `<ex.: node scripts/harness/check-context-hygiene.mjs>` | Auditoria de tetos de tokens, links e arquivos órfãos em `.context/` | Em `/podar` e no Árbitro Cego |
| `<ex.: pnpm harness:inspect <subcomando>>` | Introspecção local de topologia e contratos (se ativo) | Antes de criar/integrar módulos |
| `<ex.: comando de build / dev / test>` | `<descrição objetiva>` | `<contexto de uso>` |

---

**Produção editorial:** registre apenas ferramenta disponível, diretório, cobertura e resultado. Sem runner, remeta a critérios, trecho/fonte/ficha, revisor e versão no árbitro. Contagem não prova voz/argumento. Em sistemas, confirme comando/configuração reais antes de marcar disponível.

## 5. Termos Aposentados / Descontinuados (Proibido Ressuscitar)

> Sempre que uma ADR aposentar um nome, pasta ou arquitetura antiga, registre-o aqui em 1 linha para que a IA não tente recriá-lo.

| Termo / Conceito Aposentado | Substituído Por | Referência |
| :--- | :--- | :--- |
| `<ex.: camada legacy-utils/>` | `<ex.: contratos em shared/ + drivers em infra/>` | `ADR-00X` |
**Produção editorial:** registre nome/conceito/grafia/convenção substituídos com decisão, data e usos afetados. Em ambos os tipos, preserve histórico/fonte, atualize referências/ADR/estado e confira consistência/teto; citação histórica legítima não é ressurreição do termo.
