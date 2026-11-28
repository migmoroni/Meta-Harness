# Fase 2 — Recuperar a base original com escopo delimitado

> **Resultado e exceção de sequência:** recuperação concluída em `76c90c0`; o excesso de tokens já presente no original foi conciliado na fase 3 com continuidade autorizada, conforme [ADR-005](adr/ADR-005-recuperacao-e-orcamento.md). O gate estrito voltou a passar sem mudança de teto.


**Dependência:** gate da fase 1. **Escopo:** caminhos inventariados da base; correção do README; reconciliação dos arquivos posteriores. A separação das duas bases ocorre na fase 3.

## Especificação

Recuperar as instruções e os mecanismos de `6317a0945e14cdd43e5343024f662efef2fec0f2`. A árvore reduzida deixa de ser o ponto de partida. Preservar documentos históricos, planejamento e trabalho do usuário. A recuperação pode ser feita pelo usuário ou pela IA; o mesmo contrato de conferência se aplica.

## Contrato/Schema

- Cada caminho restaurado consta do mapa da fase 1. O conteúdo corresponde ao original, exceto correções explicitamente registradas, começando pelo nome `README.md` no diagrama interno.
- Arquivos posteriores ausentes do original recebem destino explícito: manter por justificativa, incorporar em subetapa posterior ou retirar da distribuição ativa com origem recuperável no Git. Não deixar novos arquivos incompatíveis misturados à base por acidente.
- Alterações locais são reconciliadas antes de substituir qualquer arquivo. Não usar reset ou limpeza global; não restaurar `docs/` a uma época em que esses registros não existiam.
- Falhas do verificador original são diagnosticadas numa cópia temporária da origem. Registrar o resultado; uma falha prévia não autoriza enfraquecer o gate nem presumir que todo o método está errado.

**Validação prévia:** revisar a lista exata de caminhos e exceções. Antes da escrita, inspecionar o status Git e comparar os arquivos com a origem. Conflito estrutural não resolvido exige parada conforme o protocolo.

## Teste

Criar `tests/meta-harness/02-base.test.mjs`. O teste compara o conteúdo recuperado com os objetos Git do original: igualdade para arquivos preservados, diferença delimitada para a correção do README e registro obrigatório para outras exceções. Casos controlados de truncamento de protocolo, arquivo ausente e alteração não inventariada devem falhar.

Executar contra o estado reduzido para registrar a perda que será reparada. Se a base já tiver sido recuperada pelo usuário, aceitar o resultado correto e verificar os negativos; não provocar uma regressão artificial no repositório.

## Implementação mínima

### 2.1 Recuperação do conteúdo

Restaurar somente os caminhos aprovados e aplicar a correção do README. Reconciliar os acréscimos posteriores conforme o mapa. Executar o teste de conservação antes de qualquer refino semântico.

### 2.2 Compatibilidade comprovada do gate

Executar o verificador original na árvore recuperada. Se houver falha reproduzível, abrir um ajuste no mapa, especificar o comportamento correto, reproduzir a falha em teste e aplicar a menor correção. Reaproveitar uma correção posterior somente se ela resolver esse caso sem retirar instruções úteis. Não alterar limites do método ou resultados esperados apenas para obter saída `0`.

Cada subetapa percorre Especificação → Contrato → Teste → Implementação Mínima → Gate. A segunda só contém trabalho de correção quando necessário.

## Quality Gate

```bash
node --test tests/meta-harness/01-inventario.test.mjs tests/meta-harness/02-base.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite objetivo:** comandos retornam `0`; diferenças da origem estão delimitadas e registradas. As asserções de conservação passam a seguir os destinos ativos nas fases seguintes; divisão ou refino autorizado exige contrato e revisão próprios, não atualização arbitrária do conteúdo esperado. **Auditor:** confirmar a presença dos procedimentos de bootstrap, descoberta, execução, calibração, manutenção e handoff, além da integridade dos arquivos preservados. Registrar resultado real e exceções no `state.md`.
