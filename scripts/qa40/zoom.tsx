import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'fs';
import { Retrato } from '../../src/ui/avatar/Retrato';
const ids = (process.argv[3] ?? 'nago,coque_baixo,militar,social,tigela,emo').split(',');
let h = '<html><head><meta charset="utf-8"><style>body{font:12px sans-serif;background:#f4f1ea;margin:8px;display:flex;flex-wrap:wrap;gap:8px}figure{margin:0;text-align:center}</style></head><body>';
for (const id of ids) for (const [tex, g] of [['liso', 'feminino'], ['crespo', 'masculino']] as const)
  h += `<figure>${renderToStaticMarkup(<Retrato visual={{ pele: 'p3', cabelo: id, corCabelo: 'castanho_escuro', olhos: 'castanho', textura: tex }} genero={g} idade={28} tamanho={200} semente={id} />)}<figcaption>${id} · ${tex}</figcaption></figure>`;
writeFileSync(process.argv[2], h + '</body></html>');
