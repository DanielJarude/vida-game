/** VIDA 71 · clube, time e organização fora do Brasil: na tela e na conta, a moeda da vida, convertida uma vez só. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar71';
import { disponibilidade, executar, type Acao } from '../acoes';
import { converterEntrePaises, definirPaisCorrente, doClubeParaVida, daVidaParaClube, formatarDinheiro } from '../mundo/moeda';
import { paisDaVida } from '../mundo/vida';
import { balanco, clubesDoPatrimonio57 } from '../sistemas/dinheiro';
import { carregarMundo } from '../mundo/carregar';
import { avaliarClube, clubesAVenda, custoDeFundar32 } from '../v20/clubes/clubes20';
import { orgsAVenda31 } from '../v31/esports/org31';
import type { Vida } from '../tipos';
import { base } from './vidas71desastre';

const LUGARES = [['jp:toquio', 'JP', 'JP¥'], ['pt:lisboa', 'PT', '€']] as const;
const vida = (municipioId: string): Vida => { const v = base(35, { municipioId }); v.caminhos.esporte = undefined; v.caminhos.tecnico = undefined; v.t = 2025 * 12 + 3; v.eu.tNasc = v.t - 35 * 12; v.financas.conta = 5e9; definirPaisCorrente(paisDaVida(v)); return v; };
const clube = (oque: object) => ({ tipo: 'clube20', oque } as unknown as Acao);
const org = (oque: object) => ({ tipo: 'org31', oque } as unknown as Acao);
const K = (v: Vida) => converterEntrePaises(1, 'BR', paisDaVida(v));

describe('a moeda do lugar', () => {
  for (const [cidade, pais, simbolo] of LUGARES) {
    it(`${pais}: comprar, pôr dinheiro e vender um clube mexe na conta pelo câmbio, uma vez`, async () => {
      await carregarMundo();
      let v = vida(cidade); const x = clubesAVenda(v, pais).sort((a, b) => b.preco - a.preco)[0], k = K(v), conta = v.financas.conta;
      expect(k).not.toBe(1); expect(disponibilidade(v, clube({ op: 'comprar', nome: x.nome, pais })).motivo ?? '').toBe('');
      v = executar(v, clube({ op: 'comprar', nome: x.nome, pais })).vida;
      expect(conta - v.financas.conta).toBe(Math.round(x.preco * k));
      const nota = v.biografia.map(b => b.texto).find(t => t.includes('Comprou') && t.includes(x.nome))!;
      expect(nota).toContain(simbolo); expect(nota).toContain(formatarDinheiro(Math.round(x.preco * k), pais)); expect(nota).not.toMatch(/R\$/);
      const c = v.clube20!, vale = Math.max(0, c.valor + c.caixa - c.divida);
      expect(clubesDoPatrimonio57(v)[0].valor).toBe(Math.round(vale * k)); expect(balanco(v).empresas).toBeGreaterThanOrEqual(Math.round(vale * k) - 1);
      const antes = v.financas.conta, caixa = c.caixa; v = executar(v, clube({ op: 'aportar', valor: 1e6 })).vida;
      expect(v.clube20!.caixa - caixa).toBe(1e6); expect(antes - v.financas.conta).toBe(Math.round(1e6 * k));
      const parte = Math.max(0, Math.round((v.clube20!.valor - v.clube20!.divida) / 1e5) * 1e5), a2 = v.financas.conta;
      v = executar(v, clube({ op: 'vender_clube' })).vida; expect(v.financas.conta - a2).toBe(Math.round(parte * k));
    });
    it(`${pais}: quem tem só o preço de tabela na conta não compra se o câmbio pede mais, e compra com o certo`, async () => {
      await carregarMundo();
      const v = vida(cidade), x = clubesAVenda(v, pais)[0], certo = Math.round(avaliarClube(v, x.nome, pais)!.preco * K(v));
      v.financas.conta = certo - 1; const nao = disponibilidade(v, clube({ op: 'comprar', nome: x.nome, pais })); expect(nao.grau).toBe('requisito'); expect(nao.motivo).toContain(simbolo);
      v.financas.conta = certo; expect(disponibilidade(v, clube({ op: 'comprar', nome: x.nome, pais })).grau).toBe('permitido');
    });
    it(`${pais}: o time de quadra e a organização de e-sports seguem a mesma conta`, async () => {
      await carregarMundo();
      let v = vida(cidade); const k = K(v); let conta = v.financas.conta;
      v = executar(v, { tipo: 'equipe32', oque: { op: 'fundar', modalidade: 'basquete', nome: 'Farol do Porto', municipioId: cidade } } as unknown as Acao).vida;
      expect(v.equipes32).toHaveLength(1); expect(conta - v.financas.conta).toBeGreaterThan(0);
      conta = v.financas.conta; const e = v.equipes32![0], vale = Math.max(0, Math.round((e.valor + e.caixa - e.divida) / 1e4) * 1e4);
      v = executar(v, { tipo: 'equipe32', oque: { op: 'vender', id: e.id } } as unknown as Acao).vida; expect(v.financas.conta - conta).toBe(Math.round(vale * k));
      const o = orgsAVenda31(v).sort((a, b) => b.preco - a.preco)[0]; conta = v.financas.conta;
      const r = executar(v, org({ op: 'comprar', nome: o.nome, jogo: o.jogo, regiao: o.regiao })); v = r.vida;
      expect(v.orgEsports31?.nome).toBe(o.nome); expect(conta - v.financas.conta).toBe(Math.round(o.preco * k));
      const t = v.biografia.map(b => b.texto).find(b => b.includes('Comprou') && b.includes(o.nome))!; expect(t).toContain(simbolo); expect(t).not.toMatch(/R\$/);
    });
  }
  it('no Brasil nada muda, e ir e voltar pelo câmbio devolve o mesmo valor', () => {
    const v = vida('sao-paulo-sp'); expect(K(v)).toBe(1); expect(doClubeParaVida(1e6, 'BR')).toBe(1e6); expect(daVidaParaClube(doClubeParaVida(1e6, 'JP'), 'JP')).toBeCloseTo(1e6, 3); expect(custoDeFundar32('BR')).toBeGreaterThan(0);
  });
});
