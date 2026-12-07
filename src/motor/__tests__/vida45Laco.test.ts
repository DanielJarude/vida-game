/** VIDA 45 · o laço: quem tem laço, as fases (que voltam), as vontades (sim, não, silêncio), as datas e o álbum. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comParceiro, comParente } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { album44, comLaco44, faseDoLaco44, fecharAnoLaco44, gestosDaData44, laco44De, respostasDaVontade44, VONTADES44 } from '../v44/laco/laco44';
import { anoTemporada42 } from '../v42/comum42';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));

function casal(estagio: 'namoro' | 'morando_junto' | 'casamento' = 'namoro', anos = 3, semente = 4501): { v: Vida; par: string; mae: string } {
  let par = '', mae = '';
  const v = transacao(adulto(32, { semente, municipioId: 'sao-paulo-sp' }), x => {
    x.financas.conta += 100000;
    par = comParceiro(x, { idade: 31, estagio, anos, genero: 'feminino' }).p.id;
    mae = Object.values(x.vinculos).find(z => z.parentesco === 'mae')?.pessoaId ?? comParente(x, 'mae', 60, 'feminino').p.id;
  }).vida;
  return { v, par, mae };
}

/** Força uma vontade de um tipo para a pessoa (para testar a resposta sem depender do sorteio). */
function comVontade(v: Vida, id: string, tipo: string) {
  const l = laco44De(v, v.pessoas[id])!;
  l.vontade = { id: `${id}_${tipo}_x`, tipo, ano: anoTemporada42(v), titulo: VONTADES44.find(m => m.tipo === tipo)!.titulo(v.pessoas[id]) };
  return l;
}

describe('VIDA 45 · o laço', () => {
  it('quem tem laço: o par primeiro, depois a mãe; cada um com as datas do ano', () => {
    const { v, par, mae } = casal();
    const xs = comLaco44(v);
    expect(xs[0].p.id).toBe(par);
    expect(xs.some(x => x.p.id === mae && x.tipo === 'mae')).toBe(true);
    const l = laco44De(v, v.pessoas[par])!;
    expect(l.datas.some(d => d.tipo === 'aniversario')).toBe(true);
    expect(l.datas.some(d => d.tipo === 'namoro')).toBe(true);
    expect(laco44De(v, v.pessoas[mae])!.datas.some(d => d.tipo === 'maes')).toBe(true);
  });

  it('as fases não são escada: o casamento vira crise com a tensão e volta com a reconciliação', () => {
    const { v, par } = casal('casamento', 3);
    const p = v.pessoas[par], vin = v.vinculos[par];
    expect(faseDoLaco44(v, p, vin, 'par').id).toBe('casamento');
    vin.tensao = 60;
    expect(faseDoLaco44(v, p, vin, 'par').id).toBe('crise');
    vin.tensao = 5; vin.reconciliacao = v.t;
    expect(faseDoLaco44(v, p, vin, 'par').id).toBe('reconciliacao');
  });

  it('a vontade: dizer sim a um filho muda o plano do casal; dizer não deixa a ferida e a recusa registrada', () => {
    const a = casal('casamento', 4, 4502);
    comVontade(a.v, a.par, 'filho');
    const w = executar(a.v, P({ o: 'laco44', acao: 'vontade', pessoa: a.par, resposta: 'sim' })).vida;
    expect(w.vinculos[a.par].romance!.planoFilhos).toBe('tentando');
    expect(w.vp44!.laco![a.par].vontade).toBeUndefined();
    expect(pode(w, { o: 'laco44', acao: 'vontade', pessoa: a.par, resposta: 'sim' })).toBe(false);

    const b = casal('casamento', 4, 4503);
    comVontade(b.v, b.par, 'filho');
    const antes = b.v.vinculos[b.par].tensao;
    const x = executar(b.v, P({ o: 'laco44', acao: 'vontade', pessoa: b.par, resposta: 'nao' })).vida;
    expect(x.fatos[`recusou_filhos_${b.par}`]).toBeDefined();
    expect(x.vinculos[b.par].tensao).toBeGreaterThan(antes);
    expect(album44(x, x.vinculos[b.par], x.vp44!.laco![b.par]).feridas.length).toBeGreaterThan(0);
  });

  it('o silêncio: adiada no primeiro fim de ano, respondida como não no segundo', () => {
    const { v, par } = casal('namoro', 3, 4504);
    const l = comVontade(v, par, 'tempo');
    const ano = l.vontade!.ano;
    const confAntes = v.vinculos[par].confianca;
    fecharAnoLaco44(v, ano);
    expect(l.vontade?.adiada).toBe(1);
    fecharAnoLaco44(v, ano + 1);
    expect(l.vontade).toBeUndefined();
    expect(l.vontades[l.vontades.length - 1].feito?.resposta).toBe('silencio');
    expect(v.vinculos[par].confianca).toBeLessThan(confAntes);
  });

  it('as datas: lembrar aproxima; esquecer a data do par pesa e entra no álbum como ferida', () => {
    const a = casal('casamento', 5, 4505);
    const l = laco44De(a.v, a.v.pessoas[a.par])!;
    const d = l.datas.find(x => x.tipo === 'bodas')!;
    expect(d.grande).toBe(true);
    const g = gestosDaData44(a.v, a.v.pessoas[a.par], d)[1];
    const prox = a.v.vinculos[a.par].proximidade;
    const w = executar(a.v, P({ o: 'laco44', acao: 'data', pessoa: a.par, id: d.id, gesto: g.id })).vida;
    expect(w.vinculos[a.par].proximidade).toBeGreaterThan(prox);
    expect(pode(w, { o: 'laco44', acao: 'data', pessoa: a.par, id: d.id, gesto: g.id })).toBe(false);

    const b = casal('casamento', 5, 4506);
    b.v.vinculos[b.par].proximidade = 30;
    b.v.vinculos[b.par].convivio = b.v.vinculos[b.par].convivio.filter(c => c !== 'casa');
    const lb = laco44De(b.v, b.v.pessoas[b.par])!;
    const tensao = b.v.vinculos[b.par].tensao;
    fecharAnoLaco44(b.v, lb.ano);
    expect(lb.datas.every(x => x.feito?.gesto === 'esqueceu')).toBe(true);
    expect(b.v.vinculos[b.par].tensao).toBeGreaterThan(tensao);
    expect(lb.album.some(x => x.ferida)).toBe(true);
  });

  it('as respostas que custam são bloqueadas sem dinheiro; o ex perde o pedido sem castigo', () => {
    const { v, par } = casal('namoro', 3, 4507);
    comVontade(v, par, 'tempo');
    v.financas.conta = 0;
    const viagem = respostasDaVontade44(v, v.pessoas[par], v.vp44!.laco![par].vontade!).find(x => x.id === 'viagem')!;
    expect(viagem.custo).toBeGreaterThan(0);
    expect(pode(v, { o: 'laco44', acao: 'vontade', pessoa: par, resposta: 'viagem' })).toBe(false);
    expect(pode(v, { o: 'laco44', acao: 'vontade', pessoa: par, resposta: 'noite' })).toBe(true);
    v.vinculos[par].romance!.estagio = 'ex';
    const conf = v.vinculos[par].confianca;
    fecharAnoLaco44(v, anoTemporada42(v));
    expect(v.vp44!.laco![par].vontade).toBeUndefined();
    expect(v.vinculos[par].confianca).toBe(conf);
  });
});
