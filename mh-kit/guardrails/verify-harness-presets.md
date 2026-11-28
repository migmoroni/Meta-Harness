# Receitas opcionais de verificação por stack

Estas receitas ajudam a montar o gate de uma **instância local**. Descubra primeiro os comandos e as configurações que o projeto já usa. Copie somente etapas aplicáveis; executar comandos que não existem não melhora a verificação. O nome `verify:harness` é uma convenção opcional.

Configurações ilustrativas de `tsconfig` e lints Cargo foram preservadas no [preset TS/Node/Rust](../presets/ts-node-rust-verificacao.md). Ele permanece inativo até uma decisão local.

## Como escolher

1. Liste entregas e falhas que o gate precisa detectar.
2. Use o runner, linter e compilador já adotados. Confirme versões, scripts e tempo de execução no projeto.
3. Separe verificações rápidas de testes demorados quando isso ajuda o fluxo, deixando claro o que cada comando cobre.
4. Teste um caso inválido e um válido antes de afirmar que uma regra nova funciona.

## TypeScript e JavaScript com Node.js

Se os scripts já existem em `package.json`, um comando agregado pode ser:

```json
{
  "scripts": {
    "verify:harness": "npm run lint && npm run typecheck && npm test"
  }
}
```

Retire `typecheck` para JavaScript sem verificação de tipos e adapte os nomes aos scripts reais. Um projeto que usa o runner nativo do Node pode usar `node --test`; isso não torna teste unitário obrigatório para toda entrega documental. Regras como `noExplicitAny`, DOM ausente ou schema na fronteira só entram se forem decisões locais, com configuração válida para a versão da ferramenta instalada.

## Rust

Se o projeto usa Cargo e Clippy, uma receita possível é:

```bash
cargo fmt --all -- --check && cargo clippy --workspace --all-targets -- -D warnings && cargo test --workspace
```

Em crate único ou workspace com alvos especiais, ajuste os argumentos. Proibir `unwrap`, `unsafe` ou `panic` globalmente é uma política local, não regra do kit. Quando existir contrato compartilhado com outra linguagem, acrescente teste de compatibilidade específico.

## Monorepo TypeScript/Rust

Execute as verificações aplicáveis em cada parte. Acrescente teste de paridade somente se houver tipos ou dados compartilhados. O auditor de fronteiras do kit pode complementar os compiladores para regras locais de importação, mas sua cobertura é heurística e exige configuração e casos de controle.

## Python e outras stacks

Para Python, use o que já houver no repositório, por exemplo `python -m pytest` e um linter configurado. Para outras linguagens, consulte as ferramentas nativas. O script de fronteiras fornecido no kit não inspeciona imports Python nem garante resolução completa de módulos TS/Rust.

## Documentação e pesquisa

Defina uma lista curta de critérios observáveis: cobertura do objetivo, fontes rastreáveis, links corretos, consistência de termos e revisão editorial quando necessária. Use checagem automática de links ou formatação se já disponível. Registre cada critério como conferido, falho ou pendente; não substitua a revisão por um `exit 0` sem relação com o conteúdo.
