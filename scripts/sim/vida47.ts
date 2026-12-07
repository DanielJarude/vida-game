/**
 * VIDA 47 · simulação da velhice como travessia: uma pessoa de 62 anos (metade aposentada), com cônjuge, um filho e um
 * neto, por 25 anos, em três épocas, com quatro jeitos de viver (cuidar do corpo, ficar perto de gente, aleatório e um
 * controle que não decide nada). Conta quedas, números inválidos, momentos por ano, a aceitação, a roda que ficou menor,
 * o testamento, a saúde e o humor, e a idade ao fim.
 *
 *   npx esbuild scripts/sim/vida47.ts --bundle --platform=node --outfile=<scratch>/v47.cjs && N=6 node <scratch>/v47.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto, comFilho, comNeto, comParceiro } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { idade, transacao } from '../../src/motor/nucleo';
import { escolhasTrav44, travessias44 } from '../../src/motor/v44/travessia/travessia44';
import { velhice44De } from '../../src/motor/v44/travessia/velhice44';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 6);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function invalidos(x: unknown, c: string, e: string[]) { if (typeof x === 'number') { if (!Number.isFinite(x)) e.push(c); return; } if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) invalidos(y, `${c}.${k}`, e); }

type Modo = 'vigor' | 'gente' | 'aleatorio' | 'controle';
const media = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : NaN);

function rodar(modo: Modo, ano: number) {
  const out = { quedas: [] as string[], inval: 0, momentos: [] as number[], feitos: 0, aceitacao: 0, roda: [] as number[], testamento: 0, saude: [] as number[], humor: [] as number[], idadeFim: [] as number[], vivos: 0, tipos: {} as Record<string, number>, eixos: { vigor: [] as number[], gente: [] as number[], sentido: [] as number[], legado: [] as number[] }, leva: [] as string[] };
  for (let s = 1; s <= N; s++) {
    let v = transacao(noAno(adulto(40, { semente: 4700 + s * 17 + ano, municipioId: s % 2 ? 'sao-paulo-sp' : 'recife-pe' }), ano), x => {
      x.eu.tNasc -= 22 * 12;
      delete x.vp44;
      x.financas.conta += 90000;
      if (s % 2) x.trabalho.aposentadoria = { t: x.t, beneficio: 3000 };
      comParceiro(x, { idade: 60, estagio: 'casamento', anos: 35 });
      const f = comFilho(x, 34, { genero: 'feminino' }).p;
      comNeto(x, f, 6);
    }).vida;
    const r = criarRng(`v47_${modo}_${ano}_${s}`);
    const eu = v.eu.tNasc;
    try {
      for (let k = 0; k < 25; k++) {
        if (v.eu.tNasc !== eu || v.morte) break;
        const t = velhice44De(v);
        if (t && !t.leva) {
          out.momentos.push(t.momentos.length);
          for (const m of [...t.momentos]) {
            out.tipos[m.tipo] = (out.tipos[m.tipo] ?? 0) + 1;
            if (modo === 'controle') continue;
            const es = escolhasTrav44(v, t, m).filter(e => podeTentar(disponibilidade(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id }))));
            if (!es.length) continue;
            const e = modo === 'aleatorio' ? r.pick(es) : es.slice().sort((a, b) => (b.ef[modo] ?? 0) - (a.ef[modo] ?? 0))[0];
            v = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id })).vida;
            out.feitos++;
          }
        }
        v = viver(v, 1);
        v.momento = null;
      }
      const e: string[] = []; invalidos(v.vp44, 'vp44', e); out.inval += e.length;
      const t = travessias44(v, 'velhice')[0];
      if (t) {
        if (t.saida) out.aceitacao++;
        out.roda.push(t.grupo.filter(g => g.saiu).length);
        if (t.vistos.testamento !== undefined && t.livro.some(l => l.linhas.some(x => /testamento agora/i.test(x.resultado)))) out.testamento++;
        for (const k of Object.keys(out.eixos) as (keyof typeof out.eixos)[]) out.eixos[k].push(t.eixos[k] ?? 0);
        if (t.leva && out.leva.length < 2) out.leva.push(t.leva.texto);
      }
      if (v.eu.tNasc === eu && !v.morte) { out.vivos++; out.saude.push(v.corpo.saude); out.humor.push(v.mente.felicidade); }
      out.idadeFim.push(idade(v));
    } catch (err) { out.quedas.push(`${s}: ${(err as Error).stack?.split('\n').slice(0, 3).join(' | ')}`); }
  }
  console.log(`\n== ${modo}_${ano}: ${N} vidas · quedas ${out.quedas.length} · inválidos ${out.inval} · momentos/ano ${media(out.momentos)} · decididos ${out.feitos} · aceitação ${out.aceitacao} · testamento ${out.testamento} · roda perdida ${media(out.roda)}`);
  console.log(`  vivos ao fim ${out.vivos}/${N} · idade ao fim ${media(out.idadeFim)} · saúde ${media(out.saude)} · humor ${media(out.humor)}`);
  console.log(`  eixos: vigor ${media(out.eixos.vigor)} · gente ${media(out.eixos.gente)} · sentido ${media(out.eixos.sentido)} · legado ${media(out.eixos.legado)}`);
  console.log(`  momentos: ${JSON.stringify(out.tipos)}`);
  for (const l of out.leva) console.log(`  leva: ${l}`);
  for (const q of out.quedas.slice(0, 3)) console.log('  QUEDA', q);
  return out.quedas.length + out.inval;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  let erros = 0;
  for (const ano of [1975, 1998, 2015]) for (const m of ['vigor', 'gente', 'aleatorio', 'controle'] as Modo[]) erros += rodar(m, ano);
  console.log(`\nTOTAL erros ${erros}`);
}
main().catch(e => { console.error(e); process.exit(1); });
