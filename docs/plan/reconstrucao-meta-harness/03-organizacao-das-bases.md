# Fase 3 — Organizar matriz e template preservando o conteúdo

**Dependência:** gate da fase 2. **Escopo:** movimentação, separação dos papéis, caminhos de adoção e verificadores afetados. A criação dos dois perfis e sua integração pertencem à fase 4.

## Especificação

Organizar o conteúdo recuperado em `mh-kit/`, que explica o método, e `template-base/`, que fornece instruções e moldes operacionais. Reaproveitar explicações já suficientes. Separar um guia de um molde não autoriza resumir o procedimento a frases genéricas.

## Contrato/Schema

Completar os destinos do mapa com os pares e a instalação local. O roteiro original de bootstrap é a referência inicial:

| Material de origem | Destino na distribuição | Destino no cliente |
| :--- | :--- | :--- |
| Núcleo comportamental | `template-base/core/AGENTS.md` | `AGENTS.md` da raiz |
| Orientação do núcleo | `mh-kit/core/guia-AGENTS.md` | Consulta durante adoção; não é instrução local |
| Ponteiros de IDE | Orientação na matriz e trechos copiáveis identificados | Arquivo da ferramenta efetivamente escolhida |
| Protocolos operacionais | `template-base/protocols/` | `.context/protocols/` |
| Templates dos anéis | `template-base/templates/` | Destino já descrito pelo bootstrap, como `.context/invariants.md`, `state.md` e `adr/` |
| Scripts locais selecionados | `template-base/guardrails/` | `scripts/harness/` |
| Bootstrap, checklists e verificadores da matriz | `mh-kit/` | Não instalados como dependência da operação |

Fixar o destino de cada artefato opcional no mapa antes de movê-lo. Os perfis terão seus caminhos definidos na fase 4; nenhuma instrução ativa desta fase pode apontar a um arquivo ainda ausente.

Para adoção em projeto existente, definir por arquivo se será copiado, preenchido ou reconciliado. Reaplicação apresenta diferenças e preserva personalizações; não sobrescreve silenciosamente. O bootstrap existente continua conduzindo esse trabalho, sem novo instalador.

**Validação prévia:** conferir uma cadeia completa de cada grupo, da origem ao guia e à instância. Preservar regras e conceitos mesmo quando a explicação e a instrução forem distribuídas em arquivos diferentes. O mapa registra essa divisão e a revisão correspondente.

## Teste

Criar `tests/meta-harness/03-organizacao.test.mjs` usando arquivos reais. Copiar material selecionado para diretório temporário sem acesso à matriz; conferir links locais, protocolos alcançáveis, destinos de instalação e execução dos scripts já aplicáveis. Rejeitar dependência reversa, componente sem guia, link obrigatório para opcional ausente e duas implementações divergentes do mesmo script. Testar também que a instância não exige arquivos de ferramentas que não foram escolhidas.

Esse teste prova integridade e isolamento. A conservação do sentido é revisada contra o original, sem contagem de palavras ou cabeçalhos como substituto.

## Implementação mínima

### 3.1 Núcleo e protocolos

Fixar o mapa desse grupo e trabalhar um componente por vez: preparar os casos correspondentes, mover o conteúdo operacional e aproveitar as explicações nos guias. Atualizar no mesmo passo todas as referências afetadas, inclusive nos READMEs e no bootstrap, e ajustar o verificador para o layout entregue. Executar o gate antes de prosseguir; não deixar a correção de links para a subetapa 3.3.

### 3.2 Templates e scripts

Repetir o ciclo para cada anel e depois para scripts. Extrair o código executável embutido no guia do auditor de fronteiras para uma fonte copiável única, preservando comportamento e autodiagnósticos nesta subetapa. Manter procedimentos e exemplos no guia com referência ao script. Os ajustes de política ativa ficam na fase 4.

### 3.3 Entrada e adoção

Consolidar a explicação de adoção nos READMEs e no bootstrap, cujas referências já foram ajustadas junto às movimentações. Criar orientação da raiz para quem mantém o kit, distinguindo-a do `AGENTS.md` cliente. Reutilizar os passos originais de inspeção, decisão, instalação e homologação. Não antecipar a seleção de perfis ainda não implementados.

Cada grupo tem especificação e contrato validados antes do teste e da movimentação. Se um guia original já cumpre seu papel, mantê-lo com os ajustes de referência necessários.

## Quality Gate

Executar após cada grupo, com o teste cobrindo os destinos já entregues; expectativas futuras ficam explicitamente fora de seu contrato, sem testes ignorados:

```bash
node --test tests/meta-harness/03-organizacao.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite objetivo:** comandos retornam `0`; caminhos entregues resolvem e a cópia isolada passa nas verificações aplicáveis. O gate final da fase cobre todos os grupos. **Auditor:** comparar origem e destinos, conferir conservação dos procedimentos e a clareza de cópia/preenchimento/reconciliação. Atualizar mapa e `state.md`; registrar que os perfis ainda serão acrescentados.
