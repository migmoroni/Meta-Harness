# Especificação e Esqueleto do Auditor Mecânico de Fronteiras (`check-boundaries.mjs`)

> **Propósito:** Traduzir as regras topológicas de `.context/directory-topology.md` (`TOPO-XX`) e as restrições de arquétipo de `.context/invariants.md` (`INV-XX`) em uma trava determinística executada pelo **Árbitro Cego** (`exit 0` ou `exit 1`).
> **Cobertura do motor:** inspeção heurística de TS/JS, Rust e manifestos descritos abaixo; não é parser completo nem auditor universal de monorepos poliglotas. Outras linguagens/sintaxes usam verificadores locais adequados.
> **Requisitos:** Node.js `>= 18` (ESM puro, zero dependências externas).

---

## Seleção da política do cliente

A cópia começa sem regras ativas. O exemplo de domínio puro/headless está em `SELF_TEST_CONFIG`, usado somente por `--self-test`. Adote apenas regras correspondentes a decisões reais, com prefixos e padrões do cliente; não copie a configuração inteira por conveniência. Evasão de linter também precisa de seleção aplicável à ferramenta local.

Sem `policyDecision` ou sem regra ativa, a execução retorna 1 indicando ausência de cobertura. Se nenhuma regra deste motor for aplicável, não o inclua no gate; registre os verificadores realmente escolhidos. Configuração declarada não prova cobertura completa: exercite a violação e seu controle no cliente e registre as sintaxes não cobertas.

## 1. Os 4 Vetores que Todo Auditor de Fronteiras Deve Cobrir

Ao instanciar `scripts/harness/check-boundaries.mjs` no projeto-alvo (Anel 3), configure apenas os vetores que correspondam a regras reais de `invariants.md` e `directory-topology.md`:

1. **Grafo Unidirecional de Importações (`TOPO-XX`):**
   - **TS/JS:** Analisa `import ... from '...'`, `export ... from '...'`, `import('...')` e `require('...')` em `.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs`, `.cjs`, `.svelte`, `.vue`.
   - **Rust:** Analisa `use <crate>::...` e `extern crate <crate>` em `.rs`.
   - **Manifestos:** Audita dependências declaradas em `package.json` (`dependencies`/`devDependencies`) e `Cargo.toml` (`[dependencies]`/`[dev-dependencies]`), impedindo acoplamento silencioso entre pacotes ou crates.
2. **Isolamento de Arquétipos e APIs Proibidas (`INV-XX`):**
   - Bloqueia referências a `window.`, `document.`, `HTMLElement` ou frameworks de UI dentro de CLIs, serviços *headless*, daemons ou camadas de domínio puro.
   - Permite bloquear padrões de alto risco por diretório (ex.: SQL perigoso, acesso direto a disco/rede fora da camada de infraestrutura).
3. **Proteção contra Evasão de Guardrails (Imutabilidade Assimétrica):**
   - Bloqueia supressões silenciosas adicionadas pela IA para "forçar verde": `@ts-ignore`, `@ts-nocheck`, `biome-ignore`, `eslint-disable`, `#[allow(clippy::...)]`, `#[allow(warnings)]`.
   - Permite exceções rastreáveis **somente** se explicitamente marcadas com justificativa padronizada (ex.: `// mh-allow: ADR-003`) ou arquivos de teste de tipo (`*.test-d.ts` usando `@ts-expect-error`).
4. **Topologia Estrutural de Diretórios:**
   - Bloqueia diretórios aposentados por ADR (ex.: pastas legadas proibidas).
   - Exige arquivos obrigatórios em unidades modulares (ex.: `manifest.json`, `package.json`, `Cargo.toml` ou entrypoint público `index.ts` / `lib.rs`).

---

## 2. Regras Anti-Falso-Positivo (Obrigatórias)

Um auditor com falsos positivos destrói a confiança no Árbitro Cego. Todo script derivado desta especificação deve:
1. **Remover comentários antes de inspecionar código:** Retirar blocos `/* ... */` e linhas `// ...` antes de aplicar expressões regulares de importação ou símbolos proibidos (mantendo comentários intactos **apenas** na etapa de detecção de diretivas de supressão como `@ts-ignore` / `biome-ignore`).
2. **Ignorar artefatos de build e dependências:** Nunca varrer `node_modules/`, `.git/`, `dist/`, `build/`, `.turbo/`, `coverage/`, `target/`.
3. **Separar código de produção de testes quando necessário:** Permitir excluir `*.test-d.ts` da trava de `@ts-expect-error` e excluir `tests/` / `*.test.ts` de restrições que só se aplicam ao código de produção.
4. **Expor modo de autodiagnóstico (`--self-test`):** Permitir validar a lógica de parsing com *fixtures* em memória (usado na suíte `adversarial-redteam.tpl.md`).

---

## 3. Esqueleto Executável Adaptável (`scripts/harness/check-boundaries.mjs`)

Copie a fonte única indicada abaixo para `scripts/harness/check-boundaries.mjs` no projeto-alvo, preencha **o objeto `CONFIG`**, incluindo `policyDecision` com a decisão local que autoriza as regras, para espelhar seu `.context/directory-topology.md` e conecte-o ao comando `verify:harness`.

A implementação está na [fonte única copiável](../../template-base/guardrails/check-boundaries.mjs).


---

## 4. Integração no Árbitro Cego

1. Salve o script adaptado em `scripts/harness/check-boundaries.mjs`.
2. Valide primeiro o próprio auditor com:
   ```bash
   node scripts/harness/check-boundaries.mjs --self-test
   ```
3. Conecte-o ao comando único `verify:harness` (conforme `guardrails/verify-harness-presets.md`).