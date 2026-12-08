# Protocolo `/executar` — Ciclo Atômico Contract-First

- **Comando:** `/executar <tarefa ou próximo passo do state.md>`
- **Modo:** EXECUÇÃO, N2 → N3–N4.
- **Pré-condição:** escopo e direção fechados. Design/pauta estrutural incertos exigem `/descobrir` antes de produzir.

## 1. Leis Inegociáveis

1. **Imutabilidade Assimétrica:** na produção, não altere contrato ou prova aprovados para acomodar a solução. Não afrouxar pauta, fontes, continuidade ou critérios; não inventar dado, consulta ou revisão. Contestação exige Stop & Ask com evidência.
2. **Atomicidade:** altere só arquivos da tarefa. Anote melhoria externa para o estado; zero refatoração/reestruturação carona.
3. **Árbitro Cego:** aceite nos invariantes decide conclusão: critérios/evidências/revisão da versão. Automação editorial cobre apenas o declarado. Prova ausente fica pendente.
4. **2-Strike Reset:** duas tentativas consecutivas sem corrigir o mesmo erro/critério exigem parar; até cinco linhas de sintoma/trecho, evidência, duas hipóteses descartadas e arquivos tocados; solicite sessão limpa. Preferência sem critério exige esclarecimento.

## 2. Pipeline — 5 Passos Obrigatórios

Não produza a implementação/redação final antes de validar os passos 1–3.

### Passo 1 — Pré-Voo e Coordenadas

Leia invariantes, estado, perfil e, se existirem, topologia, anti-padrões e INDEX com apenas a Skill pertinente. Declare tipo_turno, altitude, alvo e quality_gate.
- **Editorial:** unidade/versão, pauta, leitor, limites, fontes/fichas e etapa de revisão; confira escopo e continuidade.
Ambiguidade estrutural, dependência não aprovada ou ação fora do escopo aciona `.context/protocols/09-recusa-e-parada.md`.

### Passo 2 — Contrato — N2

- **Editorial:** fixe propósito da unidade, estrutura, extensão, voz, política de fontes/continuidade e critérios; localize insumos no briefing e texto existente. Lacuna que altera aceite exige decisão.
Em `[CONTRACT]`, valide o contrato pelo aceite declarado e encerre sem implementação/redação final.

### Passo 3 — Prova Antes da Produção

- **Editorial:** defina um exemplo que atende e outro que viola o critério pertinente, com fonte/trecho ou ficha de continuidade. Ex.: paráfrase sustentada versus afirmação sem apoio; cena consistente versus cronologia violada. Não invente runner, código de erro ou pesquisa para fabricar prova.

### Passo 4 — Produção Mínima — N3–N4

Redija/corrija só a unidade acordada, conservando voz, termos, argumento/cronologia e atribuição. Integração confronta transições/referências entre unidades. Efeito fora do escopo exige decisão antes de expandir.

### Passo 5 — Aceite e Encerramento

- **Editorial:** confronte critérios com texto/fontes/fichas, execute automação escolhida e obtenha revisão em sessão limpa exigida. Registre versão, evidência por critério, revisor e resultado. Publicação exige autorização própria.
Falha exige leitura da evidência bruta, diagnóstico e correção da causa; respeite duas falhas. Sem revisão realizada, deixe pendente. Entregue o relatório; atualize estado quando solicitado `/fechar` ou previsto no plano autorizado.

## 3. Formato Obrigatório de Saída

```markdown
## [EXECUÇÃO] <tarefa>
1. Coordenadas: CONTRACT/IMPL/INTEGRATION/FIX; N2/N3/N4; componente ou unidade/versão; arquivos e Skills lidos.
2. Arquivos criados/alterados: caminho e papel da mudança.
3. Aceite: comando/diretório/saída/cobertura ou critérios/evidências/revisor/versão; falhas e pendências explícitas. Imutabilidade preservada ou desvio a corrigir, sem autoaprovação.
4. Próximo passo: auditoria pertinente, decisão pendente ou /fechar com o próximo passo atômico.
```
