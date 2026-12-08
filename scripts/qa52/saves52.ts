/** VIDA 52 · saves de QA do cartão da vida (uma vida terminada, rica; outra devendo). Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { writeFileSync, mkdirSync } from 'fs';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { calcularHeranca } from '../../src/motor/sistemas/partilha';
import type { Vida } from '../../src/motor/tipos';

const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const gravar = (n: string, v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; writeFileSync(`${pasta}/${n}.json`, JSON.stringify(v)); };
const morrer = (v: Vida, causa: string) => { v.morte = { t: v.t, causa, heranca: calcularHeranca(v) }; return v; };

const rica = adulto(83, { semente: 5201, genero: 'feminino', municipioId: 'recife-pe' });
rica.financas.conta = 4_870_000; rica.financas.dividas = []; rica.financas.negativado = false;
gravar('morta-rica', morrer(rica, 'de insuficiência cardíaca'));
const pobre = adulto(47, { semente: 5202, genero: 'masculino', municipioId: 'sao-paulo-sp' });
pobre.financas.conta = 0;
gravar('morto-cedo', morrer(pobre, 'num acidente de carro'));
console.log('ok');
