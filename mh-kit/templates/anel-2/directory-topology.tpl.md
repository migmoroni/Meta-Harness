# Guia — Fronteiras e dependências


Substitua a árvore e o grafo de exemplo pelos caminhos e relações observados. Cada permissão e proibição deve ter regra local e mecanismo de fiscalização; não adote camadas apenas por estarem no exemplo.

## Quando e como aplicar

Anel 2 por complexidade ou invariantes inchados; sincronizar em mudanças de fronteira.

Use o [molde operacional de sistemas](../../../template-base/desenvolvimento-sistemas/templates/anel-2/directory-topology.tpl.md) ou [molde operacional editorial](../../../template-base/producao-editorial/templates/anel-2/directory-topology.tpl.md) para preencher `.context/directory-topology.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Topologia de Diretórios e Relações — <NOME DO PROJETO>

> Compõe o Tier 0 com `.context/invariants.md`: soma ≤ **2.500 tokens**. Registra responsabilidades, relações e restrições reais do escopo.

**Montagem:** use o arquivo completo da base escolhida e preencha fatos locais, preservando as instruções necessárias à operação. Obtenha árvore, invariantes, pauta/contratos e decisões; não invente diretório ou arquitetura. Confira caminhos e cada relação contra sua fonte. Lacuna estrutural exige decisão; inaplicabilidade fica justificada na seleção. Alteração durável sincroniza ADR, regras, rotas e estado.

## 1. Árvore Física Canônica

### Desenvolvimento de sistemas

Inspecione árvore, contratos e decisões locais; a árvore abaixo é exemplo a preencher, com scripts/testes somente se adotados.

```text
<nome-do-repositorio>/
├── AGENTS.md                     # Motor comportamental do agente (MH v2)
├── .context/                     # Governança, invariantes, ADRs, protocolos e estado vivo
│   ├── invariants.md
│   ├── directory-topology.md
│   ├── anti-patterns.md
│   ├── state.md
│   ├── adr/
│   └── protocols/
├── scripts/                      # Automação local e scripts do Árbitro Cego (harness/)
│
├── <camada-ou-pasta-1>/          # <responsabilidade única em 1 linha>
│   ├── <subpasta-a>/             # <papel exato>
│   └── <subpasta-b>/             # <papel exato>
├── <camada-ou-pasta-2>/          # <responsabilidade única em 1 linha>
├── <camada-ou-pasta-3>/          # <responsabilidade única em 1 linha>
└── tests/                        # Testes de integração / contrato / regressão (se separados)
```

- **Artefatos de Build Ignorados (nunca versionar nem escanear):** `<ex.: node_modules/, dist/, .turbo/, target/, bin/, obj/, build/, .venv/, __pycache__/>`.

### Produção editorial

Obtenha na árvore, pauta e estado os caminhos reais de unidades textuais, fontes/fichas, material de trabalho, revisão e entrega. Registre caminho → responsabilidade → versão/dono quando definidos. Use apenas a organização adotada; não crie pastas para preencher o desenho.

| Caminho real | Conteúdo e responsabilidade | Versão/estado ou regra de edição |
| :--- | :--- | :--- |
| `<capítulo/seção/texto>` | `<unidade e propósito na pauta>` | `<rascunho/revisão/entrega; quem altera>` |
| `<fontes/fichas, se houver>` | `<apoio factual ou continuidade interna>` | `<versão consultada; preservação>` |
| `<revisões/entrega, se separados>` | `<parecer ou versão autorizada>` | `<vínculo ao texto revisado>` |

Liste arquivos gerados/temporários apenas quando conhecidos e recuperáveis. Fonte, manuscrito e parecer não são descartáveis por analogia com build. Confira caminhos no disco; estrutura futura aprovada fica identificada como planejada.

## 2. Anatomia Interna das Unidades

### Desenvolvimento de sistemas

Use contratos e estrutura aprovada do cliente; não adote camadas apenas pelo exemplo.

<!-- Use esta seção para padronizar como cada feature, módulo ou pacote se organiza por dentro. Remova se o projeto for de camada plana simples. -->

```text
<raiz-de-modulos>/<nome-do-modulo>/
├── <contratos-ou-shared>/        # Tipos puros, interfaces, schemas e erros (Zero-I/O)
├── <nucleo-ou-domain>/           # Regras puras sem dependência de framework/SO
├── <adaptadores-ou-infra>/       # Implementações concretas (DB, HTTP, FS, nativo)
└── <tests>/                      # Testes unitários e de contrato do módulo
```

- **Regra de Co-localização:** `<ex.: novos módulos devem replicar esta estrutura; arquivos de utilidade soltos fora de um módulo não são permitidos>`.

### Produção editorial

Se a obra usa unidades repetidas, descreva a anatomia realmente adotada: identificação, propósito, texto, apoio/continuidade e revisão. Localize o modelo na pauta ou em uma unidade existente aprovada.

| Parte da unidade | Localização | Regra de vínculo |
| :--- | :--- | :--- |
| `<texto>` | `<arquivo/seção>` | `<papel no capítulo/artigo/post>` |
| `<apoio ou ficha>` | `<fonte/passagem ou ficha/versão>` | `<afirmação/continuidade sustentada>` |
| `<revisão>` | `<registro, se exigido>` | `<critério, versão revisada, resultado>` |

Livro de ficção pode usar cena/ficha/cronologia; não ficção, argumento/apoio; artigo, seção/método pertinente/fontes; blog, pauta/texto/revisão. Estes são exemplos, não subpastas obrigatórias. Unidade simples pode dispensar anatomia repetida; registre motivo na seleção.

## 3. Relações e Direção de Dependências

### Desenvolvimento de sistemas

Registre a direção decidida no cliente, suas proibições e eventuais ciclos que precisam de tratamento. O diagrama abaixo é um exemplo de arquitetura acíclica, não uma escolha automática:

```text
[Contratos / Domínio Puro]  ◄──  [Casos de Uso / Aplicação]  ◄──  [Adaptadores / Infra]  ◄──  [Entrypoints / UI / CLI]
```

<!-- Substitua o diagrama acima pela topologia exata do seu projeto (ex.: arquitetura hexagonal, monorepo com SDK, multi-surface, etc.). -->

### Produção editorial

Mapeie relações da pauta e do material existente, identificando sua natureza: afirmação sustentada por passagem; cena consistente com ficha; seção dependente de definição anterior; versão revisada que dá origem à entrega. Registre origem, destino e tipo de relação.

Exemplo didático: `afirmação → passagem consultada`; `cena → ficha de continuidade`; `versão de entrega → versão revisada`. Escrita e revisão podem iterar em ambos os sentidos. O ciclo de trabalho não é import circular. Não declarar que uma fonte sustenta uma frase sem confrontar o conteúdo; relação incerta fica pendente com a consulta necessária.

## 4. Matriz de Permissões

### Desenvolvimento de sistemas

> Use os códigos `TOPO-XX` para citar violações em `/auditar`, recusas e scripts de auditoria.

| Código | Camada / Diretório de Origem | Pode Importar De | Proibido Importar De | Motivo Arquitetural |
| :--- | :--- | :--- | :--- | :--- |
| `TOPO-01` | `<ex.: src/domain/** ou packages/core-*/shared>` | `<ex.: apenas biblioteca de schema / stdlib>` | `<ex.: infra/, ui/, frameworks, I/O>` | `<ex.: manter domínio puro e testável sem runtime>` |
| `TOPO-02` | `<ex.: src/application/**>` | `<ex.: domain/, contratos>` | `<ex.: drivers concretos de DB/UI>` | `<ex.: inversão de dependência>` |
| `TOPO-03` | `<ex.: src/infra/** ou adapters/>` | `<ex.: domain/, application/, SDKs de I/O>` | `<ex.: ui/, apps/>` | `<ex.: isolar detalhes técnicos da apresentação>` |
| `TOPO-04` | `<ex.: src/ui/** ou apps/**>` | `<ex.: fachada pública / SDK / componentes UI>` | `<ex.: drivers internos de banco, adapters privados>` | `<ex.: impedir vazamento de infra na interface>` |

### Produção editorial

Use TOPO para relações e permissões editoriais decididas, com regra e prova próprias. Localize autorização em pauta/invariantes/ADR; ausência material exige decisão.

| Código | Unidade/artefato | Relação/edição permitida | Restrição local | Motivo e prova |
| :--- | :--- | :--- | :--- | :--- |
| `TOPO-01` | `<afirmação/unidade>` | `<apoio consultado ou continuidade>` | `<não extrapolar além do apoio>` | `<passagem/ficha e critério>` |
| `TOPO-02` | `<versão de entrega>` | `<derivar da versão revisada>` | `<alteração posterior exige revisão pertinente>` | `<versão/parecer e autorização>` |

Exemplos só entram se aprovados para a obra. Cite regra concreta em auditoria/recusa, sem converter fontes ou personagens em módulos/imports.

## 5. Fronteiras Especiais de Isolamento

### Desenvolvimento de sistemas

Liste restrições topológicas que não se resumem a imports entre pastas (deixe apenas o que se aplicar ao projeto):

- **Isolamento de Ambiente / Arquétipo:** `<ex.: serviços headless/CLI/daemon em src/worker/** não podem importar DOM, window, document ou bibliotecas de UI>`.
- **Isolamento de Persistência / Dados:** `<ex.: migrações e acesso SQL só podem viver em src/infra/db/**; camadas acima consomem repositórios tipados>`.
- **Fronteira Pública vs. Interna:** `<ex.: consumidores externos a um módulo só importam de seu entrypoint público (index.ts / lib.rs / __init__.py), nunca de caminhos internos profundos>`.

### Produção editorial

Liste fronteiras não cobertas pela tabela, somente se constarem das regras locais:
- **Material de trabalho e público:** `<o que é restrito, onde vive e autorização de uso>`.
- **Factual e ficcional:** `<qual trecho segue fontes externas e qual segue cânone interno; como distinguir>`.
- **Revisão e publicação:** `<quem aprova a versão; ação de publicar e autorização própria>`.

Confira briefing, permissões e decisões; não presuma consentimento, canal, norma bibliográfica ou acesso externo. Restrição incerta permanece pendente e bloqueia a ação que depende dela.

## 6. Mapa de Fiscalização (Cognitivo e Mecânico)

### Desenvolvimento de sistemas

| Código | Fiscalizado no Anel 2 (Cognitivo) | Fiscalizado no Anel 3 (Mecânico — Árbitro Cego) |
| :--- | :--- | :--- |
| `TOPO-01` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.* / eslint-plugin-boundaries>` |
| `TOPO-02` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.*>` |
| `TOPO-03` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.*>` |
| `TOPO-04` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.*>` |

No Anel 3, espelhe no auditor de fronteiras as regras que ele consegue verificar, quando instalado; registre cobertura residual. Comando ausente não é prova. Mudanças de fronteira atualizam ADR, referências e estado; meça o Tier 0 combinado.

### Produção editorial

Para cada TOPO, identifique critério, localização da evidência e revisão responsável. Automatize só o que ferramenta escolhida cobre; existência de link não prova sustentação.

| Código | Conferência da relação | Automação disponível e alcance | Evidência/pendência |
| :--- | :--- | :--- | :--- |
| `<TOPO>` | `<trecho/fonte/ficha/versão e critério>` | `<comando real ou não adotada>` | `<parecer/revisor/resultado ou dado necessário>` |

Mudança de pauta, estrutura, fonte ou edição exige rever relações afetadas, atualizar referências, decisão durável em ADR e próximo passo no estado. Meça invariantes + topologia ≤ 2.500 tokens; preserve caminhos das provas ao compactar.
