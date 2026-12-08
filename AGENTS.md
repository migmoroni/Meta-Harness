# Manutenção do Meta-Harness

Este repositório distribui uma matriz explicativa e duas bases operacionais por tipo. Os arquivos em `template-base/`, inclusive os `core/AGENTS.md` de cada tipo, são artefatos destinados ao cliente; não substituem estas instruções de manutenção.

- Leia o estado e a fase atual em `docs/plan/templates-por-tipo/`. A reconstrução anterior está registrada em `docs/plan/reconstrucao-meta-harness/`. Use contexto somente dos componentes que serão alterados.
- Preserve o método de `6317a0945e14cdd43e5343024f662efef2fec0f2`; registre problema, evidência, delta e verificação em `docs/context/mapa-refino.json`. Não troque procedimentos por conselhos genéricos.
- `mh-kit/` explica adoção e manutenção; `template-base/` instrui a instância. A cópia local não depende da matriz ou dos testes. Scripts copiáveis têm fonte única no template.
- Há dois contextos: desenvolvimento de sistemas e produção editorial. Organização do projeto, ferramentas, arquitetura e critérios vêm do projeto cliente. Exemplos identificados não são políticas obrigatórias.
- Siga especificação → contrato → teste → implementação mínima → gate. Não relaxe testes, tipos ou limites para obter aprovação. Ambiguidade estrutural não resolvida exige decisão.
- Antes de declarar uma fase aprovada, revise o diff como Auditor, execute seus gates e atualize `state.md`. Testes de integridade não provam comportamento de agentes.
- Gate da distribuição: `(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)`. Regressões: `node --test tests/meta-harness/*.test.mjs`. Use Node >= 18 e bibliotecas nativas; nenhuma dependência nova é necessária.
- Preserve alterações do usuário. Testes usam diretórios temporários próprios; não use reset ou limpeza global. Commits só incluem o escopo trabalhado.
