/** VIDA 70 · dividir a casa com amigos: o desconto sai de quem mora, as situações, as saídas, a república e as vidas antigas. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { avancarAno } from '../ano';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { exportarVida, importarVida } from '../save';
import { orcamento } from '../sistemas/dinheiro';
import { moradores70 } from '../sistemas/divide70';
import { ofertasDeImoveis } from '../sistemas/mercado';
import { amigosParaDividir } from '../sistemas/moradia';
import { portaCasa70 } from '../sistemas/portas70';
import { vincular } from '../pessoas';
import type { Pessoa, Vida } from '../tipos';
import { anoDaCasa70, contas70, quemMora70, REGRAS70, situacoesDaCasa70, vagas70, type OpCasa70 } from '../v70/casa70';
import { SITUACOES_CASA70 } from '../v70/dadosCasa70';
import { rngDe } from '../rng';
import { responderTudo } from './ajuda';
import { adulto, comParceiro, pessoaNova } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'casa70', ...op } } as unknown as Acao);
const pode = (v: Vida, op: object) => podeTentar(disponibilidade(v, A(op)));
const faz = (v: Vida, op: object) => { expect(disponibilidade(v, A(op)).motivo ?? '').toBe(''); return executar(v, A(op)).vida; };
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
function amigo(v: Vida, i = 27): Pessoa {
  const p = pessoaNova(v, i, 'masculino', { renda: 3000, parceiroId: undefined });
  vincular(v, p, { origem: 'escola', proximidade: 60, estagio: 'amigo_proximo' });
  return p;
}
function base(semente = 5, modeloId = 'apto_3q', i = 27): Vida {
  const v = livre(adulto(i, { semente, municipioId: 'sao-paulo-sp' }));
  for (const x of Object.values(v.vinculos)) x.convivio = x.convivio.filter(c => c !== 'casa');
  v.moradia = { tipo: 'aluguel', municipioId: 'sao-paulo-sp', modeloId, aluguel: 3000, padrao: 3, tInicio: v.t };
  v.financas.conta = 30_000; v.casa70 = undefined;
  return v;
}
const aluguelNoMes = (v: Vida) => -(orcamento(v).saidas.find(l => /aluguel/i.test(l.rotulo))?.valor ?? 0);
const antiga = (v: Vida, p: Pessoa) => { v.moradia.divide = 1; v.fatos[`divide_com_${p.id}`] = v.t; return v; };

describe('quem divide a conta', () => {
  it('a vida antiga: o desconto vem do amigo de verdade e acaba quando ele morre, se muda, casa ou rompe', () => {
    const v = base(), p = amigo(v); antiga(v, p);
    expect(aluguelNoMes(v)).toBe(1500);
    expect(portaCasa70(v)).toBe(true);
    for (const muda of [(x: Vida) => { x.pessoas[p.id].vivo = false; }, (x: Vida) => { x.pessoas[p.id].municipioId = 'recife-pe'; }, (x: Vida) => { x.pessoas[p.id].parceiroId = 'fora'; }, (x: Vida) => { x.vinculos[p.id].ruptura = { t: x.t, porque: 'Brigaram.', quem: 'eu' }; }]) {
      const w = structuredClone(v); muda(w);
      expect(aluguelNoMes(w)).toBe(3000);
      anoDaCasa70(w);
      expect(w.moradia.divide).toBeUndefined();
      expect(w.casa70!.antigos[0].id).toBe(p.id);
    }
    const w = structuredClone(v); anoDaCasa70(w);
    expect(moradores70(w).length + w.casa70!.antigos.length).toBe(1);
  });
  it('dá para alugar com dois amigos, um por quarto, e não com mais gente do que quartos', () => {
    let v = base(8, 'kitnet'); const a = amigo(v, 27), b = amigo(v, 26);
    v.trabalho.atual = undefined; v.financas.conta = 900_000;
    expect(amigosParaDividir(v).map(p => p.id)).toEqual(expect.arrayContaining([a.id, b.id]));
    const o = ofertasDeImoveis(v, 'aluguel').find(x => x.quartos >= 3 && x.aceitaPet) ?? ofertasDeImoveis(v, 'aluguel').find(x => x.quartos >= 3)!;
    const acao = (ids: string[]): Acao => ({ tipo: 'trocar_moradia', ofertaId: o.id, dividirCom: ids });
    expect(podeTentar(disponibilidade(v, acao([a.id, b.id, 'ninguem'])))).toBe(false);
    v = executar(v, acao([a.id, b.id])).vida;
    expect(v.moradia.divide).toBe(2);
    expect(aluguelNoMes(v)).toBe(Math.round(o.aluguel / 3));
    expect(quemMora70(v).map(x => x.p.id).sort()).toEqual([a.id, b.id].sort());
  });
  it('a parte da tela é a mesma do orçamento, inclusive quando quem ganha mais paga mais', () => {
    let v = base(); const p = amigo(v); antiga(v, p);
    v = faz(v, { acao: 'regra', qual: 'louca', valor: 'paga' });
    v = faz(v, { acao: 'regra', qual: 'contas', valor: 'renda' });
    expect(pode(v, { acao: 'regra', qual: 'contas', valor: 'igual' })).toBe(false);
    const c = contas70(v), fatia = c.parte / c.total;
    expect(fatia).toBeGreaterThanOrEqual(0.29); expect(fatia).toBeLessThanOrEqual(0.76);
    expect(aluguelNoMes(v)).toBeCloseTo(3000 * fatia, -1);
    expect(orcamento(v).saidas.some(l => l.rotulo.startsWith('Diarista da casa'))).toBe(true);
  });
  it('quem mora não entra no convívio da casa, nem na conta do mercado', () => {
    const v = base(), p = amigo(v), antes = orcamento(v).saidas.find(l => l.rotulo.startsWith('Mercado'))!.valor; antiga(v, p); anoDaCasa70(v);
    expect(v.vinculos[p.id].convivio).not.toContain('casa');
    expect(orcamento(v).saidas.find(l => l.rotulo.startsWith('Mercado'))!.valor).toBeGreaterThanOrEqual(antes);
  });
});

describe('a vaga, os combinados e as situações', () => {
  it('o anúncio traz três pessoas que só entram na vida quando entram na casa', () => {
    let v = base(); const antes = Object.keys(v.pessoas).length;
    v = faz(v, { acao: 'anunciar' });
    expect(v.casa70!.anuncio!.gente).toHaveLength(3);
    expect(Object.keys(v.pessoas)).toHaveLength(antes);
    const id = v.casa70!.anuncio!.gente[1].p.id;
    v = faz(v, { acao: 'receber', pessoa: id });
    expect(v.vinculos[id].estagio).toBe('colega');
    expect(v.moradia.divide).toBe(1);
    expect(vagas70(v)).toBe(1);
    v = faz(v, { acao: 'pedir_sair', pessoa: id });
    expect(v.moradia.divide).toBeUndefined();
    expect(v.casa70!.antigos.slice(-1)[0].porque).toMatch(/pediu/);
  });
  it('há pelo menos 18 situações; toda opção diz o efeito, roda e muda o que diz', () => {
    expect(SITUACOES_CASA70.length).toBeGreaterThanOrEqual(18);
    expect(new Set(SITUACOES_CASA70.map(s => s.id)).size).toBe(SITUACOES_CASA70.length);
    const v0 = base(); const a = amigo(v0), b = amigo(v0, 26); antiga(v0, a); v0.fatos[`divide_com_${b.id}`] = v0.t; v0.moradia.divide = 2; anoDaCasa70(v0);
    expect(quemMora70(v0).length).toBeGreaterThan(0);
    for (const s of SITUACOES_CASA70) {
      const v = structuredClone(v0);
      v.casa70!.moradores = [a, b].map((p, k) => ({ id: p.id, desde: v.t, clima: 55, quarto: k + 1 })); v.casa70!.situacoes = [{ id: s.id, a: a.id, b: b.id, t: v.t }];
      const tela = situacoesDaCasa70(v)[0];
      expect(tela.opcoes.length).toBeGreaterThanOrEqual(3);
      for (const o of tela.opcoes) {
        expect(o.efeito, `${s.id}/${o.id}`).not.toMatch(/undefined|NaN|Nada muda/);
        const d = faz(v, { acao: 'situacao', id: s.id, opcao: o.id });
        expect(d.casa70!.situacoes).toHaveLength(0);
        expect(d.casa70!.feitas[0].texto).not.toMatch(/undefined/);
        if (/sai da casa/.test(o.efeito)) expect(moradores70(d)).toHaveLength(1);
        if (/Entra mais uma/.test(o.efeito)) { expect(moradores70(d)).toHaveLength(3); expect(d.moradia.divide).toBe(3); }
        if (/^Custa/.test(o.efeito)) expect(d.financas.conta).toBeLessThan(v.financas.conta);
      }
    }
  });
  it('mora com a parceria, menor ou preso: não divide', () => {
    const v = base(); comParceiro(v, { estagio: 'morando_junto', idade: 27 });
    expect(pode(v, { acao: 'anunciar' })).toBe(false);
    expect(portaCasa70(v)).toBe(false);
    const w = base(); w.moradia.tipo = 'propria';
    expect(pode(w, { acao: 'anunciar' })).toBe(false);
  });
  it('na república as pessoas aparecem e o aluguel não muda', () => {
    let v = base(5, 'republica', 21); v.moradia.tipo = 'republica'; v.moradia.aluguel = 900;
    v = faz(v, { acao: 'conhecer' });
    expect(quemMora70(v)).toHaveLength(3);
    expect(aluguelNoMes(v)).toBe(900);
    expect(Object.keys(REGRAS70)).toHaveLength(3);
    expect(pode(v, { acao: 'regra', qual: 'contas', valor: 'renda' })).toBe(false);
  });
});

describe('os anos', () => {
  it('salva, abre e segue; a mudança de casa vira história', () => {
    let v = base(); const p = amigo(v); antiga(v, p); v = faz(v, { acao: 'anunciar' });
    const lida = importarVida(exportarVida(v)); if (lida.tipo !== 'ok') throw new Error('não abriu'); const w = lida.vida;
    expect(w.casa70).toEqual(v.casa70);
    w.moradia = { ...w.moradia, tInicio: w.t + 1, divide: undefined };
    expect(moradores70(w)).toHaveLength(0);
    w.t += 12; anoDaCasa70(w);
    expect(w.casa70!.moradores).toHaveLength(0);
    expect(w.casa70!.antigos.some(a => a.id === p.id)).toBe(true);
  });
  it('vinte vidas dividindo por anos: sem erro, sem situação repetida cedo, e gente que sai e fica', () => {
    let situ = 0, anos = 0, saiu = 0, amigos = 0; const vistas = new Set<string>();
    for (let s = 1; s <= 20; s++) {
      let v = base(s); v.moradia.tInicio = v.t;
      const tInicio = v.t;
      for (let k = 0; k < 12 && !v.morte; k++) {
        const r = rngDe(v.id, 'teste', v.t);
        v = livre(v);
        for (let n = 0; n < 8; n++) {
          const ops: OpCasa70[] = [
            ...situacoesDaCasa70(v).flatMap(x => x.opcoes.map(o => ({ o: 'casa70' as const, acao: 'situacao' as const, id: x.id, opcao: o.id }))),
            { o: 'casa70', acao: 'anunciar' }, { o: 'casa70', acao: 'regra', qual: 'louca', valor: r.pick(['rodizio', 'cada', 'paga']) }, { o: 'casa70', acao: 'regra', qual: 'visita', valor: r.pick(['livre', 'avisa', 'nao']) },
            ...(v.casa70?.anuncio?.gente ?? []).map(g => ({ o: 'casa70' as const, acao: 'receber' as const, pessoa: g.p.id }))
          ].filter(o => pode(v, o)) as OpCasa70[];
          if (!ops.length) break;
          v = livre(executar(v, A(r.pick(ops))).vida);
        }
        v = responderTudo(avancarAno(v).vida);
        if (v.moradia.tInicio !== tInicio || v.moradia.tipo !== 'aluguel') break;
        expect(v.moradia.divide ?? 0).toBe(moradores70(v).length);
        anos++;
        for (const x of v.casa70?.situacoes ?? []) { situ++; vistas.add(x.id); }
      }
      const c = v.casa70;
      if (c) { saiu += c.antigos.length; amigos += c.antigos.filter(a => ['amigo', 'amigo_proximo'].includes(v.vinculos[a.id]?.estagio ?? '')).length; if (c.vistas.length <= 20) expect(new Set(c.vistas).size).toBeGreaterThanOrEqual(Math.min(c.vistas.length, 12)); }
    }
    console.log({ anos, situ, saiu, amigos, vistas: vistas.size });
    expect(situ / anos).toBeGreaterThan(1);
    expect(saiu).toBeGreaterThan(5); expect(amigos).toBeGreaterThan(0);
    expect(vistas.size).toBeGreaterThanOrEqual(18);
  });
});
