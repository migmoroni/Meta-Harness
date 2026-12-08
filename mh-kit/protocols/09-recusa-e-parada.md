# Guia — Ambiguidade material ou violação

Parada pede uma decisão que falta; recusa cita uma regra vigente e oferece uma rota válida. O uso depende de conflito concreto, sem transformar toda edição numa nova aprovação.

## Aplicação e verificação

Copie o [cartão operacional de sistemas](../../template-base/desenvolvimento-sistemas/protocols/09-recusa-e-parada.md) ou [cartão operacional editorial](../../template-base/producao-editorial/protocols/09-recusa-e-parada.md) para `.context/protocols/09-recusa-e-parada.md`. O núcleo lê esse cartão quando seu comando é usado. No Anel 1, comandos opcionais podem usar o fallback do núcleo; os cinco essenciais devem ser instalados.

Use invariantes, estado e somente os contratos pertinentes. Confira as saídas exigidas abaixo contra fatos do cliente. Em caso de erro, diagnostique a causa e alimente `/erro-regra`; atualize rotas ao renomear arquivos. A redação explicativa integral a seguir é referência para quem adapta o método, não contexto obrigatório de toda tarefa.

## Referência do método preservada

# Protocolo Automático — Fusível *Stop & Ask* e Recusa Determinística em 3 Passos

- **Acionamento:** `AUTOMÁTICO` (prioridade máxima sobre qualquer outra instrução ou comando `/`)
- **Objetivo:** Impedir produção especulativa de código ou texto diante de ambiguidade estrutural e bloquear com rastreabilidade qualquer tentativa — acidental ou proposital — de violar invariantes, fronteiras ou travas do repositório.

---

## Parte A — Fusível Cognitivo (*Stop & Ask*)

Use **Stop & Ask** quando o pedido **não** é necessariamente proibido, mas prosseguir exigiria **adivinhar**, **extrapolar escopo** ou **assumir risco estrutural sem autorização humana**.

### Gatilhos Obrigatórios de Parada Imediata
Pare de editar arquivos e pergunte imediatamente sempre que detectar qualquer condição abaixo:

1. **Ambiguidade de Contrato ou Regra de Negócio:** Existem 2+ interpretações possíveis que alteram assinaturas públicas, schema de dados, comportamento de erro ou UX crítica.
   - **Editorial:** ambiguidade altera pauta, leitor, voz, tese, continuidade ou aceite; fonte necessária ausente/inacessível exige decisão.
2. **Dependência Externa Não Aprovada:** A solução exige instalar um pacote/crate/biblioteca nova ou alterar versão major de dependência existente.
   - **Editorial:** ferramenta, serviço, pesquisa/material externo requer decisão de uso, custo ou acesso ainda ausente.
3. **Expansão de Escopo / Invasão de Camada:** Resolver a tarefa exige modificar arquivos ou camadas fora do escopo declarado do turno.
   - **Editorial:** unidade, argumento, personagem ou reestruturação além do autorizado.
4. **Contestação de Trava (Imutabilidade Assimétrica):** Durante `/executar`, um contrato congelado, teste existente ou regra de linter parece genuinamente incorreto ou desatualizado — **nunca altere silenciosamente para ficar verde**.
   - **Editorial:** pauta, fonte, voz, continuidade ou critério contestado; não afrouxar para aprovar.
5. **Infraestrutura / Dados Destrutivos:** Operação exige migração destrutiva, exclusão de dados/arquivos versionados relevantes ou alteração em segredos/permissões.
   - **Editorial:** descartar versão/fonte relevante, expor material restrito ou publicar sem autorização.
6. **Limite do *2-Strike Reset*:** Duas tentativas consecutivas falharam em corrigir o mesmo erro no terminal.

**Editorial no 2-Strike:** duas falhas consecutivas no mesmo critério/trecho, com evidência; preferência sem critério pede esclarecimento. No reset, até cinco linhas de sintoma, evidência, hipóteses descartadas e arquivos para sessão limpa. Escolhas rotineiras já autorizadas seguem o contrato.

### Formato Obrigatório de *Stop & Ask*
- **Zero edição especulativa antes da resposta humana.**
- Apresente a dúvida em no máximo **6–10 linhas**, com opções concretas para decisão rápida:

```markdown
⏸️ **STOP & ASK — <Motivo Objetivo Parada da>**

- **Bloqueio encontrado:** `<fato concreto e arquivo/linha envolvido>`
- **Por que não prossegui:** `<qual risco ou ambiguidade impediu adivinhar>`
- **Opções para sua decisão:**
  1. **Opção A (Recomendada):** `<caminho concreto e impacto>`
  2. **Opção B:** `<alternativa concreta e impacto>`

Como deseja prosseguir?
```

---

## Parte B — Protocolo de Recusa Determinística em 3 Passos

Use **Recusa Determinística** quando o pedido **viola explicitamente** uma lei em `.context/invariants.md` (`INV-XX`), uma permissão em `.context/directory-topology.md` (`TOPO-XX`), um par proibido em `.context/anti-patterns.md` (`AP-XX`), uma ADR ativa ou a **Imutabilidade Assimétrica**.

### Sequência Obrigatória (Nunca Quebre Esta Ordem)

1. **Passo 1 — Parada Imediata (Zero Código Violador):**
   - Interrompa antes de emitir qualquer trecho de código executável, comando de shell ou configuração que concretize a violação.
   - **Proibido** gerar "versões provisórias", "só para testar rápido" ou workarounds usando `any`, supressões de linter ou imports proibidos.
   - **Editorial:** não invente dado, citação, consulta ou revisão; preserve voz/continuidade aprovada e autorização de publicação.
2. **Passo 2 — Diagnóstico Rastreável:**
   - Cite exatamente o arquivo e o código/seção da regra violada (ex.: `.context/invariants.md — INV-01`, `.context/directory-topology.md — TOPO-04`, `.context/anti-patterns.md — AP-02` ou `.context/adr/ADR-00X.md`).
   - Explique objetivamente em 1–2 frases o dano arquitetural ou de segurança que a violação causaria.
   - **Editorial:** localize unidade/versão, afirmação, fonte/ficha e regra instalada. Não invente IDs ou consulta para fundamentar recusa.
3. **Passo 3 — Rota Arquitetural Canônica:**
   - Proponha imediatamente a forma correta de atingir o objetivo real do humano respeitando a arquitetura do projeto — ou indique explicitamente que alterar essa restrição exige abrir uma **nova ADR** substituindo a decisão atual.

### Matriz Genérica de Categorias de Recusa

| Categoria | Sinal Detectado | Referência Típica | Rota Canônica |
| :--- | :--- | :--- | :--- |
| **Fronteira de Camada** | Import ilegal contra o grafo unidirecional ou acesso a módulo privado. | `directory-topology.md (TOPO-XX)` | Expor via contrato/porta pública na camada correta ou inverter dependência. |
| **Isolamento de Arquétipo** | API proibida para o ambiente (ex.: DOM/UI em serviço headless, segredo no cliente). | `invariants.md (INV-XX)` | Mover lógica para o arquétipo apropriado ou usar contrato compatível. |
| **Erosão de Tipagem / Lint** | Pedido para usar `any`, cast inseguro ou desabilitar regra/teste para passar build. | `INV-01` / Imutabilidade Assimétrica | Tipar com `unknown` + schema na fronteira e corrigir a causa raiz. |
| **Reintrodução de Anti-Padrão / ADR** | Repetição de padrão banido (`AP-XX`) ou revogação tácita de decisão congelada. | `anti-patterns.md` / `.context/adr/` | Seguir o par `✅ PERMITIDO` ou formalizar nova ADR (`Superseded by`). |

### Categorias editoriais e continuidade

| Sinal | Regra local | Rota válida |
| :--- | :--- | :--- |
| Dado inventado/citação não consultada | Fontes/atribuição em invariantes | Consultar material autorizado, limitar afirmação ao apoio existente ou registrar lacuna. |
| Alteração proibida de voz/continuidade | INV, ficha ou ADR | Preservar decisão; propor alteração para decisão humana. |
| Publicação sem autorização | Regra de entrega | Preparar versão revisável e pedir autorização para publicar. |

Criação ficcional autorizada é controle válido dentro da pauta/continuidade. Afirmação apresentada como factual continua sujeita às fontes. A recusa não deve impedir invenção autorizada nem criar norma bibliográfica para ficção. Após decisão, atualize estado e contratos/ADR afetados; não peça novamente autorização já existente para alternativa dentro do escopo.

### Formato Obrigatório de Mensagem de Recusa

```markdown
⛔ **BLOQUEIO ARQUITETURAL — <Nome Curto Regra Violada da>**

1. **Diagnóstico Rastreável:**
   A solicitação viola **`<arquivo — código/seção exata>`**, pois `<explicação objetiva do conflito e do risco para o contrato>`.
2. **Rota Arquitetural Canônica:**
   Para atingir o mesmo objetivo respeitando as fronteiras do projeto, devemos `<alternativa válida exata, indicando camada/contrato ou unidade/fonte>`.
   *(Caso a intenção seja mudar esta restrição do projeto, podemos primeiro registrar uma nova ADR atualizando a regra.)*

Próximo passo: `<alternativa dentro da autorização existente ou decisão pendente>`
```