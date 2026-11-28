# Contrato da organização das duas bases

## Fronteiras e conservação

A matriz ensina como escolher, preencher, aplicar e manter; o template contém a instrução local suficiente. Os destinos e os papéis constam do mapa. Não há instalação automática. Guias podem apontar para moldes; arquivos instalados não dependem de `mh-kit/`, `docs/plan/` ou deste repositório.

Cada cartão recebe um guia no caminho original, com seu conteúdo explicativo preservado e uma introdução sobre gatilho, uso e manutenção. O cartão copiável mantém todas as regras, etapas, quantidades e formatos obrigatórios; seis cartões têm a redação reduzida para caber em 1200 tokens. A comparação semântica é humana/por Auditor; o teste apenas conserva deltas já revisados. O núcleo não será automaticamente encurtado por seu alerta não bloqueante.

## Destinos e aplicação

- `template-base/core/AGENTS.md` → `AGENTS.md`: reconciliar se já existir; apresentar diferenças antes de substituir instruções locais.
- `core/ide-pointers.md`: escolher só o trecho da ferramenta utilizada; preencher seu arquivo local. Ausência de IDE não exige ponteiro.
- `protocols/*.md` → `.context/protocols/`: copiar cinco essenciais no Anel 1 ou nove se escolhidos. Os opcionais têm fallback no núcleo. Referências condicionais não se tornam dependências obrigatórias.
- Templates: preencher dados reais, remover instruções de preenchimento e exemplos não adotados. Invariantes, estado, arbiter-guide, anti-patterns, directory-topology, INDEX e glossary ficam na raiz de `.context/`; ADRs em `.context/adr/ADR-NNN-titulo.md`; skills em `.context/skills/tarefa.md`; turn-templates e stage-evolution em `.context/workflows/`; introspecção em `.context/guides/introspection-mcp.md`.
- Scripts selecionados → `scripts/harness/`. O auditor de fronteiras sai do bloco executável do guia, conservando seu código e self-test nesta fase. Higiene também tem fonte única no template.
- Calibração selecionada → `.context/calibration/adversarial-redteam.md`. Bootstrap, checklists e verificador da distribuição são consultados durante adoção; não são dependências do cliente.
- Reaplicação: comparar versão distribuída, cópia local e decisões locais; manter personalizações; registrar conflitos e aguardar decisão quando materiais. Instalar os mesmos arquivos novamente não autoriza sobrescrevê-los.

## Testes antes de mover

`03-organizacao.test.mjs` cobre os componentes de cada grupo já declarado como entregue no mapa, além de um grupo alvo indicado por variável de teste durante a movimentação. Copia arquivos reais para diretório temporário próprio fora do repositório. Confere pares, links de arquivos Markdown, roteamento dos cinco protocolos essenciais, ausência de dependência reversa, fonte única de scripts e execução de self-test. Casos inválidos: guia ausente, dependência reversa e referência obrigatória quebrada. O teste não mede compreensão da IA.

O verificador original mantém inventário, paridade, orçamentos, ponteiros, varredura de literais, sintaxe e self-test, apontando aos novos destinos à medida que eles existirem. Não deve ler os testes para operar.

`02-base.test.mjs` mantém a prova de recuperação histórica em `76c90c0` e acompanha a conservação no estado atual. `conservacao-refino.json` registra projeções de origem para destinos, com recorte quando houver extração, substituições por offsets, hash do trecho substituído, ajuste autorizado e revisão. Aplicar os deltas à origem deve reproduzir o arquivo atual exatamente. Acrescentar deltas exige comparação documentada; o teste não aprova sua intenção.

## Cadeias revisadas

1. Constituição original → guia de AGENTS + mesmo núcleo operacional → AGENTS cliente, com protocolos opcionais condicionais.
2. `/descobrir` original → explicação integral no guia + cartão com mesmos cinco passos e formato → `.context/protocols/01-descobrir.md`.
3. `invariants.tpl.md` original → guia de preenchimento + molde integral → `.context/invariants.md` preenchido, sem exemplos ativos por acidente.
4. Bloco JavaScript do auditor → explicação original sem implementação duplicada + script idêntico → `scripts/harness/check-boundaries.mjs`.

Os perfis só serão referenciados depois de implementados na fase 4. A autorização de conciliação do orçamento está na ADR-005.
