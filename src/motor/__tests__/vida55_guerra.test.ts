/** VIDA 55 · a guerra que se joga (a FEB e o racionamento), a conta da aposentadoria, a criação que não quebra a tela. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova } from './ajuda';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { idade } from '../nucleo';
import { faltaParaAposentar55 } from '../sistemas/trabalho';
import { trajetorias55 } from '../v55/legado/legado55';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); });
const viver = (v0: Vida, ate: number, escolha: (id: string) => string | undefined, vistos: string[]): Vida => {
  let v = v0;
  for (let k = 0; k < 400 && !v.morte && (idade(v) < ate || v.momento); k++) {
    if (v.momento) {
      const s = v.momento.situacaoId; vistos.push(s);
      const ops = v.momento.opcoes.filter(o => !o.bloqueio);
      const id = escolha(s);
      v = executar(v, { tipo: 'decidir', opcaoId: ops.find(o => o.id === id)?.id ?? ops[0].id }).vida;
      continue;
    }
    if (v.desfecho13) delete v.desfecho13;
    v = avancarAno(v).vida;
  }
  return v;
};

describe('VIDA 55 · a guerra', () => {
  it('quem nasce no Brasil em 1920 decide o racionamento e a FEB; quem vai, tem a frente, a volta e o registro no legado', () => {
    let foram = 0, racionamento = 0, voltaram = 0;
    for (let s = 1; s <= 6; s++) {
      const vistos: string[] = [];
      const v = nova({ semente: s, municipioId: 'sao-paulo-sp', ano: 1921, era: true, genero: 'masculino' });
      const f = viver(v, 27, id => ({ g55_chamado: 'ir', g55_italia: 'buscar', g55_volta: 'lutar', g55_racionamento: 'dividir' } as Record<string, string>)[id], vistos);
      if (vistos.includes('g55_racionamento')) racionamento++;
      if (f.feb55) { foram++; expect(vistos).toContain('g55_chamado'); if (f.feb55.frente !== undefined) expect(trajetorias55(f).some(t => t.id === 'feb')).toBe(true); if (f.feb55.volta !== undefined) voltaram++; }
    }
    expect(racionamento).toBeGreaterThanOrEqual(4);
    expect(foram).toBeGreaterThanOrEqual(2);
    expect(voltaram).toBeGreaterThanOrEqual(1);
  });
  it('fora do Brasil e fora da época, a FEB não chama', () => {
    const vistos: string[] = [];
    viver(nova({ semente: 3, municipioId: 'sao-paulo-sp', ano: 1970, era: true }), 24, () => undefined, vistos);
    expect(vistos.filter(x => x.startsWith('g55_'))).toEqual([]);
  });
  it('a aposentadoria diz as duas contas e a idade em que elas se encontram', () => {
    const v = nova({ semente: 5, municipioId: 'recife-pe' });
    v.t += 12 * 40; v.trabalho.atual = undefined; v.trabalho.contribuicao = 24;
    expect(faltaParaAposentar55(v)).toMatch(/para a idade mínima .* de contribuição .* aos \d+\./);
  });
});
