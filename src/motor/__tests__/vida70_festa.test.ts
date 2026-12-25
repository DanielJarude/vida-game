/** VIDA 70 · a festa que você organiza: motivos, lista, mesas, o dia, e a verba das bodas e dos quinze anos. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { avancarAno } from '../ano';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { exportarVida, importarVida } from '../save';
import { continuarComo } from '../sistemas/sucessao';
import { abrirFesta70 } from '../sistemas/festaAberta70';
import { vincular } from '../pessoas';
import { rngDe } from '../rng';
import type { Pessoa, Vida } from '../tipos';
import { CENAS70, LUGARES70 } from '../v70/dadosFesta70';
import { avisosDasMesas70, cenasDaFesta70, convidaveis70, custoDaFesta70, distribuir70, motivosDaFesta70, sugeridos70 } from '../v70/festa70';
import { responderTudo } from './ajuda';
import { adulto, comFilho, comParceiro, pessoaNova } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'festa70', ...op } } as unknown as Acao);
const pode = (v: Vida, op: object) => podeTentar(disponibilidade(v, A(op)));
const faz = (v: Vida, op: object) => { expect(disponibilidade(v, A(op)).motivo ?? '').toBe(''); return executar(v, A(op)).vida; };
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
function amigo(v: Vida, i: number, extra: Partial<Pessoa> = {}, origem = 'escola'): Pessoa {
  const p = pessoaNova(v, i, 'masculino', { renda: 3000, parceiroId: undefined, saude: 90, ...extra });
  vincular(v, p, { origem: origem as never, proximidade: 65, estagio: 'amigo' }); return p;
}
function base(i = 40, semente = 4): Vida {
  const v = livre(adulto(i, { semente, municipioId: 'sao-paulo-sp' }));
  v.festa70 = undefined; v.financas.conta = 200_000;
  for (let k = 0; k < 6; k++) amigo(v, i + k - 3);
  return v;
}
const festa = (v: Vida, extra: object = {}) => ({ acao: 'fazer', motivo: 'nada', lugar: 'casa', extras: [], mesas: distribuir70(sugeridos70(v)), ...extra });

describe('a festa', () => {
  it('cobra o que a tela diz, uma vez por ano, e guarda no formato do álbum', () => {
    let v = base(); const op = festa(v), n = op.mesas.flat().length, custo = custoDaFesta70(v, 'casa', [], n), conta = v.financas.conta;
    v = faz(v, op);
    expect(conta - v.financas.conta).toBe(custo);
    expect(pode(v, festa(v))).toBe(false);
    for (let k = 0; k < 4 && cenasDaFesta70(v).some(c => !c.feito); k++) { const c = cenasDaFesta70(v).find(x => !x.feito)!; const o = c.opcoes.find(y => pode(v, { acao: 'cena', id: c.id, opcao: y.id }))!; v = faz(v, { acao: 'cena', id: c.id, opcao: o.id }); }
    expect(v.festa70!.passadas).toHaveLength(1);
    expect(v.festa70!.passadas[0]).toEqual({ t: v.t, motivo: 'Sem motivo nenhum', pessoas: v.festa70!.dia!.vieram });
    expect(pode(v, festa(v))).toBe(false);
  });
  it('confere a lista: pouca gente, gente demais, gente de fora', () => {
    const v = base(), ids = convidaveis70(v).map(p => p.id);
    expect(pode(v, festa(v, { mesas: [ids.slice(0, 2)] }))).toBe(false);
    expect(pode(v, festa(v, { mesas: [[...ids.slice(0, 3), 'ninguem']] }))).toBe(false);
    expect(pode(v, festa(v, { mesas: [[ids[0], ids[0], ids[1]]] }))).toBe(false);
    if (ids.length > LUGARES70.casa.cabem) expect(pode(v, festa(v, { mesas: [ids.slice(0, 11)] }))).toBe(false);
    v.financas.conta = 0; v.financas.investimentos && (v.financas.investimentos = [] as never);
    expect(pode(v, festa(v, { lugar: 'sitio' }))).toBe(false);
  });
  it('os motivos saem da vida: os 15 anos da filha, as bodas, a turma', () => {
    const v = base(41); comFilho(v, 15, { genero: 'feminino' });
    const par = comParceiro(v, { anos: 25, idade: 42 }); par.vin.romance!.tEstagio = v.t - 25 * 12;
    const t = motivosDaFesta70(v).map(m => m.tipo);
    expect(t).toEqual(expect.arrayContaining(['quinze', 'bodas', 'turma', 'aniversario', 'nada']));
    expect(t).not.toContain('meus15');
  });
  it('a verba da decisão não é cobrada de novo, e a festa que ninguém montou acontece sozinha', () => {
    let v = base(50); const par = comParceiro(v, { anos: 25, idade: 50 });
    abrirFesta70(v, 'bodas', 8000, par.p.id);
    const m = motivosDaFesta70(v).find(x => x.verba > 0)!, op = festa(v, { motivo: m.chave }), n = (op.mesas as string[][]).flat().length;
    expect(custoDaFesta70(v, 'casa', [], n)).toBeLessThan(8000);
    const d = faz(v, op); expect(d.financas.conta).toBe(v.financas.conta); expect(d.festa70!.aberta).toBeUndefined();
    v = avancarAno(v).vida;
    expect(v.festa70!.aberta).toBeUndefined();
    expect(v.festa70!.passadas).toHaveLength(1);
  });
  it('a mesa avisa e a cena nasce de quem está perto; as pazes e a briga mudam o vínculo', () => {
    let sim = 0, nao = 0;
    const v0 = base();
    for (let s = 1; s <= 40; s++) {
      const v = structuredClone(v0); v.id = `festa-${s}`; const a = convidaveis70(v).find(p => !v.vinculos[p.id].parentesco)!, vin = v.vinculos[a.id];
      vin.ruptura = { t: v.t - 36, porque: 'Brigaram.', quem: 'ambos' }; vin.estagio = 'ex_amigo'; vin.tensao = 60;
      const ids = [a.id, ...sugeridos70(v).slice(0, 5)], d = faz(v, festa(v, { mesas: [ids.slice(0, 2), ids.slice(2, 4), ids.slice(4)] }));
      const c = cenasDaFesta70(d).find(x => x.id === 'eu_mesa');
      if (!d.festa70!.dia!.vieram.includes(a.id)) continue;
      expect(c).toBeTruthy();
      const w = faz(d, { acao: 'cena', id: 'eu_mesa', opcao: 'fala' });
      if (w.vinculos[a.id].ruptura) nao++; else { sim++; expect(w.vinculos[a.id].tensao).toBeLessThanOrEqual(30); }
      const b = faz(d, { acao: 'cena', id: 'eu_mesa', opcao: 'cobra' });
      expect(b.vinculos[a.id].ruptura).toBeTruthy();
    }
    expect(sim).toBeGreaterThan(0); expect(nao).toBeGreaterThan(0);
    const v = base(), [x, y] = convidaveis70(v); v.festa70 = { desde: v.t, passadas: [], vistas: [] }; v.fatos[`festa70_briga_${[x.id, y.id].sort().join('_')}`] = v.t;
    expect(avisosDasMesas70(v, [[x.id, y.id], [], []], [])[0]).toMatch(/não se falam/);
  });
  it('são pelo menos 16 cenas, e toda opção diz o efeito e termina', () => {
    expect(CENAS70.length).toBeGreaterThanOrEqual(16);
    const v0 = base(), [a, b] = convidaveis70(v0);
    for (const m of CENAS70) {
      const v = faz(v0, festa(v0, { mesas: [[a.id, b.id], sugeridos70(v0).filter(i => i !== a.id && i !== b.id).slice(0, 4)] }));
      v.festa70!.dia!.cenas = [{ id: m.id, a: a.id, b: b.id }];
      const t = cenasDaFesta70(v)[0]; expect(t.texto).not.toMatch(/undefined/); expect(t.opcoes).toHaveLength(3);
      for (const o of t.opcoes) {
        expect(o.efeito, `${m.id}/${o.id}`).not.toMatch(/undefined|Nada muda|^$/);
        const d = faz(v, { acao: 'cena', id: m.id, opcao: o.id });
        expect(d.festa70!.passadas).toHaveLength(1);
      }
    }
  });
});

describe('os anos da festa', () => {
  it('salva e abre; na troca de geração não sobra festa pela metade', () => {
    let v = base(60, 7); const f = comFilho(v, 30); v = faz(v, festa(v));
    const l = importarVida(exportarVida(v)); if (l.tipo !== 'ok') throw new Error('não abriu');
    expect(l.vida.festa70).toEqual(v.festa70);
    const w = avancarAno(livre(l.vida)).vida; expect(w.festa70!.dia).toBeUndefined(); expect(w.festa70!.passadas).toHaveLength(1);
    const m = structuredClone(w); m.morte ??= { t: m.t, idade: 61, causa: 'teste' } as never;
    try { expect(continuarComo(m, f.p.id).vida.festa70).toBeUndefined(); } catch (e) { if (!/herdeir|contin/i.test(String(e))) throw e; }
  });
  it('vinte vidas, uma festa por ano, sem erro e sem cena repetida cedo', () => {
    let festas = 0, cenas = 0, mesa = 0; const vistas = new Set<string>(), motivos = new Set<string>();
    for (let s = 1; s <= 20; s++) {
      let v = base(22 + (s % 5) * 8, s);
      for (let k = 0; k < 10 && !v.morte; k++) {
        const r = rngDe(v.id, 'teste', v.t); v = livre(v); v.financas.conta = Math.max(v.financas.conta, 60_000);
        const ms = motivosDaFesta70(v);
        if (ms.length) {
          const m = r.pick(ms), lugar = r.pick(['casa', 'praca', 'restaurante', 'salao', 'sitio']), ids = convidaveis70(v, m.tipo).map(p => p.id).filter(() => r.chance(0.8)).slice(0, 10);
          const op = { acao: 'fazer', motivo: m.chave, lugar, extras: r.chance(0.5) ? ['banda', 'foto'] : ['bolo'], mesas: distribuir70(ids) };
          if (pode(v, op)) {
            v = livre(executar(v, A(op)).vida); festas++; motivos.add(m.tipo);
            for (const c of cenasDaFesta70(v)) { cenas++; vistas.add(c.id); if (CENAS70.find(x => x.id === c.id)!.mesa) mesa++; const os = c.opcoes.filter(o => pode(v, { acao: 'cena', id: c.id, opcao: o.id })); if (os.length && r.chance(0.85)) v = livre(executar(v, A({ acao: 'cena', id: c.id, opcao: r.pick(os).id })).vida); }
          }
        }
        v = responderTudo(avancarAno(v).vida);
      }
      const p = v.festa70?.passadas ?? []; expect(new Set(p.map(x => x.t)).size).toBe(p.length);
    }
    expect({ festas, porFesta: Math.round(cenas / festas * 10) / 10, mesa, vistas: vistas.size, motivos: [...motivos] }).toMatchObject({ festas: expect.any(Number) });
    process.stdout.write(`FESTA ${JSON.stringify({ festas, cenas, mesa, vistas: vistas.size, motivos: [...motivos] })}\n`);
    expect(cenas / festas).toBeGreaterThan(1.5); expect(vistas.size).toBeGreaterThanOrEqual(14); expect(festas).toBeGreaterThan(120);
  });
});
