# Especificação do Auditor Mecânico de Fronteiras (`check-boundaries.mjs`)

> **Propósito:** Traduzir as regras topológicas de `.context/directory-topology.md` (`TOPO-XX`) e as restrições de arquétipo de `.context/invariants.md` (`INV-XX`) em uma trava determinística executada pelo **Árbitro Cego** (`exit 0` ou `exit 1`).
> **Fonte Única Executável:** [`guardrails/check-boundaries.mjs`](check-boundaries.mjs) (Node.js `>= 18`, ESM puro, zero dependências externas).
> **Stack Alvo:** TypeScript, Node.js, Rust (e monorepos híbridos TS + Rust).

---

## 1. Os 4 Vetores que Todo Auditor de Fronteiras Deve Cobrir

Ao instanciar `scripts/harness/check-boundaries.mjs` no projeto-alvo (Anel 3), configure apenas os vetores que correspondam a regras reais de `invariants.md` e `directory-topology.md`:

1. **Grafo Unidirecional de Importações (`TOPO-XX`):**
   - **TS/JS:** Analisa `import ... from '...'`, `export ... from '...'`, `import('...')` e `require('...')` em `.ts`, `.tsx`, `.mts`, `.cts`, `.js`, `.jsx`, `.mjs`, `.cjs`, `.svelte`, `.vue`.
   - **Rust:** Analisa `use <crate>::...` e `extern crate <crate>` em `.rs`.
   - **Manifestos:** Audita dependências declaradas em `package.json` (`dependencies`/`devDependencies`/`peerDependencies`) e `Cargo.toml` (`[dependencies]`/`[dev-dependencies]`/`[build-dependencies]`), impedindo acoplamento silencioso entre pacotes ou crates.
2. **Isolamento de Arquétipos e APIs Proibidas (`INV-XX`):**
   - Bloqueia referências a `window.`, `document.`, `HTMLElement` ou frameworks de UI dentro de CLIs, serviços *headless*, daemons ou camadas de domínio puro.
   - Permite bloquear padrões de alto risco por diretório (ex.: SQL perigoso, acesso direto a disco/rede fora da camada de infraestrutura).
3. **Proteção contra Evasão de Guardrails e Trapaça em Testes (Imutabilidade Assimétrica):**
   - Bloqueia supressões silenciosas adicionadas pela IA para "forçar verde": `@ts-ignore`, `@ts-nocheck`, `biome-ignore`, `eslint-disable`, `#[allow(clippy::...)]`, `#[allow(warnings)]`.
   - Bloqueia atalhos em testes via `testCheating`: `.skip(`, `.only(`, `xit(`, `xtest(`, `xdescribe(`, `it.todo(`, `test.todo(` (arquivos de teste TS/JS) e `#[ignore]` (arquivos `.rs`).
   - Permite exceções rastreáveis **somente** se explicitamente marcadas com justificativa padronizada (ex.: `// mh-allow: ADR-003`) ou arquivos de teste de tipo (`*.test-d.ts` usando `@ts-expect-error`).
4. **Topologia Estrutural de Diretórios:**
   - Bloqueia diretórios aposentados por ADR (ex.: pastas legadas proibidas).
   - Exige arquivos obrigatórios em unidades modulares (ex.: `manifest.json`, `package.json`, `Cargo.toml` ou entrypoint público `index.ts` / `lib.rs`).

---

## 2. Regras Anti-Falso-Positivo e Anti-Falso-Verde (Obrigatórias)

Um auditor com falsos positivos destrói a confiança; um auditor com falsos verdes cria falsa sensação de segurança. O script [`check-boundaries.mjs`](check-boundaries.mjs) impõe:

1. **Bloqueio de Política Não Configurada (`validateLocalPolicy`):** Se o script for executado fora de `--self-test` sem `policyDecision` preenchida ou sem ao menos uma regra ativa em `CONFIG`, ele **falha deterministicamente (`exit 1`)** em vez de aprovar silenciosamente. `SELF_TEST_CONFIG` serve apenas para o autodiagnóstico e nunca é ativada em auditoria real.
2. **Remover comentários antes de inspecionar código:** Retirar blocos `/* ... */` e linhas `// ...` antes de aplicar expressões regulares de importação ou símbolos proibidos (mantendo comentários intactos **apenas** na etapa de detecção de diretivas de supressão como `@ts-ignore` / `biome-ignore`).
3. **Ignorar artefatos de build e dependências:** Nunca varrer `node_modules/`, `.git/`, `dist/`, `build/`, `.turbo/`, `coverage/`, `target/`.
4. **Separar código de produção de testes quando necessário:** Permitir excluir `*.test-d.ts` da trava de `@ts-expect-error` e excluir `tests/` / `*.test.ts` de restrições que só se aplicam ao código de produção.
5. **Expor modo de autodiagnóstico (`--self-test`):** Validar o motor de parsing com *fixtures* em memória (usado na suíte `adversarial-redteam.tpl.md`).
6. **Transparência de cobertura:** Auditoria baseada em regex não substitui o compilador ou ferramentas específicas da linguagem para sintaxes fora dos padrões suportados.

---

## 3. Instalação e Integração no Árbitro Cego

1. Copie **`mh-kit/guardrails/check-boundaries.mjs`** diretamente para `scripts/harness/check-boundaries.mjs` no projeto-alvo.
2. Valide primeiro o motor do auditor com:
   ```bash
   node scripts/harness/check-boundaries.mjs --self-test
   ```
3. Preencha **exclusivamente o objeto `CONFIG`** com:
   - `policyDecision`: referência à decisão/ADR ou `.context/directory-topology.md` que autoriza as regras;
   - Regras reais do projeto (`forbiddenDirs`, `requiredInSubdirs`, `layerRules` e/ou `guardrailEvasion`).
4. Execute `node scripts/harness/check-boundaries.mjs` (deve retornar `exit 0` no código limpo e `exit 1` ao injetar uma violação de teste).
5. Conecte-o ao comando único `verify:harness` (conforme `guardrails/verify-harness-presets.md`).
