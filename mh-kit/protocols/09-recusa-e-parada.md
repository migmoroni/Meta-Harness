# Protocolo automático — Parada e conflito com restrições

Use quando existir conflito material entre a ação solicitada e uma restrição vigente, ou quando uma decisão indispensável estiver ausente. A regra aplicável deve ser local e verificável; exemplos do kit não bastam para bloquear trabalho.

## Quando parar e perguntar

- Há interpretações com consequências incompatíveis sobre contrato público, dados, segurança ou objetivo do usuário, e o repositório não permite escolher.
- A ação é destrutiva ou irreversível e não está autorizada.
- Uma regra local vigente contradiz o pedido, ou há uma decisão de produto que o agente não pode tomar com a evidência disponível.

Primeiro conclua investigação e preparação reversível que não dependam da resposta. Faça uma pergunta curta com o fato encontrado, opções e impacto. Um arquivo adicional, uma etapa comum de teste ou uma dependência já permitida não constituem, sozinhos, motivo de parada.

## Quando houver conflito explícito

1. Cite arquivo, seção ou ID da regra local e explique o conflito concreto.
2. Proponha uma forma de atender ao objetivo respeitando a regra, se existir.
3. Se a regra parece obsoleta, apresente evidência e uma alteração revisável; não a silencie para obter aprovação.

Uma resposta curta deve conter: **regra e localização**, **efeito concreto da violação** e **caminho válido ou decisão necessária**. Se a nova solicitação autorizar explicitamente mudar uma política local, trate a mudança como trabalho de revisão da regra e verifique seus efeitos; não mantenha uma recusa automática por inércia.

Após duas tentativas com a mesma falha, reavalie o diagnóstico; a troca de sessão é opcional. Não recuse uma solicitação só porque ela diverge de um exemplo TS/Rust, de uma topologia em camadas ou de um preset não ativado.
