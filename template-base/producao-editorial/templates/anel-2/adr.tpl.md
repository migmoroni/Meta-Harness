# ADR-<NNN> — <Decisão Editorial>

ADR aceita é imutável. Mudança cria nova ADR que referencia a anterior; altere somente seu status para `Superseded by ADR-<MMM>`. Atualize instruções ativas conflitantes, preservando o histórico.

| Campo | Valor |
| :--- | :--- |
| ID | ADR-<NNN> |
| Data | <AAAA-MM-DD> |
| Status | Proposta |
| Decisores | <responsável e sessão de apoio> |
| Escopo | <obra/unidades, público, voz, estrutura ou política de fontes afetados> |
| Relações | <substitui/complementa ADR; nenhuma quando não houver> |

## 1. Contexto e Forças

Leia pauta, materiais, decisões e alternativas examinadas. Registre fatos e localizações, sem reconstruir uma justificativa que não ocorreu.

- **Problema:** <decisão difícil de reverter e por que surge agora>.
- **Restrições:** <leitor, evidência, extensão, prazo, formato e continuidade pertinentes>.
- **Diagnóstico:** <descoberta, premortem ou amostra que informou a escolha>.
- **Lacunas:** <evidência ausente; quem decide se impede a escolha>.

## 2. Decisão

> Decidimos <ação concreta> em <unidades/versões>, porque <evidência e critério>.

### Regras derivadas

1. <como aplicar a escolha em pauta/redação/revisão>.
2. <material que passa a reger continuidade, atribuição ou formato>.

Exemplo didático: manter narrador limitado à informação disponível ao personagem, com ficha de ponto de vista por cena. A adoção depende da obra.

## 3. Alternativas Examinadas

Registre os caminhos efetivamente considerados e seus destinos; não invente rejeições. Isso evita reabrir a mesma discussão sem nova evidência.

| Alternativa | Como funcionaria | Motivo da escolha/rejeição |
| :--- | :--- | :--- |
| A — mínima | <...> | <restrição/evidência> |
| B — extensível | <...> | <custo/risco> |
| C — contraintuitiva | <...> | <adequação ao estágio> |

## 4. Consequências e Trade-offs

- **Ganhos:** <efeito concreto na leitura, pesquisa ou consistência>.
- **Custos/limitações:** <revisão adicional, material perdido ou restrição aceita>.
- **Mitigação:** <ação verificável para o risco residual>.
- **Unidades afetadas:** <caminhos e necessidade de nova revisão>.

## 5. Impacto no Harness

- [ ] Pauta/critério: <mudança e prova de aceite>.
- [ ] Invariantes: <INV alterado ou nenhuma mudança>.
- [ ] Topologia: <responsabilidades/relações afetadas>.
- [ ] Anti-padrões: <incidente/AP pertinente ou nenhum>.
- [ ] Fontes/fichas/glossário: <referências a sincronizar>.
- [ ] Estado: <resumo de uma linha e próximo passo>.
- [ ] Verificação: <automação real ou revisão localizada; responsável>.

## 6. Condições de Reavaliação

1. <mudança observável de público, evidência, gênero ou alcance que exige nova decisão>.
2. <contradição demonstrada, limite ou requisito novo>.

Gatilho abre reavaliação, não revoga silenciosamente a ADR. Sem aprovação do responsável, mantenha status Proposta e trabalho dependente pendente.
