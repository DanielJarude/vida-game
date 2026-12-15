/** VIDA 55 · a escola de samba (itens 62 a 66): o ciclo se joga todo ano, a colocação depende do que se faz, o dinheiro existe e os cargos ficam. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { executar } from '../acoes';
import { carnaval53De, cargosPossiveis53, fantasia55, saidasDaEtapa53 } from '../v53/carnaval/carnaval53';
import { anoDe } from '../tempo';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); });
const op = (v: Vida, o: Record<string, unknown>): Vida => executar(v, { tipo: 'personalizar', op: { o: 'carnaval53', ...o } } as never).vida;
const naEscola = (s: number, genero: 'feminino' | 'masculino' = 'feminino') => { const v = adulto(25, { semente: s, genero, municipioId: 'rio-de-janeiro-rj' }); v.carnaval53 = undefined; v.financas.conta = 50000; return op(v, { acao: 'entrar' }); };
/** O ano inteiro com a saída mais forte de cada etapa (sem gastar). */
const dedicado = (v: Vida): Vida => { for (let k = 0; k < 5; k++) { const ss = saidasDaEtapa53(v, carnaval53De(v)!).filter(s => !s.custo && s.chance === undefined); v = op(v, { acao: 'etapa', saida: ss.sort((a, b) => (b.forca ?? 0) - (a.forca ?? 0))[0].id }); } return v; };

describe('VIDA 55 · a escola de samba', () => {
  it('entra-se pela quadra, sem esperar o convite', () => {
    const v = naEscola(1);
    expect(v.carnaval53?.cargo).toBe('componente');
    expect(v.biografia.some(e => /entrou para a ala/.test(e.texto))).toBe(true);
  });
  it('o ciclo recomeça no enredo todo ano, e o ano que passou sem jogar se resolve com a data dele', () => {
    let v = naEscola(2);
    for (let k = 0; k < 6 && !v.morte; k++) {
      carnaval53De(v);
      const a = anoDe(v.t);
      v = viver(v, 1);
      if (!carnaval53De(v)) return;
      expect(carnaval53De(v)!.ciclo!.etapa).toBe(0);
      expect(v.carnaval53!.historico[v.carnaval53!.historico.length - 1].ano).toBe(a);
    }
    expect(new Set(v.carnaval53!.historico.map(h => h.ano)).size).toBe(v.carnaval53!.historico.length);
  });
  it('quem se dedica fica bem mais alto do que quem deixa passar', () => {
    const media = (f: (v: Vida) => Vida) => { const xs: number[] = []; for (let s = 1; s <= 6; s++) { let v = naEscola(s); v.carnaval53!.grupo = 2; for (let k = 0; k < 4 && !v.morte && carnaval53De(v); k++) { v = viver(f(v), 1); } xs.push(...v.carnaval53!.historico.slice(0, 2).map(h => h.colocacao)); } return xs.reduce((a, b) => a + b, 0) / xs.length; };
    expect(media(dedicado)).toBeLessThan(media(v => v) - 2);
  });
  it('nove notas por apuração; a fantasia da ala é debitada', () => {
    let v = naEscola(3);
    const custa = fantasia55(v, carnaval53De(v)!), antes = v.financas.conta;
    v = dedicado(v);
    expect(v.carnaval53!.historico[0].notas).toHaveLength(9);
    expect(antes - v.financas.conta).toBe(custa);
  });
  it('o cargo antigo fica no currículo; porta-bandeira para ela, mestre-sala para ele', () => {
    const v = naEscola(4), h = naEscola(4, 'masculino');
    const ids = (x: Vida) => cargosPossiveis53(x, x.carnaval53!).map(k => k.id);
    expect(ids(v)).toContain('porta_bandeira'); expect(ids(v)).not.toContain('mestre_sala');
    expect(ids(h)).toContain('mestre_sala'); expect(ids(h)).not.toContain('porta_bandeira');
    v.caminhos.frentes.musica = { ...(v.caminhos.frentes.musica ?? {}), habilidade: 90, meses: 100, auge: 90, tUltimo: v.t, tInicio: v.t - 100 } as never;
    const cargo = (x: Vida): string => x.carnaval53!.cargo;
    let w = v;
    for (let k = 0; k < 6 && cargo(w) !== 'ritmista'; k++) { w = op(w, { acao: 'cargo', cargo: 'ritmista' }); if (cargo(w) !== 'ritmista') { w.carnaval53!.tentativas = {}; w.t += 1; } }
    expect(w.carnaval53!.cargo).toBe('ritmista');
    expect(w.carnaval53!.cargos!.map(c => c.cargo)).toEqual(['componente']);
  });
});
