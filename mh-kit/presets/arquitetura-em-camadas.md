# Exemplo opcional: arquitetura em camadas

Use este perfil somente se o repositório **já adotou** separação entre núcleo, aplicação, adaptadores e interface, ou se essa arquitetura foi escolhida explicitamente para a instância. Ele não é parte do Anel 1.

## Exemplo de fronteira local

```text
src/domain/       regras de domínio sem I/O
src/application/  coordenação de casos de uso
src/infra/        banco, rede e sistema de arquivos
src/ui/           interface de usuário
```

Uma decisão local possível é impedir `src/domain/` de importar `src/infra/` ou `src/ui/`. Registre o motivo e o identificador `TOPO-XX` em `.context/directory-topology.md`. Só então configure a regra correspondente no auditor de fronteiras. Teste um import proibido e um import válido, incluindo comentários e strings que mencionem os mesmos nomes.

Outros projetos podem usar uma camada só, módulos por funcionalidade ou uma direção de dependências diferente. Nesses casos, deixe este perfil inativo.
