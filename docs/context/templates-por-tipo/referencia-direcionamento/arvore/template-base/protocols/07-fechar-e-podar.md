# Protocolos `/fechar` e `/podar` — Handoff e Higiene

- **Comandos:** `/fechar` no fim do turno; `/podar` em marcos ou perda de aderência.
- **Modo:** GOVERNANÇA; controle de estado e orçamento.
- **Objetivo:** permitir retomada limpa, preservando decisões, evidências e próximos passos.

## Parte A — `/fechar`

### Três Regras Invioláveis

1. **Evidência real:** só consolidar conclusão após aceite da versão. Sistemas: comando executado/saída `0` e alcance. Editorial: critérios, trechos/fontes/fichas, revisão e resultado; ferramenta cobre apenas o declarado. Pendência fica em bloqueios/handoff; aceite do harness não aprova produto nem autoriza publicação.
2. **Estado ≤ 1.500 tokens:** compacte marco encerrado em uma linha no baseline, preservando links da decisão/prova.
3. **Sem narrativa:** caminhos, comandos, versões/hashes/datas, pendências e próximo passo indivisível.

### Quatro Passos Obrigatórios

1. **Conferir disco e prova:** use `git status --short` se disponível; confira versão atual e último aceite real. Sistemas: arquivos, comando, saída, consumidores cobertos. Editorial: unidade/versão, critério, fonte/ficha e revisão; mudança após revisão exige nova verificação pertinente.
2. **Atualizar `.context/state.md`:** cabeçalho com fase, anel, modo/altitude e último aceite; marcos fechados em uma linha; próximo passo com alvo, arquivos, critério e `/descobrir` ou `/executar`. Atualize bloqueios/premissas, ADRs/decisões congeladas e handoff de até cinco linhas, incluindo caminhos descartados e 2-Strike. Editorial mantém fonte não consultada, norma indefinida, revisão/publicação pendentes explícitas; ficção usa continuidade aprovada.
3. **Medir:** caracteres / 4 arredondados para cima; estado ≤ 1.500. Compacte sem apagar prova, ressalva ou decisão necessária à retomada.
4. **Entregar:** diff curto do estado e sugestão de mensagem de commit se o projeto usa Git. Não executar commit/publicação sem autorização. Em qualquer contexto, próximo agente recebe versão, evidência e ação possível sem reconstruir conversa.

## Parte B — `/podar`

### Cinco Verificações Obrigatórias

1. **Auditoria disponível:** no Anel 3 com Node/script instalado e habilitado, execute `node scripts/harness/check-context-hygiene.mjs` ou equivalente escolhido. Sem automação, confira arquivos, tamanhos e links manualmente e registre método/alcance; não declare saída de comando inexistente. O script não revisa conteúdo editorial.
2. **Orçamentos:** invariantes do Anel 1 ≤ 1.000; invariantes + topologia nos Anéis 2–3 ≤ 2.500; estado ≤ 1.500; cada guia/Skill ≤ 1.200. Estime caracteres / 4, incluindo tudo que o agente precisa carregar junto.
3. **Obsolescência/contradição:** localize regras superadas por ADR e conselho genérico; proponha remoção com prova. Sistemas: contrato/API/estágio alterados. Editorial: pauta/voz/norma/ficha ou edição de fonte alterada; preserve ressalvas e ligação da afirmação à versão consultada.
4. **Migração para barreira mecânica:** proponha retirar AP só se compilador/tipo/lint/teste cobre a mesma classe, com prova negativa e controle válido. Editorial: verificador de formato/link não substitui revisão de sustentação/continuidade; mantenha regra semântica residual. Se há automação viável, encaminhe a `/erro-regra`.
5. **Referências/órfãos:** confira AGENTS, ponteiros de IDE e INDEX; no Anel 3, localize arquivo de contexto não indexado. Sistemas: contratos e rotas para arquivos reais. Editorial: fontes/fichas/versões/revisões continuam acessíveis após compactação; atualize referências antes de arquivar/remover alvo. Não apague fonte para caber no estado.

### Segurança e Continuidade

Apresente relatório e diff de remoção/compactação; aguarde confirmação antes de apagar regras ou arquivos de contexto. Depois da aplicação autorizada, confira links, orçamentos e aceite pertinente; registre resultado/pendências no estado. Obsolescência presumida não basta para remoção.

## Formatos Obrigatórios

```markdown
## [HANDOFF] .context/state.md atualizado
- Validação: versão, comando/saída/alcance ou critérios/evidências/revisor; pendências.
- Diff do estado: mudanças compactas e links preservados.
- Tamanho: N tokens / 1.500.
- Próximo passo: alvo, arquivos, critério e comando.
- Sugestão de commit: mensagem ou Git não adotado.
```

```markdown
## [PODA DE CONTEXTO]
| Alvo | Tamanho | Teto | OK / ESTOURO / FALHA | Ação |
| :--- | :--- | :--- | :--- | :--- |
| Tier 0 | | 1.000 / 2.500 | | |
| Estado | | 1.500 | | |
| Guias/Skills | | 1.200 cada | | |
| Links/órfãos | | 0 erros | | |
- Método/relatório bruto; limites da verificação.
- Itens a remover/compactar: arquivo:seção, motivo e evidência de substituição; referências afetadas e destino.
- Diff proposto; decisão pendente para aplicação.
```
