/**
 * VIDA 57 · fase 8: a Copa do Mundo e os Jogos Olímpicos. O calendário real (com os anos sem torneio, os boicotes, 2020
 * em 2021, o amadorismo, a Copa feminina desde 1991); o torneio jogado fase a fase; a campanha jogada e a história
 * contam o mesmo resultado; a simulação de 200 carreiras.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { CarreiraEsportiva, Dominio, Genero, Vida } from '../tipos';
import { fecharTemporada } from '../sistemas/esporte';
import { processarSelecao } from '../sistemas/selecao';
import { BOICOTES57, COPAS57, JOGOS57, copaDoAno57, jogosDoAno57, podeNosJogos57, semCopa57, semJogos57 } from '../dados57/calendario57';
import { ciclo57, dispJogos57, escolhasDaFase57, fazerJogos57, numerosDaFase57, preLista57, simularOResto57, torneioAberto57 } from '../v57/selecao/jogos57';

const BASES: Partial<Record<Genero, Vida>> = {};
/** Um atleta de elite, já da seleção, no meio do ano pedido. */
function atleta(mod: Dominio, id: string, ano: number, o: { genero?: Genero; pais?: string; idade?: number; titularidade?: number } = {}): Vida {
  const genero = o.genero ?? 'masculino';
  const base = (BASES[genero] ??= adulto(26, { semente: 57, genero, municipioId: 'sao-paulo-sp' }));
  const v = transacao(base, x => {
    x.id = id;
    x.t = ano * 12 + 6; x.eu.tNasc = x.t - (o.idade ?? 26) * 12;
    x.corpo.forma = 80;
    x.caminhos.frentes[mod] = { habilidade: o.titularidade ?? 97, interesse: 70, meses: 200, auge: 98, tInicio: x.t - 200 } as never;
    const e = { modalidade: mod, fase: 'profissional', clube: mod === 'futebol' ? 'São Paulo' : `equipe de ${mod}`, nivel: 4, tInicio: x.t - 72, tFase: x.t - 60, lesoes: 0, municipioId: 'sao-paulo-sp', reputacao: 95, espaco: 'titular', contratoAte: x.t + 36, temporadas: [] } as unknown as CarreiraEsportiva;
    e.selecao = { radar: x.t - 60, convocacoes: 5, jogos: 20, gols: 0, torneios: [], pais: o.pais ?? 'BR', tUltima: x.t - 12 };
    x.caminhos.esporte = e;
    x.trabalho.atual = { ocupacaoId: 'atleta', empregador: 'a equipe', contrato: 'clt', salario: 20000, tInicio: x.t - 60, desempenho: 70, municipioId: 'sao-paulo-sp', carga: 'integral' } as Vida['trabalho']['atual'];
  }).vida;
  v.rng = 1 + [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return v;
}
/** Fecha a temporada e passa pela convocação do ano. */
const convocar = (v: Vida) => transacao(v, (x, r) => { const e = x.caminhos.esporte!; const t = fecharTemporada(x, r, e); processarSelecao(x, r, e, t); }).vida;
/** Joga o torneio aberto até o fim, com a escolha de índice `k` (ou a primeira). */
function jogar(v: Vida, k = 0): { v: Vida; textos: string[] } {
  const textos: string[] = [];
  let x = v;
  for (let n = 0; n < 20 && torneioAberto57(x); n++) x = transacao(x, y => { const es = escolhasDaFase57(torneioAberto57(y)!); const o = { o: 'jogos57' as const, escolha: es[Math.min(k, es.length - 1)].id }; expect(dispJogos57(y, o).grau).toBe('permitido'); textos.push(fazerJogos57(y, o)); }).vida;
  return { v: x, textos };
}

describe('VIDA 57 · o calendário', () => {
  it('a Copa: de quatro em quatro anos desde 1930, sem 1942 nem 1946; a feminina desde 1991', () => {
    for (let a = 1930; a <= 2034; a += 4) { if (a === 1942 || a === 1946) expect(copaDoAno57(a, false), String(a)).toBeUndefined(); else expect(COPAS57[a], String(a)).toBeTruthy(); }
    expect(semCopa57(1942)).toMatch(/Segunda Guerra/);
    expect(copaDoAno57(1950, false)!.onde).toBe('Brasil');
    expect(copaDoAno57(2026, false)!.onde).toBe('Estados Unidos, México e Canadá');
    expect(copaDoAno57(2026, true)).toBeUndefined();
    expect(copaDoAno57(1987, true)).toBeUndefined();
    expect(copaDoAno57(1991, true)!.onde).toBe('China');
    expect(copaDoAno57(2027, true)!.onde).toBe('Brasil');
    expect(copaDoAno57(2038, false)).toBeTruthy();
    expect(copaDoAno57(2039, false)).toBeUndefined();
  });
  it('os Jogos: 1916, 1940 e 1944 não aconteceram; os de 2020 foram em 2021', () => {
    for (const a of [1916, 1940, 1944, 2020]) { expect(jogosDoAno57(a), String(a)).toBeUndefined(); expect(semJogos57(a)).toBeTruthy(); }
    expect(jogosDoAno57(2021)).toMatchObject({ cidade: 'Tóquio', edicao: 2020 });
    expect(jogosDoAno57(2024)!.cidade).toBe('Paris');
    expect(jogosDoAno57(2016)!.cidade).toBe('Rio de Janeiro');
    expect(jogosDoAno57(2036)).toBeTruthy();
    expect(Object.keys(JOGOS57).length).toBe(32);
  });
  it('os boicotes, o amadorismo, o limite de idade e as provas femininas', () => {
    expect(BOICOTES57[1980].paises).toContain('US');
    expect(podeNosJogos57('natacao', 1980, false, 'US', 22, false)).toMatchObject({ ok: false, motivo: expect.stringMatching(/boicote aos Jogos de Moscou/) });
    expect(podeNosJogos57('natacao', 1980, false, 'BR', 22, false).ok).toBe(true);
    expect(podeNosJogos57('natacao', 1984, false, 'RU', 22, false).ok).toBe(false);
    expect(podeNosJogos57('futebol', 1972, false, 'BR', 22, false).motivo).toMatch(/só para amadores/);
    expect(podeNosJogos57('futebol', 1988, false, 'BR', 22, true).motivo).toMatch(/nunca tinha jogado uma Copa/);
    expect(podeNosJogos57('futebol', 1988, false, 'BR', 22, false).ok).toBe(true);
    expect(podeNosJogos57('futebol', 1992, false, 'BR', 25, false).motivo).toMatch(/até 23 anos/);
    expect(podeNosJogos57('futebol', 1992, true, 'BR', 25, false).motivo).toMatch(/só entra nos Jogos em 1996/);
    expect(podeNosJogos57('futebol', 1996, true, 'BR', 30, false).ok).toBe(true);
    expect(podeNosJogos57('atletismo', 1924, true, 'BR', 22, false).ok).toBe(false);
    expect(podeNosJogos57('tenis', 1976, false, 'BR', 22, false).motivo).toMatch(/1928 a 1984/);
    expect(podeNosJogos57('volei', 1960, false, 'BR', 22, false).ok).toBe(false);
    expect(podeNosJogos57('futsal', 2024, false, 'BR', 22, false).ok).toBe(false);
  });
});

describe('VIDA 57 · a Copa jogada', () => {
  it('em ano de Copa, a convocação abre o torneio: três jogos de grupo e o mata-mata, com adversário de nome', () => {
    const v = convocar(atleta('futebol', 'j57:abre', 2026));
    const t = torneioAberto57(v)!;
    expect(t, 'convocado e com a Copa aberta').toBeTruthy();
    expect(t).toMatchObject({ tipo: 'copa', ano: 2026, nome: 'a Copa do Mundo', sede: 'Estados Unidos, México e Canadá', pais: 'BR', equipe: true });
    expect(t.fases.map(f => f.id)).toEqual(['g1', 'g2', 'g3', 'oitavas', 'quartas', 'semi', 'final']);
    expect(new Set(t.fases.map(f => f.adversario)).size).toBe(7);
    expect(t.fases.every(f => f.adversario && f.adversario !== 'Brasil')).toBe(true);
    // A linha antiga ("Disputou a Copa... caiu nas quartas") ainda não existe: o torneio é jogado.
    expect(v.caminhos.esporte!.selecao!.torneios.length).toBe(0);
    expect(v.biografia.some(b => /Copa do Mundo de 2026 \(Estados Unidos, México e Canadá\)/.test(b.texto))).toBe(true);
    const n = numerosDaFase57(t);
    expect(n.seu).toBeGreaterThan(3);
    expect(n.corte).toBe(t.fases[0].corte);
    for (const e of escolhasDaFase57(t)) expect(e.e.length, e.id).toBeGreaterThan(20);
  });
  it('a campanha jogada e a história contam o mesmo resultado (60 Copas)', () => {
    const fases = new Map<string, number>();
    for (let k = 0; k < 60; k++) {
      const v0 = convocar(atleta('futebol', `j57:copa:${k}`, [2022, 2026, 2030][k % 3], { pais: ['BR', 'PT', 'JP'][k % 3] }));
      if (!torneioAberto57(v0)) continue;
      const jogosAntes = v0.caminhos.esporte!.selecao!.jogos;
      const { v, textos } = jogar(v0, k % 3);
      const t = v.jogos57!.torneio!;
      const sel = v.caminhos.esporte!.selecao!;
      expect(t.fim).toBeTruthy();
      const tor = sel.torneios[sel.torneios.length - 1];
      expect(sel.torneios.length).toBe(1);
      expect(tor).toEqual({ ano: t.ano, nome: 'a Copa do Mundo', campanha: t.fim!.campanha, jogos: t.jogos });
      expect(sel.jogos).toBe(jogosAntes + t.jogos);
      fases.set(tor.campanha, (fases.get(tor.campanha) ?? 0) + 1);
      // A chave: as fases feitas vão até onde a campanha diz, e nenhuma depois da queda.
      const feitas = t.fases.filter(f => f.feito).length;
      const k5 = ['caiu na fase de grupos', 'caiu nas oitavas', 'caiu nas quartas', 'caiu na semifinal', 'perdeu a final', 'foi campeã'].indexOf(tor.campanha);
      expect(feitas).toBe(Math.min(7, 3 + k5));
      expect(t.fim!.k).toBe(k5);
      // A história e o palmarés.
      const campea = k5 === 5;
      const bio = v.biografia.filter(b => /^(Disputou a Copa do Mundo de|Campe(ão|ã) da Copa do Mundo de)/.test(b.texto));
      expect(bio.length, 'uma linha só na história').toBe(1);
      expect(bio[0].texto.includes(campea ? 'da Copa do Mundo de' : tor.campanha)).toBe(true);
      const pal = (v.caminhos.palmares ?? []).filter(c => c.tipo === 'selecao' && c.ano === t.ano && c.competicao === 'a Copa do Mundo');
      expect(pal.length).toBe(1);
      expect(/^Campe/.test(pal[0].texto)).toBe(campea);
      expect(textos[textos.length - 1]).toContain(bio[0].texto);
      expect(v.jogos57!.volta!.ano).toBe(anoDe(v.t));
      if (campea) expect(v.jogos57!.volta!.tipo).toBe('festa');
      if (k5 === 0 && t.pais === 'BR') expect(v.jogos57!.volta!.tipo).toBe('cobranca');
    }
    expect([...fases.values()].reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(40);
    expect(fases.size, [...fases].join(' | ')).toBeGreaterThanOrEqual(4);
  });
  it('os pênaltis têm escolha, com a chance dita, e decidem a fase', () => {
    let achou = 0;
    for (let k = 0; k < 80 && achou < 3; k++) {
      let v = convocar(atleta('futebol', `j57:pen:${k}`, 2026));
      for (let n = 0; n < 12 && torneioAberto57(v) && !torneioAberto57(v)!.penaltis; n++) v = transacao(v, y => { fazerJogos57(y, { o: 'jogos57', escolha: escolhasDaFase57(torneioAberto57(y)!)[0].id }); }).vida;
      const t = torneioAberto57(v);
      if (!t?.penaltis) continue;
      achou++;
      const es = escolhasDaFase57(t);
      expect(es.map(e => e.id)).toEqual(['canto', 'meio', 'outro']);
      expect(es[0].e).toMatch(/Três em quatro/);
      const i = t.i;
      const r = transacao(v, y => fazerJogos57(y, { o: 'jogos57', escolha: 'canto' }));
      expect(r.valor).toMatch(/A seleção (passou|caiu) nos pênaltis\./);
      const d = r.vida.jogos57!.torneio!;
      expect(d.penaltis).toBeUndefined();
      expect(d.fases[i].feito!.ok).toBe(/passou nos pênaltis/.test(r.valor));
    }
    expect(achou).toBeGreaterThanOrEqual(1);
  });
  it('o reserva entra ou não entra: quem não joga não soma jogo', () => {
    let reservas = 0;
    for (let k = 0; k < 70; k++) {
      const v0 = convocar(atleta('futebol', `j57:res:${k}`, 2026, { titularidade: 70 + (k % 14) * 2 }));
      const t0 = torneioAberto57(v0);
      if (!t0 || t0.titular) continue;
      reservas++;
      expect(escolhasDaFase57(t0).map(e => e.id)).toEqual(['esperar', 'pedir', 'treino']);
      const { v } = jogar(v0, 2);
      const t = v.jogos57!.torneio!;
      expect(t.jogos).toBeLessThanOrEqual(t.fases.filter(f => f.feito).length);
    }
    expect(reservas).toBeGreaterThanOrEqual(1);
  });
  it('o que ficar sem jogar se resolve sozinho, e conta a mesma história', () => {
    let v0: Vida | undefined;
    for (let k = 0; k < 10 && !v0; k++) { const c = convocar(atleta('futebol', `j57:auto:${k}`, 2026)); if (torneioAberto57(c)) v0 = c; }
    const v = transacao(v0!, x => { simularOResto57(x); }).vida;
    expect(torneioAberto57(v)).toBeUndefined();
    expect(v.caminhos.esporte!.selecao!.torneios.map(t => t.campanha)).toEqual([v.jogos57!.torneio!.fim!.campanha]);
  });
  it('sem Copa em 1942 (a história diz por quê), e a mulher não joga Copa antes de 1991', () => {
    const v = convocar(atleta('futebol', 'j57:1942', 1942));
    expect(torneioAberto57(v)).toBeUndefined();
    expect(v.caminhos.esporte!.selecao!.torneios.length).toBe(0);
    if (v.caminhos.esporte!.selecao!.tUltima === v.t) expect(v.biografia.some(b => /Não houve Copa do Mundo em 1942: a Segunda Guerra Mundial\./.test(b.texto))).toBe(true);
    const f = convocar(atleta('futebol', 'j57:1986f', 1986, { genero: 'feminino' }));
    expect(torneioAberto57(f)).toBeUndefined();
    expect(f.caminhos.esporte!.selecao!.torneios.length).toBe(0);
    let abriu = 0;
    for (let k = 0; k < 6; k++) { const g = convocar(atleta('futebol', `j57:2023f:${k}`, 2023, { genero: 'feminino' })); if (torneioAberto57(g)) { abriu++; expect(torneioAberto57(g)!.sede).toBe('Austrália e Nova Zelândia'); } }
    expect(abriu).toBeGreaterThanOrEqual(1);
  });
});

describe('VIDA 57 · os Jogos Olímpicos', () => {
  it('a prova individual: a seletiva, a vila, a eliminatória, a semifinal e a final, com o número dito antes', () => {
    const medalhas = new Map<string, number>();
    let abertos = 0;
    for (let k = 0; k < 60; k++) {
      const mod = (['natacao', 'atletismo', 'lutas'] as Dominio[])[k % 3];
      const v0 = convocar(atleta(mod, `j57:prova:${k}`, 2024));
      const t0 = torneioAberto57(v0);
      if (!t0) continue;
      abertos++;
      expect(t0).toMatchObject({ tipo: 'jogos', nome: 'os Jogos Olímpicos de Paris', equipe: false });
      expect(t0.fases.map(f => f.id)).toEqual(['seletiva', 'vila', 'eliminatoria', 'semi', 'final']);
      const { v } = jogar(v0, k % 2);
      const t = v.jogos57!.torneio!, sel = v.caminhos.esporte!.selecao!;
      const tor = sel.torneios.find(q => q.nome === 'os Jogos Olímpicos de Paris')!;
      expect(tor.campanha).toBe(t.fim!.campanha);
      medalhas.set(tor.campanha, (medalhas.get(tor.campanha) ?? 0) + 1);
      if (t.fim!.medalha) {
        // VIDA 73: o Sul-Americano (e outras da agenda do ano) também dá medalha; a dos Jogos é uma só.
        expect(sel.torneios.filter(q => /^medalha/.test(q.campanha) && q.nome === t.nome)).toHaveLength(1);
        expect(sel.medalhas).toBeGreaterThanOrEqual(1);
        expect(v.biografia.some(b => b.texto.startsWith(`Medalha de ${t.fim!.medalha} nos Jogos Olímpicos de Paris`))).toBe(true);
        expect(v.jogos57!.volta!.tipo).toBe('festa');
      } else expect(sel.torneios.some(q => /^medalha/.test(q.campanha) && q.nome === t.nome)).toBe(false);
      // Cada fase de prova diz a marca feita e o corte.
      for (const f of t.fases.filter(q => q.feito && ['eliminatoria', 'semi'].includes(q.id))) expect(f.feito!.texto).toMatch(new RegExp(`Você fez \\d+; o corte era ${f.corte}\\.`));
    }
    expect(abertos).toBeGreaterThanOrEqual(30);
    expect(medalhas.size, [...medalhas].join(' | ')).toBeGreaterThanOrEqual(3);
  });
  it('o vôlei e o basquete jogam o torneio olímpico, e quem perde a semifinal disputa o bronze', () => {
    let bronze = 0, n = 0;
    for (let k = 0; k < 60; k++) {
      const v0 = convocar(atleta(k % 2 ? 'volei' : 'basquete', `j57:quadra:${k}`, 2024, { pais: k % 4 < 2 ? 'BR' : 'US' }));
      if (!torneioAberto57(v0)) continue;
      n++;
      const { v } = jogar(v0);
      const t = v.jogos57!.torneio!;
      const semi = t.fases.find(f => f.id === 'semi')!, br = t.fases.find(f => f.id === 'bronze')!, fin = t.fases.find(f => f.id === 'final')!;
      if (semi.feito && !semi.feito.ok) { bronze++; expect(br.feito).toBeTruthy(); expect(fin.feito).toBeUndefined(); expect(t.fim!.medalha === 'bronze' || t.fim!.medalha === undefined).toBe(true); }
      if (semi.feito?.ok) { expect(fin.feito).toBeTruthy(); expect(br.feito).toBeUndefined(); expect(['ouro', 'prata']).toContain(t.fim!.medalha); }
      expect(v.caminhos.esporte!.selecao!.torneios.filter(q => q.ano === 2024).length).toBe(1);
    }
    expect(n).toBeGreaterThanOrEqual(30);
    expect(bronze).toBeGreaterThanOrEqual(1);
  });
  it('1940 não teve Jogos; em 1980 o americano fica fora pelo boicote, e o brasileiro vai; 2020 é em 2021', () => {
    const g = convocar(atleta('natacao', 'j57:1940', 1940));
    expect(torneioAberto57(g)).toBeUndefined();
    expect(g.caminhos.esporte!.selecao!.torneios.filter(q => /Jogos/.test(q.nome)).length).toBe(0);
    let us = 0, br = 0, t21 = 0;
    for (let k = 0; k < 8; k++) {
      const a = convocar(atleta('natacao', `j57:us80:${k}`, 1980, { pais: 'US' }));
      if (a.caminhos.esporte!.selecao!.tUltima === a.t) { us++; expect(torneioAberto57(a)).toBeUndefined(); expect(a.biografia.some(b => /Ficou fora dos Jogos Olímpicos de 1980: o boicote/.test(b.texto))).toBe(true); }
      const b = convocar(atleta('natacao', `j57:br80:${k}`, 1980));
      if (torneioAberto57(b)) { br++; expect(torneioAberto57(b)!.nome).toBe('os Jogos Olímpicos de Moscou'); }
      expect(torneioAberto57(convocar(atleta('natacao', `j57:2020:${k}`, 2020)))).toBeUndefined();
      const c = convocar(atleta('natacao', `j57:2021:${k}`, 2021));
      if (torneioAberto57(c)) { t21++; expect(torneioAberto57(c)!.nome).toBe('os Jogos Olímpicos de Tóquio'); }
    }
    expect(us).toBeGreaterThanOrEqual(1); expect(br).toBeGreaterThanOrEqual(1); expect(t21).toBeGreaterThanOrEqual(1);
  });
  it('o futebol olímpico masculino: até 23 anos (ou titular da seleção, como um dos mais velhos)', () => {
    let jovem = 0;
    for (let k = 0; k < 8; k++) { const v = convocar(atleta('futebol', `j57:sub23:${k}`, 2024, { idade: 21 })); if (torneioAberto57(v)) { jovem++; expect(torneioAberto57(v)!.tipo).toBe('jogos'); } }
    expect(jovem).toBeGreaterThanOrEqual(1);
    for (let k = 0; k < 8; k++) { const v = convocar(atleta('futebol', `j57:velho:${k}`, 2024, { idade: 29, titularidade: 84 })); const t = torneioAberto57(v); if (t) expect(t.titular).toBe(true); }
  });
});

describe('VIDA 57 · o ciclo e a pré-lista', () => {
  it('o ciclo mostra os quatro anos à frente, com a Copa e os Jogos marcados', () => {
    const v = atleta('futebol', 'j57:ciclo', 2025);
    const c = ciclo57(v, v.caminhos.esporte!);
    expect(c.map(x => x.ano)).toEqual([2025, 2026, 2027, 2028]);
    expect(c[1]).toMatchObject({ grande: true, oque: 'a Copa do Mundo (Estados Unidos, México e Canadá)' });
    expect(c[3].oque).toBe('os Jogos Olímpicos de Los Angeles (até 23 anos)');
    expect(c[0]).toMatchObject({ grande: false, agora: true });
    const n = atleta('natacao', 'j57:ciclo:n', 2019);
    expect(ciclo57(n, n.caminhos.esporte!).map(x => x.oque)).toEqual(['o campeonato mundial', 'sem Jogos (a pandemia adiou os Jogos para 2021)', 'os Jogos Olímpicos de Tóquio', 'as seletivas e o índice']);
  });
  it('a pré-lista põe o seu número contra o dos concorrentes, com a linha de corte', () => {
    const v = convocar(atleta('futebol', 'j57:lista', 2025));
    const l = preLista57(v, v.caminhos.esporte!)!;
    expect(l.nomes.length).toBe(6);
    expect(l.nomes.filter(n => n.voce).length).toBe(1);
    expect(l.nomes.filter(n => n.dentro).length).toBe(l.vagas);
    expect([...l.nomes].sort((a, b) => b.numero - a.numero)).toEqual(l.nomes);
    expect(l.corte).toBeGreaterThan(0);
  });
});

describe('VIDA 57 · a simulação de 1.500 carreiras', () => {
  it('entre 1.500 convocáveis do Brasil em ano de Copa: a maioria vai, poucos ganham, e ninguém ganha sempre', () => {
    let foram = 0, campeoes = 0, grupos = 0;
    // VIDA 77: a taxa de campeões é de uns 3% (3,2% na 76, 3,0% na 77, medidas em mil); com 200 carreiras, o piso de 2% dependia da sorte.
    for (let k = 0; k < 1500; k++) {
      const v0 = convocar(atleta('futebol', `j57:sim:${k}`, 2026));
      if (!torneioAberto57(v0)) continue;
      foram++;
      const v = transacao(v0, x => { simularOResto57(x); }).vida;
      const fim = v.jogos57!.torneio!.fim!;
      if (fim.k === 5) campeoes++;
      if (fim.k === 0) grupos++;
    }
    console.log(`[VIDA 57 · 1.500 carreiras] foram à Copa: ${foram}; campeões: ${campeoes}; caíram no grupo: ${grupos}`);
    expect(foram).toBeGreaterThanOrEqual(900);
    expect(campeoes / foram).toBeGreaterThan(0.02);
    expect(campeoes / foram).toBeLessThan(0.45);
    expect(grupos).toBeGreaterThanOrEqual(1);
  });
});
