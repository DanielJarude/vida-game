import { DESENHOS as DESENHOS_DE_TATUAGEM } from '../../src/motor/dados/tatuagens';
const por: Record<string, string[]> = {};
for (const d of DESENHOS_DE_TATUAGEM) { if (d.texto || d.faixa) continue; (por[d.estilo] ??= []).push(`${d.id}${d.regioes?.length ? '*' : ''}${d.colorida ? '' : '·'}`); }
for (const [e, l] of Object.entries(por)) console.log(`${e} (${l.length}): ${l.join(' ')}`);
