# Glossário — <PROJETO>

> Ative por deriva semântica observada; documento local ≤ 1.200 tokens. Registre convenções necessárias, sem copiar dicionário ou documentação inteira.

**Montagem:** obtenha termos nos contratos/texto, pauta, fichas, normas escolhidas e decisões. Cada linha tem origem e uso; exemplo não vira política. Selecione o tipo, retire campos inaplicáveis com motivo na seleção. Conflito que altera significado exige decisão; manutenção sincroniza termos, referências, ADR e estado.

## 1. Conceitos Canônicos

### Desenvolvimento de sistemas

Obtenha entidades, domínio, superfícies e privilégios reais. Registre `termo → definição precisa (1–2 frases) → sinônimos a evitar → contrato/ADR de origem`. Compare usos no código/documentação; não proíba sinônimo sem risco concreto de confusão.

### Produção editorial

Obtenha termos na pauta/texto/fontes e fichas. Registre `termo/nome → significado no escopo → grafias/variantes aceitas → confusão a evitar → origem/versão`. Em ficção, nomes e conceitos do mundo seguem cânone; em não ficção/artigo/blog, preserve diferença entre termo da fonte e interpretação. Confira ocorrências e ressalvas; dúvida material fica pendente, sem inventar definição.

## 2. Convenções de Nomeação e Uso

### Desenvolvimento de sistemas

Selecione somente ecossistemas presentes e padrões aprovados. Tabela de exemplos, a substituir pelos valores do cliente:

| Artefato | Exemplo válido | Exemplo inválido |
| :--- | :--- | :--- |
| Arquivo: kebab-case | user-session.ts | UserSession.ts |
| Pacote TS/JS: escopo-domínio-camada | @app/auth-shared | authUtils |
| Crate Rust: prefixo-domínio-camada | app-storage-native | storage_lib |
| Namespace .NET: Prefixo.Dominio.Camada | App.Storage.Native | StorageHelper |
| Módulo Python: prefixo_domínio | app_inference | AppInference |
| Header C/C++: prefixo_domínio | app_crypto.h | cryptoApi.hpp |
| Persistência: prefixo_escopo | app_tenant.db | data.sqlite |
| Ambiente: PREFIXO_SUBSISTEMA_NOME | APP_DB_PATH | dbPath |

Inclua origem de cada padrão, confira exemplos no repositório e elimine linhas não adotadas.

### Produção editorial

Use tabela `artefato/uso → convenção → exemplo válido/inválido → origem`: nomes/personagens, títulos/seções, siglas, citação/atribuição, voz e formatação apenas quando definidos. Livro pode exigir grafia/voz/cronologia; artigo, termos técnicos/norma escolhida; blog, voz/termos e canal escolhido. Norma, SEO ou modelo bibliográfico ausente fica pendente quando necessário; não o escolha para completar tabela. Confira texto e fonte/ficha.

## 3. Códigos e Identificadores

### Desenvolvimento de sistemas

Registre códigos reais de API/IPC/CLI, significado, domínio, recuperação e ação. Exemplo de taxonomia (não instalá-la automaticamente):

| Código | Significado | Recuperável / ação |
| :--- | :--- | :--- |
| ERR_INVALID_INPUT | Falha de schema | Sim; erro tipado com campo |
| ERR_PERMISSION_DENIED | Permissão/fronteira | Não; rejeitar sem vazamento |
| ERR_NOT_FOUND | Recurso ausente no escopo | Sim; propagar ausência |
| ERR_DEPENDENCY_UNAVAILABLE | Serviço/driver indisponível | Sim; retry controlado/degradação |
| ERR_INTERNAL_INVARIANT | Estado inválido do núcleo | Não; log e interrupção segura |

Se o cliente possui outra política, registre-a a partir do contrato; não crie códigos adicionais.

### Produção editorial

Inclua identificadores de fontes, unidades, figuras ou critérios somente se adotados: `ID → significado → onde é usado → fonte/versão`. Sem convenção de IDs, omita com justificativa. Não transformar falha de texto em erro de runtime. Confira unicidade e referências; ID existente não prova apoio factual.

## 4. Comandos e Verificações Adotados

### Desenvolvimento de sistemas

Registre `comando exato/diretório → função/cobertura → quando executar → prova`. Exemplos condicionais: árbitro `pnpm verify:harness`; higiene `node scripts/harness/check-context-hygiene.mjs`; introspecção `pnpm harness:inspect`; build/dev/test escolhidos. Confirme executável/configuração antes de marcar disponível.

### Produção editorial

Registre somente ferramenta/comando escolhido e disponível, com diretório, cobertura e resultado. Sem runner, indique conferência por critérios, trecho/fonte/ficha, revisor e versão, remetendo ao árbitro. Comando de contagem não comprova voz/argumento; consulta não realizada fica pendente.

## 5. Termos Aposentados

Tabela: `termo/conceito → substituto → decisão/ADR e data → referências afetadas`. Sistemas: pacote/camada/API aposentados. Editorial: nome, conceito, grafia ou convenção substituídos por decisão. Preserve histórico e fonte; atualize usos/rotas após decisão, sem recriar termo banido nem apagar citação histórica legítima. Confira consistência e tamanho após cada mudança.
