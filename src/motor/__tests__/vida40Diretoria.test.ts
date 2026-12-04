/** VIDA 40 · item 6 — a diretoria do clube e da organização de e-sports: contratar, pedir, executar, relatar. */
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { processarClube20 } from '../v20/clubes/clubes20';
import { orgsAVenda31, processarOrg31, funcoesDoJogo, type OqueOrg31 } from '../v31/esports/org31';
import { efeito40, type Diretor40 } from '../v40/diretoria40';
import type { Vida } from '../tipos';

const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const C = (oque: unknown) => ({ tipo: 'clube20', oque } as Acao);
const A = (oque: OqueOrg31): Acao => ({ tipo: 'org31', oque } as Acao);
function dono(): Vida {
  const v = adulto(40, { semente: 21 });
  v.financas.conta = 3e9;
  const x = tenta(v, C({ op: 'comprar', nome: 'Bahia', pais: 'BR' }));
  x.clube20!.caixa = 5e8;
  return x;
}

describe('VIDA 40 · diretoria do clube', () => {
  it('contratar um diretor cobra as luvas e o põe no cargo; demitir cobra a multa', () => {
    let v = dono();
    const caixa = v.clube20!.caixa;
    v = tenta(v, C({ op: 'diretoria', sub: { acao: 'contratar', cargo: 'financeiro', i: 0 } }));
    const d = v.clube20!.diretoria40!.diretores.financeiro!;
    expect(d.nome.length).toBeGreaterThan(3);
    expect(v.clube20!.caixa).toBeLessThan(caixa);
    const c1 = v.clube20!.caixa;
    v = tenta(v, C({ op: 'diretoria', sub: { acao: 'demitir', cargo: 'financeiro' } }));
    expect(v.clube20!.diretoria40!.diretores.financeiro).toBeUndefined();
    expect(v.clube20!.caixa).toBeLessThan(c1);
  });

  it('o pedido exige o diretor de futebol; com ele, o fim do ano traz jogadores do setor pedido e um relatório', () => {
    let v = dono();
    expect(disponibilidade(v, C({ op: 'diretoria', sub: { acao: 'mandato', alvo: 'ATA', perfil: 'titular', verba: 5e7 } })).grau).toBe('requisito');
    v = tenta(v, C({ op: 'diretoria', sub: { acao: 'contratar', cargo: 'futebol', i: 0 } }));
    v = tenta(v, C({ op: 'diretoria', sub: { acao: 'mandato', alvo: 'ATA', perfil: 'reserva', verba: 2e8 } }));
    expect(v.clube20!.diretoria40!.mandato?.alvo).toBe('ATA');
    const antes = new Set(v.clube20!.elenco.map(j => j.id));
    v.t += 12;
    processarClube20(v);
    const novos = v.clube20!.elenco.filter(j => !antes.has(j.id) && !j.daBase);
    const rel = v.clube20!.diretoria40!.relatorio!;
    expect(rel.linhas.some(l => /do futebol/.test(l))).toBe(true);
    // Se trouxe alguém pelo pedido, é do ataque (os completados por falta de gente vêm de qualquer setor).
    if (rel.linhas.some(l => /trouxe/.test(l))) expect(novos.some(j => j.pos === 'ATA')).toBe(true);
  });

  it('o efeito vai de −1 (erro de contratação) a +1 (de ponta); sem diretor, 0', () => {
    const d = (competencia: number) => ({ competencia } as Diretor40);
    expect(efeito40(undefined)).toBe(0);
    expect(efeito40(d(95))).toBe(1);
    expect(efeito40(d(30))).toBeLessThan(0);
  });
});

describe('VIDA 40 · diretoria da organização de e-sports', () => {
  it('contrata, faz o pedido ao desempenho e fecha o ano com relatório', () => {
    let v = adulto(35, { semente: 32 }); v.financas.conta = 5e8;
    const alvo = orgsAVenda31(v, { regiao: 'br' }).filter(x => x.divisao === 3)[0];
    v = tenta(v, A({ op: 'comprar', nome: alvo.nome, jogo: alvo.jogo, regiao: alvo.regiao }));
    v.orgEsports31!.caixa = 5e7;
    for (const cargo of ['desempenho', 'saude', 'comercial'] as const) v = tenta(v, A({ op: 'diretoria', sub: { acao: 'contratar', cargo, i: 0 } }));
    expect(Object.keys(v.orgEsports31!.diretoria40!.diretores).length).toBe(3);
    const f = funcoesDoJogo(alvo.jogo)[0];
    v = tenta(v, A({ op: 'diretoria', sub: { acao: 'mandato', alvo: f, perfil: 'titular', verba: 5e6 } }));
    v.t += 12;
    processarOrg31(v);
    const rel = v.orgEsports31!.diretoria40!.relatorio!;
    expect(rel.linhas.some(l => /desempenho/.test(l))).toBe(true);
  });
});
