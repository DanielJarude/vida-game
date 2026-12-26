/** VIDA 71 · as oito Vidas Desafio novas: a situação prometida, as conversas, o andamento lido da frente, as travas nas lojas e o fim. */
import { describe, expect, it } from 'vitest';
import { anoDe } from '../tempo';
import { carregarMotor } from '../../ui/motor';
import { DESAFIOS70, PECAS70 } from '../dados/desafios70';
import { montarDesafio70 } from '../v70/desafios70';
import { andamento70 } from '../sistemas/desafio70';
import { disponibilidade, executar, type Acao } from '../acoes';
import { avancarAno } from '../ano';
import { filhos, idade, moraCom } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { ofertasDeVeiculos } from '../sistemas/mercado';
import { ofertasDaLoja } from '../sistemas/lojas';
import { ESTABELECIMENTOS } from '../dados/lojas';
import { dispDesafio71, fazerDesafio71, passoDoDesafio71 } from '../v71/desafios71';
import { obra71 } from '../v71/restauro71';
import { chefDe71 } from '../v71/chef71';
import { lar71 } from '../v71/dados/jovemBase71';
import { Jogador71 } from './jogadorDesafios71';
import type { Vida } from '../tipos';

await carregarMotor(); // como na tela: os extras e os países mudam a vida que se monta
const NOVAS = DESAFIOS70.filter(d => d.nova);
const feitas = new Map<string, Vida>();
const vida = (id: string): Vida => { if (!feitas.has(id)) feitas.set(id, montarDesafio70(id)); return structuredClone(feitas.get(id)!); };
const faz = (v: Vida, op: object) => executar(v, { tipo: 'personalizar', op } as unknown as Acao).vida;

describe('VIDA 71 · as oito vidas desafio novas', () => {
  it('são oito, cada uma com peça própria', () => { expect(NOVAS).toHaveLength(8); expect(new Set(DESAFIOS70.map(d => d.peca)).size).toBe(DESAFIOS70.length); expect(PECAS70).toHaveLength(DESAFIOS70.length); });
  it('cada uma começa com o que a lista promete', () => {
    const a = vida('enderecos'); expect(lar71(a)).toBe('duas'); expect(a.moradia.tipo).toBe('pais');
    const j = vida('junho'); expect(j.intercambio71!.atual!.dest).toBe('belfast'); expect(j.intercambio71!.atual!.gente.slice(0, 3).map(id => j.pessoas[id].nome)).toEqual(['Moira', 'Declan', 'Aoife']);
    const g = vida('galpao'); expect(obra71(g)!.partes.motor!.fora).toBe(true); expect(g.financas.dividas).toHaveLength(1); expect(g.trabalho.atual!.ocupacaoId).toBe('mecanico');
    const e = vida('estrela'); expect(chefDe71(e)).toBeTruthy();
    const w = vida('agua'); expect(w.moradia.tipo).toBe('cedida'); expect(filhos(w)).toHaveLength(2); expect(moraCom(w)).toHaveLength(2); expect(w.financas.negativado).toBe(true);
    const p = vida('patente'); expect(p.inventor71!.proj).toBeTruthy(); expect(p.trabalho.atual).toBeFalsy(); expect(p.moradia.tipo).toBe('propria');
    const q = vida('verba'); expect(q.arqueologia71!.exp!.s).toBe('barra'); expect(q.arqueologia71!.gente.des.nome).toBe('Davi');
    const r = vida('parque'), m = r.financas.empresas![0]; expect(m.setor!.parque71!.itens.filter(i => i.lacrado)).toHaveLength(3); expect(r.desafio70!.alvo).toBe(m.id);
  });
  it('as conversas são só daquela vida, dizem o efeito e não mudam ao recarregar', () => {
    const textos = new Set<string>();
    for (const d of NOVAS) {
      const v = vida(d.id), p = passoDoDesafio71(v); if (!p) { expect(d.id).toBe('junho'); continue; }
      expect(textos.has(p.texto)).toBe(false); textos.add(p.texto); expect(p.ops.length).toBeGreaterThan(1);
      for (const o of p.ops) {
        expect(`${o.rotulo} ${o.efeito}`).not.toMatch(/undefined|NaN|—|\.\./); expect(o.efeito.length).toBeGreaterThan(8);
        if (o.nao) continue;
        const op = { o: 'desafio71', acao: 'responder', passo: p.id, op: o.id }, x = faz(v, op), y = faz(JSON.parse(JSON.stringify(v)) as Vida, op);
        expect(x.desafio70).toEqual(y.desafio70); expect(x.financas.conta).toBe(y.financas.conta); expect(x.desafio70!.passos![p.id].op).toBe(o.id);
        expect(passoDoDesafio71(x)?.id).not.toBe(p.id);
      }
    }
  });
  it('o que volta todo ano volta com outro texto, na pergunta e na resposta', () => {
    const v = vida('galpao'), e = v.desafio70!, b = v.financas.bens.find(x => x.id === e.alvo)! as never as { restauro71: object }, ditos = new Set<string>(); v.restauro71 = undefined; v.financas.conta = 90000;
    e.passos = { aluguel: { op: 'servico', t: v.t, texto: '' }, paralama: { op: 'onibus', t: v.t, texto: '' }, chamas: { op: 'guardar', t: v.t, texto: '' } };
    for (let k = 0; k < 4; k++) {
      v.t += 12; b.restauro71 = { lugar: 2, nota: 60, ano: anoDe(v.t) - 1 }; const p = passoDoDesafio71(v)!; expect(p.id).toBe(`volta:${anoDe(v.t)}`); ditos.add(p.texto);
      ditos.add(fazerDesafio71(v, { o: 'desafio71', acao: 'responder', passo: p.id, op: 'oficina' }));
    }
    expect(ditos.size).toBe(8);
  });
  it('largar tira o desafio, sem prêmio; acabado, não há mais conversa', () => {
    const v = vida('estrela'), x = faz(v, { o: 'desafio71', acao: 'largar' }); expect(x.desafio70).toBeUndefined(); expect(andamento70(x)).toBeFalsy(); expect(passoDoDesafio71(x)).toBeUndefined();
    expect(passoDoDesafio71({ ...v, ramo69: 'x' })).toBeUndefined(); // o "E se?" não vale
    v.desafio70!.perdido = v.t; expect(passoDoDesafio71(v)).toBeUndefined(); expect(podeTentar(dispDesafio71(v, { o: 'desafio71', acao: 'largar' }))).toBe(false);
  });
  it('a peça só se compra depois de cumprir, em cada loja', () => {
    const v = vida('estrela'); v.financas.conta = 1e7;
    const naLoja = (w: Vida, id: string) => ESTABELECIMENTOS.some(e => ofertasDaLoja(w, e.id).some(o => o.produto.id === id)) || (['concessionaria', 'motos'] as const).some(l => ofertasDeVeiculos(w, l as never).some(o => o.versaoId === id));
    for (const p of PECAS70.filter(x => x.id.startsWith('ex71'))) {
      expect(naLoja(v, p.id), p.id).toBe(false);
      if (p.tipo === 'instrumento' || p.tipo === 'casa') expect(podeTentar(disponibilidade(v, { tipo: 'comprar_coisa', coisaId: p.id } as never)), p.id).toBe(false);
      expect(naLoja({ ...v, exclusivos70: [p.id] }, p.id), p.id).toBe(true);
    }
  });
  it('a casa do mutirão fica pronta e cumpre, com os dois junto; do banco, ainda não', () => {
    let v = vida('agua'); v.financas.conta = 90000; v.desafio70!.passos = { cunhada: { op: 'cozinha', t: v.t, texto: '' }, terreno: { op: 'mutirao', t: v.t, texto: '' }, laje: { op: 'pagar', t: v.t, texto: '' } }; v.desafio70!.obra = v.t + 6;
    v = avancarAno(v).vida; expect(v.moradia.tipo).toBe('propria'); expect(andamento70(v)!.feito).toBe(true);
    v.financas.dividas.push({ id: 'x', tipo: 'financiamento_imovel', saldo: 9000, jurosMes: 0.01, parcela: 100, descricao: 'x', bemId: v.moradia.imovelId }); expect(andamento70(v)!.feito).toBe(false); expect(andamento70(v)!.onde).toMatch(/banco/);
  });
  for (const d of NOVAS) it(`${d.titulo}: dá para cumprir jogando, e o prêmio vem uma vez`, () => {
    let ok: Vida | undefined; for (let k = 0; k < 14 && !ok; k++) { const j = new Jogador71(vida(d.id), 0.85, k).ateOFim(12); if (j.v.desafio70?.cumprido) ok = j.v; }
    expect(ok, d.id).toBeTruthy(); expect(andamento70(ok!)!.feito).toBe(true); expect(ok!.biografia.filter(b => b.chave === 'desafio70')).toHaveLength(1); expect(idade(ok!)).toBeGreaterThanOrEqual(d.idade);
  });
});
