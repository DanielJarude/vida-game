/**
 * VIDA 54 · a crise como travessia: a medida. N vidas adultas começam com uma depressão sem tratamento e um luto
 * recente (a VIDA 27 abre a crise) e vivem ANOS anos com duas políticas:
 *   cuida     em cada momento da travessia, escolhe a resposta que mais cuida (o eixo "cuidado" mais alto);
 *   sozinho   não decide nada (o padrão de cada momento decide: o "seguir como se nada").
 * Mede: anos em crise, episódios (a recaída) e quantas crises chegaram à remissão.
 *
 *   node <scratch>/bundle.cjs scripts/sim/vida54_crise.ts <scratch>/c.mjs && N=40 node <scratch>/c.mjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import '../../src/motor/sistemas/extrasCarregar53';
import '../../src/motor/sistemas/extrasCarregar54';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { avancarAno } from '../../src/motor/ano';
import { executar, type Acao } from '../../src/motor/acoes';
import { transacao } from '../../src/motor/nucleo';
import { escolhasTrav44 } from '../../src/motor/v44/travessia/travessia44';
import type { Vida } from '../../src/motor/tipos';

await carregarMundo();
const N = Number(process.env.N ?? 30);
const ANOS = Number(process.env.ANOS ?? 10);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

function responder(v: Vida): Vida {
  for (let g = 0; v.momento && g < 10; g++) v = executar(v, { tipo: 'decidir', opcaoId: v.momento.opcoes.find(o => !o.bloqueio)?.id ?? v.momento.opcoes[0].id }).vida;
  return v;
}
function cuidar(v: Vida): Vida {
  for (const t of Object.values(v.vp44?.trav ?? {})) {
    if (t.tipo !== 'crise') continue;
    for (const m of t.momentos) {
      if (m.feito) continue;
      const ops = escolhasTrav44(v, t, m).filter(e => !e.custo || v.financas.conta > e.custo * 3);
      const e = ops.sort((a, b) => (b.ef.cuidado ?? 0) + (b.ef.rede ?? 0) * 0.5 - (a.ef.cuidado ?? 0) - (a.ef.rede ?? 0) * 0.5)[0];
      if (e) v = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: e.id })).vida;
    }
  }
  return v;
}

for (const pol of ['cuida', 'sozinho'] as const) {
  const anosEmCrise: number[] = []; const episodios: number[] = []; let remissoes = 0; let vidas = 0;
  for (let s = 0; s < N; s++) {
    let v = transacao(adulto(30, { semente: 5400 + s * 11, municipioId: 'sao-paulo-sp' }), x => {
      x.momento = null; delete x.fila; delete x.mente.crise27; delete x.vp44;
      x.corpo.condicoes = x.corpo.condicoes.filter(c => c.id !== 'depressao');
      x.corpo.condicoes.push({ id: 'depressao', nome: 'depressão', tInicio: x.t - 12, cronica: true, gravidade: 2, tratando: false, diagnosticada: true });
      x.mente.felicidade = 25;
      x.luto = [{ pessoaId: 'x', t: x.t, peso: 70 } as never];
      x.financas.conta += 20000;
    }).vida;
    let emCrise = 0;
    for (let a = 0; a < ANOS && !v.morte; a++) {
      v = responder(v);
      if (pol === 'cuida') v = cuidar(v);
      v = avancarAno(v).vida;
      const c = v.mente.crise27;
      if (c && c.fim === undefined && c.nivel > 0) emCrise++;
    }
    if (v.morte) continue;
    vidas++;
    anosEmCrise.push(emCrise);
    episodios.push(v.mente.trat54?.episodios ?? 0);
    remissoes += Object.values(v.vp44?.trav ?? {}).filter(t => t.tipo === 'crise' && t.saida).length;
  }
  const media = (xs: number[]) => (xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length)).toFixed(2);
  console.log(`${pol.padEnd(8)} ${vidas} vidas · anos em crise (média) ${media(anosEmCrise)} · episódios ${media(episodios)} · remissões ${remissoes}`);
}
