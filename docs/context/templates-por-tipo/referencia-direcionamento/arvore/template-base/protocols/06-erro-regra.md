# Protocolo `/erro-regra` — Hierarquia das Barreiras

- **Comando:** `/erro-regra [erro real recém-ocorrido]`
- **Modo:** MANUTENÇÃO; N2–N4.
- **Objetivo:** bloquear recorrência de uma falha comprovada, com cobertura demonstrada e mínimo de tokens. Risco hipotético pertence ao pré-mortem; não registre incidente fictício.

## 1. Filtro Obrigatório — Três Níveis, Nesta Ordem

Pare no primeiro nível que cobre a classe do erro. Registre o que a barreira não detecta.

1. **Tipo ou schema — zero tokens cognitivos:** sistemas: tornar estado inválido irrepresentável, branded type, enum/union discriminada, schema de fronteira. Editorial: se o projeto já possui dados estruturados, valide campos/IDs/formato da ficha; um schema não prova veracidade, argumento ou voz. Sem estrutura/ferramenta adequada, declare inaplicável e avance.
2. **Linter, teste ou script no árbitro — zero tokens cognitivos:** sistemas: lint, teste de regressão/contrato/tipo ou auditor de fronteira. Editorial: ferramenta disponível pode detectar referência quebrada, termo vedado, contagem ou formato; prove alcance, sem equiparar link existente a fonte que sustenta afirmação. Não instale runner para simular revisão de conteúdo.
3. **Regra cognitiva — último recurso:** nuance que as ferramentas não cobrem recebe um par concreto `❌ PROIBIDO` / `✅ PERMITIDO`, ID AP, evidência e verificação em `.context/anti-patterns.md`, ou ajuste de uma linha em invariantes/Skill. Editorial descreve trecho incorreto, correção sustentada e confronto com fonte/ficha/critério; revisão continua necessária. No Anel 1, segundo erro recorrente sinaliza promoção ao Anel 2; peça decisão, sem criar arquivos da promoção silenciosamente.

## 2. Procedimento — 4 Passos

### Passo 1 — Isolar a Classe, Não Só o Sintoma

Leia relato, artefato/versão e evidência da falha; se faltarem, registre lacuna e peça o necessário.
- **Sistemas:** API inexistente, fronteira, tipagem/validação, linguagem/runtime, segurança ou falha de processo; localize log/contrato/linha.
- **Editorial:** atribuição falsa, inferência além da fonte, contradição de continuidade, voz/critério violado ou revisão/entrega incorreta; localize trecho, versão, fonte/ficha e regra. Criação ficcional autorizada não é erro factual.

### Passo 2 — Escolher a Barreira

Justifique por que os níveis superiores não cobrem o erro e o escolhido cobre. Ex.: tipo `string` não resolve; teste/lint detecta o padrão. Editorial: contagem não detecta causalidade sem suporte; revisão exige confrontar frase e passagem. Escopo/ferramenta nova exige decisão antes de editar; preserve autorização existente.

### Passo 3 — Materializar e Provar

- **Níveis 1/2:** reproduza a falha anterior em caso isolado e mostre que a trava a rejeita; inclua controle válido. Execute o árbitro real sobre o estado atual. Sistemas registra comando/diretório/saída; editorial registra a verificação disponível e o alcance mecânico, mantendo revisão semântica pendente quando necessária.
- **Nível 3:** um único par mínimo com ID, regra e fonte do incidente, respeitando tetos; zero conselhos genéricos. Confronte exemplo errado e permitido com o critério/fonte/ficha, registre revisor/versão/resultado. Regra escrita não é prova de obediência de agentes.

Preserve decisões e evidências, sem afrouxar contrato para aprovar. Atualize estado com a barreira, prova e pendências; erros repetidos seguem 2-Strike no protocolo de diagnóstico.

### Passo 4 — Avaliar Retorno à Matriz

Se a falha revela lacuna reutilizável do método, registre candidato para revisão mensal da matriz pelo mantenedor. A instância continua autônoma; não altera nem lê a matriz para operar.

## 3. Formato Obrigatório de Saída

```markdown
## [ERRO-PARA-REGRA] <falha real>
1. Incidente: artefato/versão, trecho/log, regra, classe e causa; fonte da evidência.
2. Hierarquia: nível 1 aplicado/inaplicável + motivo; nível 2 idem; nível 3 aplicado (AP) ou dispensado. Declare cobertura e limite.
3. Barreira: arquivos, mecanismo, caso que reprova e controle que passa; comando/diretório/saída ou critério/fonte/ficha/revisor/versão/resultado. Pendências explícitas.
4. Continuidade: estado/rotas afetados, próximo passo; candidato à matriz sim/não, motivo e componente sugerido.
```
