/** VIDA 44 · saves de QA visual da vida pessoal. Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { writeFileSync, mkdirSync } from 'fs';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto, comFilho, comParceiro } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { cria44De, escolhasDoMarco44 } from '../../src/motor/v44/criacao/criacao44';
import type { Vida } from '../../src/motor/tipos';

const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const limpar = (v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; return v; };
const gravar = (n: string, v: Vida, extra: Record<string, unknown> = {}) => { writeFileSync(`${pasta}/${n}.json`, JSON.stringify(limpar(v))); writeFileSync(`${pasta}/${n}.info.json`, JSON.stringify(extra)); };

/** Uma família com filhos nas idades pedidas; vive `anos` decidindo metade dos momentos, e deixa o ano de agora com um decidido. */
function familia(ano: number, s: number, idades: number[], anos: number): { v: Vida; ids: string[] } {
  const ids: string[] = [];
  let v = transacao(noAno(adulto(38, { semente: s, municipioId: 'campinas-sp' }), ano - anos), x => {
    x.financas.conta += 80000;
    comParceiro(x, { estagio: 'casamento', anos: 12 });
    idades.forEach((i, k) => ids.push(comFilho(x, Math.max(0, i - anos), { genero: k % 2 ? 'masculino' : 'feminino' }).p.id));
  }).vida;
  const r = criarRng(`qa44_${s}`);
  for (let k = 0; k <= anos; k++) {
    for (const id of ids) {
      const p = v.pessoas[id];
      const c = p ? cria44De(v, p) : undefined;
      if (!c || c.quem) continue;
      for (const m of c.marcos.slice(0, k === anos ? 1 : 2)) if (k === anos || r.chance(0.5)) v = tenta(v, P({ o: 'criacao44', acao: 'marco', pessoa: id, id: m.id, escolha: r.pick(escolhasDoMarco44(v, p, m)).id }));
    }
    if (k < anos) { v = viver(v, 1); v.momento = null; }
  }
  return { v, ids };
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  { const { v, ids } = familia(2016, 4461, [2, 9, 15], 3); gravar('criacao', v, { nomes: ids.map(i => v.pessoas[i].nome) }); }
  { const { v, ids } = familia(1981, 4462, [4, 13], 2); gravar('criacao1981', v, { nomes: ids.map(i => v.pessoas[i].nome) }); }
  { const { v, ids } = familia(2010, 4463, [18], 6); gravar('quemvirou', v, { nomes: ids.map(i => v.pessoas[i].nome) }); }
  console.log('ok');
}
main().catch(e => { console.error(e); process.exit(1); });
