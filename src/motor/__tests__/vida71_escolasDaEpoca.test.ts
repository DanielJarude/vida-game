/** VIDA 71 · a escola, a faculdade, o ofício, a farda, a carteira e a dívida de cada época: vidas de 1910 a 1970, varridas atrás do que ainda não existia. */
import { writeFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { avancarAno } from '../ano';
import { CURSOS } from '../dados/cursos';
import { nomeDaForca } from '../dados/forcas';
import { OCUPACOES, ocupacao } from '../dados/ocupacoes';
import { textoDaEpoca } from '../eras/base/anacronismos';
import { credito71, nomeDaDivida71 } from '../eras/base/credito71';
import { falaDoExame } from '../eras/base/ensino71';
import { PATRONOS_DESDE } from '../eras/base/escolas71';
import { CURSO_NORMAL, cursoExiste } from '../eras/base/profissoes';
import { carregarMundo } from '../mundo/carregar';
import { regrasDaVida } from '../mundo/regras';
import { educacaoDaVida, entrarNaVida } from '../mundo/vida';
import { idade } from '../nucleo';
import { interpretar } from '../save';
import { habilitacaoDaVida } from '../sistemas/autoescola';
import { instituicoesTecnicas, rotaTecnica } from '../sistemas/ensinoTecnico';
import { novaMatricula, opcoesDeCurso } from '../sistemas/escola';
import { instituicaoAtual } from '../sistemas/formacao';
import { opcoes129 } from '../sistemas/estudos129';
import { alvosDoEnem } from '../sistemas/relevancia';
import { elegibilidade } from '../sistemas/trabalho';
import { estimativaParaCurso, proximoPassoVestibular } from '../sistemas/vestibular';
import { forcaProvavel } from '../sistemas/militar';
import { anoDe } from '../tempo';
import type { Vida } from '../tipos';
import { disponibilidadeFarda403 } from '../v40/farda/farda403';
import { responderTudo } from './ajuda';
import { jovem71 } from './vida71_jovemAjuda';

/** O que não cabe antes do ano (só no Brasil). */
const SO_DEPOIS: [RegExp, number][] = [
  [/instituto federal/i, 2008], [/universidade federal/i, 1965], [/escola técnica federal/i, 1965], [/Sistema S\b/, 1990], [/SENAI/, 1942], [/SENAC/, 1946],
  [/Publicidade/i, 1950], [/curso de Psicologia|^Psicologia/i, 1950], [/olimpíada de matemática/i, 1977], [/cursinho/i, 1950], [/not?as? de corte|(abaixo|perto|longe) do corte|\(corte ~/i, 1969],
  [/vestibular/i, 1915], [/\bEnem\b|\bSisu\b|ProUni|\bFIES\b/i, 1998], [/empresa júnior/i, 1988], [/escola (municipal|estadual)\b/i, 1972], [/ensino fundamental/i, 1997],
  [/autoescola/i, 1998], [/\bDetran\b/, 1966], [/Aeronáutica|Força Aérea/, 1941], [/cartão de crédito|cheque especial|dívida do cartão|fatura do cartão/i, 1968], [/cadastro de devedores/i, 1955],
  [/Magistério|do software|Sistemas/, 1970], [/recicláve/i, 1990], [/\b(júnior|pleno|plena|sênior)\b/i, 1980], [/operador[a]? de (produção|caixa)/i, 1980], [/analista|telemarketing|aplicativo/i, 1950], [/do fundamental/i, 1997],
  [/Paulo Freire|Darcy Ribeiro/, 1998], [/Chico Mendes/, 1989], [/Zumbi dos Palmares/, 1997], [/Nise da Silveira/, 2000]
];
const escola = (v: Vida): string => instituicaoAtual(v)?.nome ?? '';
const relida = (v: Vida): Vida => { const r = interpretar(JSON.stringify(v)); if (r.tipo !== 'ok') throw new Error(r.tipo); entrarNaVida(r.vida); return r.vida; };
const erros: string[] = [], tudo: string[] = [];
function conferir(onde: string, ano: number, textos: (string | undefined)[]): void {
  for (const t of textos) {
    if (!t) continue;
    tudo.push(`${ano} ${onde}: ${t}`);
    for (const [re, desde] of SO_DEPOIS) if (ano < desde && re.test(t)) erros.push(`${ano} ${onde} [${re.source}]: ${t}`);
    for (const [quem, desde] of Object.entries(PATRONOS_DESDE)) if (ano < desde && new RegExp(`(Escola|Escolar|Ginásio|Colégio|Grau) ${quem}`).test(t)) erros.push(`${ano} ${onde} [patrono]: ${t}`);
  }
}
const superiores = CURSOS.filter(c => c.nivel === 'superior').map(c => c.id);
/** O que as telas de estudo, trabalho, dinheiro e farda mostrariam desta vida, neste ano. */
function varrer(onde: string, v: Vida): void {
  entrarNaVida(v);
  const ano = anoDe(v.t), ed = educacaoDaVida(v), h = habilitacaoDaVida(v);
  conferir(`${onde} escola`, ano, [...Object.values(ed.inst), ed.nome, ed.sistemaDeVagas, ...Object.values(v.educacao.escolas ?? {}), instituicaoAtual(v)?.nome, instituicaoAtual(v)?.descricao]);
  conferir(`${onde} técnica`, ano, [...instituicoesTecnicas(v.moradia.municipioId).map(i => i.nome), rotaTecnica('BR').via]);
  if (idade(v) >= 15) {
    const ops = opcoesDeCurso(v);
    conferir(`${onde} curso`, ano, ops.flatMap(o => [o.curso.nome, textoDaEpoca(v, o.curso.descricao), novaMatricula(v, o).instituicao, o.observacao, o.veredito.motivo]));
    for (const id of superiores) conferir(`${onde} faculdade ${id}`, ano, opcoes129(v, id).flatMap(o => [o.curso.nome, o.nomeProcesso, o.inst?.nome, falaDoExame(o.veredito.motivo ?? '')]));
    conferir(`${onde} estimativa`, ano, alvosDoEnem(v, 9).flatMap(a => { const e = estimativaParaCurso(v, a.curso); return [a.curso.nome, e.frase, proximoPassoVestibular(v, e)]; }));
    if (ano >= 1915) expect(ops.some(o => o.curso.nivel === 'superior'), `${ano} ${onde}: a faculdade continua aberta`).toBe(true);
    expect(ops.some(o => o.curso.nivel === 'tecnico'), `${ano} ${onde}: o ofício continua aberto`).toBe(true);
  }
  conferir(`${onde} gente`, ano, Object.values(v.pessoas).filter(p => p.vivo).flatMap(p => [p.ocupacao, p.formacao]));
  conferir(`${onde} carteira`, ano, [h.a, h.escola, h.naEscola, h.frase]);
  conferir(`${onde} dívida`, ano, [...v.financas.dividas.map(d => nomeDaDivida71(v, d.descricao)), ...Object.values(credito71(v)).flatMap(x => (typeof x === 'string' ? [x.replace('cadastro de devedores', '')] : Array.isArray(x) ? x : [x('$ 10')])), ...[v.financas.extrato, v.financas.extratoAberto].flatMap(e => e?.linhas.map(l => l.rotulo) ?? [])]);
  conferir(`${onde} farda`, ano, [nomeDaForca(forcaProvavel(v))]);
}

beforeAll(async () => { await carregarMundo(); }, 120000);
describe('A escola, o ofício e o dinheiro de cada época', () => {
  it('vidas de 1910 a 1970: nada do que ainda não existia', () => {
    const QUEM = [['sao-paulo-sp', 'media', 'feminino'], ['tarauaca-ac', 'vulneravel', 'masculino'], ['recife-pe', 'trabalhadora', 'feminino'], ['rio-de-janeiro-rj', 'alta', 'masculino']] as const;
    for (let ano = 1910; ano <= 1970; ano += 5) for (const [k, i] of [7, 12, 16, 18].entries()) {
      if (ano - i < 1900) continue; // as vidas de época começam em 1900
      const [municipioId, classe, genero] = QUEM[(k + ano / 5) % 4];
      varrer(`${municipioId}/${i}`, jovem71(i, { semente: ano + i, era: true, ano: ano - i, municipioId, classe, genero }));
    }
    if (process.env.DUMP71) writeFileSync(process.env.DUMP71, [...new Set(tudo)].join('\n'));
    expect([...new Set(erros)].slice(0, 60)).toEqual([]);
  }, 600000);

  it('uma vida inteira, de 1912 a 1970: a biografia, ano a ano, só fala do que havia', () => {
    erros.length = 0;
    for (const [semente, municipioId, classe] of [[7, 'sao-paulo-sp', 'media'], [8, 'recife-pe', 'trabalhadora'], [9, 'tarauaca-ac', 'vulneravel']] as const) {
      let v = jovem71(6, { semente, era: true, ano: 1912, municipioId, classe }), lidas = 0;
      while (!v.morte && anoDe(v.t) < 1970) {
        v = responderTudo(avancarAno(v).vida);
        for (const e of v.biografia.slice(lidas)) conferir(`vida ${semente} aos ${idade(v)}`, anoDe(e.t), [e.texto]);
        lidas = v.biografia.length;
        if (idade(v) % 6 === 0) varrer(`vida ${semente}`, v);
      }
    }
    expect([...new Set(erros)].slice(0, 60)).toEqual([]);
  }, 600000);

  it('quem quer estudar tem por onde: a escola normal forma a professora, o curso comercial forma o guarda-livros', () => {
    const v = jovem71(18, { semente: 21, era: true, ano: 1917, municipioId: 'sao-paulo-sp', classe: 'media' });
    entrarNaVida(v); v.educacao.escolaridade = 'medio'; v.educacao.basica = undefined;
    const normal = opcoesDeCurso(v).filter(o => o.curso.id === CURSO_NORMAL);
    expect(normal.length).toBeGreaterThan(0);
    expect(normal[0].curso.nome).toMatch(/^Curso normal/); expect(normal.map(o => novaMatricula(v, o).instituicao).join()).toMatch(/escola normal/);
    const dar = (id: string, area: string) => v.educacao.concluidos = [{ cursoId: id, nome: id, nivel: 'tecnico', area, instituicao: 'x', tFim: v.t, desempenho: 70 } as never];
    v.eu.tNasc = v.t - 30 * 12;
    const falta = (id: string) => elegibilidade(v, ocupacao(id)).motivo ?? '';
    expect(falta('professor_fund')).toMatch(/[Cc]urso técnico|normal/);
    dar(CURSO_NORMAL, 'educacao'); expect(falta('professor_fund')).not.toMatch(/[Cc]urso|[Ff]orma/);
    expect(cursoExiste(v, 'contabeis')).toBe(false); expect(cursoExiste(v, 'tec_contabilidade')).toBe(true);
    dar('tec_contabilidade', 'contabilidade'); expect(falta('contador')).not.toMatch(/[Cc]urso|[Ff]orma/);
    expect(ocupacao('contador').nome[1]).toBe('guarda-livros');
  }, 400000);

  it('a farda, a carteira e a dívida nas viradas', () => {
    const em = (ano: number, municipioId = 'natal-rn') => { const v = jovem71(19, { semente: ano, era: true, ano: ano - 19, municipioId, genero: 'masculino' }); entrarNaVida(v); return v; };
    const ar = (v: Vida) => { v.trabalho.atual = undefined; v.caminhos.militar = undefined; return disponibilidadeFarda403(v, { o: 'farda403', acao: 'forca', forca: 'aeronautica' }).motivo ?? 'pode'; };
    expect(ar(em(1935))).toMatch(/ainda não existe/); expect(ar(em(1950))).toBe('pode');
    const us = em(1940, 'us:bozeman'); expect(ar(us)).toMatch(/ainda não existe/);
    const antes = regrasDaVida(em(1990)).direcao, depois = regrasDaVida(em(1999)).direcao;
    expect([antes.autoescolaObrigatoria, antes.provisoria, antes.plena, depois.autoescolaObrigatoria]).toEqual([false, undefined, 18, true]);
    expect(credito71(em(1950)).descricao).toMatch(/Fiado/); expect(credito71(em(1975)).descricao).toMatch(/Cartão/);
  }, 400000);

  it('o save antigo fica com a escola que mostrava; a vida de hoje não muda', () => {
    const v = jovem71(12, { semente: 31, era: true, ano: 1930, municipioId: 'sao-paulo-sp', classe: 'trabalhadora' });
    entrarNaVida(v);
    const nome = escola(v); expect(nome).toMatch(/Ginásio|Grupo|Colégio|Externato/);
    expect(escola(relida(v))).toBe(nome);
    const velho = JSON.parse(JSON.stringify(v)) as Vida; delete velho.educacao.escolas;
    const x = relida(velho), guardado = escola(x);
    x.t += 12; entrarNaVida(x); expect(escola(x)).toBe(guardado);

    const h = jovem71(17, { semente: 3 }); entrarNaVida(h);
    expect(h.educacao.escolas).toBeUndefined();
    expect(escola(h)).toMatch(/Escola|Colégio/); expect(educacaoDaVida(h).inst.tecnico).toMatch(/instituto federal/i);
    expect(OCUPACOES.find(o => o.id === 'catador')!.nome).toEqual(['catador de recicláveis', 'catadora de recicláveis']);
    expect(ocupacao('dev_jr').nome[0]).toBe('desenvolvedor júnior'); expect(credito71(h).descricao).toBe('Cartão e cheque especial');
    expect(opcoesDeCurso(h).some(o => o.curso.id === CURSO_NORMAL)).toBe(false); expect(falaDoExame('abaixo do corte')).toBe('abaixo do corte');
  }, 400000);
});
