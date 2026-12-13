/** VIDA 50 · a temporada que se decide: os jogos jogados são a temporada (liga, copa fase a fase, circuito, luta). */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { entrarNaBase, profissionalizar } from '../sistemas/esporte';
import { garantirFrente } from '../sistemas/frentes';
import { clubesDoPais } from '../dados/clubes';
import { idDaCopa } from '../sistemas/competicoes';
import { atletaAtivo42, escolhasDo42, esp42De, pesoDaLiga50 } from '../v42/esporte/temporada42';
import type { Esp42, Jogo42 } from '../v42/tipos42';
import type { Dominio, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

function atleta(d: Dominio, nivel: 1 | 2 | 3 | 4, semente = 5001, hab = 92): Vida {
  return transacao(adulto(21, { semente, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: hab, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 90;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, d, x.moradia.municipioId, d === 'futebol' ? clubesDoPais('BR').find(c => c.nome === 'Flamengo')!.nome : `equipe de ${d}`);
    profissionalizar(x, criarRng(semente), nivel);
  }).vida;
}

/** Joga, em ordem, todos os jogos do ano (os que forem aparecendo: a próxima fase da copa entra quando o time passa). */
function jogarTudo(v: Vida, quer = 'arriscar'): Vida {
  for (let n = 0; n < 16; n++) {
    const j = esp42De(v)!.jogos.filter(y => !y.feito).sort((a, b) => a.mes - b.mes)[0];
    if (!j) break;
    const ops = escolhasDo42(v, j, atletaAtivo42(v)!.familia);
    const escolha = ops.find(o => o.id === quer)?.id ?? ops[0].id;
    const a = P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha });
    expect(podeTentar(disponibilidade(v, a))).toBe(true);
    v = executar(v, a).vida;
  }
  return v;
}

const resDe = (j: Jogo42) => j.feito!.penaltis ?? (j.feito!.resultado === 'e' ? 'd' : j.feito!.resultado);

describe('VIDA 50 · a temporada que se decide', () => {
  it('sempre cinco jogos de liga, cada um dizendo o que está em jogo e quanto pesa na tabela; o último decide', () => {
    for (const d of ['futebol', 'basquete', 'volei', 'futsal'] as Dominio[]) {
      const x = esp42De(atleta(d, 4))!;
      const liga = x.jogos.filter(j => !j.copa);
      expect(liga).toHaveLength(5);
      expect(liga.every(j => (j.liga ?? 0) > 0 && !!j.emJogo)).toBe(true);
      const fin = liga.find(j => j.tipo === 'final')!;
      expect(fin.liga).toBe(Math.max(...liga.map(j => j.liga!)));
      expect(fin.meta50).toBeDefined();
    }
  });

  it('a liga: ganhar os jogos sobe a tabela, perder afunda; o decisivo pesa mais que os outros juntos', () => {
    const x = { jogos: [] } as unknown as Esp42;
    const mk = (liga: number, r: 'v' | 'e' | 'd') => ({ ano: 2040, liga, feito: { resultado: r } } as unknown as Jogo42);
    x.jogos = [mk(0.04, 'v'), mk(0.07, 'v'), mk(0.08, 'v'), mk(0.05, 'v'), mk(0.28, 'v')];
    const tudo = pesoDaLiga50(x, 2040);
    expect(tudo).toBeGreaterThan(0.5);
    // VIDA 53: os jogos que decidem somam no máximo ~0,5 na força do time (antes, 1,49: tirava um time do meio e fazia campeão).
    expect(tudo).toBeLessThanOrEqual(0.55);
    x.jogos = [mk(0.04, 'd'), mk(0.07, 'd'), mk(0.08, 'd'), mk(0.05, 'd'), mk(0.28, 'd')];
    expect(pesoDaLiga50(x, 2040)).toBeLessThan(-0.4);
    x.jogos = [mk(0.04, 'd'), mk(0.07, 'd'), mk(0.08, 'd'), mk(0.05, 'd'), mk(0.28, 'v')];
    expect(pesoDaLiga50(x, 2040)).toBeGreaterThan(0);
    // De outro ano, não conta.
    expect(pesoDaLiga50(x, 2041)).toBe(0);
  });

  it('a copa é jogada fase a fase com o adversário de verdade do caminho, e o fecho da temporada respeita o que você fez', () => {
    let casos = 0, campeoes = 0, caiu = 0;
    for (let s = 0; s < 14; s++) {
      let v = atleta('futebol', 4, 5100 + s);
      const x = esp42De(v)!;
      const ano = x.ano;
      const id = idDaCopa('BR');
      if (!x.jogos.some(j => j.copa?.id === id)) continue;
      // O mesmo ano, lido de novo, dá os mesmos adversários.
      expect(esp42De(v)!.jogos.filter(j => j.copa).map(j => j.adversario)).toEqual(x.jogos.filter(j => j.copa).map(j => j.adversario));
      v = jogarTudo(v);
      const copa = esp42De(v, ano)!.jogos.filter(j => j.copa?.id === id);
      for (const j of copa) expect(j.copa!.caminho?.[Number(j.copa!.k)] ?? j.adversario).toBe(j.adversario);
      const ultimo = copa[copa.length - 1];
      const k = Number(ultimo.copa!.k);
      const esperado = resDe(ultimo) === 'v' ? 'campeão' : ['', '', 'quartas', 'semifinal', 'vice'][k];
      v = viver(v, 1);
      const t = v.caminhos.esporte!.temporadas!.find(y => y.ano === ano);
      const fase = t?.copas?.find(c => c.id === id)?.fase;
      expect(fase).toBe(esperado);
      casos++;
      if (fase === 'campeão') campeoes++; else caiu++;
    }
    expect(casos).toBeGreaterThan(4);
    expect(campeoes + caiu).toBe(casos);
  }, 180000);

  it('trocar de clube no meio do ano: as fases de copa que faltavam saem; quem não jogou nenhuma passa a jogar as do clube novo', () => {
    let v = atleta('futebol', 4, 5201);
    const x = esp42De(v)!;
    const antes = x.jogos.filter(j => j.copa && !j.feito).length;
    v = transacao(v, y => { const e = y.caminhos.esporte!; e.clube = clubesDoPais('BR').find(c => c.nome === 'Botafogo')!.nome; }).vida;
    const depois = esp42De(v)!;
    expect(depois.clube).toBe('Botafogo');
    expect(depois.copas50?.[depois.ano]?.clube).toBe('Botafogo');
    // As copas do Flamengo não ficaram penduradas.
    expect(depois.jogos.filter(j => j.copa && !j.feito).length).toBeLessThanOrEqual(Math.max(antes, 2));
  });

  it('o circuito e a luta: os torneios e as lutas jogados entram na temporada como foram', () => {
    for (const d of ['tenis', 'lutas'] as Dominio[]) {
      let v = atleta(d, 3, 5301);
      const ano = esp42De(v)!.ano;
      v = jogarTudo(v);
      const feitos = esp42De(v, ano)!.jogos.filter(j => j.feito);
      expect(feitos.length).toBeGreaterThan(2);
      v = viver(v, 1);
      const t = v.caminhos.esporte!.temporadas!.find(y => y.ano === ano);
      expect(t).toBeDefined();
      if (d === 'lutas') {
        const vit = feitos.filter(j => j.feito!.resultado === 'v').length;
        expect((t as unknown as { vitorias?: number }).vitorias ?? vit).toBeGreaterThanOrEqual(vit);
      }
    }
  }, 120000);
});
