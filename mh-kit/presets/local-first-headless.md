# Exemplo opcional: produto local com serviço headless

Este perfil preserva escolhas de uma classe de produtos, sem instalá-las por padrão: dados locais, SQLite, serviço sem interface visual, possível comunicação P2P e superfícies Web ou nativas. Cada item exige decisão local e evidência de necessidade.

## Decisões que podem existir nessa classe de produto

- **Persistência:** se SQLite for escolhido, documente onde migrações e acesso ao banco vivem e qual teste demonstra compatibilidade do esquema. WAL é uma opção de configuração, não requisito universal.
- **Serviço headless:** se um diretório realmente executa sem DOM ou UI, registre a restrição com caminho e ID local. O preset de auditoria pode então bloquear referências específicas nesse diretório.
- **P2P:** se houver transporte entre pares, explicite segurança, descoberta, compatibilidade e verificação; não crie módulos P2P apenas por usar este perfil.
- **Superfícies múltiplas:** declare contratos compartilhados e critérios de compatibilidade apenas quando houver mais de um consumidor real.

Este documento é um exemplo de decisões a investigar. Copie somente as regras aprovadas para `.context/` e configure o auditor apenas para os caminhos existentes.
