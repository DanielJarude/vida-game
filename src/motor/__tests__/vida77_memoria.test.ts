/** VIDA 77 · o jogo lembra o que você já fez: quem ganhou a casa não pede a entrada de outra, e o pedido que volta sabe do anterior. */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Vida } from '../tipos';
import { criarRng } from '../rng';
import { executar } from '../acoes';
import { conteudoPorId } from '../conteudo/motor';
import * as M from '../conteudo/motor';
import { casasPara711 } from '../v71/presentes711';
import { casoDaFamilia57, fazerFamilia57, viradaDaFamilia57 } from '../v57/familia/familia57';
import { cabePedido77, feitos77, PEDIDOS_77, recordacao77, temCasa77 } from '../v77/memoria77';
import { adulto, comFilho } from './cenarios';

/** Não são pedidos de alguém a quem você já ajudou: a sua mensalidade, o seu curso, o golpe por telefone, o submundo, o namoro que vai morar junto. */
const OUTRA_COISA = ['fac10_aperto', 'des10_requalificar', 'din123_golpe_telefone', 'sub125_pedido', 'rom_morar_junto'];
function familia(): { v: Vida; f: ReturnType<typeof comFilho> } {
  const v = adulto(58, { semente: 77 }); v.financas.conta = 9e6; v.momento = null; delete v.fila;
  const f = comFilho(v, 30, { casa: false, genero: 'feminino' });
  f.p.renda = 4000; f.p.ocupacao = 'professora'; delete f.p.parceiroId; f.vin.proximidade = 80;
  return { v, f };
}
const tentar = (v: Vida, id: string, s = 1) => M.preparar(conteudoPorId(id)!, v, criarRng(s));

describe('77 · a memória do que você fez', () => {
  it('sem casa, a filha pode pedir; com a casa que você deu, nunca mais', () => {
    const { v, f } = familia();
    expect(tentar(v, 'adu1241_filho_entrada')).not.toBeNull();
    const o = casasPara711(v, f.p)[0];
    const x = executar(v, { tipo: 'personalizar', op: { o: 'presente711', fazer: 'dar', para: f.p.id, oque: { tipo: 'imovel', oferta: o.id } } } as never).vida;
    expect(temCasa77(x, x.pessoas[f.p.id])).toBe(true);
    for (const anos of [0, 5, 20]) { x.t += anos * 12; expect(tentar(x, 'adu1241_filho_entrada')).toBeNull(); }
    x.t -= 240;
    for (let k = 0; k < 40; k++) {
      x.t += 12; delete x.familia57; viradaDaFamilia57(x);
      const c = casoDaFamilia57(x);
      if (c) { expect(c.texto).not.toMatch(/entrada numa casa|aluguel não fecha/); expect(c.tipo).not.toBe('voltar'); }
      if (x.pessoas[f.p.id].vivo && k === 10) break;
    }
  });

  it('quem ajudou com a entrada não recebe o mesmo pedido, e o dinheiro de outro ano é lembrado com a data', () => {
    const { v, f } = familia();
    M.abrirDecisao(v, conteudoPorId('adu1241_filho_entrada') as never, tentar(v, 'adu1241_filho_entrada')!);
    M.resolverDecisao(v, criarRng(1), 'dar');
    expect(feitos77(v, f.p.id)).toContainEqual({ o: 'casa', como: 'deu', t: v.t });
    v.t += 120;
    expect(tentar(v, 'adu1241_filho_entrada')).toBeNull();
    expect(recordacao77(v, f.p.id)).toMatch(new RegExp(`Em ${Math.floor((v.t - 120) / 12)}, você ajudou com a casa a ${f.p.nome}`));
  });

  it('o "não" também fica: o assunto descansa, e a casa que ela comprou sozinha conta', () => {
    const { v, f } = familia();
    M.abrirDecisao(v, conteudoPorId('adu1241_filho_entrada') as never, tentar(v, 'adu1241_filho_entrada')!);
    M.resolverDecisao(v, criarRng(1), 'negar');
    expect(temCasa77(v, f.p)).toBe(false);
    v.t += 30;
    expect(temCasa77(v, f.p)).toBe(true);
    expect(cabePedido77(v, 'din10_fiador', 'parente', f.p)).toBe(false);
  });

  it('o pedido de dinheiro do filho tem motivo de verdade, e a resposta fica guardada', () => {
    const { v, f } = familia(); const motivos = new Set<string>();
    for (let k = 0; k < 60; k++) {
      const x = structuredClone(v); x.id = `m${k}`; x.familia57 = { proximo: 0 }; viradaDaFamilia57(x);
      const c = casoDaFamilia57(x);
      if (c?.tipo !== 'dinheiro') continue;
      motivos.add(c.texto.replace(/ Pede .*/, ''));
      fazerFamilia57(x, { o: 'familia57', acao: 'caso', saida: 'sim' } as never);
      expect(feitos77(x, f.p.id).some(y => y.como === 'deu')).toBe(true);
    }
    expect(motivos.size).toBeGreaterThanOrEqual(3);
  });

  it('todo pedido de ajuda escrito no jogo passa pela memória', () => {
    const arqs = (d: string): string[] => readdirSync(d).flatMap(n => { const p = join(d, n); return n === '__tests__' ? [] : statSync(p).isDirectory() ? arqs(p) : p.endsWith('.ts') ? [p] : []; });
    const fora: string[] = [];
    for (const a of arqs(join(process.cwd(), 'src/motor/conteudo'))) {
      const s = readFileSync(a, 'utf8');
      for (const m of s.matchAll(/id: '([\w]+)',[^\n]*tipo: 'decisao'/g)) {
        const t = /\n\s*texto: (?:c|\(c\)) =>([^\n]*)/.exec(s.slice(m.index, m.index + 1600))?.[1] ?? '';
        if (/(pediu dinheiro|dinheiro emprestado|Faltam uns|recisa de \$\{moeda|seja fiador|voltar a morar|morar com você|pediu ajuda — com dinheiro)/.test(t) && !PEDIDOS_77[m[1]] && !OUTRA_COISA.includes(m[1])) fora.push(m[1]);
      }
    }
    expect(fora).toEqual([]);
    for (const [id, q] of Object.entries(PEDIDOS_77)) { const d = conteudoPorId(id) as { papeis?: object; opcoes: { id: string }[] }; expect(Object.keys(d.papeis ?? {})).toContain(q.papel); for (const o of Object.keys(q.opcoes)) expect(d.opcoes.map(x => x.id)).toContain(o); }
  });
});
