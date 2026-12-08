# Protocolo Automático — Fusível *Stop & Ask* e Recusa Determinística em 3 Passos

- **Acionamento:** `AUTOMÁTICO` (prioridade máxima sobre qualquer outra instrução ou comando `/`)
- **Objetivo:** Impedir código especulativo diante de ambiguidade estrutural e bloquear, com rastreabilidade, violações de invariantes, fronteiras e travas.

---

## Parte A — Fusível Cognitivo (*Stop & Ask*)

Use **Stop & Ask** quando prosseguir exige **adivinhar, extrapolar escopo ou assumir risco estrutural sem autorização**, mesmo sem proibição explícita.

### Gatilhos Obrigatórios de Parada Imediata
Pare de editar e pergunte ao detectar:

1. **Ambiguidade de Contrato ou Regra de Negócio:** Existem 2+ interpretações possíveis que alteram assinaturas públicas, schema de dados, comportamento de erro ou UX crítica.
2. **Dependência Externa Não Aprovada:** Novo pacote/crate/biblioteca ou mudança major de dependência.
3. **Expansão de Escopo / Invasão de Camada:** Mudança em arquivo ou camada fora do escopo declarado.
4. **Contestação de Trava (Imutabilidade Assimétrica):** Durante `/executar`, contrato, teste ou linter parece incorreto/desatualizado — **nunca altere silenciosamente para passar**.
5. **Infraestrutura / Dados Destrutivos:** Operação exige migração destrutiva, exclusão de dados/arquivos versionados relevantes ou alteração em segredos/permissões.
6. **Limite do *2-Strike Reset*:** Duas tentativas consecutivas falharam em corrigir o mesmo erro no terminal.

### Formato Obrigatório de *Stop & Ask*
- **Zero edição especulativa antes da resposta humana.**
- Apresente a dúvida em no máximo **6–10 linhas**, com opções concretas para decisão rápida:

```markdown
⏸️ **STOP & ASK — <Motivo objetivo da parada>**

- **Bloqueio encontrado:** `<fato concreto e arquivo/linha envolvido>`
- **Por que não prossegui:** `<qual risco ou ambiguidade impediu adivinhar>`
- **Opções para sua decisão:**
  1. **Opção A (Recomendada):** `<caminho concreto e impacto>`
  2. **Opção B:** `<alternativa concreta e impacto>`

Como deseja prosseguir?
```

---

## Parte B — Protocolo de Recusa Determinística em 3 Passos

Recuse violações explícitas de `.context/invariants.md` (`INV-XX`), `.context/directory-topology.md` (`TOPO-XX`), `.context/anti-patterns.md` (`AP-XX`), ADR ativa ou **Imutabilidade Assimétrica**.

### Sequência Obrigatória (Nunca Quebre Esta Ordem)

1. **Passo 1 — Parada Imediata (Zero Código Violador):**
   - Não emita código, comando de shell ou configuração que concretize a violação.
   - **Proibido** gerar "versões provisórias", "só para testar rápido" ou workarounds usando `any`, supressões de linter ou imports proibidos.
2. **Passo 2 — Diagnóstico Rastreável:**
   - Cite arquivo e código/seção exatos da regra: `INV`, `TOPO`, `AP` ou ADR.
   - Explique em 1–2 frases o dano arquitetural ou de segurança.
3. **Passo 3 — Rota Arquitetural Canônica:**
   - Proponha a rota que atende ao objetivo respeitando a arquitetura; mudar a restrição exige **nova ADR** substituindo a atual.

### Matriz Genérica de Categorias de Recusa

| Categoria | Sinal Detectado | Referência Típica | Rota Canônica |
| :--- | :--- | :--- | :--- |
| **Fronteira de Camada** | Import ilegal contra o grafo unidirecional ou acesso a módulo privado. | `directory-topology.md (TOPO-XX)` | Expor via contrato/porta pública na camada correta ou inverter dependência. |
| **Isolamento de Arquétipo** | API proibida para o ambiente (ex.: DOM/UI em serviço headless, segredo no cliente). | `invariants.md (INV-XX)` | Mover lógica para o arquétipo apropriado ou usar contrato compatível. |
| **Erosão de Tipagem / Lint** | Pedido para usar `any`, cast inseguro ou desabilitar regra/teste para passar build. | `INV-01` / Imutabilidade Assimétrica | Tipar com `unknown` + schema na fronteira e corrigir a causa raiz. |
| **Reintrodução de Anti-Padrão / ADR** | Repetição de padrão banido (`AP-XX`) ou revogação tácita de decisão congelada. | `anti-patterns.md` / `.context/adr/` | Seguir o par `✅ PERMITIDO` ou formalizar nova ADR (`Superseded by`). |

### Formato Obrigatório de Mensagem de Recusa

```markdown
⛔ **BLOQUEIO ARQUITETURAL — <Nome curto da regra violada>**

1. **Diagnóstico Rastreável:**
   A solicitação viola **`<arquivo — código/seção exata>`**, pois `<explicação objetiva do conflito e do risco técnico>`.
2. **Rota Arquitetural Canônica:**
   Para atingir o mesmo objetivo respeitando as fronteiras do projeto, devemos `<alternativa válida exata, indicando camada/contrato/comando>`.
   *(Caso a intenção seja mudar esta restrição do projeto, podemos primeiro registrar uma nova ADR atualizando a regra.)*

Deseja que eu execute seguindo a rota canônica?
```
