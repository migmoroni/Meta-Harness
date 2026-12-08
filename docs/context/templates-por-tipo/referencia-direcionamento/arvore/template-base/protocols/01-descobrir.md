# Protocolo `/descobrir` — Cynefin e 3 Alternativas Ortogonais

- **Comando:** `/descobrir <tema, problema ou decisão>`
- **Modo:** DESCOBERTA (Divergente), N1–N2.
- **Trava:** não editar código de produção nem texto final. Spike/amostra descartável requer autorização.
- **Seleção:** preserve regras comuns e a orientação de sistemas ou editorial em cada passo.

## 1. Blindagem Anti-Viés

1. **Zero Bajulação:** trate a proposta humana como hipótese, examinando fragilidades com o rigor aplicado às alternativas.
2. **Contexto vivo:** leia invariantes, estado, perfil, topologia e ADRs pertinentes quando existirem. Descarte violações e opções já rejeitadas, citando a regra. Sistemas: localize requisitos, contratos e componentes. Editorial: localize pauta, leitor, unidade, texto e fontes disponíveis.
3. **Fato vs. suposição:** o que não estiver comprovado ou confirmado pelo humano entra em **Premissas não verificadas**, com forma de verificação. Informação ausente não vira decisão local.

## 2. Procedimento Obrigatório — 5 Passos

1. **Enquadramento Cynefin:**
   - Claro/Complicado: requisitos conhecidos e causa-efeito previsível → escolher e fechar contrato antes de `/executar`.
   - Complexo: incerteza estrutural → Sondar → Sentir → Responder; propor spike curto e descartável antes do contrato.
   - Caótico: incidente ativo → conter impacto antes de governar/refatorar.
   Sistemas considera UX, integração e arquitetura; editorial considera argumento, estrutura, pesquisa e recepção do leitor. Uma amostra de voz é exploração descartável; não é a redação final. Se a pauta não define o objetivo, obter essa decisão primeiro.
2. **MECE condicional:** em problema multifacetado, decomponha 2–4 dimensões mutuamente exclusivas e coletivamente exaustivas. Sistemas separa responsabilidades acopladas; editorial separa questão, evidência, estrutura e apresentação conforme o problema, sem impor todas essas dimensões a qualquer texto.
3. **Exatamente 3 alternativas ortogonais:** sem variações cosméticas.
   - A — Simples/Mínima: menor esforço, abstrações, prazo e risco imediato.
   - B — Extensível/Estrutural: desacoplar para crescimento e mudança.
   - C — Contraintuitiva/Primeiros Princípios: reexaminar o problema pela raiz, como eliminar camada ou inverter controle.
   Sistemas descreve componentes/contratos e impacto. Editorial descreve o argumento/organização propostos, o material que sustentaria a unidade e o efeito no leitor. Não invente fontes nem pesquisa para favorecer opção.
4. **Comparar sob critérios idênticos:** esforço, reversibilidade, invariantes, manutenção e maior risco para A/B/C. Em editorial, considere retrabalho entre unidades, manutenção das fontes e continuidade; em sistemas, impacto técnico e consumidores. Indique a evidência disponível e as incertezas.
5. **Checkpoint:** apresente premissas e devolva a escolha ao humano, sem assumir preferência. Decisão difícil de reverter indica `/premortem` ou ADR. Registre a escolha aprovada e seu motivo antes do contrato; o estado recebe o próximo passo no fechamento.

## 3. Formato Obrigatório de Saída

Preencha todos os campos; a tabela de alternativas conserva os campos repetidos para A/B/C. O resultado trata o sistema ou a unidade editorial identificados na entrada.

```markdown
## [DESCOBERTA] <tema e escopo>

### 1. Enquadramento e Roteamento Cynefin
- Domínio: Claro/Complicado | Complexo | Caótico.
- Estratégia: fechar contrato | spike/amostra descartável | conter impacto.
- Restrições: INV/TOPO/ADR pertinentes.
- Insumos: requisitos/contratos/componentes (sistemas) ou pauta/leitor/unidade/fontes (editorial), com localização.

### 2. Três Alternativas Ortogonais
| Opção | Como funciona (2–4 linhas) | Quando vence | Onde quebra |
| :--- | :--- | :--- | :--- |
| A — Simples/Mínima | <nome e mecanismo> | <cenário> | <limite> |
| B — Extensível/Estrutural | <nome e mecanismo> | <cenário> | <limite> |
| C — Contraintuitiva/Primeiros Princípios | <nome e mecanismo> | <cenário> | <limite> |

### 3. Matriz de Trade-offs
| Critério | A | B | C |
| :--- | :--- | :--- | :--- |
| Esforço inicial | <...> | <...> | <...> |
| Reversibilidade | <...> | <...> | <...> |
| Aderência a invariantes | <...> | <...> | <...> |
| Manutenção | <...> | <...> | <...> |
| Principal risco | <...> | <...> | <...> |

### 4. Premissas Não Verificadas
- <premissa sem evidência> — como verificar: <inspeção, experimento ou decisão>.

### 5. Próximo Passo — Decisão Humana
- <opção a decidir, motivo e proposta de /premortem ou ADR quando pertinente>.
```
