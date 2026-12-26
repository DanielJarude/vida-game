/** VIDA 69 — negociar o veículo (preço, test drive, troca) e a lista de desejos (guardar, dica, presente). */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar69';
import { adulto } from './cenarios';
import { executar, disponibilidade, valorNaTroca69, type Acao } from '../acoes';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import type { Vida } from '../tipos';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { ofertaDeVeiculo, ofertasDeVeiculos } from '../sistemas/mercado';
import { defeitoDoUsado69 } from '../sistemas/negocio69';
import { pisoDoVendedor69 } from '../v69/carro69';
import { anoDosDesejos69, desejado69, desejosDe69, quemPodeDar69 } from '../v69/desejos69';

/** Uma vida só, reaproveitada: as ações devolvem cópias. */
const VIDA: Vida = transacao(adulto(30, { semente: 69, municipioId: 'sao-paulo-sp' }), x => { x.financas.conta = 900_000; x.momento = null; if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh'); }).vida;
const base = (): Vida => VIDA;
const ultimo = <T,>(l: T[]): T => l[l.length - 1];
const carro = (v: Vida, ofertaId: string, menos: number) => executar(v, { tipo: 'personalizar', op: { o: 'carro69', fazer: 'pedir', ofertaId, menos } } as Acao).vida;
const testar = (v: Vida, ofertaId: string) => executar(v, { tipo: 'personalizar', op: { o: 'carro69', fazer: 'testar', ofertaId } } as Acao).vida;
const comprar = (v: Vida, ofertaId: string, troca?: string) => executar(v, { tipo: 'comprar_veiculo', ofertaId, financiar: false, ...(troca ? { troca } : {}) });

describe('VIDA 69 · negociar o veículo', () => {
  it('pedir 3% num usado sempre passa, encerra a conversa e o preço combinado é o que se paga', () => {
    const v = base(); const o = ofertasDeVeiculos(v, 'usados')[0];
    const w = carro(v, o.id, 0.03);
    const novo = ofertaDeVeiculo(w, o.id)!.preco;
    expect(novo).toBeLessThan(o.preco);
    expect(w.negocios69![o.id].fim).toBe(true);
    expect(carro(w, o.id, 0.03).negocios69![o.id].rodadas).toBe(1);
    const c = comprar(w, o.id).vida;
    expect(w.financas.conta - c.financas.conta).toBe(novo);
  });
  it('três pedidos altos nunca passam do piso, e a conversa acaba', () => {
    for (const lugar of ['usados', 'concessionaria'] as const) for (const o of ofertasDeVeiculos(base(), lugar).slice(0, 8)) {
      let v = base(); for (let k = 0; k < 5; k++) v = carro(v, o.id, 0.25);
      const n = v.negocios69![o.id];
      expect(n.rodadas).toBe(3); expect(n.fim).toBe(true);
      expect(n.preco).toBeGreaterThanOrEqual(pisoDoVendedor69(v, o, o.preco) - 100);
      expect(n.preco).toBeLessThan(o.preco);
    }
  });
  it('o test drive revela o defeito que o carro já tinha; sem ele, o defeito aparece em casa', () => {
    const v = base(); const o = ofertasDeVeiculos(v, 'usados').find(x => defeitoDoUsado69(v, x))!;
    expect(o).toBeTruthy();
    const w = testar(v, o.id);
    expect(w.negocios69![o.id].teste).toBe('defeito');
    expect(ofertaDeVeiculo(w, o.id)!.preco).toBeLessThan(o.preco);
    const sem = comprar(v, o.id);
    expect(ultimo(sem.vida.financas.bens).problema).toBeTruthy();
    expect(JSON.stringify(sem.aviso ?? sem.resultado)).toContain('test drive teria mostrado');
    expect(JSON.stringify(comprar(w, o.id).aviso)).not.toContain('teria mostrado');
    const bom = ofertasDeVeiculos(v, 'usados').find(x => !defeitoDoUsado69(v, x))!;
    expect(ultimo(comprar(v, bom.id).vida.financas.bens).problema).toBeUndefined();
  });
  it('o usado na troca abate o preço, sai da garagem e leva a dívida dele', () => {
    const v0 = base(); const [a, b] = [...ofertasDeVeiculos(v0, 'concessionaria')].sort((x, y) => x.preco - y.preco).slice(0, 2);
    const v = comprar(v0, a.id).vida; const meu = ultimo(v.financas.bens)!;
    const t = valorNaTroca69(v, meu.id); expect(t.ok).toBe(true);
    const w = comprar(v, b.id, meu.id).vida;
    expect(w.financas.bens.some(x => x.id === meu.id)).toBe(false);
    expect(v.financas.conta - w.financas.conta).toBe(b.preco - (t as { valor: number }).valor);
    // Financiar pede renda e nome limpo: a vida-base pode chegar aos 30 sem trabalho ou em insolvência.
    const vr = transacao(v0, (x, r) => { contratar(x, r, ocupacao('assistente_adm')); x.trabalho.atual!.salario = 30_000; x.financas.negativado = false; x.financas.dividas = []; }).vida;
    const fin = executar(vr, { tipo: 'comprar_veiculo', ofertaId: a.id, financiar: true }).vida;
    const f = ultimo(fin.financas.bens)!;
    if (fin.financas.dividas.some(d => d.bemId === f.id)) {
      const x = valorNaTroca69(fin, f.id);
      if (x.ok) expect(comprar(fin, b.id, f.id).vida.financas.dividas.some(d => d.bemId === f.id)).toBe(false);
      else expect(disponibilidade(fin, { tipo: 'comprar_veiculo', ofertaId: b.id, financiar: false, troca: f.id }).motivo).toContain('financiamento');
    }
    expect(disponibilidade(v0, { tipo: 'comprar_veiculo', ofertaId: b.id, financiar: false, troca: 'nada' }).motivo).toContain('não é seu');
  });
  it('mudar de cidade desfaz o combinado', () => {
    const v = base(); const o = ofertasDeVeiculos(v, 'usados')[0]; const w = carro(v, o.id, 0.03);
    const m = transacao(w, x => { x.moradia.municipioId = 'recife-pe'; }).vida;
    expect(ofertaDeVeiculo(m, o.id)!.preco).toBe(ofertasDeVeiculos(m, 'usados').find(x => x.id === o.id)!.preco);
  });
});

const desejo = (v: Vida, op: object) => executar(v, { tipo: 'personalizar', op: { o: 'desejo69', ...op } } as Acao);
describe('VIDA 69 · lista de desejos', () => {
  it('guarda, tira, não repete e não abre aviso', () => {
    const r = desejo(base(), { fazer: 'guardar', tipo: 'coisa', id: 'violao' });
    expect(desejado69(r.vida, 'coisa', 'violao')).toBe(true);
    expect(r.resultado ?? r.aviso?.texto ?? '').toBe('');
    expect(disponibilidade(r.vida, { tipo: 'personalizar', op: { o: 'desejo69', fazer: 'guardar', tipo: 'coisa', id: 'violao' } } as Acao).motivo).toContain('Já está');
    expect(desejado69(desejo(r.vida, { fazer: 'tirar', tipo: 'coisa', id: 'violao' }).vida, 'coisa', 'violao')).toBe(false);
  });
  it('o que se compra sai da lista', () => {
    const v = desejo(base(), { fazer: 'guardar', tipo: 'coisa', id: 'violao' }).vida;
    expect(desejosDe69(executar(v, { tipo: 'comprar_coisa', coisaId: 'violao' }).vida)).toEqual([]);
  });
  it('com a dica, a família às vezes acerta o presente; sem dica, nunca', () => {
    let v = desejo(base(), { fazer: 'guardar', tipo: 'item', id: 'bone' }).vida;
    if (!v.desejos69) throw new Error('sem desejo');
    expect(quemPodeDar69(v).length).toBeGreaterThan(0);
    const ganhos = (x: Vida) => Array.from({ length: 40 }, (_, k) => transacao(x, y => anoDosDesejos69(y, criarRng(k + 1))).vida).filter(y => !desejado69(y, 'item', 'bone'));
    expect(ganhos(v).length).toBe(0);
    v = desejo(v, { fazer: 'dica', tipo: 'item', id: 'bone' }).vida;
    const g = ganhos(v);
    expect(g.length).toBeGreaterThan(5); expect(g.length).toBeLessThan(40);
    expect(g[0].eu.estilo!.itens.some(x => x.itemId === 'bone')).toBe(true);
    expect(g[0].financas.conta).toBe(v.financas.conta);
    expect(ultimo(g[0].biografia).texto).toContain('lista de desejos');
  });
});
