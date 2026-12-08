# Árbitro Cego Editorial — <OBRA>

O Builder produz; o aceite exige critérios e evidências externos à sua autoavaliação. Preencha a partir da pauta, das fontes e das decisões reais. O projeto pode operar **sem runner** e sem ferramentas de programação.

## 1. Contrato de Aceite

- **Unidade/versão:** <caminho, data/hash/identificador que individualiza o texto>.
- **Pauta e política de fontes:** <caminhos e versões vigentes>.
- **4 a 8 critérios:** <IDs, requisitos verificáveis e evidência esperada>.
- **Automação escolhida:** <comando, diretório e cobertura ou “sem runner”>.
- **Revisor e registro:** <responsável/sessão e local do parecer>.

Confira ao final de `/executar` e antes de concluir em `/fechar`. Comando adotado deve retornar 0; isso não prova verdade, argumento ou qualidade literária. Revisão não realizada fica PENDENTE. Publicação exige autorização distinta.

## 2. Ordem de Verificação

1. **Identidade e forma:** confira versão, unidade, cobertura da pauta, extensão e convenções acordadas. Anote resultado real dos instrumentos escolhidos e limites de cobertura.
2. **Sustentação/continuidade:** confronte afirmação com fonte consultada e localização. Diferencie citação, paráfrase, inferência e ficção. Na ficção, confronte cena, personagens e cronologia aprovados; não exija referência externa para criação autorizada.
3. **Argumento, estrutura e voz:** percorra a unidade na ordem de leitura; localize transições, contradições e termos divergentes. Julgue voz pela pauta e por passagens concretas. Artigo distingue método, observação e inferência; blog delimita alcance/atualidade; livro preserva progressão e continuidade pertinentes.
4. **Revisão independente:** envie o pacote da seção 5 em sessão limpa. Pare o aceite diante de achado bloqueante. Correção posterior exige nova prova no escopo afetado.
5. **Entrega/publicação:** confira versão e formato de destino quando definidos; só publique com autorização que cubra a versão e o canal.

Fonte inacessível deixa o critério pendente. Preferência sem critério exige esclarecer o contrato. Higiene do contexto continua obrigatória nos anéis pertinentes; automação depende do ambiente adotado.

## 3. Inventário de Critérios e Barreiras

Complete 4–8 critérios reais; as linhas são modelos. Acrescente prova antes de marcar aprovação. Atualize quando `/erro-regra`, uma ADR ou promoção modificar a verificação.

| ID | Requisito | Como conferir / responsável | Evidência e alcance | Estado |
| :--- | :--- | :--- | :--- | :--- |
| CR-01 | <cobertura/extensão> | <leitura/contagem escolhida> | <unidade e versão; não prova qualidade> | PENDENTE |
| CR-02 | <sustentação/continuidade> | <confronto com fonte/ficha> | <afirmação/cena → trecho de referência> | PENDENTE |
| CR-03 | <voz/progressão> | <revisor em sessão limpa> | <parecer sobre passagens> | PENDENTE |
| CR-04 | <atribuição/convenção> | <conferência contra pauta> | <passagem e regra> | PENDENTE |

## 4. Proteção do Aceite

1. **Imutabilidade Assimétrica:** durante produção/correção, não afrouxe pauta, critérios, continuidade ou fontes para aprovar a versão. Não oculte achados nem fabrique evidência.
2. **Contestação:** apresente regra, passagem e conflito; use **Stop & Ask** antes de alterar contrato aprovado.
3. **Diagnóstico:** registre critério reprovado, trecho, referência pertinente e resultado bruto. Isole a causa antes da correção; quando existir comando, preserve seu log.
4. **2-Strike Reset:** duas tentativas consecutivas sem corrigir o mesmo critério exigem parar, resumir em até 5 linhas o sintoma e as duas hipóteses descartadas e pedir sessão limpa.

## 5. Pacote e Registro de Revisão

O Auditor recebe **texto e versão + pauta/contrato + invariantes + fontes/continuidade pertinentes + critérios**, sem histórico ou defesa do Builder.

- Registre por critério: `SIM`, `NÃO` ou `PENDENTE`, localização da passagem, prova e justificativa. Voz e qualidade exigem parecer localizado.
- Em sessão limpa, `/auditar` emite APROVADO ou REPROVADO. Ausência de sessão ou insumo indispensável mantém o aceite pendente; não simule independência.
- Preserve registro: <data | versão | critério | evidência | comando/saída quando existir | revisor/sessão | parecer | pendência>.
- Estado aponta para o registro; só consolida marcos aprovados. Preserve provas antigas identificadas pela versão, sem reutilizá-las como aprovação automática de texto alterado.
