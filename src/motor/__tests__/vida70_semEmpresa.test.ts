import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { ACONTECIMENTOS_129_ECONOMIA as ACONTECIMENTOS } from '../conteudo/acontecimentos129economia';
import { adulto } from './cenarios';
import { criarRng } from '../rng';

/** VIDA 70: o processo do ex-sócio e o empréstimo garantido por participações só caem em quem tem empresa. */
describe('VIDA 70 · situações de dono de empresa', () => {
  const rico = (empresa: boolean) => {
    const v = structuredClone(adulto(45, { semente: 7071 }));
    v.financas.conta = 0; v.financas.dividas = [];
    v.financas.bens = [{ id: 'casa', tipo: 'imovel', modeloId: 'mansao', nome: 'casa', valor: 4_000_000, tCompra: v.t - 60, municipioId: v.moradia.municipioId, estado: 80, dono: 'eu' } as never];
    v.financas.empresas = empresa ? [{ id: 'e1', nome: 'Oficina Lima', ramo: 'oficina', papel: 'dono', parte: 1, valor: 300_000, fase: 'aberta', caixa: 20_000, tInicio: v.t - 60, historico: [], anosNoVermelho: 0 } as never] : [];
    return v;
  };
  const pode = (id: string, empresa: boolean) => { const a = ACONTECIMENTOS.find(x => x.id === id)!; const v = rico(empresa); return !!a.quando?.({ v, r: criarRng(1) } as never); };
  it('sem empresa, não caem', () => { for (const id of ['eco129_mil_processo', 'eco129_bi_vencimento']) expect(pode(id, false), id).toBe(false); });
  it('com empresa, o processo cai', () => { expect(pode('eco129_mil_processo', true)).toBe(true); });
});
