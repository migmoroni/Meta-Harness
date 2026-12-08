export function normalizar(titulo) { if (typeof titulo !== 'string') throw new TypeError('titulo deve ser string'); return titulo.trim(); }
