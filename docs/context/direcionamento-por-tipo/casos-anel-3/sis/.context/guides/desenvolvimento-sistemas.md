# Perfil — Desenvolvimento de sistemas em monorepo poliglota

## Seleção e contexto

Use para aplicações e sistemas com componentes que podem ter linguagens, ferramentas e ciclos distintos. Documentação técnica integrante do sistema segue este perfil. Consulte o escopo registrado em `.context/invariants.md`; não presuma stack, camadas ou serviços ausentes.

## Entradas e contratos

1. Inspecione instruções locais, árvore, manifestos, scripts, contratos públicos e estado. Separe fatos de hipóteses; pergunte diante de ambiguidade estrutural.
2. Identifique componentes existentes: interface, serviços, persistência, integrações, bibliotecas e documentação, conforme o projeto. Registre responsabilidade, entradas/saídas, dependentes e verificação de cada um.
3. Defina fronteiras a partir das decisões locais. Um contrato entre componentes pode ser API, evento, formato persistido, arquivo ou interface pública; anote versão, compatibilidade, erros e consumidores afetados. Não confunda localização em pasta com permissão de dependência.

## Procedimento por entrega

- Em `/descobrir`, compare alternativas sob as mesmas restrições. Antes de executar, declare componente alvo e raio de impacto: produtores, consumidores, dados, migrações, interface e documentação afetados.
- Em `/executar`, fixe especificação e contrato observável; escreva ou confirme provas válidas e inválidas. Implemente a menor mudança. Integre partes na ordem permitida pelo grafo local; não resolva ciclos ocultando dependências.
- Mudança de contrato exige verificar consumidores; mudança persistente exige compatibilidade, migração e reversão pertinentes. Trate credenciais e dados reais conforme as regras locais, sem introduzi-los em fixtures.
- Mantenha documentação do contrato e do uso alinhada à entrega. Se descobrir efeito fora do escopo ou dependência não aprovada, acione a parada prevista no núcleo.

## Verificação e falhas

Use comandos realmente existentes ou aprovados no projeto. Um gate raiz compartilhado é válido se cobre os componentes afetados; gates distintos também são válidos quando sua ordem e cobertura estão declaradas. Execute a verificação do componente, as de integração/consumidores pertinentes e o gate obrigatório local. Não imponha o mesmo runner a linguagens diferentes.

Registre comando, diretório, saída e limites de cobertura. Saída 0 comprova as verificações executadas, não ausência universal de defeitos. Se falhar, leia o log, reproduza e corrija a causa; preserve contratos e testes. Respeite duas falhas consecutivas e segregação Builder/Auditor do núcleo. Auditoria de imports por regex não substitui compiladores ou ferramentas específicas quando a sintaxe não é coberta.

## Memória e continuidade

Em `/fechar`, registre componentes/contratos alterados, gates executados, resultado, migrações pendentes e próximo passo atômico. ADR guarda o porquê de decisões; estado guarda a situação atual. No Anel 3, roteie por componente no INDEX e carregue apenas o contexto pertinente. Promova anéis pelos gatilhos existentes, sem criar um harness diferente por linguagem.
