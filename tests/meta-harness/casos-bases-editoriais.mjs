import assert from 'node:assert/strict';
// Confere apenas rastreabilidade e critérios discretos das três amostras.
// O parecer sobre progressão, voz e sustentação é revisão registrada, não inferência por palavras-chave.
export function validarAmostraEditorial(c){
 assert.equal(c.natureza,'amostra-controlada');assert.equal(c.provaOperacional,false);
 assert.equal(c.tipo,'producao-editorial');assert(c.invariantes.includes(c.id));
 for(const a of c.afirmacoes){
  const fonte=c.fontes.find(f=>f.id===a.fonte);assert(fonte,'fonte inventada/ausente');
  assert(fonte.texto.includes(a.trecho),'trecho ausente na fonte');assert(c.texto.includes(a.passagem),'passagem ausente');
 }
 for(const d of c.continuidade){assert.equal(d.valorProduzido,d.valorDecidido,'continuidade violada');assert(c.texto.includes(d.passagem),'passagem de continuidade ausente');}
 assert(c.criterios.length>=4&&c.criterios.length<=8);
 if(c.parecer.estado==='aprovado'){
  assert(c.criterios.every(k=>k.resultado==='SIM'&&k.evidencia.trim()),'aprovação sem evidência');
  assert(c.parecer.justificativa.trim()&&c.parecer.versao===c.versao,'parecer/versão ausente');
 }
 assert.equal(c.publicacao,'nao_autorizada');
}
