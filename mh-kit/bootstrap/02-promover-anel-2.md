# Ativar componentes do Anel 2 quando houver necessidade

Inspecione `AGENTS.md`, `.context/`, decisões existentes, verificações e histórico de erros. Registre o problema observado que cada novo componente resolverá. Tempo de projeto, quantidade de arquivos e tamanho do contexto são sinais de inspeção, não gatilhos automáticos.

## Escolha modular

- **Erro recorrente sem bloqueio mecânico viável:** registre um par concreto em `.context/anti-patterns.md`.
- **Decisão importante e difícil de recuperar:** crie uma ADR curta ou atualize o registro existente.
- **Fronteira real entre diretórios:** documente a topologia observada em `.context/directory-topology.md`; uma aplicação plana pode dispensá-la.
- **Mudança crítica que pede olhar independente:** use `/auditar` com critérios locais e declare cobertura.
- **Protocolos usados com frequência:** copie os cartões correspondentes; não é necessário instalar todos.

Crie apenas os componentes acionados. Integre-os aos arquivos existentes sem duplicar regras. Se uma decisão de produto estiver indefinida, apresente opções e pergunte apenas sobre ela.

Verifique links, consistência com invariantes, comandos aplicáveis e tamanho do contexto. Atualize `.context/state.md` para refletir os componentes ativos, e relate o que foi ativado, por qual evidência e com qual resultado.
