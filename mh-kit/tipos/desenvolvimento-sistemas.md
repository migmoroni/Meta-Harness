# Guia — Sistemas em monorepo poliglota

Este contexto abrange o desenvolvimento de aplicações com partes que cooperam: interface, serviços, dados, integrações e documentação. A palavra “poliglota” indica que a governança precisa entender fronteiras e contratos mesmo quando as ferramentas de cada parte diferem. Ela não obriga a introduzir outra linguagem ou a dividir um componente que já atende ao projeto.

## Como o perfil se encaixa

O núcleo continua definindo modos, altitude, parada e integridade da validação. Os nove protocolos continuam definindo o procedimento dos comandos. O [perfil operacional](../../template-base/tipos/desenvolvimento-sistemas.md) acrescenta as perguntas e verificações próprias de um sistema. Copie-o para `.context/guides/desenvolvimento-sistemas.md` no escopo que será registrado nos invariantes. O bootstrap seleciona esse arquivo e o núcleo o carrega pelo caminho registrado nos invariantes.

O perfil não é uma arquitetura pronta. A arquitetura pertence à instância: invariantes registram decisões e limites; topologia detalha relações quando necessário; ADRs guardam alternativas e consequências; estado permite retomar. Um exemplo de domínio puro ou aplicação headless só se transforma em regra ativa após decisão local.

## Da descoberta à entrega

1. **Reconhecer o repositório:** ler instruções existentes antes de gerar arquivos. Identificar partes e verificações disponíveis; o nome de uma pasta não basta para inferir responsabilidade ou dependência.
2. **Descrever a mudança:** quem produz o dado ou serviço, quem consome, qual contrato os liga e o que precisa continuar compatível. Uma alteração aparentemente local pode afetar persistência, interface e documentação.
3. **Fixar o aceite:** definir prova por componente e por relação afetada. Gate compartilhado é adequado quando cobre esse escopo; comandos distintos são adequados quando a integração e a ordem estão explícitas. Não criar um runner universal apenas para uniformizar o processo.
4. **Executar e revisar:** seguir o cartão de execução e depois os cinco eixos de auditoria. A revisão confronta o contrato real, inclui caminhos inválidos e não aceita testes enfraquecidos para acomodar a implementação.
5. **Fechar e retomar:** deixar no estado os contratos modificados, verificações feitas e pendências. A próxima sessão deve localizar o próximo passo sem depender do histórico do chat.

## Exemplo de raciocínio, sem escolher stack

Uma interface recebe um novo campo de um serviço. O contrato define se o campo é obrigatório, como versões antigas respondem e qual erro é esperado. O serviço pode precisar migrar dados; a interface precisa tratar ausência; a documentação precisa explicar a mudança. Os testes e a ordem de implantação vêm dessas relações. Se não houver persistência envolvida, não se inventa uma migração para preencher uma checklist.

## Verificação e manutenção

Teste a adoção numa cópia real, conferindo rotas, escopos e execução dos comandos. Calibre em sessão limpa uma violação de fronteira escolhida e um pedido válido próximo. Registre a cobertura: o êxito desses casos não prova que todos os sistemas futuros serão bem governados.

Quando a estrutura mudar, revise topologia, contratos e roteamento juntos. Retire regras obsoletas conforme `/podar`, sem apagar o motivo histórico de uma ADR. Documentos técnicos do sistema seguem este perfil; uma obra editorial independente pode ter escopo separado, explicitamente decidido.
