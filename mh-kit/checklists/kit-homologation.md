# Checklist de homologação e adoção do mh-kit

## Verificar a matriz

Na pasta `mh-kit/`, execute com Node.js 18 ou superior:

```bash
node guardrails/verify-mh-kit.mjs --strict
node guardrails/verify-portability.mjs
```

- [ ] O verificador estrutural encontra os 41 arquivos esperados, confere comandos e protocolos, sintaxe, padrões literais de vazamento e autodiagnóstico do motor de fronteiras.
- [ ] O teste de portabilidade monta seis instâncias temporárias, incluindo Python, JavaScript simples, TS/Rust, pesquisa e dois cenários reservados, sem política arquitetural herdada nos invariantes.
- [ ] Limites dos testes foram lidos: a geração de documentos por agente e o uso em projetos reais ainda exigem observação própria.

Um `exit 0` de um dos scripts confirma apenas os casos cobertos por ele. Os comandos são separados para que a checagem estrutural não se apresente como prova de generalidade.

## Adotar no repositório de destino

1. [ ] Inspecionar instruções, manifestos, documentos e verificações já existentes.
2. [ ] Preencher o briefing apenas com informações que não podem ser inferidas no repositório.
3. [ ] Integrar `AGENTS.md`, invariantes e estado sem apagar regras locais válidas.
4. [ ] Registrar critérios de aceite para software ou para trabalho documental, com comando, inspeção ou revisão correspondente.
5. [ ] Copiar ponteiro da ferramenta e protocolos somente quando usados.
6. [ ] Conferir que nenhum arquivo gerado impõe linguagem, camadas, daemon, banco ou estágio que o projeto não escolheu.
7. [ ] Rodar verificações aplicáveis, conferir links e revisar o diff.
8. [ ] Registrar o que ficou sem cobertura e o próximo passo.

## Promover componentes

- [ ] Identificar problema observado e componente específico que o resolve.
- [ ] Se usar preset, registrar a decisão local de ativá-lo e os caminhos a que se aplica.
- [ ] Se usar auditor de fronteiras, testar regra ativa, exceção e caso válido; declarar linguagens cobertas.
- [ ] Atualizar índice e referências quando arquivos entrarem ou saírem da instância.
