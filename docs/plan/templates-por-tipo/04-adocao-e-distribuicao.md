# Fase 4 — Adoção e distribuição das bases

**Entrada:** duas bases aprovadas. **Contexto:** entradas do kit, bootstrap, guias dos componentes afetados, verificadores e testes que usam as rotas antigas. **Saída:** distribuição ativa com seleção de uma base por arquivos inteiros.

## 4.1. Seleção, cópia e reaplicação

1. **Especificação:** escolher o tipo deve levar diretamente à base correspondente e ao mapa de destinos, mantendo a instalação mínima e a promoção por necessidade.
2. **Contrato/schema:** `template-base/README.md` aponta as duas bases e os scripts únicos. Entrada geral e bootstrap adotam o mapa do contrato. Perfil vai para `.context/guides/<tipo>.md`; decisões do cliente preenchem os campos. Reaplicação preserva conteúdo local e registra conflitos.
3. **Teste:** criar `16-bases-adocao.test.mjs` com instalação mínima de cada tipo, promoção dos opcionais pertinentes, cliente existente e reaplicação. Negativos: ausência de protocolo essencial, dependência da matriz/outra base, perda de personalização e cópia indevida de todos os opcionais.
4. **Implementação mínima:** atualizar entradas, briefing, bootstrap e ponteiros necessários. Usar cópia manual documentada e auxiliares internos dos testes; o kit não ganha instalador. Copiar scripts somente quando aplicáveis, sem alterar sua lógica por causa da separação documental.
5. **Quality Gate:** teste 16 e revisão do percurso completo, incluindo cópia sem acesso ao repositório distribuidor após a adoção.

## 4.2. Migrar rotas e encerrar a distribuição mista

1. **Especificação:** guias, inventário e verificadores devem apontar para as duas novas bases; os arquivos mistos deixam de ser uma terceira opção ativa.
2. **Contrato/schema:** cada guia afetado indica os destinos por tipo e conserva suas explicações úteis. O verificador estrito percorre as duas bases, seus perfis, nove cartões, rotas e limites; os scripts compartilhados são auditados uma vez. Regras permanentes dos testes antigos passam a ser exercitadas em ambas as bases, conforme aplicabilidade.
3. **Teste:** estender o teste 16 e migrar os testes atuais de caminhos e cópia. Demonstrar que omitir uma base/arquivo obrigatório, quebrar uma rota ou alterar um script único faz o gate falhar. Preservar as provas históricas definidas na fase 1 e os negativos de adulteração.
4. **Implementação mínima:** ajustar somente os guias, checklists e verificadores afetados; atualizar destinos no mapa. Retirar os antigos documentos operacionais mistos após confirmar referência preservada e substituto revisado para cada arquivo. Manter `template-base/guardrails/` com os dois scripts originais; mover sua documentação de calibração para as duas bases. Atualizar `AGENTS.md` de manutenção para o plano ativo e a nova topologia.
5. **Quality Gate:** teste 16, suíte completa, verificador estrito cobrindo ambas as bases e `git diff --check`. Auditor confere também que nenhuma asserção permanente ficou validando somente um snapshot antigo.

## Comando e handoff

```bash
node --test tests/meta-harness/16-bases-adocao.test.mjs
```

Registrar rotas migradas, regras de teste transferidas, arquivos retirados da distribuição ativa e evidência de preservação. As fontes históricas mantêm o estado real de suas avaliações. Concluir a fase somente com as duas bases verificadas pelo gate oficial; encaminhar a versão identificada para a fase 5.
