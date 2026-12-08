# Protocolos `/extrair`, `/sintetizar` e `/dialetica`

- **Modo:** DESCOBERTA, N1–N2; análise densa e decisão estrutural.
- **Trava:** não editar código de produção nem redação final. Combater omissões em grandes volumes, alucinação e decisão por primeira impressão.

## Parte A — Extração e Síntese em Sessões Distintas

Volume extenso exige MAP e REDUCE em dois turnos limpos, com escopo lido/não lido e condições/exceções preservadas.

### 1. `/extrair <fonte, arquivos ou escopo>` — MAP

Extraia apenas fatos verificáveis, com origem exata: arquivo/versão/linha, seção ou passagem. Sem opinião, recomendação, veredito ou inferência; não resuma apagando exceções. Ausência recebe `AUSENTE NA FONTE`; divergência, `CONFLITO ENTRE FONTES`.

- **Sistemas:** contratos, código, documentação e logs reais; extraia assinatura, comportamento demonstrado, restrição e resultado no ambiente/versão inspecionados. Documentação e execução discordantes são duas evidências, não licença para escolher silenciosamente uma.
- **Editorial:** pauta, texto, fontes consultadas e fichas; extraia afirmação literal, autoria, localização, escopo/limitação e versão. “A fonte afirma X” não prova que X é verdadeiro. Acesso só a resumo não equivale à obra completa. Ficção usa fatos do cânone/ficha, identificados como internos, sem convertê-los em fatos externos.

Saída: tabela ou JSON compacto, IDs estáveis e origem consultável. Não invente fonte/consulta para preencher lacuna. Sem material necessário, declare lacuna e peça acesso ou delimitação.

```markdown
## [EXTRAÇÃO PURA — MAP] <escopo, fontes/versões lidas e não lidas>
| ID | Tema | Fato literal | Condições/exceções | Origem exata |
| :--- | :--- | :--- | :--- | :--- |
| F-01 | | | | |
- Lacunas/contradições: ponto ausente ou divergência entre IDs; limite de acesso.
```

### 2. `/sintetizar <tabela extraída ou briefing>` — REDUCE

Em sessão limpa, receba extração, objetivo e referências, sem histórico do Builder. Apoio decisivo ausente exige consulta localizada e nova extração antes de concluir.

1. Organize achados por MECE — categorias mutuamente exclusivas e coletivamente exaustivas para o escopo declarado.
2. Toda conclusão cita IDs factuais `[F-01, F-04]` e distingue inferência dos dados que a sustentam. Sistemas relaciona contrato/comportamento/restrição; editorial relaciona argumento, apoio e limite, ou continuidade interna em ficção.
3. Declare lacunas e contradições, sem resolver falta de evidência por plausibilidade. Uma síntese não valida automaticamente a veracidade das fontes nem autoriza generalização causal.
4. Encerre com decisões/ações derivadas e premissas não verificadas. Proposta de decisão fica pendente até aceite; produção final/publicação depende de autorização.

```markdown
## [SÍNTESE — REDUCE] <objetivo e escopo>
1. Eixos MECE: conclusão/inferência e IDs que a sustentam; limites.
2. Lacunas: o que os dados não provam; contradições e acesso necessário.
3. Recomendações/próximo passo: ação concreta; decisão proposta ou aprovada com origem.
4. Premissas não verificadas: hipótese e forma de verificar.
```

## Parte B — `/dialetica <tema, proposta ou decisão>`

Use para tensões reais em estratégia, arquitetura ou documentos críticos. Leia restrições e ADRs pertinentes; se a decisão depende de premissa material ausente, explicite e peça decisão/dado, sem fabricar certeza.

### Cinco Passos Obrigatórios

1. **Primeiros princípios, 2–3 linhas:** sistemas: limites de latência, memória, segurança, lei/negócio; editorial: propósito, leitor, evidência disponível, continuidade, voz e condição de entrega fixados. Descarte convenção herdada sem fundamento.
2. **Tese — steelman:** defenda a proposta com máxima força argumentativa, ganhos e cenários em que vence; use evidência real de ambos os contextos.
3. **Antítese:** confronte restrições locais, custos ocultos, falhas e contraexemplos. Editorial: inferência excessiva, estrutura que perde o leitor, voz/continuidade incompatível ou fonte insuficiente; critique decisão, não gosto pessoal.
4. **Síntese:** preserve ganhos centrais e contenha os ataques sem herdar o pior dos lados; declare trade-off residual e prova/critério que distinguirá resultado aceitável.
5. **Ledger:** premissas não verificadas; indique necessidade de ADR. Após decisão, mantenha IDs/fontes e registre estado/ADR com versão e próximo passo.

```markdown
## [DIALÉTICA] <tema, unidade/componente, insumos/versões>
1. Primeiros princípios: restrições e origem.
2. Tese: proposta, argumentos, ganhos e cenários.
3. Antítese: falhas, INV/ADRs, contraexemplos e custos.
4. Síntese: decisão proposta, ganhos preservados, ataques contidos, barreira/critério e trade-off residual.
5. Premissas: o que falta verificar, como e necessidade de ADR.
```
