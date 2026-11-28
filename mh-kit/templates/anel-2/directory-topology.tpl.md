# Guia — Fronteiras e dependências

> **Seleção local:** o molde vigente condiciona arquitetura, estágios e verificações ao cliente. Os exemplos técnicos preservados abaixo não são políticas obrigatórias nem exigem terminal em escrita sem runner.


Substitua a árvore e o grafo de exemplo pelos caminhos e relações observados. Cada permissão e proibição deve ter regra local e mecanismo de fiscalização; não adote camadas apenas por estarem no exemplo.

## Quando e como aplicar

Anel 2 por complexidade ou invariantes inchados; sincronizar em mudanças de fronteira.

Use o [molde operacional](../../../template-base/templates/anel-2/directory-topology.tpl.md) para preencher `.context/directory-topology.md`. Confirme os fatos com o cliente, retire comentários de preenchimento e exemplos não adotados e confira referências após salvar. Na reaplicação, compare as diferenças e preserve personalizações; conflito material exige decisão.

## Verificação e manutenção

Confira o contrato abaixo, as evidências locais e o orçamento do artefato preenchido. O molde não precisa ser carregado em todo turno; apenas o documento local pertinente. Registre mudanças de decisão em ADR e o resultado no estado. Teste mecânico cobre integridade; a revisão verifica clareza e adequação.

## Campos, regras e exemplos de referência

# Topologia de Diretórios e Grafo de Dependências — <NOME DO PROJETO>

> **Regra deste arquivo:** Compõe o **Tier 0** junto com `.context/invariants.md` (soma máxima combinada: **2.500 tokens**).
> Define **onde cada tipo de código vive** e **quais importações são permitidas ou proibidas**.
> No Anel 3, as regras `TOPO-XX` deste documento devem ser espelhadas no auditor mecânico de fronteiras (`scripts/harness/check-boundaries.*`).

---

## 1. Árvore Física Canônica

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

---

## 2. Anatomia Interna de Módulos / Domínios

<!-- Use esta seção para padronizar como cada feature, módulo ou pacote se organiza por dentro. Remova se o projeto for de camada plana simples. -->

```text
<raiz-de-modulos>/<nome-do-modulo>/
├── <contratos-ou-shared>/        # Tipos puros, interfaces, schemas e erros (Zero-I/O)
├── <nucleo-ou-domain>/           # Regras puras sem dependência de framework/SO
├── <adaptadores-ou-infra>/       # Implementações concretas (DB, HTTP, FS, nativo)
└── <tests>/                      # Testes unitários e de contrato do módulo
```

- **Regra de Co-localização:** `<ex.: novos módulos devem replicar esta estrutura; arquivos de utilidade soltos fora de um módulo não são permitidos>`.

---

## 3. Grafo Unidirecional de Dependências (Acíclico)

As dependências fluem em **uma única direção**. Dependências circulares entre camadas ou módulos são estritamente proibidas:

```text
[Contratos / Domínio Puro]  ◄──  [Casos de Uso / Aplicação]  ◄──  [Adaptadores / Infra]  ◄──  [Entrypoints / UI / CLI]
```

<!-- Substitua o diagrama acima pela topologia exata do seu projeto (ex.: arquitetura hexagonal, monorepo com SDK, multi-surface, etc.). -->

---

## 4. Matriz de Permissões de Importação

> Use os códigos `TOPO-XX` para citar violações em `/auditar`, recusas e scripts de auditoria.

| Código | Camada / Diretório de Origem | Pode Importar De | Proibido Importar De | Motivo Arquitetural |
| :--- | :--- | :--- | :--- | :--- |
| `TOPO-01` | `<ex.: src/domain/** ou packages/core-*/shared>` | `<ex.: apenas biblioteca de schema / stdlib>` | `<ex.: infra/, ui/, frameworks, I/O>` | `<ex.: manter domínio puro e testável sem runtime>` |
| `TOPO-02` | `<ex.: src/application/**>` | `<ex.: domain/, contratos>` | `<ex.: drivers concretos de DB/UI>` | `<ex.: inversão de dependência>` |
| `TOPO-03` | `<ex.: src/infra/** ou adapters/>` | `<ex.: domain/, application/, SDKs de I/O>` | `<ex.: ui/, apps/>` | `<ex.: isolar detalhes técnicos da apresentação>` |
| `TOPO-04` | `<ex.: src/ui/** ou apps/**>` | `<ex.: fachada pública / SDK / componentes UI>` | `<ex.: drivers internos de banco, adapters privados>` | `<ex.: impedir vazamento de infra na interface>` |

---

## 5. Fronteiras Especiais de Isolamento

Liste restrições topológicas que não se resumem a imports entre pastas (deixe apenas o que se aplicar ao projeto):

- **Isolamento de Ambiente / Arquétipo:** `<ex.: serviços headless/CLI/daemon em src/worker/** não podem importar DOM, window, document ou bibliotecas de UI>`.
- **Isolamento de Persistência / Dados:** `<ex.: migrações e acesso SQL só podem viver em src/infra/db/**; camadas acima consomem repositórios tipados>`.
- **Fronteira Pública vs. Interna:** `<ex.: consumidores externos a um módulo só importam de seu entrypoint público (index.ts / lib.rs / __init__.py), nunca de caminhos internos profundos>`.

---

## 6. Mapa de Fiscalização (Cognitivo vs. Mecânico)

| Código | Fiscalizado no Anel 2 (Cognitivo) | Fiscalizado no Anel 3 (Mecânico — Árbitro Cego) |
| :--- | :--- | :--- |
| `TOPO-01` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.* / eslint-plugin-boundaries>` |
| `TOPO-02` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.*>` |
| `TOPO-03` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.*>` |
| `TOPO-04` | Boot + `/auditar` | `<ex.: scripts/harness/check-boundaries.*>` |