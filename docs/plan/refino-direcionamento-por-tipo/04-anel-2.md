# Fase 4 — Estrutura, decisões e aprendizado no Anel 2

**Dependência:** fase 3 aprovada. **Contexto:** três pares de `templates/anel-2/`, bootstrap do Anel 2 e trechos correspondentes dos gatilhos de promoção.

## Especificação

Dar orientação completa para crescimento da estrutura e memória nos dois tipos, sem converter relações editoriais em um grafo fictício de imports. Preservar promoção por necessidade observada e registro apenas de erros reais.

## Contrato/Schema

- **Topologia de sistemas:** responsabilidades, contratos, permissões, consumidores e fiscalização conforme arquitetura local; nenhum modelo de camadas obrigatório.
- **Topologia editorial:** unidades e responsabilidades, fontes, material de trabalho, revisão e versão destinada à publicação; relações de sustentação e continuidade identificadas. Iterações de escrita/revisão não são imports circulares proibidos. Não impor diretórios ausentes ou um fluxo único a toda obra.
- **ADRs:** registrar decisões duráveis e alternativas nos dois contextos; decisão substituta preserva o histórico. Preferências editoriais rotineiras não exigem ADR por padrão.
- **Anti-padrões:** falha observada, regra, par proibido/permitido, localização e prova aplicável. Um exemplo didático não se torna erro supostamente ocorrido no cliente.
- **Promoção:** gatilhos e perguntas específicos, mesmos limiares vigentes, artefatos selecionados, revisão e aceite. Ausência de gatilho não instala governança adicional automaticamente.

## Teste

Criar `tests/meta-harness/09-direcionamento-anel-2.test.mjs`:

- Instâncias de sistemas e editorial com topologia e ADRs coerentes com decisões de entrada; Tier 0 ≤ 2.500 tokens e estado ≤ 1.500.
- Contradição entre invariante e topologia, rota ausente, ADR substituída sem referência e anti-padrão sem erro observado reprovam os contratos pertinentes.
- Controle editorial permite revisão iterativa; controle de sistemas conserva restrição de dependência realmente aprovada.
- Promoção com gatilho documentado e caso sem gatilho; seleção e preservação de arquivos anteriores verificadas mecanicamente. A decisão do agente fica para as jornadas.

## Implementação mínima

### 4.1 Topologia

Fixar as relações que cada variante registra; testar exemplos e conflitos; refinar molde e guia. Preservar semântica das fronteiras locais e distinguir fluxo de trabalho de dependência estrutural.

### 4.2 Decisões e anti-padrões

Tratar ADR e anti-padrões em ciclos separados. Acrescentar orientação e exemplos editoriais condicionais, manter a fonte da falha e a ligação à verificação. Conferir aplicação pelos protocolos de auditoria, recusa e erro-regra.

### 4.3 Promoção e simplificação

Refinar `02-promover-anel-2.md` e os trechos do checklist de gatilhos. Perguntas sobre estrutura, decisões e erros precisam usar o contexto escolhido. Conferir preservação de instruções locais, memória e comandos existentes na passagem de anel.

## Quality Gate

```bash
node --test tests/meta-harness/09-direcionamento-anel-2.test.mjs
node --test tests/meta-harness/*.test.mjs
(cd mh-kit && node guardrails/verify-mh-kit.mjs --strict)
git diff --check
```

**Aceite:** saídas `0`; revisão das seis seções de topologia e de todas as seções dos outros pares; promoção e contraexemplo documentados; fronteiras coerentes, erros rastreados e orçamentos respeitados.

## Handoff

Atualizar cobertura, mapa, projeções, manifesto e estado. Próximo passo: roteamento e módulos opcionais do Anel 3, preservando os gatilhos aprovados.
