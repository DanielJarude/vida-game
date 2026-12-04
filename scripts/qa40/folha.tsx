import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'fs';
import { Retrato } from '../../src/ui/avatar/Retrato';
import { CORTES_40, BARBAS_40 } from '../../src/motor/dados40/aparencia40';
const peles = ['p1', 'p3', 'p5', 'p7'];
const celula = (titulo: string, el: JSX.Element) => `<figure>${renderToStaticMarkup(el)}<figcaption>${titulo}</figcaption></figure>`;
let h = '<html><head><meta charset="utf-8"><style>body{font:11px sans-serif;background:#f4f1ea;margin:8px}section{display:flex;flex-wrap:wrap;gap:6px}figure{margin:0;width:120px;text-align:center}h2{font-size:14px}</style></head><body>';
h += '<h2>Cortes novos (textura liso/cacheado/crespo; F e M)</h2><section>';
CORTES_40.forEach((c, k) => {
  for (const [tex, g, cor] of [['liso', 'feminino', 'castanho'], ['crespo', 'masculino', 'preto'], ['ondulado', 'masculino', 'loiro']] as const)
    h += celula(`${c.id} · ${tex}`, <Retrato visual={{ pele: peles[k % 4], cabelo: c.id, corCabelo: cor, olhos: 'castanho', textura: tex }} genero={g} idade={28} tamanho={110} semente={c.id} />);
});
h += '</section><h2>Barbas novas (e cor própria da barba)</h2><section>';
BARBAS_40.forEach((b, k) => {
  h += celula(b.id, <Retrato visual={{ pele: peles[k % 4], cabelo: 'curto', corCabelo: 'castanho_escuro', olhos: 'castanho', barba: b.id }} genero="masculino" idade={35} tamanho={110} semente={b.id} />);
});
h += celula('cheia · barba ruiva, cabelo preto', <Retrato visual={{ pele: 'p3', cabelo: 'curto', corCabelo: 'preto', olhos: 'castanho', barba: 'cheia', corBarba: 'ruivo' }} genero="masculino" idade={35} tamanho={110} />);
h += celula('media · cabelo azul, barba preta', <Retrato visual={{ pele: 'p2', cabelo: 'undercut', corCabelo: 'azul', olhos: 'castanho', barba: 'media', corBarba: 'preto' }} genero="masculino" idade={30} tamanho={110} />);
h += celula('idoso · barba platinada', <Retrato visual={{ pele: 'p5', cabelo: 'social', corCabelo: 'castanho', olhos: 'castanho', barba: 'quadrada', corBarba: 'platinado' }} genero="masculino" idade={72} tamanho={110} />);
h += '</section></body></html>';
writeFileSync(process.argv[2], h);
