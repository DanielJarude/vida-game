/** VIDA 40 · item 3 — a torcida organizada: o grupo real por época, a progressão, a gente, o ano e a gestão. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { anoDaTorcida40, grupoDoClube40, opcoesDeTorcida40, type OpTorcida40 } from '../sistemas/torcida40';
import { TORCIDAS_REAIS40 } from '../dados40/torcidas40';
import type { Vida } from '../tipos';

const op = (o: { acao: OpTorcida40['acao']; clube?: string; prioridade?: string }): Acao => ({ tipo: 'personalizar', op: { o: 'torcida40', ...o } as OpTorcida40 });
const sp = (i = 25, semente = 3) => { const v = adulto(i, { semente, municipioId: 'sao-paulo-sp' }); v.financas.conta = 200000; return v; };
const fazer = (v: Vida, a: Acao) => executar(v, a).vida;

describe('VIDA 40 · torcida organizada', () => {
  it('o grupo real só existe a partir do ano de fundação; antes, a uniformizada; antes de 1940, nada', () => {
    expect(grupoDoClube40('Corinthians', 'BR', 1975)).toEqual({ nome: 'Gaviões da Fiel', generica: false });
    expect(grupoDoClube40('Corinthians', 'BR', 1960)?.generica).toBe(true);
    // VIDA 40.3: o Palmeiras tem a TUP (1970) antes da Mancha Verde (1983); antes de 1970, a uniformizada sem nome.
    expect(grupoDoClube40('Palmeiras', 'BR', 1965)?.generica).toBe(true);
    expect(grupoDoClube40('Palmeiras', 'BR', 1980)?.nome).toBe('Torcida Uniformizada do Palmeiras (TUP)');
    expect(grupoDoClube40('Corinthians', 'BR', 1930)).toBeUndefined();
    // Ano de fundação incerto: só a partir de 2000.
    expect(grupoDoClube40('Fluminense', 'BR', 1995)?.generica).toBe(true);
    expect(grupoDoClube40('Fluminense', 'BR', 2005)?.nome).toBe('Young Flu');
    for (const x of TORCIDAS_REAIS40) expect(x.desde).toBeGreaterThanOrEqual(1940);
  });

  it('em São Paulo, as opções trazem os clubes da cidade com os grupos de hoje', () => {
    const v = sp();
    const ops = opcoesDeTorcida40(v);
    const corinthians = ops.find(o => o.clube === 'Corinthians');
    expect(corinthians).toBeTruthy();
    if (Math.floor(v.t / 12) >= 1969) expect(corinthians!.nome).toBe('Gaviões da Fiel');
  });

  it('criança não entra; adolescente de 14 entra', () => {
    expect(disponibilidade(sp(10), op({ acao: 'entrar', clube: 'Corinthians' })).grau).toBe('impossivel');
    expect(disponibilidade(sp(14), op({ acao: 'entrar', clube: 'Corinthians' })).grau).toBe('permitido');
  });

  it('entrar cria a torcida com um amigo de verdade; jogos e caravanas sobem a reputação e o cargo vem com o ano', () => {
    let v = sp();
    v = fazer(v, op({ acao: 'entrar', clube: 'Corinthians' }));
    const t = v.torcida40!;
    expect(t.clube).toBe('Corinthians');
    expect(t.amigos.length).toBe(1);
    expect(v.vinculos[t.amigos[0]]).toBeTruthy();
    for (let k = 0; k < 4; k++) v = fazer(v, op({ acao: 'caravana' }));
    v = fazer(v, op({ acao: 'sede' }));
    expect(v.torcida40!.reputacao).toBeGreaterThan(15);
    v.t += 12;
    anoDaTorcida40(v);
    expect(v.torcida40!.cargo).toBeGreaterThanOrEqual(1);
  });

  it('a presidência: candidatura só da vice; o presidente escolhe uma prioridade por ano e o ano mexe no caixa e nos sócios', () => {
    let v = sp(35, 11);
    v = fazer(v, op({ acao: 'entrar', clube: 'Corinthians' }));
    const t = v.torcida40!;
    expect(disponibilidade(v, op({ acao: 'candidatar' })).grau).toBe('requisito');
    Object.assign(t, { cargo: 5, reputacao: 85, gestao: { caixa: 100000, socios: 1000, humor: 55, diretoria: 0, desde: v.t } });
    v = fazer(v, op({ acao: 'gerir', prioridade: 'festa' }));
    expect(disponibilidade(v, op({ acao: 'gerir', prioridade: 'caixa' })).grau).toBe('incompativel');
    const caixa0 = v.torcida40!.gestao!.caixa;
    anoDaTorcida40(v);
    const g = v.torcida40!.gestao;
    if (g) { expect(g.caixa).not.toBe(caixa0); expect(g.prioridade).toBeUndefined(); }
  });

  it('save antigo: quem já era da torcida (VIDA 38) escolhe o time e entra com algum nome', () => {
    let v = sp();
    v.fatos['torcida:ativa'] = v.t - 24;
    v = fazer(v, op({ acao: 'entrar', clube: 'Palmeiras' }));
    expect(v.torcida40!.reputacao).toBeGreaterThan(4);
    expect(v.fatos['torcida:ativa']).toBeUndefined();
  });
});

describe('VIDA 40 · torcidas de outros países', () => {
  it('Itália, Espanha, Alemanha e Uruguai têm grupos reais na época certa; o que se dissolveu some', () => {
    expect(grupoDoClube40('Milan', 'IT', 1970)?.nome).toBe('Fossa dei Leoni');
    expect(grupoDoClube40('Real Madrid', 'ES', 1985)?.nome).toBe('Ultras Sur');
    expect(grupoDoClube40('Bayern de Munique', 'DE', 1995)?.generica).toBe(true);
    expect(grupoDoClube40('Bayern de Munique', 'DE', 2005)?.nome).toBe('Schickeria');
    expect(grupoDoClube40('Peñarol', 'UY', 1975)?.nome).toBe('La Barra Ámsterdam');
    expect(grupoDoClube40('Lazio', 'IT', 2000)?.nome).toBe('Irriducibili');
    expect(grupoDoClube40('Lazio', 'IT', 2021)?.generica).toBe(true);
    expect(grupoDoClube40('Lazio', 'IT', 2021)?.nome).toMatch(/ultras/);
  });
});
