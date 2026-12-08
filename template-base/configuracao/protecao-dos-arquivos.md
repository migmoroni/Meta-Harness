# Proteção dos arquivos — instrução operacional

Ao instalar, reaplicar ou manter o Meta-Harness, exclua os caminhos abaixo das operações automáticas de formatação e correção das ferramentas adotadas pelo projeto.

## Caminhos da instância

- `AGENTS.md` do escopo instalado.
- `.context/` e todo o seu conteúdo.
- Arquivos de ponteiros efetivamente instalados para os ambientes de IA.
- Scripts do Meta-Harness copiados para o cliente, usualmente em `scripts/harness/`.

Resolva os destinos reais da instalação e aplique a proteção em cada escopo. Em diretórios compartilhados, selecione somente os arquivos do Meta-Harness. Mantenha código, documentação e textos do produto sujeitos às regras do projeto.

## Aplicação e registro

Identifique as ferramentas que reescrevem esses arquivos, incluindo ações ao salvar e hooks. Aplique as exclusões nas configurações existentes e preserve as regras locais. Verifique o resultado e registre caminhos, configurações afetadas e cobertura no registro de adoção ou estado existente. Se não conseguir verificar uma integração, marque-a como pendente.

Preserve edições intencionais e verificações de leitura. Confira novamente a cobertura quando mudar uma ferramenta, um caminho ou o conjunto de arquivos instalados.
