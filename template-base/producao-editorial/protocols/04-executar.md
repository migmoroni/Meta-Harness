# /executar — Produção Editorial por Contrato

- **Comando:** `/executar <unidade ou próximo passo do estado>`.
- **Modo:** EXECUÇÃO; **altitude:** N2 contrato → N3 progressão → N4 redação.
- **Entrada:** direção, escopo e aceite fechados. Incerteza de estrutura/pauta volta a `/descobrir`.

## 1. Leis de Execução

1. **Imutabilidade Assimétrica:** durante a escrita, preserve pauta, critérios aprovados, política de fontes e continuidade. Não invente referências, dados, pareceres ou consentimento para publicar. Contestação exige evidência e Stop & Ask.
2. **Atomicidade:** altere somente arquivos da unidade acordada. Melhorias de outras unidades ficam como pendência.
3. **Árbitro Cego:** aceite exige critérios e evidências da versão, revisão em sessão limpa e comandos reais quando adotados. Texto produzido não é texto aprovado.
4. **2-Strike Reset:** duas tentativas consecutivas sem resolver o mesmo critério reprovado exigem parar, resumir em até 5 linhas sintoma, hipóteses descartadas e arquivos e pedir sessão limpa.

## 2. Ciclo Obrigatório

### Passo 1 — Coordenadas e Insumos

Leia invariantes, estado, perfil e os módulos aplicáveis: topologia, anti-padrões, INDEX e skill. Declare tipo de turno, altitude, unidade/arquivos, referências e quality gate. Confira estágio liberado e escopo. Ausência de fonte indispensável, critério estrutural ambíguo ou ferramenta não autorizada exige parada.

### Passo 2 — Contrato Editorial

Fixe objetivo da unidade, público, argumento/cena, extensão, voz, fontes/continuidade, exclusões e critérios de aceite. Artigo separa pergunta, método e inferências; ficção separa criação autorizada de fatos já fixados; blog delimita afirmações e atualidade. Se turno CONTRACT, valide a pauta e encerre sem redigir a entrega.

### Passo 3 — Prova Antes da Redação

Defina ao menos um caso válido e um inválido/borda para os critérios relevantes. Ex.: uma conclusão limitada à amostra versus generalização indevida; cena coerente versus personagem em dois lugares simultâneos. Localize evidências esperadas. Em correção, demonstre que a versão anterior reprova pelo critério certo. Não transforme gosto não acordado em teste.

### Passo 4 — Produção Mínima

Redija/revise somente a unidade contratada. Associe afirmações às fontes consultadas; preserve ressalvas, voz, termos e continuidade. Marque lacunas sem preencher fatos por imaginação. Aplique os pares permitidos de anti-padrões existentes. Alteração estrutural fora do alvo exige decisão.

### Passo 5 — Verificação e Encerramento

Confronte a versão com cada critério; execute automação adotada e registre cobertura. Prepare texto, pauta, fontes e critérios para revisão em sessão limpa. Pare o aceite diante de falha; diagnostique causa e corrija respeitando reset. Revisão ainda não realizada mantém pendência.
Entregue o relatório. Atualize estado quando `/fechar` estiver incluído no pedido; não publique por inferir autorização da aprovação do texto.

## 3. Saída

```markdown
## [EXECUÇÃO EDITORIAL] <unidade>
### Coordenadas
- Tipo/altitude: <CONTRACT | IMPL | INTEGRATION | FIX; N2–N4>
- Arquivos/skills: <caminhos realmente lidos/alterados>
- Contrato: <pauta, critérios e versão>
### Prova anterior
- Caso válido e inválido: <exemplos e critério>
- Falha anterior, se correção: <passagem e resultado>
### Entrega
- Unidade/versão: <caminho e identificação>
- Fontes/continuidade consultadas: <localizações>
### Aceite
- Critérios e evidências: <registro por ID>
- Comando real/saída: <se adotado; alcance>
- Revisão: <sessão/revisor/parecer ou PENDENTE>
- Imutabilidade Assimétrica: <prova de preservação ou conflito>
### Próximo passo
- <correção, auditoria ou fechamento; publicação com autorização própria>
```
