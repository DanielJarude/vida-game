// Ciclos entre os pacotes do dist (import estático). Um ciclo novo pode deixar o jogo em branco ("Cannot access before
// initialization") sem que nenhum teste veja. Uso: node scripts/pacotes-ciclo.mjs [pasta dos assets]
import { readdirSync, readFileSync } from 'node:fs';
const dir = process.argv[2] ?? 'dist/assets';
const nome = f => f.replace(/-[\w-]{8}\.js$/, '');
const g = new Map();
for (const f of readdirSync(dir).filter(f => f.endsWith('.js'))) g.set(nome(f), [...new Set([...readFileSync(`${dir}/${f}`, 'utf8').matchAll(/(?:from|import)"\.\/([^"]+\.js)"/g)].map(m => nome(m[1])))]);
let i = 0; const idx = new Map(), low = new Map(), pilha = [], naPilha = new Set(), comps = [];
const visita = v => { idx.set(v, i); low.set(v, i++); pilha.push(v); naPilha.add(v); for (const w of g.get(v) ?? []) { if (!idx.has(w)) { visita(w); low.set(v, Math.min(low.get(v), low.get(w))); } else if (naPilha.has(w)) low.set(v, Math.min(low.get(v), idx.get(w))); } if (low.get(v) === idx.get(v)) { const c = []; let w; do { w = pilha.pop(); naPilha.delete(w); c.push(w); } while (w !== v); if (c.length > 1) comps.push(c); } };
for (const v of g.keys()) if (!idx.has(v)) visita(v);
console.log(comps.length ? comps.map(c => `CICLO: ${c.sort().join(', ')}`).join('\n') : 'sem ciclo entre pacotes');
process.exitCode = comps.length ? 1 : 0;
