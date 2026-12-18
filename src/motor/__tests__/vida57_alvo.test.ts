/**
 * VIDA 57 · fase 9: escolher o clube. A resposta negativa sempre traz motivo; a proposta aceita é a executada; pedir tem
 * custo; o mesmo clube só ouve de novo um ano depois; e a simulação: atleta de segunda divisão pedindo um grande (quase
 * nunca), atleta de seleção pedindo um médio (quase sempre).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { executar } from '../acoes';
import { transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { CarreiraEsportiva, Dominio, Vida } from '../tipos';
import { clubesDoPais } from '../dados/clubes';
import { divisaoDoClube } from '../sistemas/ligas';
import { propostaNaMesa, valorDeMercado } from '../sistemas/esporte';
import { CUSTO_DO_PEDIDO57, chaveDoAlvo57, clubesAlvo57, dispAlvo57, faltaEmPalavras57, fazerAlvo57, portaDoAlvo57, respostaDoClube57, type ClubeAlvo57, type OpAlvo57 } from '../v57/esporte/alvo57';

const BASE = adulto(25, { semente: 59, genero: 'masculino', municipioId: 'sao-paulo-sp' });
const OCUPACAO: Record<string, string> = { futebol: 'jogador_futebol', basquete: 'jogador_basquete' };
interface Perfil { mod?: Dominio; nivel?: 1 | 2 | 3 | 4; reputacao?: number; notas?: number[]; idade?: number; clube?: string; cidade?: string; contratoMeses?: number }
function atleta(id: string, o: Perfil = {}): Vida {
  const mod = o.mod ?? 'futebol';
  const v = transacao(BASE, x => {
    x.id = id;
    x.eu.tNasc = x.t - (o.idade ?? 25) * 12;
    x.corpo.forma = 80;
    x.caminhos.frentes[mod] = { habilidade: 85, interesse: 70, meses: 200, auge: 90, tInicio: x.t - 200 } as never;
    const nivel = o.nivel ?? 3;
    const cidade = o.cidade ?? 'sao-paulo-sp';
    const clube = o.clube ?? (mod === 'futebol' ? (clubesDoPais('BR').find(c => divisaoDoClube(x, c.nome, 'BR') === nivel && c.cidade !== 'sao-paulo-sp') ?? clubesDoPais('BR')[0]).nome : `equipe de ${mod} de São Paulo`);
    const ano = anoDe(x.t);
    const temporadas = (o.notas ?? [6.6, 6.6]).map((nota, k, a) => ({ ano: ano - (a.length - k), clube, nivel, nota, partidas: 30, titular: 28, gols: 5, assistencias: 3 }));
    const e = { modalidade: mod, fase: 'profissional', clube, nivel, tInicio: x.t - 72, tFase: x.t - 60, lesoes: 0, municipioId: mod === 'futebol' ? (clubesDoPais('BR').find(c => c.nome === clube)?.cidade ?? cidade) : cidade, reputacao: o.reputacao ?? 45, espaco: 'titular', contratoAte: x.t + (o.contratoMeses ?? 18), temporadas, posicao: mod === 'futebol' ? 'meia' : undefined } as unknown as CarreiraEsportiva;
    x.caminhos.esporte = e;
    x.trabalho.atual = { ocupacaoId: OCUPACAO[mod] ?? 'atleta', empregador: clube, contrato: 'clt', salario: 20000, tInicio: x.t - 60, desempenho: 70, municipioId: e.municipioId, carga: 'integral' } as Vida['trabalho']['atual'];
    x.momento = null;
  }).vida;
  v.rng = 1 + [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return v;
}
const A = (o: Record<string, unknown>) => ({ o: 'alvo57', ...o }) as OpAlvo57;
const pedir = (v: Vida, c: ClubeAlvo57) => { let texto = ''; const r = transacao(v, x => { const d = dispAlvo57(x, A({ acao: 'pedir', clube: chaveDoAlvo57(c) })); expect(d.grau, d.motivo).toBe('permitido'); texto = fazerAlvo57(x, A({ acao: 'pedir', clube: chaveDoAlvo57(c) })); }); return { v: r.vida, texto }; };
const doBrasil = (v: Vida) => clubesAlvo57(v, v.caminhos.esporte!).filter(c => c.pais === 'BR');

describe('VIDA 57 · a lista de clubes', () => {
  it('no futebol, os clubes do país por divisão e as ligas de fora; o clube de hoje não entra', () => {
    const v = atleta('a57:lista');
    const cs = clubesAlvo57(v, v.caminhos.esporte!);
    expect(cs.length).toBeGreaterThan(30);
    expect(cs.some(c => c.clube === v.caminhos.esporte!.clube && c.pais === 'BR')).toBe(false);
    expect(new Set(doBrasil(v).map(c => c.nivel)).size).toBeGreaterThanOrEqual(3);
    expect(cs[0].pais).toBe('BR');
    expect(new Set(cs.map(chaveDoAlvo57)).size).toBe(cs.length);
  });
  it('no basquete, as equipes das cidades grandes, por nível', () => {
    const v = atleta('a57:basq', { mod: 'basquete' });
    const cs = clubesAlvo57(v, v.caminhos.esporte!);
    expect(cs.length).toBeGreaterThanOrEqual(5);
    expect(cs.every(c => /^equipe de basquete de /.test(c.clube) && c.municipioId !== 'sao-paulo-sp')).toBe(true);
    expect(cs[0].nivel).toBe(4);
  });
  it('quem não tem clube, ou joga modalidade de circuito, lê o porquê', () => {
    expect(portaDoAlvo57(atleta('a57:ok'))).toBeUndefined();
    expect(portaDoAlvo57(transacao(atleta('a57:sem'), x => { x.trabalho.atual = undefined; }).vida)).toMatch(/Sem clube, quem procura é o empresário/);
    expect(portaDoAlvo57(atleta('a57:tenis', { mod: 'tenis' }))).toMatch(/não há clube para escolher/);
    expect(portaDoAlvo57(transacao(BASE, x => { x.caminhos.esporte = undefined; }).vida)).toBe('Só para atleta profissional.');
  });
});

describe('VIDA 57 · o clube responde', () => {
  it('a resposta que não é sim sempre traz motivo, antes e depois do pedido', () => {
    let negativas = 0;
    for (let k = 0; k < 24; k++) {
      const v = atleta(`a57:mot:${k}`, { nivel: ([2, 3, 4] as const)[k % 3], reputacao: 25 + k * 3, notas: [6 + (k % 5) * 0.3, 6.2 + (k % 4) * 0.3], idade: 20 + (k % 17) });
      const e = v.caminhos.esporte!;
      for (const c of clubesAlvo57(v, e)) {
        const r = respostaDoClube57(v, e, c);
        if (r.grau === 'sim') { expect(r.chance).toBeGreaterThanOrEqual(0.35); continue; }
        negativas++;
        expect(r.motivos.length, `${c.clube}`).toBeGreaterThanOrEqual(1);
        expect(r.chance).toBe(0);
        for (const m of r.motivos) expect(faltaEmPalavras57(m).length).toBeGreaterThan(8);
      }
      // O pedido feito a um clube que diz não devolve o motivo no texto.
      const c = clubesAlvo57(v, e).find(q => respostaDoClube57(v, e, q).grau !== 'sim');
      if (c) { const r0 = respostaDoClube57(v, e, c); const { texto } = pedir(v, c); expect(texto).toContain(faltaEmPalavras57(r0.motivos[0])); expect(texto).toMatch(/respondeu(:| que) (agora não|não)/); }
    }
    expect(negativas).toBeGreaterThan(200);
  });
  it('o que falta vem em número: o valor de mercado, as temporadas, a taxa', () => {
    const v = atleta('a57:num', { nivel: 3, reputacao: 40, notas: [6.4, 6.5], contratoMeses: 40 });
    const e = v.caminhos.esporte!;
    const grande = doBrasil(v).find(c => c.porte === 'grande' && c.nivel === 4)!;
    const r = respostaDoClube57(v, e, grande);
    expect(r.grau).toBe('agora_nao');
    const valor = r.motivos.find(m => /^Valor de mercado/.test(m.o))!;
    expect(valor.tem).toBe(Math.round(valorDeMercado(v, e)));
    expect(Number(valor.precisa)).toBeGreaterThanOrEqual(70);
    expect(r.motivos.find(m => m.o === 'As duas últimas temporadas')).toEqual({ o: 'As duas últimas temporadas', tem: '6,4 e 6,5', precisa: '6,8 nas duas' });
    expect(faltaEmPalavras57(valor)).toMatch(/^Valor de mercado.*: \d+ de \d+$/);
  });
  it('não, com o motivo: a idade, o rival, o limite de estrangeiros', () => {
    const velho = atleta('a57:velho', { reputacao: 80, notas: [7.2, 7.3], idade: 36, nivel: 4 });
    for (const c of doBrasil(velho).slice(0, 12)) { const r = respostaDoClube57(velho, velho.caminhos.esporte!, c); expect(r.grau).toBe('nao'); expect(r.motivos[0]).toMatchObject({ o: 'Idade', tem: 36 }); }
    // O rival: três temporadas num clube grande ou tradicional, pedindo o outro da mesma cidade.
    const daCidade = clubesDoPais('BR').filter(c => c.cidade === 'sao-paulo-sp' && c.porte !== 'regional');
    expect(daCidade.length).toBeGreaterThanOrEqual(2);
    const casa = daCidade[0].nome;
    const fiel = atleta('a57:rival', { reputacao: 85, notas: [7.4, 7.2, 7.5], clube: casa, nivel: 4 });
    const outro = doBrasil(fiel).find(c => c.clube === daCidade[1].nome)!;
    const rr = respostaDoClube57(fiel, fiel.caminhos.esporte!, outro);
    expect(rr.grau).toBe('nao');
    expect(rr.motivos[0].o).toMatch(/^Rival: .* não contrata quem tem 3 temporadas do clube do outro lado da cidade$/);
    // O estrangeiro sem nome não entra nas cinco grandes ligas da Europa.
    const semNome = atleta('a57:fora', { reputacao: 50, notas: [6.9, 7], nivel: 4 });
    const fora = clubesAlvo57(semNome, semNome.caminhos.esporte!).filter(c => ['GB', 'ES', 'IT', 'DE', 'FR'].includes(c.pais));
    if (fora.length) { const rf = respostaDoClube57(semNome, semNome.caminhos.esporte!, fora[0]); expect(rf.grau).toBe('nao'); expect(rf.motivos[0]).toMatchObject({ tem: 50, precisa: 62 }); expect(rf.motivos[0].o).toMatch(/^Limite de estrangeiros/); }
  });
  it('a proposta aceita é a executada: o clube, a divisão, o prazo, o salário e o lugar no time', () => {
    let feitos = 0;
    for (let k = 0; k < 30 && feitos < 3; k++) {
      const v = atleta(`a57:sim:${k}`, { nivel: 4, reputacao: 82, notas: [7.3, 7.4] });
      const e = v.caminhos.esporte!;
      // (Com 18 meses de contrato, a taxa deste jogador só cabe no bolso de um clube grande: os médios respondem isso.)
      const c = doBrasil(v).find(q => respostaDoClube57(v, e, q).grau === 'sim');
      if (!c) continue;
      const antes = respostaDoClube57(v, e, c);
      const r = pedir(v, c);
      const p = propostaNaMesa(r.v);
      if (!p) { expect(r.texto).toMatch(/Havia interesse \(a chance era de .* em dez\)/); continue; }
      feitos++;
      expect(r.texto).toMatch(/respondeu que sim/);
      expect(p).toMatchObject({ clube: c.clube, municipioId: c.municipioId, nivel: c.nivel, meses: antes.oferta.meses, espaco: antes.oferta.espaco, salario: antes.oferta.salario, salarioTitular: antes.oferta.salarioTitular });
      // A mesa abre com a decisão de sempre, e aceitar executa exatamente a proposta.
      expect(r.v.momento?.situacaoId).toBe('esp_proposta');
      const depois = executar(r.v, { tipo: 'decidir', opcaoId: r.v.momento!.opcoes.find(o => /^aceitar/.test(o.id))!.id }).vida;
      const d = depois.caminhos.esporte!;
      expect(d.clube).toBe(c.clube);
      expect(d.espaco).toBe(p.espaco);
      expect(d.contratoAte).toBe(r.v.t + p.meses);
      expect(depois.trabalho.atual!.salario).toBe(p.espaco === 'titular' ? p.salarioTitular : p.salario);
      expect(d.proposta).toBeUndefined();
      if (p.taxa) expect(d.transferencias!.slice(-1)[0]).toMatchObject({ de: e.clube, para: c.clube, taxa: p.taxa });
    }
    expect(feitos).toBeGreaterThanOrEqual(1);
  });
});

describe('VIDA 57 · pedir tem custo', () => {
  it('o clube de hoje fica sabendo, o não chega à torcida, e o mesmo clube só ouve de novo um ano depois', () => {
    expect(CUSTO_DO_PEDIDO57).toMatch(/o estresse sobe 4.*1 ponto a menos de nome.*um ano depois/);
    const v = atleta('a57:custo', { nivel: 3, reputacao: 40 });
    const e = v.caminhos.esporte!;
    const grande = doBrasil(v).find(c => c.porte === 'grande')!;
    const r = pedir(v, grande);
    expect(r.v.mente.estresse).toBe(Math.min(100, v.mente.estresse + 4));
    expect(r.v.caminhos.esporte!.reputacao).toBe(39);
    expect(r.texto).toMatch(/ficou sabendo do pedido, e a torcida também\./);
    expect(r.v.alvo57!.respostas[chaveDoAlvo57(grande)]).toMatchObject({ grau: 'agora_nao', t: v.t });
    const de = respostaDoClube57(r.v, r.v.caminhos.esporte!, grande);
    expect(de.grau).toBe('nao');
    expect(de.motivos[0].o).toMatch(new RegExp(`^Janela fechada: .* só volta a ouvir em ${anoDe(v.t + 12)}$`));
    expect(dispAlvo57(r.v, A({ acao: 'pedir', clube: chaveDoAlvo57(grande) })).motivo).toMatch(/^Janela fechada/);
    const anoDepois = transacao(r.v, x => { x.t += 12; }).vida;
    expect(dispAlvo57(anoDepois, A({ acao: 'pedir', clube: chaveDoAlvo57(grande) })).grau).toBe('permitido');
    void e;
  });
  it('com proposta na mesa, não se pede outro clube', () => {
    for (let k = 0; k < 30; k++) {
      const v = atleta(`a57:mesa:${k}`, { nivel: 4, reputacao: 85, notas: [7.4, 7.5] });
      const c = doBrasil(v).find(q => respostaDoClube57(v, v.caminhos.esporte!, q).grau === 'sim');
      if (!c) continue;
      const r = pedir(v, c);
      if (!propostaNaMesa(r.v)) continue;
      const outro = doBrasil(r.v).find(q => q.clube !== c.clube)!;
      expect(dispAlvo57(r.v, A({ acao: 'pedir', clube: chaveDoAlvo57(outro) })).motivo).toMatch(/Já há uma proposta na mesa/);
      return;
    }
    throw new Error('nenhuma proposta em 30 tentativas');
  });
});

describe('VIDA 57 · a simulação', () => {
  it('atleta de segunda divisão pedindo um grande: quase nunca; atleta de seleção pedindo um médio: quase sempre', () => {
    let pedidosB = 0, simB = 0, pedidosS = 0, simS = 0;
    const porque = new Map<string, number>();
    for (let k = 0; k < 100; k++) {
      const b = atleta(`a57:simB:${k}`, { nivel: 3, reputacao: 38 + (k % 12), notas: [6.3 + (k % 5) * 0.15, 6.4 + (k % 4) * 0.15], idade: 22 + (k % 9) });
      const grandes = doBrasil(b).filter(c => c.porte === 'grande');
      const g = grandes[k % grandes.length];
      pedidosB++;
      if (propostaNaMesa(pedir(b, g).v)) simB++;
      const s = atleta(`a57:simS:${k}`, { nivel: 4, reputacao: 84 + (k % 10), notas: [7.2 + (k % 4) * 0.15, 7.3 + (k % 3) * 0.15], idade: 23 + (k % 6), contratoMeses: 10 });
      s.caminhos.esporte!.selecao = { radar: s.t - 40, convocacoes: 6, jogos: 15, gols: 2, torneios: [], tUltima: s.t - 6 };
      const medios = doBrasil(s).filter(c => c.porte === 'tradicional' && c.nivel >= 3);
      const m = medios[k % medios.length];
      pedidosS++;
      const rs = pedir(s, m);
      if (propostaNaMesa(rs.v)) simS++; else porque.set(rs.texto.replace(/^.*?respondeu/, '').replace(/\d+/g, 'N').slice(0, 90), (porque.get(rs.texto.replace(/^.*?respondeu/, '').replace(/\d+/g, 'N').slice(0, 90)) ?? 0) + 1);
    }
    console.log([...porque].map(([k, n]) => `${n}× ${k}`).join('\n'));
    console.log(`[VIDA 57 · escolher clube] segunda divisão pedindo um grande: ${simB} de ${pedidosB}; seleção pedindo um médio: ${simS} de ${pedidosS}`);
    expect(simB / pedidosB).toBeLessThan(0.05);
    expect(simS / pedidosS).toBeGreaterThan(0.75);
  });
});
