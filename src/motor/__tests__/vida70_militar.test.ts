/** VIDA 70 — a duração do serviço militar: cada país com a sua, e quem serve sai na data certa. */
import { describe, expect, it } from 'vitest';
import { criarVida } from '../criacao';
import { contexto } from '../conteudo/base';
import { CATALOGO } from '../conteudo/catalogo';
import { cidadesDoPais } from '../dados/lugares';
import { perfilDoPais, paisesVivenciaveis } from '../mundo/registro';
import { entrarNaVida } from '../mundo/vida';
import { criarRng } from '../rng';
import { exportarVida, importarVida } from '../save';
import { noServicoInicial } from '../sistemas/compromissos';
import { dataDaBaixa, duracaoDoServico, duracaoEmPalavras, horizonteMilitar, incorporarAoServico, mesesDoInicial, mesesEmPalavras } from '../sistemas/militar';
import type { Escolaridade, Vida } from '../tipos';
import { avancarAno } from '../ano';
import { responderTudo } from './ajuda';

const cidade = (p: string) => (cidadesDoPais(p).find(m => m.perfil === 'metropole') ?? cidadesDoPais(p)[0]).id;
const r = criarRng(7);
const decisao = (id: string) => { const c = CATALOGO.find(x => x.id === id)!; if (c.tipo !== 'decisao') throw new Error(id); return c; };
const texto = (x: unknown, v: Vida): string => (typeof x === 'function' ? x(contexto(v, criarRng(1))) : String(x));

/** Alguém na idade do alistamento do país, com a escola que se quer. */
function jovem(p: string, genero: 'masculino' | 'feminino' = 'masculino', esc: Escolaridade = 'medio', ano?: number): Vida {
  const v = criarVida({ nome: 'Teste', sobrenome: 'Teste', genero, municipioId: cidade(p), semente: 42 });
  entrarNaVida(v);
  v.t = ano === undefined ? v.eu.tNasc + perfilDoPais(p).militar.idade * 12 : ano * 12;
  v.educacao.basica = undefined;
  v.educacao.escolaridade = esc;
  return v;
}
const COM_SERVICO = paisesVivenciaveis().map(p => p.id).filter(p => perfilDoPais(p).militar.servico !== 'voluntario');

describe('a lei de cada país', () => {
  it('todo país com serviço obrigatório ou seletivo diz quanto dura, com as datas em ordem', () => {
    expect(COM_SERVICO.length).toBeGreaterThanOrEqual(26);
    for (const p of COM_SERVICO) {
      const d = perfilDoPais(p).militar.duracao ?? [];
      expect(d.length, p).toBeGreaterThan(0);
      const datas = d.map(x => (x.desde ? x.desde[0] * 12 + x.desde[1] : 0));
      expect(datas, p).toEqual([...datas].sort((a, b) => a - b));
      expect(datas[0], p).toBe(0);
    }
  });
  it('as de hoje', () => {
    const hoje = Object.fromEntries(COM_SERVICO.map(p => [p, duracaoDoServico(jovem(p), { forca: 'exercito' })]));
    expect(hoje).toEqual({
      BR: 12, CL: 24, CO: 12, PY: 12, BO: 12, US: 24, MX: 12, DE: 6, UA: 12, RU: 12, GR: 12, HR: 2, CH: 4, SE: 9, NO: 12,
      AO: 24, MA: 12, EG: 24, AE: 11, QA: 12, IL: 32, TR: 6, IR: 21, CN: 24, KR: 18, SG: 24, TH: 24,
      // VIDA 77: os países novos (fontes em docs/notas/FONTES-PAISES-77.md).
      DK: 11, AT: 6, MZ: 60, CV: 14, DZ: 12, VN: 24
    });
  });
  it('gênero, escolaridade, Força e quem se oferece mudam a conta', () => {
    expect(duracaoDoServico(jovem('IL', 'feminino'))).toBe(24);
    expect(duracaoDoServico(jovem('EG', 'masculino', 'fundamental'))).toBe(36);
    expect(duracaoDoServico(jovem('EG', 'masculino', 'superior'))).toBe(12);
    expect(duracaoDoServico(jovem('AE', 'masculino', 'fundamental'))).toBe(36);
    expect(duracaoDoServico(jovem('AE', 'feminino', 'fundamental'))).toBe(11);
    expect(['exercito', 'marinha', 'aeronautica'].map(forca => duracaoDoServico(jovem('KR'), { forca: forca as 'exercito' }))).toEqual([18, 20, 21]);
    expect((['fundamental', 'medio', 'superior'] as const).map(e => duracaoDoServico(jovem('TH', 'masculino', e), { voluntario: true }))).toEqual([24, 12, 6]);
  });
  it('onde a lei mudou, vale a da data', () => {
    const em = (p: string, ano: number, mes = 1) => duracaoDoServico(jovem(p), { t: ano * 12 + mes - 1 });
    expect([em('RU', 2006, 12), em('RU', 2007), em('RU', 2008)]).toEqual([24, 18, 12]);
    expect([em('SG', 2004, 5), em('SG', 2004, 6), em('SG', 2004, 12)]).toEqual([30, 26, 24]);
    expect([em('GR', 2021, 4), em('GR', 2021, 5)]).toEqual([9, 12]);
    expect([em('TR', 2013), em('TR', 2014), em('TR', 2019, 6), em('IL', 1967), em('IL', 1968), em('IL', 2015)]).toEqual([18, 12, 6, 30, 36, 32]);
  });
  it('em palavras', () => {
    expect([1, 2, 12, 21, 24, 32, 36].map(duracaoEmPalavras)).toEqual(['um mês', 'dois meses', 'um ano', 'vinte e um meses', 'dois anos', 'trinta e dois meses', 'três anos']);
    expect(mesesEmPalavras(12)).toBe('doze meses');
  });
});

describe('servir', () => {
  const engajar = decisao('mil_engajar');
  for (const p of COM_SERVICO) {
    it(`${p}: serve o tempo da lei e a baixa sai com a data certa`, () => {
      const v = jovem(p);
      v.trabalho.atual = undefined;
      incorporarAoServico(v, r);
      const t0 = v.t;
      const meses = mesesDoInicial(v);
      expect(noServicoInicial(v)).toBe(true);
      expect(horizonteMilitar(v)).toContain(mesesEmPalavras(meses));
      expect(v.biografia.some(e => e.texto.includes(`por ${duracaoEmPalavras(meses)}.`))).toBe(true);
      // De doze em doze meses, a pergunta só vem quando o tempo acabou.
      for (v.t += 12; v.t < t0 + meses; v.t += 12) {
        expect(noServicoInicial(v)).toBe(true);
        expect(engajar.quando!(contexto(v, criarRng(1)))).toBe(false);
      }
      expect(noServicoInicial(v)).toBe(false);
      expect(v.t - t0).toBe(Math.ceil(meses / 12) * 12);
      expect(engajar.quando!(contexto(v, criarRng(1)))).toBe(true);
      if (meses !== 12) expect(texto(engajar.texto, v)).toContain(duracaoEmPalavras(meses));
      const c = contexto(v, criarRng(1));
      const res = engajar.opcoes.find(o => o.id === 'baixa')!.resolver(c);
      res.efeito?.(c);
      expect(v.trabalho.atual).toBeUndefined();
      expect(v.trabalho.historico.slice(-1)[0].tFim).toBe(t0 + meses);
      expect(v.fatos['mil_baixa']).toBe(t0 + meses);
      expect(v.biografia.find(e => /^Deu baixa/.test(e.texto))).toMatchObject({ t: t0 + meses, texto: `Deu baixa depois de ${duracaoEmPalavras(meses)} de serviço militar.` });
    });
  }
  it('quem engajou e sai depois tem a baixa na data de hoje', () => {
    const v = jovem('TR');
    incorporarAoServico(v, r);
    v.t += 24;
    expect(dataDaBaixa(v)).toBe(v.t);
  });
  it('o alistamento diz quanto dura, em todos os países, e o que ganha quem se oferece', () => {
    const a = decisao('mil_alistamento');
    for (const p of COM_SERVICO) { const v = jovem(p); expect(texto(a.texto, v), p).toContain(duracaoEmPalavras(duracaoDoServico(v))); }
    expect(texto(a.texto, jovem('TH'))).toContain('O serviço dura dois anos; para quem se oferece, um ano.');
    expect(texto(a.texto, jovem('IL', 'feminino'))).toContain('dois anos');
  });
  it('oferecer-se na Tailândia encurta o serviço de quem tem o ensino médio', () => {
    const v = jovem('TH');
    incorporarAoServico(v, r, true);
    expect(mesesDoInicial(v)).toBe(12);
  });
});

describe('saves antigos', () => {
  it('sem a duração guardada, abre e vale a lei da data em que a pessoa entrou', () => {
    const v = jovem('IL');
    v.trabalho.atual = undefined;
    incorporarAoServico(v, r);
    delete v.caminhos.militar!.inicialMeses;
    v.t += 12;
    const lida = importarVida(exportarVida(v));
    if (lida.tipo !== 'ok') throw new Error(JSON.stringify(lida));
    expect(mesesDoInicial(lida.vida)).toBe(32);
    expect(noServicoInicial(lida.vida)).toBe(true);
  });
});

describe('vivendo os anos no jogo', () => {
  for (const [p, meses] of [['IL', 32], ['EG', 24], ['CH', 4], ['RU', 12]] as const) {
    it(`${p}: a pessoa segue de farda até o fim e só então responde se fica`, () => {
      let v = jovem(p);
      v.trabalho.atual = undefined;
      v.momento = null;
      incorporarAoServico(v, r);
      const t0 = v.t;
      while (v.t < t0 + 60 && v.trabalho.atual?.contrato === 'militar') {
        v = avancarAno(v).vida;
        if (v.t < t0 + meses) expect(v.trabalho.atual?.contrato, `aos ${v.t - t0} meses`).toBe('militar');
        v = responderTudo(v, 'baixa');
      }
      expect(v.trabalho.historico.find(h => h.contrato === 'militar')?.tFim).toBe(t0 + meses);
    }, 400000);
  }
});
