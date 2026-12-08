// Leitor exclusivamente histórico. Nunca usado para aprovar as novas bases.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
export const raizReferencia=fileURLToPath(new URL('../../docs/context/templates-por-tipo/referencia-direcionamento/arvore/',import.meta.url));
const manifesto=JSON.parse(readFileSync(new URL('../../docs/context/templates-por-tipo/referencia-direcionamento/manifesto.json',import.meta.url),'utf8'));
export const arquivosReferencia=()=>manifesto.arquivos.map(a=>a.caminho);
export function lerReferencia(p,ler=q=>readFileSync(join(raizReferencia,q))){
 const entrada=manifesto.arquivos.find(a=>a.caminho===p);assert(entrada,`arquivo fora da referência: ${p}`);
 const bytes=ler(p);assert.equal(createHash('sha256').update(bytes).digest('hex'),entrada.sha256,`referência adulterada: ${p}`);
 return bytes.toString('utf8');
}
