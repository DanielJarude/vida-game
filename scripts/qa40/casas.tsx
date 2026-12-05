import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'fs';
import { Ilustracao } from '../../src/ui/ilustracao/nucleo';
import { amostraDaCasa14 } from '../../src/ui/v14/fachadas/casas14';
import { MORADIAS_REGIONAIS40 } from '../../src/motor/dados/moradias40';
import type { FormaDaCasa } from '../../src/ui/leituraMaterial';
let h = '<html><head><meta charset="utf-8"><style>body{font:11px sans-serif;background:#f4f1ea;margin:8px}section{display:flex;flex-wrap:wrap;gap:8px}figure{margin:0;width:320px}figcaption{margin-top:2px}</style></head><body><section>';
for (const m of MORADIAS_REGIONAIS40) {
  const a = amostraDaCasa14({ forma: m.base as FormaDaCasa, estilo40: m.estilo, acesas: 2, tijolo: false, nivel: 'boa', reforma: false, bichos: [] });
  h += `<figure>${renderToStaticMarkup(<Ilustracao a={a} largura={312} rotulo={m.nome} />)}<figcaption><b>${m.nome}</b> — ${m.desenho}</figcaption></figure>`;
}
writeFileSync(process.argv[2], h + '</section></body></html>');
