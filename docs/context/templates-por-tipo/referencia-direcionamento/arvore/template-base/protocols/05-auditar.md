# Protocolo `/auditar` — Revisão Adversa Independente

- **Comando:** `/auditar [escopo ou diff]`
- **Modo:** EXECUÇÃO ADVERSA, papel Auditor.
- **Trava:** somente leitura da entrega; não corrigir código nem texto. Inspecione arquivos/versões e execute verificações que não alterem a entrega. Saída: veredito binário rastreável.

## 1. Postura Obrigatória

1. **Presunção de Desvio:** procure violações, riscos silenciosos e brechas de prova no artefato do Builder.
2. **Independência:** julgue a versão no disco e diferenças, sem usar a defesa do Builder como prova. Receba regras, critérios, artefato e fontes necessárias. Se a revisão exige sessão limpa, obtenha-a; trocar de postura na mesma sessão não a substitui. Registre o limite de independência.
3. **Zero Ruído e Elogios:** reporte apenas achado concreto com caminho/linha ou seção, regra e evidência. Preferência pessoal de estilo não constitui falha; norma/voz aprovada constitui critério.

## 2. Matriz Adversa — 5 Eixos

Leia invariantes, estado, perfil, árbitro e, se existirem, topologia, anti-padrões e ADRs pertinentes. Identifique escopo e versão auditados.

### Eixo 1 — Invariantes, Escopo e ADRs

Confira INV/ADRs e ausência de mudanças carona ou dependência não aprovada.
- **Sistemas:** contrato, comportamento e arquivos autorizados.
- **Editorial:** pauta, leitor, gênero, extensão e unidade; voz e decisão aprovadas. Redação autorizada não implica autorização de publicação.

### Eixo 2 — Fronteiras, Topologia e Relações

- **Sistemas:** imports/contratos respeitam TOPO; sem infraestrutura no domínio, regra na camada errada ou API incompatível (DOM em headless).
- **Editorial:** cada afirmação remete à fonte consultada e passagem de apoio; inferência é identificada com limites. Confira sequência, transições, personagens, termos e referências entre unidades. Criação ficcional autorizada segue ficha/continuidade, sem exigir fonte para fato ficcional.

### Eixo 3 — Imutabilidade e Integridade dos Contratos

- **Sistemas:** não afrouxar schema/compilador/linter nem pular/enfraquecer testes; procure `any`, casts inseguros, `@ts-ignore`, `eslint-disable`, `biome-ignore`, `.unwrap()` em I/O, `#[allow(...)]`, `# noqa`, `catch` vazio.
- **Editorial:** não afrouxar critério/voz/continuidade, adulterar fonte ou remover ressalva para aprovar. Confronte citações e paráfrases com material efetivamente consultado; dado, consulta e revisão inventados bloqueiam.

### Eixo 4 — Restrições Negativas, Segurança e Dados

Confira pares AP vigentes.
- **Sistemas:** validação na fronteira, erros canônicos, segredos em logs, path traversal, injeção e permissões.
- **Editorial:** atribuição, consentimento/uso, informação restrita e autorização de entrega/publicação conforme regras locais. Fonte inacessível ou permissão desconhecida fica pendente, sem presumir consulta/autorização.

### Eixo 5 — Efetividade da Prova e Árbitro Cego

- **Sistemas:** testes de comportamento válido e borda/erro; rejeite tautologia e mocks que ocultam defeitos. Execute comando declarado na versão atual, registre diretório/saída.
- **Editorial:** confronte cada critério com trecho/fonte/ficha e revisão da versão; identifique revisor e resultado. Contagem/formatação automatizadas não comprovam argumento, atribuição ou continuidade. Revisão exigida ausente impede aprovação.

## 3. Veredito e Continuidade

**REPROVADO** se houver violação bloqueante de INV/TOPO/AP/ADR, imutabilidade, segurança, sustentação/continuidade ou prova insuficiente. Diferencie defeito demonstrado de aceite pendente por evidência ausente; ambos impedem aprovação.

**APROVADO** somente com cinco eixos verificados, evidência completa e zero bloqueantes; observações menores podem permanecer. Envie correções ao Builder e reaudite a nova versão. Não edite a entrega na auditoria. Registre resultado/pendências no handoff para `/fechar`; aprovação não executa commit nem publicação.

## 4. Formato Obrigatório de Saída

```markdown
## [AUDITORIA ADVERSA] <escopo, versão e revisor>
- Insumos: regras, critérios, artefatos e fontes consultadas; limites de independência.
| Eixo | OK / FALHA / PENDENTE | Evidência exata e regra |
| :--- | :--- | :--- |
| 1. Invariantes, Escopo e ADRs | | |
| 2. Fronteiras e Relações | | |
| 3. Imutabilidade e Integridade | | |
| 4. Restrições, Segurança e Dados | | |
| 5. Prova e Árbitro | | |
- Bloqueantes: arquivo:linha/seção; regra; evidência; correção verificável. Ou “Nenhum achado bloqueante”.
- Observações menores: riscos concretos, sem gosto pessoal.
- Provas executadas: comando/diretório/saída ou critério/trecho/fonte/revisão; alcance e pendências.
- VEREDITO: APROVADO ou REPROVADO; próximo passo e versão a reauditar.
```
