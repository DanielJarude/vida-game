/** VIDA 54 · a crise como travessia: a entrada, os momentos com efeito real, o tratamento na conta, a recaída, a saída. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar54';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comParceiro } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { executar, type Acao } from '../acoes';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { criarRng } from '../rng';
import { fatoresDoSofrimento27 } from '../v27/mente/mente27';
import { anoDaCrise54, crise54, MODELOS_CRISE54 } from '../v54/mente/crise54';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

/** Uma vida em crise (a VIDA 27 já abriu o episódio), com emprego registrado e parceria. */
function emCrise(semente = 5401, nivel: 1 | 2 = 2): Vida {
  return transacao(adulto(32, { semente, municipioId: 'sao-paulo-sp' }), (x, r) => {
    delete x.vp44;
    delete x.mente.trat54;
    if (!x.trabalho.atual) contratar(x, r, ocupacao('vendedor'));
    x.trabalho.atual!.contrato = 'clt';
    x.trabalho.atual!.salario = 3000;
    comParceiro(x, { idade: 31, estagio: 'casamento', anos: 4 });
    x.mente.crise27 = { nivel, t: x.t, inicio: x.t, historico: [] };
    anoDaCrise54(x);
  }).vida;
}
const momento = (v: Vida, tipo: string) => { const t = crise54(v)!; const id = `${t.id}_${tipo}_x`; t.momentos = [{ id, tipo, n: 1, mes: 5, titulo: tipo }]; return { t, id }; };
const escolher = (v: Vida, tipo: string, escolha: string) => { const { t, id } = momento(v, tipo); return executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id, escolha })).vida; };

describe('VIDA 54 · a crise como travessia', () => {
  it('o episódio aberto pela VIDA 27 vira travessia, com a entrada; sem episódio, nada', () => {
    const v = emCrise();
    const t = crise54(v)!;
    expect(t.tipo).toBe('crise');
    expect(t.momentos.some(m => m.ritual === 'entrada')).toBe(true);
    expect(v.mente.trat54?.episodios).toBe(1);
    const calma = transacao(adulto(30, { semente: 5402 }), x => { delete x.vp44; delete x.mente.crise27; anoDaCrise54(x); }).vida;
    expect(crise54(calma)).toBeUndefined();
  });

  it('as escolhas mexem de verdade: a consulta põe a terapia na semana; o psiquiatra receita; o remédio entra na conta da VIDA 27', () => {
    let v = emCrise(5403);
    v = escolher(v, 'nao_levantou', 'consulta');
    expect(v.rotinas.some(r => r.id === 'terapia')).toBe(true);
    v = escolher(v, 'psiquiatra', 'caps');
    expect(v.mente.crise27?.psiquiatra).toBeDefined();
    expect(v.mente.trat54?.remedio).toBeDefined();
    expect(v.mente.trat54?.caps).toBeDefined();
    const w = transacao(v, x => { x.t += 6; }).vida;
    expect(fatoresDoSofrimento27(w).find(f => f.id === 'remedio')?.peso).toBe(-10);
  });

  it('parar o remédio por conta pesa por dois anos (a recaída vem daí); o desmame com o médico, não', () => {
    let v = emCrise(5404);
    v = transacao(v, x => { x.mente.trat54!.remedio = { t: x.t - 13 }; x.mente.crise27!.nivel = 1; }).vida;
    const parou = escolher(v, 'parar_remedio', 'parar');
    expect(fatoresDoSofrimento27(parou).find(f => f.id === 'parou')?.peso).toBe(12);
    expect(fatoresDoSofrimento27(transacao(parou, x => { x.t += 25; }).vida).some(f => f.id === 'parou')).toBe(false);
    const desmame = escolher(v, 'parar_remedio', 'desmame');
    expect(fatoresDoSofrimento27(desmame).some(f => f.id === 'parou')).toBe(false);
  });

  it('o afastamento: o registrado fica com o emprego e a renda cai para o auxílio; o autônomo perde clientela', () => {
    let v = emCrise(5405);
    v = transacao(v, x => { x.rotinas.push({ id: 'terapia', tInicio: x.t, nivel: 1 }); }).vida;
    const conta = v.financas.conta;
    const w = escolher(v, 'afastamento', 'aceitar');
    expect(w.trabalho.atual).toBeTruthy();
    expect(w.mente.trat54?.afastado?.meses).toBe(3);
    expect(w.financas.conta).toBeLessThan(conta);
    expect(fatoresDoSofrimento27(w).some(f => f.id === 'afastado')).toBe(true);
    const aut = transacao(v, x => { x.trabalho.atual!.contrato = 'autonomo'; x.trabalho.atual!.clientela = 50; }).vida;
    const a2 = escolher(aut, 'afastamento', 'aceitar');
    expect(a2.trabalho.atual!.clientela).toBeLessThan(50);
  });

  it('a saída: quando a crise passa, vem a remissão; decidida, a travessia fecha com o que se leva', () => {
    let v = emCrise(5406);
    v = transacao(v, x => { x.mente.crise27!.fim = x.t; x.mente.crise27!.nivel = 0; x.t += 12; anoDaCrise54(x); }).vida;
    const t = crise54(v)!;
    const m = t.momentos.find(x => x.ritual === 'saida')!;
    expect(m.tipo).toBe('remissao');
    v = executar(v, P({ o: 'trav44', acao: 'momento', trav: t.id, id: m.id, escolha: 'manter' })).vida;
    expect(crise54(v)!.saida).toBeDefined();
    expect(crise54(v)!.leva?.texto).toMatch(/cuidado/);
  });

  it('a segunda crise é reconhecida ("De novo"), numa travessia nova', () => {
    let v = emCrise(5407);
    v = transacao(v, x => { const id = crise54(x)!.id; x.vp44!.trav![id].saida = { ano: 2000, como: 'x', texto: 'x' }; x.t += 24; x.mente.crise27 = { nivel: 2, t: x.t, inicio: x.t, historico: [] }; anoDaCrise54(x); }).vida;
    expect(v.mente.trat54?.episodios).toBe(2);
    expect(crise54(v)!.momentos.some(m => m.tipo === 'de_novo')).toBe(true);
  });

  it('o conteúdo: mais de 25 momentos; o meio do ano não repete o mesmo momento na mesma travessia', () => {
    expect(MODELOS_CRISE54.length).toBeGreaterThanOrEqual(25);
    let v = emCrise(5408, 1);
    const vistos: string[] = [];
    for (let k = 0; k < 4; k++) {
      v = transacao(v, (x, r) => { void r; x.t += 12; x.mente.crise27!.nivel = 2; anoDaCrise54(x); }).vida;
      vistos.push(...crise54(v)!.momentos.filter(m => !m.ritual).map(m => m.tipo));
    }
    expect(new Set(vistos).size).toBe(vistos.length);
    void criarRng;
  });
});
