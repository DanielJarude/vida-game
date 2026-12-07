/**
 * VIDA 46 · simulação da faculdade como travessia: um jovem de 18 anos que entra numa graduação (pública ou
 * particular), em três épocas, com quatro jeitos de viver o curso (sempre o estudo, sempre a turma, aleatório e um
 * controle que não decide nada). Conta quedas, números inválidos, momentos por ano, quem se formou, o desempenho, os
 * eixos e quantos amigos da turma ficaram.
 *
 *   npx esbuild scripts/sim/vida46.ts --bundle --platform=node --outfile=<scratch>/v46.cjs && N=6 node <scratch>/v46.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { escolhasTrav44, travessias44 } from '../../src/motor/v44/travessia/travessia44';
import { fac44De } from '../../src/motor/v44/travessia/faculdade44';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 6);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 1; v.eu.tNasc = v.t - i; return v; };
function invalidos(x: unknown, c: string, e: string[]) { if (typeof x === 'number') { if (!Number.isFinite(x)) e.push(c); return; } if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) invalidos(y, `${c}.${k}`, e); }

type Modo = 'estudo' | 'turma' | 'aleatorio' | 'controle';
const media = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : NaN);

function rodar(modo: Modo, ano: number) {
  const out = { quedas: [] as string[], inval: 0, momentos: [] as number[], feitos: 0, formados: 0, sairam: 0, desemp: [] as number[], eixos: { turma: [] as number[], estudo: [] as number[], mundo: [] as number[], rumo: [] as number[] }, amigos: [] as number[], tipos: {} as Record<string, number>, leva: [] as string[] };
  for (let s = 1; s <= N; s++) {
    const curso = s % 3 === 0 ? 'eng_civil' : 'administracao';
    let v = transacao(noAno(adulto(18, { semente: 4600 + s * 13 + ano, municipioId: s % 2 ? 'sao-paulo-sp' : 'recife-pe' }), ano), x => {
      delete x.vp44;
      x.financas.conta += 60000;
      x.educacao.matricula = { cursoId: curso, instituicao: 'uma universidade', rede: s % 2 ? 'publica' : 'privada', modalidade: 'presencial', tInicio: x.t, mesesRestantes: curso === 'eng_civil' ? 60 : 48, mensalidade: 0, desempenho: 60, trancado: false, municipioId: x.moradia.municipioId };
    }).vida;
    const r = criarRng(`v46_${modo}_${ano}_${s}`);
    try {
      for (let k = 0; k < 8; k++) {
        const t = fac44De(v);
        if (t && !t.leva) {
          out.momentos.push(t.momentos.length);
          for (const m of [...t.momentos]) {
            out.tipos[m.tipo] = (out.tipos[m.tipo] ?? 0) + 1;
            if (modo === 'controle') continue;
            const es = escolhasTrav44(v, t, m).filter(e => podeTentar(disponibilidade(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id }))));
            if (!es.length) continue;
            const melhor = (k2: string) => es.slice().sort((a, b) => (b.ef[k2] ?? 0) - (a.ef[k2] ?? 0))[0];
            const e = modo === 'aleatorio' ? r.pick(es) : melhor(modo);
            v = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id })).vida;
            out.feitos++;
          }
        }
        v = viver(v, 1);
        v.momento = null;
      }
      const e: string[] = []; invalidos(v.vp44, 'vp44', e); out.inval += e.length;
      const t = travessias44(v, 'faculdade')[0];
      if (t) {
        if (t.saida?.como === 'formatura') out.formados++; else if (t.saida) out.sairam++;
        for (const k of Object.keys(out.eixos) as (keyof typeof out.eixos)[]) out.eixos[k].push(t.eixos[k] ?? 0);
        out.amigos.push(t.leva?.amigos.length ?? 0);
        if (t.leva && out.leva.length < 2) out.leva.push(t.leva.texto);
      }
      const fim = v.educacao.concluidos.find(c => c.cursoId === curso);
      if (fim?.desempenho !== undefined) out.desemp.push(fim.desempenho);
    } catch (err) { out.quedas.push(`${s}: ${(err as Error).stack?.split('\n').slice(0, 3).join(' | ')}`); }
  }
  console.log(`\n== ${modo}_${ano}: ${N} vidas · quedas ${out.quedas.length} · inválidos ${out.inval} · momentos/ano ${media(out.momentos)} · decididos ${out.feitos} · formados ${out.formados} · saíram ${out.sairam} · desempenho ao formar ${media(out.desemp)}`);
  console.log(`  eixos: turma ${media(out.eixos.turma)} · estudo ${media(out.eixos.estudo)} · mundo ${media(out.eixos.mundo)} · rumo ${media(out.eixos.rumo)} · amigos que ficaram ${media(out.amigos)}`);
  console.log(`  momentos: ${JSON.stringify(out.tipos)}`);
  for (const l of out.leva) console.log(`  leva: ${l}`);
  for (const q of out.quedas.slice(0, 3)) console.log('  QUEDA', q);
  return out.quedas.length + out.inval;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  let erros = 0;
  for (const ano of [1972, 1995, 2012]) for (const m of ['estudo', 'turma', 'aleatorio', 'controle'] as Modo[]) erros += rodar(m, ano);
  console.log(`\nTOTAL erros ${erros}`);
}
main().catch(e => { console.error(e); process.exit(1); });
