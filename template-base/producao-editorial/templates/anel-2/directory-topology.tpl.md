# Organização Editorial e Relações entre Materiais — <OBRA>

**Tier 0:** este arquivo + invariantes ≤2.500 tokens. Ative o Anel 2 por dois sinais de complexidade ou erro crítico recorrente, com decisão registrada. Obtenha organização real na árvore, pauta, corpus, fichas e revisões; exemplos não impõem pastas.

## 1. Árvore Física

Substitua os nomes pelo projeto existente. Preserve separação entre material de referência, texto em trabalho e versão aprovada.

```text
<obra>/
├── AGENTS.md
├── .context/           # invariantes, estado, decisões e protocolos
├── <pautas>/           # objetivo, estrutura e critérios
├── <fontes-ou-fichas>/  # referências, pesquisa ou continuidade
├── <unidades>/         # capítulos, seções, cenas ou posts
├── <revisoes>/         # achados e pareceres por versão
└── <entregas>/         # versões identificadas; aprovação não publica
```

- **Materiais externos:** <como localizar edição/URL/identificador e data consultada>.
- **Arquivos gerados/descartáveis:** <quais podem ser recriados e de onde; não incluir fonte única como descartável>.
- **Responsável pela estrutura:** <decisão e pessoa; pendência se ainda aberta>.

## 2. Anatomia de uma Unidade

Inspecione unidades existentes e defina somente o que ajuda sua retomada. Exemplo a adaptar:

```text
<unidade>/
├── <pauta>         # função da unidade e exclusões
├── <texto>         # versão em trabalho
├── <referencias>   # afirmações/fontes ou cenas/fichas
└── <parecer>       # critérios, achados e versão avaliada
```

- **Co-localização:** <materiais juntos ou índice que os conecta>.
- **Responsabilidade:** <o que esta unidade comunica; o que pertence às vizinhas>.
- **Passagem entre unidades:** <pré-requisitos de leitura, retomadas e transições>.

## 3. Relações de Sustentação e Revisão

Declare o significado de cada seta; ela indica rastreabilidade, não import de software. Exemplo:

```text
afirmação → fonte consultada + trecho + ressalvas
cena → ficha de personagem/mundo + posição na cronologia
parecer → versão do texto + pauta + critérios
entrega autorizada → versão revisada + autorização do responsável
```

A revisão pode exigir nova pesquisa/redação. Preserve a direção da prova: um rascunho não se torna fonte independente de si mesmo; um parecer antigo não aprova uma versão nova automaticamente.

- **Relações locais:** <origem, destino, natureza e localização>.
- **Lacunas/conflitos:** <referência ausente ou duas versões incompatíveis; ação/dono>.

## 4. Matriz de Permissões

Preencha a partir das decisões reais; cada TOPO deve ser verificável.

| ID | Material/ação | Permitido | Exige decisão / proibido | Motivo e prova |
| :--- | :--- | :--- | :--- | :--- |
| TOPO-01 | <fonte/corpus> | <consultar, extrair com atribuição> | <alterar original para sustentar tese> | <integridade; versão/trecho> |
| TOPO-02 | <texto/ficha> | <redigir dentro da pauta> | <mudar continuidade ou escopo fixados> | <coerência; comparação com decisão> |
| TOPO-03 | <revisão> | <registrar achado sobre versão> | <omitir critério para aprovar> | <independência; parecer localizado> |
| TOPO-04 | <entrega> | <preparar versão identificada> | <publicar sem autorização pertinente> | <responsabilidade; registro de autorização> |

## 5. Fronteiras Especiais

- **Factual/ficcional:** <onde criação é autorizada e onde há afirmações sujeitas à política de fontes>.
- **Material restrito:** <quem acessa e o que pode aparecer na entrega, conforme decisão local>.
- **Versões:** <como preservar fonte, rascunho, revisado e autorizado sem confundi-los>.
- **Fontes conflitantes:** <localizar divergência, manter ressalva e encaminhar decisão/pesquisa>.

## 6. Fiscalização e Manutenção

| Relação/regra | Conferência no Anel 2 | Automação no Anel 3, se adotada | Limite residual |
| :--- | :--- | :--- | :--- |
| <TOPO-XX> | <passagem, referência e revisor> | <comando real ou não automatizada> | <julgamento necessário> |

Confira caminhos e versões após mover materiais. Atualize INDEX se ativo e registre decisão estrutural em ADR. Fonte inacessível ou vínculo inválido impede o aceite afetado; verificador de links não comprova sustentação ou continuidade.
