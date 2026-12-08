# INDEX — Roteador de Contexto Editorial

Ative no Anel 3 quando a navegação entre unidades, fontes e guias tiver custo comprovado. Registre esse motivo no estado. Não instale todos os módulos para preencher o índice.

**Zero Órfãos:** cada arquivo de `.context/`, exceto ADRs individuais, precisa de rota neste índice. Liste somente arquivos presentes; remova linhas dos opcionais não adotados. Protocolo opcional ausente usa fallback do AGENTS; essenciais ausentes exigem reparar adoção.

## 1. Camadas de Contexto

- **Tier 0:** invariantes + topologia, lidos no boot, soma ≤2.500 tokens.
- **Tier 1:** skills e guias por unidade/tarefa, ≤**1.200** tokens cada. Carregue somente o necessário.
- **Tier 2:** estado (≤1.500), critérios, decisões, protocolos, glossário, fluxos e calibração sob demanda. Estado e perfil continuam obrigatórios no boot; sua classificação não dispensa leitura.

Nunca carregue toda a pesquisa ou o contexto de uma vez. Abra fontes pelas localizações exigidas na tarefa, preservando condições e ressalvas.

## 2. Inventário de Arquivos

### Boot e aceite
- `.context/invariants.md`
- `.context/directory-topology.md`
- `.context/state.md`
- `.context/guides/producao-editorial.md`
- `.context/arbiter-guide.md`

### Opcionais ativados
- `.context/anti-patterns.md`
- `.context/glossary.md`
- `.context/skills/<tarefa-recorrente>.md`
- `.context/workflows/turn-templates.md`
- `.context/workflows/stage-evolution.md`
- `.context/guides/introspection-mcp.md`
- `.context/calibration/adversarial-redteam.md`

### Protocolos
- `.context/protocols/01-descobrir.md`
- `.context/protocols/02-premortem.md`
- `.context/protocols/03-diagnosticar.md`
- `.context/protocols/04-executar.md`
- `.context/protocols/05-auditar.md`
- `.context/protocols/06-erro-regra.md`
- `.context/protocols/07-fechar-e-podar.md`
- `.context/protocols/08-pensamento-profundo.md`
- `.context/protocols/09-recusa-e-parada.md`

Essenciais: 01, 03, 04, 07 e 09. Complete com caminhos reais de outros arquivos de contexto; fontes da obra podem ficar fora de `.context/`, roteadas abaixo.

## 3. Roteamento por Unidade e Intenção

Substitua exemplos pelos caminhos da obra. Confirme que cada alvo existe.

| Alvo/intenção | Contexto além do boot | Turno/comando |
| :--- | :--- | :--- |
| <pauta de unidade> | <briefing, decisões e critérios> | CONTRACT / executar |
| <pesquisa factual> | <fontes e política de atribuição> + protocolo 08 | extrair/sintetizar |
| <redação de seção> | <pauta, fontes e glossário pertinentes> | IMPL |
| <cena de ficção> | <fichas e cronologia da cena> | IMPL |
| <composição de capítulos> | <estrutura e pareceres das unidades> | INTEGRATION |
| Falha de argumento/continuidade | protocolo 03 + <passagem e referência> | diagnosticar/FIX |
| Decisão estrutural | protocolos 01/02 + ADR pertinente | descobrir/premortem |
| Revisão adversa | protocolo 05 + critérios, texto e fontes | auditar |
| Conflito com decisão | protocolo 09 + regra envolvida | contenção |
| Encerramento/higiene | protocolo 07 + estado/rotas | fechar/podar |

## 4. Manutenção

1. Turno típico lê boot + uma skill pertinente + incidentes aplicáveis; referências adicionais precisam de motivo.
2. Criação, movimento ou remoção de arquivo de contexto exige atualizar as rotas na mesma entrega. Não indexe arquivo futuro como existente.
3. Confira links e órfãos manualmente ou com ferramenta adotada; registre relatório. Verificador de caminhos não valida o conteúdo das fontes.
4. Rotas ausentes/ambíguas exigem corrigir configuração. Poda preserva provas e referências necessárias à versão.
