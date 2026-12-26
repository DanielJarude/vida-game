/** VIDA 68 — os países do Oriente Médio: vivem de verdade, cada um com a sua lei, e a guerra só existe onde existe. */
import { describe, expect, it } from 'vitest';
import { criarVida } from '../criacao';
import { cidadesDoPais } from '../dados/lugares';
import { clubesDoPais } from '../dados/clubes';
import { perfilDoPais, idDaCidade } from '../mundo/registro';
import { casamentoImpedidoHoje, regrasDaVida } from '../mundo/regras';
import { entrarNaVida } from '../mundo/vida';
import { regrasDoPais } from '../dados/sucessao';
import { sobrenomeNoGenero } from '../dados/nomes';
import { chamadoAoAlistamento, convocadoPorLei } from '../sistemas/militar';
import { cargosDoPais } from '../sistemas/politica';
import { confederacaoDe } from '../sistemas/competicoes';
import { descricaoDaRotina, modeloRotina, nomeDaRotina, podeComecarRotina } from '../sistemas/rotinas';
import { ondeDaRotina } from '../sistemas/rotinasSociais';
import { crencaDe } from '../v14/crencas/crencas';
import { CONFLITOS_REAIS68, conflitoNoAno68, conflitoNoMes68, conflitosFuturos68, enviosDoConflito68, PAISES_COM_TENSAO68 } from '../v68/conflitos68';
import { ACONTECIMENTOS_68 } from '../conteudo/acontecimentos68';
import { contexto } from '../conteudo/base';
import { CATALOGO } from '../conteudo/catalogo';
import { oQue } from '../sistemas/boatos29';
import { criarRng } from '../rng';
import { viverAte } from './ajuda';

const NOVOS = ['SA', 'AE', 'QA', 'IL', 'TR', 'IR', 'IQ', 'EG', 'NL', 'BE', 'PL', 'UA', 'RU', 'GR', 'HR', 'CH', 'SE', 'NO'];
const cidade = (p: string) => (cidadesDoPais(p).find(m => m.perfil === 'metropole') ?? cidadesDoPais(p)[0]).id;
const nascer = (p: string, genero: 'masculino' | 'feminino' = 'masculino', semente = 42) => {
  const v = criarVida({ nome: 'Teste', sobrenome: 'Teste', genero, municipioId: cidade(p), semente });
  entrarNaVida(v);
  return v;
};
const cena = (id: string) => ACONTECIMENTOS_68.find(a => a.id === id)!;

describe('os perfis', () => {
  for (const p of NOVOS) {
    it(`${p}: divisões, cidades, clubes, nomes e fontes fecham`, () => {
      const x = perfilDoPais(p);
      const div = new Set(x.divisao.lista.map(d => d.codigo));
      expect(div.size).toBe(x.divisao.lista.length);
      for (const [nome, d] of x.cidades) expect(div.has(d), `${nome}: divisão ${d}`).toBe(true);
      expect(new Set(x.cidades.map(c => idDaCidade(p, c))).size).toBe(x.cidades.length);
      expect(x.cidades.filter(c => (c[3] ?? '').includes('capital')).length).toBe(1);
      const nomes = new Set(x.cidades.map(c => c[0]));
      for (const c of x.esporte.clubes) expect(nomes.has(c.cidade), `${c.nome} em ${c.cidade}`).toBe(true);
      expect(new Set(x.esporte.clubes.map(c => c.nome)).size).toBe(x.esporte.clubes.length);
      expect(x.esporte.clubes.filter(c => c.porte === 'grande').length).toBeGreaterThanOrEqual(3);
      expect(clubesDoPais(p).length).toBeGreaterThanOrEqual(10);
      for (const c of x.cidades) { const m = /metro:([^|]+)/.exec(c[3] ?? ''); if (m) expect(nomes.has(m[1]), m[1]).toBe(true); }
      const somaClasses = Object.values(x.economia.classes).reduce((a, b) => a + b, 0);
      expect(somaClasses).toBe(100);
      for (const g of x.nomes.grupos) for (const d of g.divisoes ?? []) expect(div.has(d)).toBe(true);
      expect(x.fontes.length).toBeGreaterThanOrEqual(3);
      expect(regrasDoPais(p).pais).toBe(p);
    });
    it(`${p}: uma vida chega aos 45 sem erro`, () => {
      const v = viverAte(nascer(p, 'masculino', 11), 45);
      expect(v.biografia.length).toBeGreaterThan(10);
      expect(JSON.stringify(v)).not.toMatch(/NaN|undefined/);
      expect(Number.isFinite(v.financas.conta)).toBe(true);
    }, 400000);
  }
});

describe('as leis', () => {
  it('no Golfo o salário não tem imposto de renda; na Turquia e no Egito, tem', () => {
    for (const p of ['SA', 'AE', 'QA']) expect(perfilDoPais(p).trabalho.impostoRenda.aliquota).toBe(0);
    for (const p of ['TR', 'EG', 'IL']) expect(perfilDoPais(p).trabalho.impostoRenda.aliquota).toBeGreaterThan(0);
  });
  it('na Arábia não há cargo que se alcance pelo voto', () => { expect(cargosDoPais('SA')).toEqual([]); });
  it('em Israel a lei convoca homens e mulheres; na Turquia, só homens; na Arábia ninguém é convocado', () => {
    expect(convocadoPorLei(nascer('IL', 'feminino'))).toBe(true);
    expect(convocadoPorLei(nascer('TR', 'feminino'))).toBe(false);
    expect(chamadoAoAlistamento(nascer('TR', 'feminino'))).toBe(false);
    expect(chamadoAoAlistamento(nascer('AE', 'feminino'))).toBe(true);
    expect(convocadoPorLei(nascer('AE', 'feminino'))).toBe(false);
    expect(perfilDoPais('SA').militar.servico).toBe('voluntario');
  });
  it('o Brasil e os outros seguem como eram: sem convocação declarada, a bebida é livre', () => {
    expect(perfilDoPais('BR').militar.convocacao).toBeUndefined();
    expect(regrasDaVida(nascer('PT')).alcool).toBe('livre');
  });
  it('onde a bebida é proibida, sair à noite não é bar', () => {
    const v = nascer('SA'); v.t = v.eu.tNasc + 25 * 12;
    const d = podeComecarRotina(v, 'sair_noite');
    expect(d.grau).not.toBe('permitido');
    expect(d.motivo).toMatch(/proibida/);
  });
  it('a comunidade de fé tem o nome da fé: mesquita, sinagoga; a igreja continua igreja', () => {
    const v = nascer('SA'), m = modeloRotina('igreja')!;
    v.crenca14 = { ...crencaDe(v), atual: 'islamismo' };
    expect([nomeDaRotina(v, m), ondeDaRotina(v, 'igreja')]).toEqual(['Frequentar a mesquita', 'na mesquita']);
    expect(descricaoDaRotina(v, m)).toMatch(/mesquita/);
    v.crenca14 = { ...v.crenca14, atual: 'judaismo' };
    expect(nomeDaRotina(v, m)).toBe('Frequentar a sinagoga');
    v.crenca14 = { ...v.crenca14, atual: 'catolica' };
    expect([nomeDaRotina(v, m), ondeDaRotina(v, 'igreja')]).toEqual([m.nome, 'na igreja']);
  });
  it('o casamento segue a lei do lugar', () => {
    expect(casamentoImpedidoHoje(nascer('SA'), 'masculino', 'masculino')).toBeTruthy();
    expect(casamentoImpedidoHoje(nascer('SA'), 'masculino', 'feminino')).toBeUndefined();
    expect(casamentoImpedidoHoje(nascer('PT'), 'masculino', 'masculino')).toBeUndefined();
  });
  it('na Arábia, no Catar e no Irã casal só mora junto casado; nos Emirados e fora dali, pode', () => {
    for (const p of ['SA', 'QA', 'IR']) expect(regrasDaVida(nascer(p)).semMorarJunto, p).toBeTruthy();
    for (const p of ['AE', 'IL', 'TR', 'PT']) expect(regrasDaVida(nascer(p)).semMorarJunto, p).toBeUndefined();
  });
  it('Israel e Turquia jogam na Europa; a Arábia, na Ásia; o Egito, na África', () => {
    expect(['IL', 'TR', 'SA', 'EG'].map(confederacaoDe)).toEqual(['UEFA', 'UEFA', 'AFC', 'CAF']);
  });
});

describe('o sobrenome que muda com o gênero', () => {
  it('Rússia e Grécia flexionam, ida e volta; Croácia, Polônia e Brasil não', () => {
    expect([sobrenomeNoGenero('Ivanov', 'feminino', 'RU'), sobrenomeNoGenero('Ivanova', 'masculino', 'RU'), sobrenomeNoGenero('Kovalevsky', 'feminino', 'RU')]).toEqual(['Ivanova', 'Ivanov', 'Kovalevskaya']);
    expect([sobrenomeNoGenero('Papadopoulos', 'feminino', 'GR'), sobrenomeNoGenero('Nikolaidis', 'feminino', 'GR'), sobrenomeNoGenero('Pappas', 'feminino', 'GR'), sobrenomeNoGenero('Papadopoulou', 'masculino', 'GR')]).toEqual(['Papadopoulou', 'Nikolaidi', 'Pappa', 'Papadopoulos']);
    for (const [s, p] of [['Horvat', 'HR'], ['Nowak', 'PL'], ['Souza', 'BR']] as const) expect(sobrenomeNoGenero(s, 'feminino', p)).toBe(s);
  });
  it('na família inteira: nenhuma mulher russa com sobrenome de homem, nem o contrário, por 45 anos', () => {
    for (const p of ['RU', 'GR']) for (const g of ['masculino', 'feminino'] as const) {
      const v = viverAte(nascer(p, g, 5), 45);
      const lista = new Set(perfilDoPais(p).nomes.grupos[0].sobrenomes);
      const erradas = Object.values(v.pessoas).filter(x => !x.especie && (x.tradicao ?? p) === p && lista.has(x.sobrenome) && x.genero === 'feminino').map(x => `${x.nome} ${x.sobrenome}`);
      expect(erradas, p).toEqual([]);
    }
  }, 400000);
});
describe('o alistamento', () => {
  it('a cena chega na idade de cada país (18 em Israel, 20 na Turquia, 25 na Ucrânia), e não antes nem depois', () => {
    const a = CATALOGO.find(x => x.id === 'mil_alistamento')!;
    for (const p of NOVOS) {
      const m = perfilDoPais(p).militar;
      if (m.servico === 'voluntario') continue;
      expect(m.idade, p).toBeGreaterThanOrEqual(a.idade[0]);
      expect(m.idade, p).toBeLessThanOrEqual(a.idade[1]);
      for (const [i, vale] of [[m.idade - 1, false], [m.idade, true], [m.idade + 1, false]] as const) {
        const v = nascer(p); v.t = v.eu.tNasc + i * 12 + 1;
        expect(a.quando!(contexto(v, criarRng(1))), `${p} aos ${i}`).toBe(vale);
      }
    }
  });
});
it('o boato do fim do namoro é uma frase inteira', () => {
  expect(oQue({ texto: 'Veronika terminou o namoro com você' })).toBe('Veronika terminou o namoro com você');
  expect(oQue({ texto: 'foi promovido' })).toBe('você foi promovido');
});

describe('os conflitos', () => {
  it('os reais têm data em ordem, não passam de 2026 e só citam países com perfil', () => {
    expect(new Set(CONFLITOS_REAIS68.map(c => c.id)).size).toBe(CONFLITOS_REAIS68.length);
    for (const c of CONFLITOS_REAIS68) {
      expect(c.de[0] * 12 + c.de[1]).toBeLessThanOrEqual(c.ate[0] * 12 + c.ate[1]);
      expect(c.ate[0]).toBeLessThanOrEqual(2026);
      expect(NOVOS).toContain(c.pais);
    }
  });
  it('o futuro é o mesmo para a mesma vida, muda de mundo para mundo, não se sobrepõe e não cita outro país', () => {
    for (const p of PAISES_COM_TENSAO68) {
      const a = conflitosFuturos68('m1', p, 2110);
      expect(conflitosFuturos68('m1', p, 2110)).toEqual(a);
      expect(conflitosFuturos68('m1', p, 2060)).toEqual(a.filter(c => c.de[0] <= 2060));
      for (let i = 1; i < a.length; i++) expect(a[i].de[0]).toBeGreaterThan(a[i - 1].ate[0]);
      for (const c of a) { expect(c.real).toBe(false); expect(c.nome).toMatch(/^(a tensão na fronteira|o conflito na fronteira|a guerra)$/); }
    }
    expect(conflitosFuturos68('m1', 'IL', 2110)).not.toEqual(conflitosFuturos68('m2', 'IL', 2110));
  });
  it('a frequência: Israel e Iraque vivem mais conflitos que o Catar, e a paz é a maior parte do tempo em todos', () => {
    const anos = (p: string) => { let n = 0; for (let m = 0; m < 60; m++) for (let a = 2028; a < 2098; a++) if (conflitoNoAno68(`x${m}`, p, a)) n++; return n / (60 * 70); };
    expect(anos('IL')).toBeGreaterThan(anos('QA'));
    expect(anos('IQ')).toBeGreaterThan(anos('QA'));
    for (const p of PAISES_COM_TENSAO68) expect(anos(p), p).toBeLessThan(0.35);
  });
  it('fora desses países não há conflito nem envio novo (Brasil, Portugal)', () => {
    for (const p of ['BR', 'PT']) for (let a = 1970; a < 2100; a++) { expect(conflitoNoAno68('m', p, a)).toBeUndefined(); expect(enviosDoConflito68({ id: 'm' }, p, a)).toEqual([]); }
  });
  it('a Ucrânia está em guerra em 2026, convoca aos 25, e ninguém de fora é mandado para lá', () => {
    expect(conflitoNoAno68('m', 'UA', 2026)?.id).toBe('ua_2022');
    expect(perfilDoPais('UA').militar.idade).toBe(25);
    for (let a = 2022; a < 2026; a++) for (const p of ['US', 'GB', 'FR', 'DE', 'PL', 'NL']) for (const e of enviosDoConflito68({ id: 'm' }, p, a)) expect(e.id).not.toMatch(/ua_/);
  });
  it('em 2026 só os Estados Unidos entraram na guerra: a coalizão não manda britânicos', () => {
    expect(enviosDoConflito68({ id: 'm' }, 'US', 2026)).toHaveLength(1);
    expect(enviosDoConflito68({ id: 'm' }, 'GB', 2026)).toEqual([]);
  });
});

describe('as cenas', () => {
  const ctx = (p: string, t: number, idadeAnos: number, natal = p) => {
    const v = nascer(natal); v.moradia.municipioId = cidade(p); v.t = t; v.eu.tNasc = t - idadeAnos * 12; entrarNaVida(v);
    return contexto(v, criarRng(5));
  };
  it('a sirene só toca em país em guerra; o e-mail do consulado só vai a quem é de fora', () => {
    const t = 2026 * 12 + 5;
    expect(conflitoNoMes68('x', 'IR', t)?.id).toBe('ir_2026');
    expect(cena('c68_sirene').quando!(ctx('IR', t, 30))).toBe(true);
    expect(cena('c68_sirene').quando!(ctx('TR', t, 30))).toBe(false);
    expect(cena('c68_sirene').quando!(ctx('BR', t, 30))).toBe(false);
    expect(cena('c68_ficar_ou_ir').quando!(ctx('AE', t, 30, 'BR'))).toBe(true);
    expect(cena('c68_ficar_ou_ir').quando!(ctx('AE', t, 30))).toBe(false);
  });
  it('toda opção resolve com texto, sem buraco, e a memória é português inteiro', () => {
    const t = 2026 * 12 + 5;
    for (const a of ACONTECIMENTOS_68) {
      if (a.tipo !== 'decisao') continue;
      for (const p of ['IR', 'IL', 'AE', 'SA', 'QA']) {
        const c = ctx(p, t, 28, 'BR');
        const partes = [typeof a.titulo === 'string' ? a.titulo : a.titulo(c), a.texto(c)];
        for (const o of a.opcoes) {
          partes.push(typeof o.texto === 'string' ? o.texto : o.texto(c), o.consequencia?.(c) ?? '');
          const r = o.resolver(c); partes.push(r.texto, r.memoria ?? '');
        }
        const s = partes.join(' ');
        expect(s, a.id).not.toMatch(/undefined|NaN|\[object|\b(da a|do o|de a|de o|na a|no o|em a|em o) /);
      }
    }
  });
});
