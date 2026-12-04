/** VIDA 40 · item 7 — a vida no campo: a lida, as provas, os compadres, a caça legal e as situações do ano. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { ofertasRurais } from '../v18/rural/acoes18';
import { todasAsPropriedades } from '../v18/rural/fazenda18';
import { anoDoCampo40, lidasPossiveis40, provasPossiveis40, vivenoCampo40, type OpCampo40 } from '../v40/campo40';
import type { Vida } from '../tipos';

const C = (op: OpCampo40): Acao => ({ tipo: 'personalizar', op });
function morador(): Vida {
  const v0 = structuredClone(adulto(30, { semente: 5, municipioId: 'campinas-sp' })); v0.financas.conta = 30_000_000;
  const o = ofertasRurais(v0).find(x => x.p.tipo === 'sitio')!;
  const v = executar(v0, { tipo: 'rural18', oque: { op: 'comprar', oferta: o.id } }).vida;
  const x = todasAsPropriedades(v).find(y => y.imovel)!;
  v.moradia = { ...v.moradia, tipo: 'propria', imovelId: x.imovel!.id };
  x.p.rebanhos.push({ especie: 'leite', cabecas: 6, genetica: 50, sanidade: 70 } as never, { especie: 'cavalos', cabecas: 2, genetica: 50, sanidade: 70 } as never);
  return v;
}

describe('VIDA 40 · vida no campo', () => {
  it('quem mora na cidade não vê a lida; quem mora no sítio vê o que a propriedade permite', () => {
    expect(vivenoCampo40(adulto(30, { semente: 5 }))).toBe(false);
    const v = morador();
    expect(vivenoCampo40(v)).toBe(true);
    const l = lidasPossiveis40(v);
    expect(l).toContain('ordenhar');
    expect(l).toContain('cavalgar');
    expect(l).toContain('caca'); // Brasil: o controle do javali com autorização
    expect(provasPossiveis40(v)).toContain('rodeio');
  });

  it('cada lida uma vez por ano; o mutirão traz um compadre de verdade; cavalgar melhora a montaria', () => {
    let v = morador();
    v = executar(v, C({ o: 'campo40', acao: 'lida', lida: 'cavalgar' })).vida;
    expect(v.campo40!.montaria).toBeGreaterThan(10);
    expect(disponibilidade(v, C({ o: 'campo40', acao: 'lida', lida: 'cavalgar' })).grau).toBe('incompativel');
    v = executar(v, C({ o: 'campo40', acao: 'lida', lida: 'mutirao' })).vida;
    expect(v.campo40!.compadres.length).toBe(1);
    expect(v.vinculos[v.campo40!.compadres[0]]).toBeTruthy();
  });

  it('as provas: até três por ano, a partir dos 16', () => {
    let v = morador();
    for (let k = 0; k < 3; k++) v = executar(v, C({ o: 'campo40', acao: 'competir', prova: 'laco' })).vida;
    expect(v.campo40!.provas).toBe(3);
    expect(disponibilidade(v, C({ o: 'campo40', acao: 'competir', prova: 'laco' })).grau).toBe('incompativel');
  });

  it('as situações do ano abrem e se resolvem pela escolha; a que fica sem resposta, o ano decide', () => {
    const v = morador();
    let abriu = 0;
    for (let k = 0; k < 8; k++) { v.t += 12; anoDoCampo40(v); abriu += v.campo40!.situacoes.length ? 1 : 0; }
    expect(abriu).toBeGreaterThan(0);
    const s = v.campo40!.situacoes[0];
    if (s) {
      const n = executar(v, C({ o: 'campo40', acao: 'responder', id: s.id, opcao: s.opcoes[0].id })).vida;
      expect(n.campo40!.situacoes.some(x => x.id === s.id)).toBe(false);
      expect(n.campo40!.historico.length).toBeGreaterThan(0);
    }
  });
});
