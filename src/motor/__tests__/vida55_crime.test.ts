/** VIDA 55 · o crime: o bicho com tela e disputa de ponto, o X9, o trabalho grande que volta, o que se levanta por golpe. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova } from './ajuda';
import { criarPessoa, vincular } from '../pessoas';
import { rngDe } from '../rng';
import { CARREIRAS40 } from '../v40/crime/dados40';
import { anoDoCrime40, disponibilidadeCrime40, fazerCrime40, montagem55 } from '../v40/crime/crime40';
import { acoesDoBicho53, anoDoBicho53, bicho53De, dispBicho53, fazerBicho53 } from '../v53/bicho/bicho53';
import { detalheDoTrabalho55 } from '../v55/crime/crime55';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); });
const adulto = (): Vida => { const v = nova({ semente: 55, municipioId: 'rio-de-janeiro-rj' }); v.t += 12 * 40; v.financas.conta = 5_000_000; return v; };
const com = (v: Vida, id: 'estelionatario' | 'bicheiro', degrau: number) => { v.crime40 = { carreiras: { [id]: { id, degrau, rep: 80, trabalhos: 20, desde: v.t - 240 } }, calor: 10, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [] }; };
const parceiro = (v: Vida, lealdade: number, k: number) => {
  const p = criarPessoa(v, rngDe('p55', k), { idade: 35, municipioId: v.moradia.municipioId, ocupacao: 'x' });
  vincular(v, p, { origem: 'apresentado', proximidade: 30, estagio: 'conhecido' });
  (v.crime40!.parceiros ??= {})[p.id] = { id: p.id, oficio: 'parceiro', competencia: 50, lealdade, desde: v.t - 60, trabalhos: 4, estado: 'ativo' };
  v.crime40!.equipe.push(p.id);
  return p.id;
};

describe('VIDA 55 · o crime por dentro', () => {
  it('no topo, um trabalho grande se monta todo ano, e o mesmo fica mais arriscado', () => {
    const v = adulto(); com(v, 'estelionatario', 3);
    const m = montagem55(v)!;
    const op = { o: 'crime40', acao: 'montar', carreira: m.carreira, nome: m.nomes[0] } as const;
    expect(disponibilidadeCrime40(v, op).grau).toBe('permitido');
    fazerCrime40(v, op);
    const a = v.crime40!.propostas.find(p => p.id.startsWith('montado-'))!;
    expect(a.grande).toBe(true);
    expect(disponibilidadeCrime40(v, op).grau).not.toBe('permitido');
    v.crime40!.ficha.push({ t: v.t, texto: `${a.nome}: deu certo.` });
    v.t += 12; v.crime40!.propostas = [];
    fazerCrime40(v, op);
    expect(v.crime40!.propostas.find(p => p.id.startsWith('montado-'))!.risco).toBeGreaterThan(a.risco);
  });
  it('fora do topo, não se monta', () => { const v = adulto(); com(v, 'estelionatario', 2); expect(montagem55(v)).toBeUndefined(); });
  it('o X9 aparece para quem tem equipe descontente, deixa sinais e se descobre', () => {
    let apareceu = 0;
    for (let s = 0; s < 12; s++) {
      const v = adulto(); v.id = `x9-${s}`; com(v, 'estelionatario', 2);
      const ruim = parceiro(v, 25, s), bom = parceiro(v, 90, s + 100);
      for (let a = 0; a < 4 && !v.crime40!.vazamento55; a++) { v.t += 12; v.crime40!.parceiros![ruim].lealdade = 25; v.crime40!.calor = 40; anoDoCrime40(v); if (v.crime40!.parceiros![ruim].estado !== 'ativo') break; }
      if (!v.crime40!.vazamento55) continue;
      apareceu++;
      if (v.crime40!.parceiros![bom].estado === 'ativo') { fazerCrime40(v, { o: 'crime40', acao: 'x9', parceiro: bom }); expect(v.crime40!.parceiros![bom].lealdade).toBeLessThan(80); expect(v.crime40!.vazamento55).toBeDefined(); }
      v.t += 12;
      expect(disponibilidadeCrime40(v, { o: 'crime40', acao: 'x9', parceiro: ruim }).grau).toBe('permitido');
      fazerCrime40(v, { o: 'crime40', acao: 'x9', parceiro: ruim });
      expect(v.crime40!.vazamento55).toBeUndefined();
      expect(v.crime40!.parceiros![ruim].estado).toBe('traiu');
    }
    expect(apareceu).toBeGreaterThanOrEqual(3);
  });
  it('cada golpe e cada serviço do bicho tem o que se soube antes', () => {
    for (const id of ['estelionatario', 'bicheiro'] as const) for (const t of CARREIRAS40.find(c => c.id === id)!.trabalhos.flat()) expect(detalheDoTrabalho55(id, t.nome, xs => xs[0]), t.nome).toBeTruthy();
  });
  it('o rival quer um ponto: dá para dividir, segurar ou entregar; sem resposta, perde-se o ponto', () => {
    const v = adulto(); com(v, 'bicheiro', 2);
    for (let i = 0; i < 4; i++) fazerBicho53(v, { o: 'bicho53', acao: 'abrir' });
    const b = bicho53De(v)!;
    for (let a = 0; a < 40 && !b.disputa55; a++) { v.t += 12; if (b.bancas.length < 4) fazerBicho53(v, { o: 'bicho53', acao: 'abrir' }); anoDoBicho53(v, rngDe('bicho-teste', a)); }
    expect(b.disputa55).toBeDefined();
    const ops = acoesDoBicho53(v).filter(x => x.op.acao === 'ponto');
    expect(ops).toHaveLength(3);
    for (const o of ops) expect(dispBicho53(v, o.op).grau).toBe('permitido');
    const antes = b.bancas.length;
    fazerBicho53(v, { o: 'bicho53', acao: 'ponto', escolha: 'ceder' });
    expect(b.bancas.length).toBe(antes - 1);
    expect(b.disputa55).toBeUndefined();
  });
});
