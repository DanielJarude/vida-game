/** VIDA 49 · saves de QA (o dono de clube com diretoria e copas; a empresa com diretoria). Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { writeFileSync, mkdirSync } from 'fs';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { transacao } from '../../src/motor/nucleo';
import { candidatosDiretoria40, clubesAVenda } from '../../src/motor/v20/clubes/clubes20';
import { CARGOS_CLUBE40 } from '../../src/motor/v40/diretoria40';
import { abrirEmpresa, empresasAtivas } from '../../src/motor/sistemas/empresas';
import type { Vida } from '../../src/motor/tipos';

const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const C = (oque: Record<string, unknown>): Acao => ({ tipo: 'clube20', oque } as Acao);
const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const limpar = (v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; return v; };
const gravar = (n: string, v: Vida) => writeFileSync(`${pasta}/${n}.json`, JSON.stringify(limpar(v)));
/** Nasce já no ano certo (sem mover a data depois: o emprego e o resto ficam coerentes). */
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; const d = ano * 12 + 3 - v.t; v.t += d; v.eu.tNasc = v.t - i; if (v.trabalho.atual) v.trabalho.atual = undefined; return v; };

function dono(ano: number, s: number, anos: number, porte: number): Vida {
  let v = noAno(adulto(42, { semente: s, municipioId: 'sao-paulo-sp' }), ano); v.financas.conta = 3e9;
  const lista = clubesAVenda(v, 'BR').filter(x => x.divisao === 4).sort((a, b) => b.preco - a.preco);
  v = executar(v, C({ op: 'comprar', nome: lista[porte].nome, pais: 'BR' })).vida;
  for (let k = 0; k < anos; k++) {
    for (const cg of CARGOS_CLUBE40) if (!v.clube20!.diretoria40?.diretores[cg.id]) {
      const cs = candidatosDiretoria40(v, v.clube20!, cg.id); const i = cs.map((x, j) => [x.competencia, j]).sort((a, b) => b[0] - a[0])[0][1];
      v = tenta(v, C({ op: 'diretoria', sub: { acao: 'contratar', cargo: cg.id, i } }));
    }
    for (const m of v.clube20?.mesa31 ?? []) v = tenta(v, C({ op: 'responder', id: m.id, opcao: m.opcoes[0].id }));
    v = viver(v, 1); v.momento = null;
  }
  return v;
}

function empresa(ano: number, s: number): Vida {
  let v = transacao(noAno(adulto(44, { semente: s, municipioId: 'belo-horizonte-mg' }), ano), x => {
    x.educacao.matricula = undefined; x.financas.conta += 3_000_000;
    abrirEmpresa(x, 'restaurante', false);
  }).vida;
  v = viver(v, 1); v.momento = null;
  const e = empresasAtivas(v)[0];
  v = tenta(v, { tipo: 'empresa', empresaId: e.id, decisao: 'expandir' } as Acao);
  v = viver(v, 1); v.momento = null;
  for (const alvo of ['cfo:eficiencia', 'coo:eficiencia']) v = tenta(v, { tipo: 'empresa129', empresaId: e.id, oque: 'executivo', alvo } as Acao);
  v = viver(v, 1); v.momento = null;
  v = viver(v, 1); v.momento = null;
  return v;
}

async function main() {
  await carregarMundo(); definirPaisCorrente('BR');
  gravar('dono49', dono(2008, 4901, 6, 0));
  gravar('dono49b', dono(1994, 4902, 4, 6));
  gravar('empresa49', empresa(2012, 4903));
  console.log('ok');
}
main().catch(e => { console.error(e); process.exit(1); });
