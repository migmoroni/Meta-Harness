# Fase 5 — Protocolos de execução e manutenção

**Dependência:** fase 4. **Escopo:** `mh-kit/protocols/04` a `07`, `mh-kit/checklists/`, pares em `template-base/protocols/` e núcleo local quando necessário para paridade.

## Especificação

Ensinar a passar de contrato aprovado a entrega verificável, auditar o resultado, transformar falha real em barreira e fechar o turno com memória compacta. Recuperar hierarquia das barreiras, Builder/Auditor, handoff, poda, gatilhos e simplificação dos anéis. Explicar o *2-Strike* como sinal para reexaminar hipótese e contexto; a matriz não deve mandar abandonar automaticamente uma tarefa autorizada.

## Contrato/Schema

- `/executar`: coordenadas, contrato aplicável, teste ou critério observável, implementação mínima, gate e relato. No desenvolvimento de sistemas, explicitar ordem, impacto entre escopos do monorepo e proteção do contrato; na produção editorial, o contrato pode ser objetivo, público, estrutura, política de fontes e critério de revisão, sem schema técnico inventado.
- `/auditar`: ler diff, restrições, testes e cobertura; citar achados por arquivo/linha; distinguir reprovação, aprovação dentro da cobertura e pendências.
- `/erro-regra`: registrar incidente e escolher a menor barreira eficaz; testar caso inválido e válido antes de promovê-la.
- `/fechar` e `/podar`: estado factual, decisão ativa, bloqueio e próximo passo; remover obsolescência somente depois de conferir referências e motivo.
- Checklists: critérios e anti-gatilhos de promoção; revisão de higiene; homologação com limites declarados.

**Validação antes da implementação:** registrar exemplos de código, documento e falha de verificação; confirmar que o contrato de cada protocolo aceita os três.

## Teste

Criar primeiro `mh-kit/tests/05-execucao.test.mjs`. Casos positivos: mudança em componente de sistema com contrato e comando local real; revisão de texto com critérios editoriais observáveis e fontes rastreáveis; ADR isolada sem mapa de camadas; falha real que vira verificador ou checklist; fechamento que preserva limite não resolvido. Negativos: gate falho reportado como sucesso; teste afrouxado para passar; `state.md` declarando `exit 0` sem comando; promoção de anel baseada só em idade/tokens; **cartão local que não ensina quando auditar ou como responder à falha**. Os testes devem conferir artefatos ou decisões estruturadas, não apenas a presença das palavras no Markdown.

## Implementação mínima

Reconstruir quatro guias e três checklists com fluxo e exemplos. **Reparar os quatro cartões locais**, recuperando disciplina de execução, auditoria, erro→regra e handoff com condições de uso explícitas. Reconciliar a tabela de comandos do núcleo e o inventário de conceitos. Modularizar texto se necessário; não reduzi-lo a lembretes genéricos.

## Quality Gate

```bash
node --test mh-kit/tests/05-execucao.test.mjs
node --test mh-kit/tests/04-descoberta.test.mjs
node mh-kit/guardrails/verify-mh-kit.mjs --strict
git diff --check
```

**Aceite objetivo:** comandos retornam `0`, incluindo negativos controlados. **Auditor:** comparar as instruções recuperadas com o contrato de portabilidade e procurar obrigações de stack/produto indevidas e saídas declaradas sem evidência. Atualizar `state.md` e ADR se uma escolha estrutural mudar.
