# SKILL: <TAREFA RECORRENTE>

> Criar só após tarefa repetida **3+ vezes** com detalhes esquecidos/errados; registrar ocorrências. Documento local ≤ **1.200 tokens**. Selecione as instruções do tipo; exemplo não cria regra local.

## 1. Metadados e Acionamento

- **ID:** `SKILL-<slug>`; **tipo/escopo:** `<perfil e caminhos/intenção que acionam leitura>`.
- **Modo/altitude:** `<EXECUÇÃO; N2 contrato ou N3–N4 produção>`.
- **Pré-requisitos:** invariantes, estado, perfil, topologia/AP quando instalados, e somente referências pertinentes à tarefa; liste caminhos existentes.
- **Desenvolvimento de sistemas:** obtenha contrato, componente, consumidores, convenções e gate na árvore/ADRs; declare arquivos e ambiente aprovados.
- **Produção editorial:** obtenha pauta, leitor, unidade/versão, voz, fontes/ficha, critério e revisão no briefing/texto/decisões. Ficção usa continuidade; afirmação factual segue política de fontes. Falta material exige decisão antes de produzir.

## 2. Quatro Regras Invioláveis

Preencha com regras reais, ID/origem e prova, mantendo imutabilidade:

| Regra | Desenvolvimento de sistemas | Produção editorial |
| :--- | :--- | :--- |
| 1. Restrição local | INV/TOPO/ADR pertinente | Pauta/voz/continuidade/atribuição aprovada |
| 2. Fronteira | Imports/referências permitidos e proibidos | Unidade, apoio/continuidade e limite de alteração |
| 3. Integridade | Tipagem/serialização/erro/ciclo de vida/segurança | Fonte consultada, limite da inferência, coerência e versão |
| 4. Imutabilidade | Contrato/testes não afrouxados para passar | Critérios/pauta/fonte não alterados para aprovar |

## 3. Procedimento — Cinco Passos

Preencha os passos com caminhos, ações e provas do cliente. Não pule 1–3 antes de produzir.

1. **Pré-voo:** sistemas inspeciona vizinhos e fronteiras/ADRs; editorial lê unidade/versão, pauta, voz, fonte/ficha e decisão pertinente. Registre coordenadas. Conflito estrutural exige Stop & Ask.
2. **Contrato:** sistemas confirma entradas/saídas, schema na fronteira e erros canônicos. Editorial fixa propósito, leitor, extensão, voz, estrutura, apoio/continuidade e critérios da unidade antes da redação; lacuna material exige decisão.
3. **Prova:** sistemas escreve/confere teste de contrato/tipo/unidade válido e inválido/borda; correção/TDD confirma falha pelo motivo certo. Editorial define exemplo que cumpre/viola critério, com passagem/ficha e resultado esperado; não inventa runner ou erro de software.
4. **Produção mínima:** sistemas implementa só o contrato no componente; editorial redige/corrige só a unidade preservando voz, apoio e continuidade. Sem reestruturação carona; integração verifica consumidores ou transições/referências pertinentes.
5. **Aceite:** sistemas executa gates do componente/consumidores/global e registra diretório/saída/cobertura. Editorial confronta critérios e trecho/fonte/ficha, registra versão/revisor/resultado e automação escolhida/alcance. Revisão exigida ausente fica pendente; produção aprovada não autoriza publicação. Atualize estado com prova e próximo passo.

## 4. Padrão Canônico de Referência

### Desenvolvimento de sistemas

Trecho mínimo real aprovado (15–30 linhas), com localização/origem: imports permitidos, assinatura/schema de fronteira e tratamento de erro. Preencha com código do cliente; não escolha linguagem ou arquitetura pelo exemplo do kit.

### Produção editorial

Trecho mínimo aprovado, com unidade/versão e critério. Identifique fonte/passagem de uma afirmação ou ficha de continuidade em ficção; explique como o exemplo satisfaz voz/estrutura/atribuição. Sem exemplo aprovado, registre lacuna e peça referência; não trate texto inventado para demonstração como aprovação do cliente.

## 5. Armadilhas e Stop & Ask

- **Sistemas:** AP local, dependência nova, contrato congelado, invasão de camada ou erro de borda não especificado.
- **Editorial:** AP/critério local, fonte necessária ausente, voz/continuidade em conflito, unidade fora do escopo ou autorização de uso/publicação ausente.

Registre armadilha concreta e alternativa permitida; escolha já autorizada não exige nova aprovação. Duas falhas no mesmo erro/critério acionam diagnóstico e handoff para sessão limpa.

## 6. Checklist de Saída

- [ ] Escopo e regras do tipo preservados, com referência exata.
- [ ] Nenhum AP reintroduzido nem contrato/critério enfraquecido.
- [ ] Prova válida/inválida conferida com comportamento ou trecho/fonte/ficha pertinentes.
- [ ] Aceite registrado: comando/diretório/saída/cobertura ou critérios/evidências/revisor/versão; pendências explícitas.
- [ ] Estado/rotas afetados atualizados; revisão adversa requerida realizada ou pendente; teto medido.
