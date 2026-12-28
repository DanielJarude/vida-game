import { adulto } from '../../src/motor/__tests__/cenarios';
import { catalogoDeViagem } from '../../src/motor/sistemas/experiencias';
import { destinosDaVida57, motivosDoDestino57 } from '../../src/motor/v57/viagem/viagem57';
import { catalogoViagens14 } from '../../src/motor/v14/viagens/viagens14';
const v = adulto(35, { semente: 7 }); v.financas.conta = 5e6;
for (const id of ['viagem_pais', 'viagem_exterior'] as const) for (const g of catalogoDeViagem(v, id).grupos) console.log('A', id, g.secao, '|', g.id, g.nome, '|', g.lugares.map(l => `${l.id}=${l.nome}`).join(', '));
for (const d of destinosDaVida57(v)) console.log('B', d.regiao, d.pais, d.id, d.nome, motivosDoDestino57(v, d).join('/'));
for (const g of catalogoViagens14(v)) for (const d of g.destinos) console.log('C', g.tipo, d.id, d.nome, d.onde, d.dias.join('/'));
