/** VIDA 77 — o validador de cronologia e de pessoas: vidas longas em quatro países, conferidas ano a ano. */
import { describe, expect, it } from 'vitest';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { criarVida } from '../criacao';
import { cidadesDoPais } from '../dados/lugares';
import { entrarNaVida } from '../mundo/vida';
import { idade } from '../nucleo';
import { PERGUNTAS_CNH } from '../sistemas/autoescola';
import { variar55 } from '../v55/texto/variar55';
import { textoDoLugar77 } from '../eras/base/anacronismos';
import type { Vida } from '../tipos';

const nascer = (p: string, s: number) => { const cs = cidadesDoPais(p); const v = criarVida({ nome: 'Teste', sobrenome: 'Prova', genero: s % 2 ? 'feminino' : 'masculino', municipioId: cs[s % cs.length].id, semente: s * 977 }); entrarNaVida(v); return v; };
const SO_BR = /\b(ENEM|SUS|CLT|FGTS|Sisu|Prouni|pastel|brigadeiro|Detran|na federal|R\$)/;

function conferir(v: Vida, lidas: number, pais: string): string[] {
  const e: string[] = [], vivos = Object.values(v.pessoas).filter(x => x.vivo && !x.especie), nomes = new Map<string, string>();
  for (const x of vivos) {
    const a = (v.t - x.tNasc) / 12;
    if (a > 115 || a < -1) e.push(`idade impossível: ${x.nome} ${Math.round(a)}`);
    if (x.tMorte !== undefined) e.push(`vivo com data de morte: ${x.nome}`);
    for (const g of x.genitores ?? []) { const y = v.pessoas[g]; if (y && (x.tNasc - y.tNasc) / 12 < 13) e.push(`${y.nome} era criança quando ${x.nome} nasceu`); if (y?.tMorte !== undefined && x.tNasc - y.tMorte > 10) e.push(`${x.nome} nasceu depois da morte de ${y.nome}`); }
    if (!v.vinculos[x.id]) continue;
    const n = `${x.nome} ${x.sobrenome}`;
    if (nomes.has(n)) e.push(`duas pessoas com o mesmo nome no círculo: ${n}`);
    nomes.set(n, x.id);
  }
  for (const x of Object.values(v.pessoas)) if (!x.vivo && x.parceiroId && v.pessoas[x.parceiroId]?.vivo && v.pessoas[x.parceiroId].parceiroId === x.id) e.push(`${x.nome} morreu e continua par de alguém`);
  for (const b of v.biografia.slice(lidas)) {
    if (/undefined|NaN|\[object|\{\w+\}/.test(b.texto)) e.push(`texto cru: ${b.texto}`);
    if (/[a-zà-ú][.!?][A-ZÀ-Ú][a-zà-ú]/.test(b.texto)) e.push(`texto colado: ${b.texto}`);
    if (pais !== 'BR' && SO_BR.test(b.texto)) e.push(`só existe no Brasil: ${b.texto}`);
  }
  return e;
}

describe('a cronologia fecha, ano a ano', () => {
  for (const [p, s] of [['NG', 2], ['ID', 5], ['CZ', 8], ['BR', 3]] as const) {
    it(`${p}: ninguém duplicado, morto em par ou com idade impossível`, () => {
      let v = nascer(p, s), lidas = 0;
      const erros = new Set<string>();
      for (let k = 0; k < 75 && !v.morte; k++) {
        for (let j = 0; j < 12 && v.momento; j++) { const o = v.momento.opcoes.filter(x => !x.bloqueio), n = executar(v, { tipo: 'decidir', opcaoId: o[(k + j) % o.length].id }).vida; if (n === v) break; v = n; }
        if (v.morte) break;
        v = avancarAno(v).vida;
        conferir(v, lidas, p).forEach(x => erros.add(`${idade(v)} anos · ${x}`));
        lidas = v.biografia.length;
      }
      expect([...erros]).toEqual([]);
    }, 200000);
  }
});

describe('o que já foi dito não volta igual', () => {
  it('a prova da carteira só repete uma pergunta depois de passar por todas', () => {
    expect(PERGUNTAS_CNH.length).toBeGreaterThanOrEqual(27);
    expect(new Set(PERGUNTAS_CNH.map(x => x.id)).size).toBe(PERGUNTAS_CNH.length);
    for (const c of [0, 1, 2]) expect(PERGUNTAS_CNH.filter(x => x.certa === c).length).toBeGreaterThanOrEqual(8);
  });
  it('a mesma notícia sai com outras palavras', () => {
    const v = nascer('BR', 3), f = () => variar55(v, 'A escola do bairro chamou você para contar aos alunos como é ser gerente de loja.');
    const ditas = [f(), f(), f(), f(), f()];
    expect(new Set(ditas).size).toBe(5);
    for (const x of ditas) expect(x).not.toMatch(/\$\d/);
  });
  it('fora do Brasil, a faculdade não é "a federal"', () => {
    expect(textoDoLugar77(nascer('GB', 5), 'Inaaya não passou na federal.')).toBe('Inaaya não passou na universidade pública.');
    expect(textoDoLugar77(nascer('BR', 5), 'Inaaya não passou na federal.')).toBe('Inaaya não passou na federal.');
  });
});
