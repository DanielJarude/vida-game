/**
 * VIDA 60 · a briga de torcida contada (como começou, quantos eram, quem saiu por cima e por quê) e a diretoria que arma
 * (a escolta, o recado, o confronto marcado, a emboscada), com a Justiça pesando mais em quem planeja.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import type { Vida } from '../tipos';
import { criarRng, rngDe } from '../rng';
import { contarBriga60, linhaDaBriga60, type ComoComecou60, type Entrada60 } from '../sistemas/briga60';
import { OFENSIVAS60, brigar41, s51De, t41De } from '../v41/torcida/torcida41';
import { contexto51, SITUACOES51 } from '../v41/torcida/torcida51';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const fazer = (v: Vida, a: Acao) => executar(v, a).vida;
function membro(ano = 2016, semente = 5, cargo = 4): Vida {
  const v = noAno(adulto(28, { semente, municipioId: 'sao-paulo-sp' }), ano);
  v.financas.conta = 900000;
  const w = fazer(v, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' }));
  w.torcida40!.cargo = cargo;
  w.torcida40!.gestao = { caixa: 50000, socios: 4000, humor: 50, diretoria: 0, desde: w.t };
  return w;
}
const base = (tipo: ComoComecou60, semente: number, extra: Partial<Entrada60> = {}): Entrada60 => ({
  tipo, contra: 'Mancha Verde', socios: 4000, porteDeles: 1, radicais: 40, odio: 60, preparo: 0.4, escolta: false, policia: 0.3, ano: 2016, presente: true, r: criarRng(semente), ...extra
});
const TIPOS: ComoComecou60[] = ['saida', 'arquibancada', 'posto', 'emboscada_deles', 'emboscada_nossa', 'marcada'];

describe('a briga contada', () => {
  it('cada tipo de briga abre com a sua cena, diz quem é o outro lado e não deixa buraco no texto', () => {
    const abre: Record<ComoComecou60, RegExp> = { saida: /saída|calçada|passarela|esquina/i, arquibancada: /arquibancada|estádio|setor/i, posto: /posto|estacionamento/i, emboscada_deles: /emboscada|armação|ônibus/i, emboscada_nossa: /emboscada|diretoria|seguiram|esperaram/i, marcada: /marcado|combinado|terreno/i };
    for (const t of TIPOS) for (let s = 1; s <= 20; s++) {
      const { cena } = contarBriga60(base(t, s));
      const texto = cena.join(' ');
      expect(texto, `${t} ${s}`).not.toMatch(/undefined|NaN|\[object/);
      expect(cena[0], `${t} ${s}`).toMatch(abre[t]);
      expect(cena[0], `${t} ${s}`).toMatch(/Mancha Verde/);
    }
  });
  it('a emboscada deles é dita como emboscada; a nossa, como armada pela diretoria', () => {
    expect(contarBriga60(base('emboscada_deles', 3)).cena[0]).toMatch(/emboscada|armação/i);
    expect(contarBriga60(base('emboscada_nossa', 3)).cena[0]).toMatch(/diretoria|seguiram|esperaram|recado/i);
  });
  it('sem rival conhecido, o outro lado é "um grupo de torcedores"', () => {
    const { cena } = contarBriga60(base('saida', 4, { contra: undefined }));
    expect(cena[0]).toMatch(/grupo de torcedores/);
  });
  it('quem armou leva vantagem e quem foi pego de surpresa leva desvantagem (e a escolta devolve um pouco)', () => {
    const taxa = (t: ComoComecou60, extra: Partial<Entrada60> = {}) => { let n = 0; for (let s = 1; s <= 400; s++) if (contarBriga60(base(t, s, extra)).briga.vencedor === 'nos') n++; return n / 400; };
    const nossa = taxa('emboscada_nossa'), deles = taxa('emboscada_deles'), comEscolta = taxa('emboscada_deles', { escolta: true, preparo: 0.6 });
    expect(nossa).toBeGreaterThan(deles + 0.25);
    expect(comEscolta).toBeGreaterThan(deles + 0.05);
  });
  it('mais gente e mais preparo ganham; o resultado tem os três finais (nós, eles, a polícia separando)', () => {
    const vistos = new Set<string>();
    for (let s = 1; s <= 200; s++) vistos.add(contarBriga60(base('saida', s, { policia: 0.8 })).briga.vencedor);
    expect(vistos).toEqual(new Set(['nos', 'eles', 'ninguem']));
    const taxa = (extra: Partial<Entrada60>) => { let n = 0; for (let s = 1; s <= 300; s++) if (contarBriga60(base('marcada', s, extra)).briga.vencedor === 'nos') n++; return n / 300; };
    expect(taxa({ porteDeles: 0.65, preparo: 0.7 })).toBeGreaterThan(taxa({ porteDeles: 1.35, preparo: 0.2 }) + 0.2);
  });
  it('o motivo e os feridos aparecem, e a linha da lista diz como começou e quem saiu por cima', () => {
    const { briga, cena } = contarBriga60(base('marcada', 9));
    expect(briga.motivo.length).toBeGreaterThan(15);
    expect(cena.join(' ')).toMatch(/feridos|Ninguém saiu ferido/);
    const linha = linhaDaBriga60({ ...briga, ano: 2016, texto: '' });
    expect(linha).toMatch(/Confronto marcado/);
    expect(linha).toMatch(/levou a melhor|levou a pior|sem vencedor/);
  });
  it('em 2008 em diante alguém pode filmar; antes, não', () => {
    let antes = 0, depois = 0;
    for (let s = 1; s <= 60; s++) { if (contarBriga60(base('saida', s, { ano: 1990 })).briga.filmada) antes++; if (contarBriga60(base('saida', s, { ano: 2016 })).briga.filmada) depois++; }
    expect(antes).toBe(0);
    expect(depois).toBeGreaterThan(10);
  });
});

describe('a briga no estado da torcida', () => {
  it('guarda a cena, conta a vitória ou a derrota no rival e deixa a marca para o ano', () => {
    const v = membro();
    const t = v.torcida40!;
    const x = t41De(v, t);
    const rv = x.rivais[0];
    const texto = brigar41(v, t, rv, true, true, { tipo: 'emboscada_deles' });
    expect(texto).toMatch(/emboscada|armação|ônibus/i);
    const b = x.brigas60!.slice(-1)[0];
    expect(b.tipo).toBe('emboscada_deles');
    expect(b.contra).toBe(rv.grupo);
    expect(rv.vencidas + rv.perdidas).toBe(b.vencedor === 'ninguem' ? 0 : 1);
    expect(rv.ultimo!.texto).toMatch(/emboscada/);
    const flags = s51De(x).flags;
    if (b.vencedor === 'eles') expect(flags['perdeu_briga']).toBe(2016);
    if (b.vencedor === 'nos') expect(flags['ganhou_briga']).toBe(2016);
    expect(t.historico.slice(-1)[0].texto).toMatch(/Emboscada deles/);
  });
  it('guarda no máximo as trinta últimas', () => {
    const v = membro();
    const t = v.torcida40!; const rv = t41De(v, t).rivais[0];
    for (let k = 0; k < 40; k++) brigar41(v, t, rv, false, false);
    expect(t41De(v, t).brigas60!.length).toBe(30);
  });
  it('a briga planejada pesa mais na Justiça do que a confusão na saída', () => {
    const contar = (tipo: ComoComecou60) => { let processos = 0; for (let s = 0; s < 120; s++) { const v = membro(2016, 200 + s); v.eu.tNasc = v.t - 30 * 12; v.torcida40!.t41 = undefined; const t = v.torcida40!; brigar41(v, t, t41De(v, t).rivais[0], true, true, { tipo }); if (t.t41!.marcas.some(m => m.tipo === 'processo')) processos++; } return processos; };
    expect(contar('emboscada_nossa')).toBeGreaterThan(contar('saida') + 5);
  }, 120000);
  it('quem manda sem ir não se machuca nem é detido na hora', () => {
    for (let s = 0; s < 40; s++) {
      const v = membro(2016, 300 + s); const t = v.torcida40!;
      brigar41(v, t, t41De(v, t).rivais[0], true, true, { tipo: 'emboscada_nossa', presente: false });
      expect(t41De(v, t).marcas.some(m => m.tipo === 'lesao' || m.tipo === 'detido' || m.tipo === 'afastado')).toBe(false);
    }
  });
});

describe('a diretoria contra o rival', () => {
  const op = (modo: string, clube: string | undefined, presenca?: string) => P({ o: 'torcida41', acao: 'ofensiva', modo, ...(clube ? { clube } : {}), ...(presenca ? { presenca } : {}) });
  it('o diretor reforça a escolta e manda o recado; a emboscada e o confronto marcado pedem a vice-presidência', () => {
    const v = membro(2016, 5, 3);
    const rv = t41De(v, v.torcida40!).rivais[0]; rv.odio = 80;
    expect(podeTentar(disponibilidade(v, op('escolta', undefined)))).toBe(true);
    expect(podeTentar(disponibilidade(v, op('recado', rv.clube)))).toBe(true);
    for (const m of ['marcar', 'emboscada']) expect(podeTentar(disponibilidade(v, op(m, rv.clube, 'ir'))), m).toBe(false);
    const alto = membro(2016, 5, 4); const r2 = t41De(alto, alto.torcida40!).rivais[0]; r2.odio = 80;
    for (const m of ['marcar', 'emboscada']) expect(podeTentar(disponibilidade(alto, op(m, r2.clube, 'ir'))), m).toBe(true);
    const integrante = membro(2016, 5, 1);
    expect(podeTentar(disponibilidade(integrante, op('escolta', undefined)))).toBe(false);
  });
  it('não vale durante o pacto, sem ódio que chegue, nem duas vezes no mesmo ano', () => {
    const v = membro(2016, 5, 4); const rv = t41De(v, v.torcida40!).rivais[0];
    rv.odio = 30;
    expect(podeTentar(disponibilidade(v, op('emboscada', rv.clube, 'ir')))).toBe(false);
    rv.odio = 80; rv.pactoAte = 2018;
    expect(podeTentar(disponibilidade(v, op('emboscada', rv.clube, 'ir')))).toBe(false);
    delete rv.pactoAte;
    const w = fazer(v, op('marcar', rv.clube, 'ir'));
    expect(podeTentar(disponibilidade(w, op('emboscada', rv.clube, 'ir')))).toBe(false);
  });
  it('a emboscada custa dinheiro, cria a cena e sobe o ódio; o preço é dito', () => {
    const v = membro(2016, 11, 4); const rv = t41De(v, v.torcida40!).rivais[0]; rv.odio = 70;
    const antes = v.financas.conta;
    const w = fazer(v, op('emboscada', rv.clube, 'ir'));
    expect(w.financas.conta).toBeLessThan(antes);
    const b = t41De(w, w.torcida40!).brigas60!.slice(-1)[0];
    expect(b.tipo).toBe('emboscada_nossa');
    expect(w.fatos['torcida60:planejou']).toBe(2016);
    expect(w.torcida40!.t41!.rivais[0].odio).toBeGreaterThan(70);
    expect(OFENSIVAS60.emboscada.sobre.length).toBeGreaterThan(20);
    expect(OFENSIVAS60.emboscada.risco).toMatch(/Justiça/);
  });
  it('mandar sem ir deixa registro para a delação; o confronto marcado é do tipo "marcada"', () => {
    const v = membro(2016, 12, 5); const rv = t41De(v, v.torcida40!).rivais[0]; rv.odio = 80;
    const w = fazer(v, op('marcar', rv.clube, 'mandar'));
    expect(w.fatos['torcida60:mandou']).toBe(2016);
    expect(t41De(w, w.torcida40!).brigas60!.slice(-1)[0].tipo).toBe('marcada');
  });
  it('a escolta vale o ano: o risco de briga cai e a emboscada deles encontra a caravana preparada', () => {
    const v = membro(2016, 5, 3);
    const w = fazer(v, op('escolta', undefined));
    expect(w.fatos['torcida60:escolta']).toBe(2016);
    expect(podeTentar(disponibilidade(w, op('escolta', undefined)))).toBe(false);
  });
  it('o recado, na maioria das vezes, é só o muro pichado: o ódio sobe, sem briga', () => {
    let semBriga = 0, comBriga = 0;
    for (let s = 0; s < 40; s++) {
      const v = membro(2016, 400 + s, 3); const rv = t41De(v, v.torcida40!).rivais[0]; rv.odio = 50;
      const w = fazer(v, op('recado', rv.clube));
      if (t41De(w, w.torcida40!).brigas60?.length) comBriga++; else { semBriga++; expect(t41De(w, w.torcida40!).rivais[0].odio).toBeGreaterThan(50); }
    }
    expect(semBriga).toBeGreaterThan(comBriga);
    expect(comBriga).toBeGreaterThan(0);
  });
});

describe('as situações novas da torcida', () => {
  const sit = (id: string) => SITUACOES51.find(s => s.id === id)!;
  it('depois de uma briga perdida, a torcida pede o troco; só a vice-presidência arma a resposta', () => {
    const v = membro(2016, 5, 4); const t = v.torcida40!; const x = t41De(v, t);
    x.rivais[0].odio = 70;
    expect(sit('t60_revanche').quando(contexto51(v, t))).toBe(false);
    s51De(x).flags['perdeu_briga'] = 2016;
    const c = contexto51(v, t);
    expect(sit('t60_revanche').quando(c)).toBe(true);
    expect(sit('t60_revanche').texto(c)).toMatch(/troco|conta|apanha|assunto/i);
    const ops = sit('t60_revanche').opcoes;
    expect(ops.map(o => o.id)).toEqual(['armar', 'cobrar', 'deixar', 'paz']);
    expect(ops[0].cargo).toBe(4);
    const msg = ops[0].faz(c, rngDe(v.id, 'teste', 1));
    expect(msg).toMatch(/resposta/i);
    expect(s51De(x).flags['perdeu_briga']).toBeUndefined();
    expect(x.brigas60!.slice(-1)[0].tipo).toBe('emboscada_nossa');
  });
  it('o aviso de um amigo na rival deixa reforçar a escolta antes da emboscada', () => {
    const v = membro(2016, 5, 3); const t = v.torcida40!; const x = t41De(v, t);
    x.rivais[0].odio = 75;
    const c = contexto51(v, t);
    expect(sit('t60_aviso').quando(c)).toBe(true);
    sit('t60_aviso').opcoes.find(o => o.id === 'escolta')!.faz(c, rngDe(v.id, 'teste', 2));
    expect(v.fatos['torcida60:escolta']).toBe(2016);
  });
  it('quem armou uma briga pode ser delatado no ano seguinte (e a Justiça pode abrir o processo)', () => {
    const v = membro(2016, 5, 4); const t = v.torcida40!; const x = t41De(v, t);
    x.rivais[0].odio = 70;
    expect(sit('t60_delatado').quando(contexto51(v, t))).toBe(false);
    v.fatos['torcida60:planejou'] = 2015; v.fatos['torcida60:mandou'] = 2015;
    const c = contexto51(v, t);
    expect(sit('t60_delatado').quando(c)).toBe(true);
    expect(sit('t60_delatado').texto(c)).toMatch(/mesmo você não tendo ido/);
    let processos = 0;
    for (let s = 0; s < 30; s++) { const w = structuredClone(v); w.eu.tNasc = w.t - 30 * 12; sit('t60_delatado').opcoes.find(o => o.id === 'assumir')!.faz(contexto51(w, w.torcida40!), rngDe(w.id, 'teste', s)); if (w.justica?.processo) processos++; }
    expect(processos).toBeGreaterThan(20);
  });
  it('as cinco situações existem, com saída para todos os cargos que podem vê-las', () => {
    for (const id of ['t60_aviso', 't60_revanche', 't60_delatado', 't60_infiltrado', 't60_feridos']) { const s = sit(id); expect(s.opcoes.length, id).toBeGreaterThanOrEqual(3); expect(s.opcoes.some(o => !o.cargo), id).toBe(true); }
  });
});
