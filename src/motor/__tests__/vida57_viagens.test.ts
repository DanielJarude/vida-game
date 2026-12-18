/**
 * VIDA 57 · fase 7: viajar. Mais lugares, por região; todo ano e todo país com pelo menos oito destinos possíveis; os
 * destinos fechados por data, com o motivo e o ano em que reabrem; o meio que a época permite; a viagem com motivo; a
 * conta dita antes é a paga; a marca que fica.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { anoDe } from '../tempo';
import { paisDaVida } from '../mundo/vida';
import { cidadesDoPais } from '../dados/lugares';
import { DESTINOS57, FECHADOS57, NOME_PAIS57, REGIOES57, VISTO57 } from '../dados57/destinos57';
import { DESTINOS_14 } from '../dados14/viagens/destinos14';
import { contaDaViagem57, destinoDaVida57, destinosDaVida57, dispViagem57, fazerViagem57, fechado57, meios57, motivosDoDestino57, parentesLonge57, portaDaViagem57, temVisto57, type OpViagem57 } from '../v57/viagem/viagem57';
import { fazerEstrada57, type OpEstrada57 } from '../v57/estrada/estrada57';
import type { Vida } from '../tipos';

const V = (o: Record<string, unknown>) => ({ o: 'viagem57', ...o }) as OpViagem57;
function viajante(ano = 2024, semente = 701, municipioId = 'campinas-sp', idadeAnos = 32): Vida {
  return transacao(adulto(idadeAnos, { semente, municipioId }), x => {
    const i = x.t - x.eu.tNasc; x.t = ano * 12; x.eu.tNasc = x.t - i;
    x.financas.conta = 900000; x.financas.negativado = false;
  }).vida;
}
const vai = (v: Vida, o: OpViagem57) => { let texto = ''; const r = transacao(v, x => { const d = dispViagem57(x, o); expect(d.grau, JSON.stringify(o) + ' ' + (d.motivo ?? '')).toBe('permitido'); texto = fazerViagem57(x, o); }); return { v: r.vida, texto }; };

describe('VIDA 57 · mais lugares', () => {
  it('são cerca de 150 destinos novos, em dez regiões, com ids únicos e país com nome', () => {
    expect(DESTINOS57.length).toBeGreaterThanOrEqual(140);
    expect(DESTINOS57.length + DESTINOS_14.length).toBeGreaterThanOrEqual(175);
    expect(new Set(DESTINOS57.map(d => d.id)).size).toBe(DESTINOS57.length);
    for (const r of REGIOES57.filter(x => x !== 'em_casa' && x !== 'familia')) expect(DESTINOS57.filter(d => d.regiao === r).length, r).toBeGreaterThanOrEqual(6);
    for (const d of DESTINOS57) {
      expect(NOME_PAIS57[d.pais], d.id).toBeTruthy();
      expect(d.dias.length, d.id).toBeGreaterThanOrEqual(1);
      expect(d.descricao.length, d.id).toBeGreaterThan(15);
      if (d.regiao.startsWith('br_')) expect(d.pais, d.id).toBe('BR');
    }
    for (const f of FECHADOS57) if (f.paises !== 'fora') for (const p of f.paises) expect(NOME_PAIS57[p], p).toBeTruthy();
  });

  it('todo ano e todo país têm pelo menos oito destinos possíveis, cada um com um meio de ir', () => {
    let paises = 0;
    for (const cidade of ['BR', 'PT', 'AR', 'US', 'JP']) {
      const la = cidadesDoPais(cidade)[0]?.id;
      if (!la) continue;
      paises++;
      const base = transacao(viajante(2000, 702), x => { x.moradia.municipioId = la; }).vida;
      expect(paisDaVida(base)).toBe(cidade);
      for (let ano = 1930; ano <= 2060; ano += 5) {
        for (const a of [ano, 2020]) {
          const v = transacao(base, x => { const i = x.t - x.eu.tNasc; x.t = a * 12; x.eu.tNasc = x.t - i; }).vida;
          const abertos = destinosDaVida57(v).filter(d => !fechado57(v, d));
          expect(abertos.length, `${cidade} em ${a}`).toBeGreaterThanOrEqual(8);
          for (const d of abertos) expect(meios57(v, d).length, `${cidade} ${a} ${d.id}`).toBeGreaterThanOrEqual(1);
        }
      }
    }
    expect(paises).toBeGreaterThanOrEqual(3);
  });
});

describe('VIDA 57 · o destino fechado', () => {
  it('fecha na data, diz o motivo e o ano em que reabre', () => {
    const paris = DESTINOS57.find(d => d.id === 'eu_paris')!;
    expect(fechado57(viajante(1938), paris)).toBeUndefined();
    expect(fechado57(viajante(1942), paris)).toEqual({ motivo: 'a Segunda Guerra Mundial', reabre: 1946 });
    expect(fechado57(viajante(1946), paris)).toBeUndefined();
    const pequim = DESTINOS57.find(d => d.id === 'as_pequim')!;
    expect(fechado57(viajante(1965), pequim)?.reabre).toBe(1978);
    const d = dispViagem57(viajante(1965), V({ acao: 'ir', destino: 'as_pequim', dias: 8, motivo: 'ferias', meio: 'aviao' }));
    expect(d.motivo).toMatch(/Fechado: a China fechada a turistas\. Reabre em 1978\./);
  });
  it('a pandemia fecha tudo o que é fora em 2020 e reabre em 2021; dentro do país, segue aberto', () => {
    const v = viajante(2020);
    const ds = destinosDaVida57(v);
    expect(ds.filter(d => d.pais !== 'BR').every(d => fechado57(v, d)?.reabre === 2021 || fechado57(v, d)?.reabre === undefined)).toBe(true);
    expect(ds.filter(d => d.pais !== 'BR').every(d => !!fechado57(v, d))).toBe(true);
    expect(ds.filter(d => d.pais === 'BR').every(d => !fechado57(v, d))).toBe(true);
    const depois = viajante(2021);
    expect(fechado57(depois, DESTINOS57.find(d => d.id === 'eu_lisboa')!)).toBeUndefined();
  });
  it('a guerra sem data para acabar diz que não há data', () => {
    const v = viajante(2024);
    expect(fechado57(v, DESTINOS57.find(d => d.id === 'as_damasco')!)).toEqual({ motivo: 'a guerra da Síria' });
    expect(dispViagem57(v, V({ acao: 'ir', destino: 'as_damasco', dias: 6, motivo: 'ferias', meio: 'aviao' })).motivo).toMatch(/Sem data para reabrir/);
  });
  it('o lugar que ainda não existe não aparece (Brasília antes de 1960)', () => {
    expect(destinoDaVida57(viajante(1955), 'br_brasilia')).toBeUndefined();
    expect(destinoDaVida57(viajante(1961), 'br_brasilia')).toBeTruthy();
  });
});

describe('VIDA 57 · a época manda no meio', () => {
  const lisboa = DESTINOS57.find(d => d.id === 'eu_lisboa')!, paraty = DESTINOS57.find(d => d.id === 'br_paraty')!;
  it('para a Europa: só navio em 1935; navio ou avião caríssimo em 1955; avião em 2024, e mais barato', () => {
    expect(meios57(viajante(1935), lisboa).map(m => m.meio)).toEqual(['navio']);
    const m55 = meios57(viajante(1955), lisboa);
    expect(m55.map(m => m.meio).sort()).toEqual(['aviao', 'navio']);
    expect(m55.find(m => m.meio === 'navio')!.caminho).toBe(24);
    const hoje = meios57(viajante(2024), lisboa);
    expect(hoje.map(m => m.meio)).toEqual(['aviao']);
    expect(hoje[0].caminho).toBe(0);
    expect(m55.find(m => m.meio === 'aviao')!.transporte).toBeGreaterThan(hoje[0].transporte * 3);
    expect(meios57(viajante(1985), lisboa)[0].transporte).toBeGreaterThan(hoje[0].transporte);
  });
  it('por terra: trem em 1940, ônibus de 1950 em diante, e o carro e a moto só para quem tem', () => {
    expect(meios57(viajante(1940), paraty).map(m => m.meio)).toContain('trem');
    expect(meios57(viajante(1940), paraty).map(m => m.meio)).not.toContain('onibus');
    const v = transacao(viajante(2024), x => { x.financas.bens = x.financas.bens.filter(b => b.tipo !== 'veiculo'); }).vida;
    const sem = meios57(v, paraty).map(m => m.meio);
    expect(sem).toContain('onibus');
    expect(sem).not.toContain('carro');
    expect(sem).not.toContain('trem');
  });
  it('quem tem ônibus de trabalho e a categoria D pode ir no próprio veículo, pagando o diesel', () => {
    let v = transacao(viajante(2024), x => {
      x.trabalho.licencas.push('cnh', 'cnh_d');
      fazerEstrada57(x, { o: 'estrada57', acao: 'comprar', modelo: 'micro', idade: 6 } as OpEstrada57);
    }).vida;
    const m = meios57(v, paraty).find(x => x.meio === 'seu_onibus')!;
    expect(m).toBeTruthy();
    expect(m.nota).toMatch(/diesel do micro-ônibus/);
    const km = v.estrada57!.veiculos[0].km;
    v = vai(v, V({ acao: 'ir', destino: 'br_paraty', dias: 3, motivo: 'ferias', meio: 'seu_onibus' })).v;
    expect(v.estrada57!.veiculos[0].km).toBe(km + 560);
  });
});

describe('VIDA 57 · a viagem com motivo', () => {
  it('a conta dita antes é a paga, e a viagem entra na biografia e no passaporte', () => {
    const v = viajante(2024);
    const d = destinoDaVida57(v, 'eu_lisboa')!;
    const c = contaDaViagem57(v, d, 6, 'ferias', 'aviao')!;
    expect(c.total).toBe(c.transporte + c.hospedagem);
    const r = vai(v, V({ acao: 'ir', destino: 'eu_lisboa', dias: 6, motivo: 'ferias', meio: 'aviao' }));
    expect(v.financas.conta - r.v.financas.conta).toBe(c.total);
    expect(r.v.biografia.some(b => /Viajou para Lisboa e Sintra, de avião/.test(b.texto))).toBe(true);
    expect(r.v.viagens14?.paises['PT']).toBeDefined();
    expect(r.texto).toMatch(/carimbo novo no passaporte/);
    expect(dispViagem57(r.v, V({ acao: 'ir', destino: 'eu_porto', dias: 5, motivo: 'ferias', meio: 'aviao' })).motivo).toMatch(/há pouco: a próxima, em 6 meses/);
  });
  it('a trabalho, a firma paga o transporte e vai só você; sem trabalho, o motivo não existe', () => {
    const v = transacao(viajante(2024), x => { if (!x.trabalho.atual) x.trabalho.atual = { ocupacaoId: 'aux_adm', empregador: 'Firma', contrato: 'clt', salario: 3000, tInicio: x.t - 12, desempenho: 50 } as Vida['trabalho']['atual']; }).vida;
    const d = destinoDaVida57(v, 'eu_madri')!;
    expect(motivosDoDestino57(v, d)).toContain('trabalho');
    const c = contaDaViagem57(v, d, 5, 'trabalho', 'aviao')!, f = contaDaViagem57(v, d, 5, 'ferias', 'aviao')!;
    expect(c.transporte).toBe(0);
    expect(c.total).toBeLessThan(f.total * 0.3);
    const antes = v.trabalho.atual!.desempenho;
    const r = vai(v, V({ acao: 'ir', destino: 'eu_madri', dias: 5, motivo: 'trabalho', meio: 'aviao' }));
    expect(r.v.trabalho.atual!.desempenho).toBe(Math.min(100, antes + 3));
    const sem = transacao(v, x => { x.trabalho.atual = undefined; x.caminhos.negocio = undefined; }).vida;
    expect(motivosDoDestino57(sem, d)).not.toContain('trabalho');
  });
  it('a romaria só cabe em lugar de fé, custa menos de hospedagem e fica registrada', () => {
    const v = viajante(2024);
    const ap = destinoDaVida57(v, 'br_aparecida')!;
    expect(motivosDoDestino57(v, ap)).toEqual(['ferias', 'evento', 'romaria']);
    expect(motivosDoDestino57(v, destinoDaVida57(v, 'br_ubatuba')!)).toEqual(['ferias']);
    const meio = meios57(v, ap).find(m => m.meio === 'onibus')!.meio;
    expect(contaDaViagem57(v, ap, 2, 'romaria', meio)!.hospedagem).toBeLessThan(contaDaViagem57(v, ap, 2, 'ferias', meio)!.hospedagem);
    const r = vai(v, V({ acao: 'ir', destino: 'br_aparecida', dias: 2, motivo: 'romaria', meio }));
    expect(r.v.fatos['romaria57_n']).toBe(1);
    expect(r.v.biografia.some(b => /Foi em romaria a Aparecida/.test(b.texto))).toBe(true);
    expect(dispViagem57(v, V({ acao: 'ir', destino: 'br_ubatuba', dias: 3, motivo: 'romaria', meio: 'onibus' })).motivo).toMatch(/motivo não cabe/);
  });
  it('visitar a família que mora longe: o destino é a casa do parente, e a visita aproxima', () => {
    const v = transacao(viajante(2024), x => {
      const id = Object.keys(x.vinculos).find(k => ['mae', 'pai', 'irmao'].includes(x.vinculos[k].parentesco ?? '') && x.pessoas[k]?.vivo)!;
      x.pessoas[id].municipioId = 'recife-pe';
      x.vinculos[id].proximidade = 40;
      x.fatos['teste_parente'] = 1;
    }).vida;
    const p = parentesLonge57(v)[0];
    expect(p).toBeTruthy();
    const d = destinoDaVida57(v, `fam:${p.id}`)!;
    expect(d.nome).toMatch(new RegExp(`a casa de ${p.nome}, em `));
    expect(motivosDoDestino57(v, d)).toEqual(['familia']);
    const meio = meios57(v, d)[0].meio;
    const r = vai(v, V({ acao: 'ir', destino: d.id, dias: 7, motivo: 'familia', meio }));
    expect(r.v.vinculos[p.id].proximidade).toBeGreaterThan(40);
    expect(r.texto).toMatch(/distância ficou menor/);
  });
  it('a vontade de voltar fica marcada em algumas viagens, e voltar lá é dito', () => {
    let marcou: Vida | undefined;
    for (let s = 720; s < 760 && !marcou; s++) {
      const r = vai(viajante(2024, s), V({ acao: 'ir', destino: 'br_floripa', dias: 4, motivo: 'ferias', meio: 'aviao' }));
      if (r.v.viagem57!.voltar['br_floripa']) { marcou = r.v; expect(r.texto).toMatch(/vontade de voltar/); }
    }
    expect(marcou).toBeTruthy();
    const depois = transacao(marcou!, x => { x.t += 8; }).vida;
    const feliz = depois.mente.felicidade;
    const r = vai(depois, V({ acao: 'ir', destino: 'br_floripa', dias: 4, motivo: 'ferias', meio: 'aviao' }));
    expect(r.texto).toMatch(/tinha prometido voltar/);
    expect(r.v.mente.felicidade).toBeGreaterThanOrEqual(feliz);
  });
});

describe('VIDA 57 · o visto e a porta', () => {
  it('os Estados Unidos pedem visto: sem ele, a viagem diz o que falta; com ele, vai', () => {
    let v = viajante(2024);
    const o = V({ acao: 'ir', destino: 'an_miami', dias: 5, motivo: 'ferias', meio: 'aviao' });
    expect(dispViagem57(v, o).motivo).toMatch(/pede visto/);
    for (let k = 0; k < 10 && !temVisto57(v, 'US'); k++) v = transacao(v, x => { if (dispViagem57(x, V({ acao: 'visto', pais: 'US' })).grau === 'permitido') fazerViagem57(x, V({ acao: 'visto', pais: 'US' })); x.t += 7; }).vida;
    expect(temVisto57(v, 'US')).toBe(true);
    expect(v.viagem57!.vistos['US']).toBeGreaterThan(v.t + VISTO57.US.anos * 12 - 12);
    expect(dispViagem57(v, o).grau).toBe('permitido');
  });
  it('antes dos 18 a porta diz quanto falta, em número', () => {
    const v = transacao(adulto(18, { semente: 703 }), x => { x.eu.tNasc = x.t - 15 * 12; }).vida;
    expect(portaDaViagem57(v)).toMatch(/a partir dos 18 anos: faltam 3 anos/);
    expect(dispViagem57(v, V({ acao: 'ir', destino: 'br_rio', dias: 3, motivo: 'ferias', meio: 'onibus' })).motivo).toMatch(/faltam 3 anos/);
    expect(anoDe(v.t)).toBeGreaterThan(1900);
  });
});
