/** VIDA 66 · auditoria de esporte e trabalho: o atleta sem clube, as copas, o tênis de cada circuito, a concordância. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { entrarNaBase, ficarSemClube, linhaDaTemporada, nomeDeClube, profissionalizar, transferirPara } from '../sistemas/esporte';
import { campanhaPorExtenso } from '../sistemas/tecnico';
import { garantirFrente } from '../sistemas/frentes';
import { concordarVoce } from '../texto';
import { diaDaProvaCnh, perguntaAtual, processoCnh, responderPerguntaCnh } from '../sistemas/autoescola';
import { iniciarCnh } from '../sistemas/processos';
import { atletaAtivo42, esp42De, escolhasDo42, promotora42 } from '../v42/esporte/temporada42';
import { nomeDaFaseTorcida42, nomeDoStatus42 } from '../v42/esporte/torcida42';
import { variacaoDaSeletiva61 } from '../sistemas/roteiroSeletiva60';
import type { Dominio, PropostaDeClube, Temporada, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

function atleta(d: Dominio, genero: 'masculino' | 'feminino', semente = 6610, ano?: number): Vida {
  const base = adulto(22, { semente, genero, municipioId: 'sao-paulo-sp' });
  if (ano) { const i = base.t - base.eu.tNasc; base.t = ano * 12 + 3; base.eu.tNasc = base.t - i; }
  return transacao(base, x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 90, interesse: 95, meses: 140, auge: 95 });
    x.corpo.forma = 90;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, d, x.moradia.municipioId, nomeDeClube(x.moradia.municipioId, `s${semente}`, d));
    profissionalizar(x, criarRng(semente), 4);
  }).vida;
}

describe('VIDA 66 · o atleta sem clube', () => {
  it('sem contrato não joga, não treina com o grupo nem fala com a torcida; ao assinar de novo, volta tudo', () => {
    let v = atleta('futebol', 'masculino');
    const j = esp42De(v)!.jogos.find(y => !y.feito)!;
    const jogar = P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: escolhasDo42(v, j, 'coletivo')[1].id });
    expect(podeTentar(disponibilidade(v, jogar))).toBe(true);
    v = transacao(v, x => ficarSemClube(x, x.caminhos.esporte!)).vida;
    expect(v.caminhos.esporte!.fase).toBe('profissional');
    expect(atletaAtivo42(v)).toBeUndefined();
    expect(podeTentar(disponibilidade(v, jogar))).toBe(false);
    expect(podeTentar(disponibilidade(v, P({ o: 'esporte42', acao: 'torcida', torcida: 'comemorar' })))).toBe(false);
    v = transacao(v, x => transferirPara(x, x.caminhos.esporte!, { id: 'p', clube: 'Santos', municipioId: 'santos-sp', nivel: 4, meses: 24, salario: 30000, salarioTitular: 30000, espaco: 'titular', t: x.t, validaAte: x.t + 11, origem: 'mercado' } as PropostaDeClube)).vida;
    expect(atletaAtivo42(v)).toBeDefined();
    expect(esp42De(v)!.clube).toBe('Santos');
  });
  it('o tenista não tem clube e segue no circuito', () => {
    expect(atletaAtivo42(atleta('tenis', 'feminino'))).toBeDefined();
  });
});

describe('VIDA 66 · os torneios e o circuito', () => {
  it('a tenista joga o WTA; o tenista, o ATP; antes de 2009, sem os nomes de hoje', () => {
    const titulos = (g: 'masculino' | 'feminino', ano: number) => { const v = atleta('tenis', g, 6620, ano); v.caminhos.esporte!.nivel = 4; return esp42De(v)!.jogos.map(j => `${j.titulo} ${j.emJogo}`).join(' | '); };
    expect(titulos('feminino', 2024)).toContain('WTA');
    expect(titulos('feminino', 2024)).not.toMatch(/ATP|Masters/);
    expect(titulos('masculino', 2024)).toMatch(/ATP 500|Masters 1000/);
    expect(titulos('masculino', 1995)).not.toMatch(/ATP 500|Masters 1000/);
  });
  it('as promotoras têm nome em português em qualquer país', () => {
    for (const n of [1, 2]) expect(promotora42(n)).toMatch(/^uma promotora/);
  });
});

describe('VIDA 66 · a prova da carteira', () => {
  it('quem passa na teórica lê de onde vieram os acertos: as três que respondeu e as duas da apostila', () => {
    let passou = 0;
    for (let s = 0; s < 12; s++) transacao(adulto(20, { semente: 6640 + s }), (x, r) => {
      x.processos = []; iniciarCnh(x);
      const p = processoCnh(x)!;
      p.preparo = 3;
      diaDaProvaCnh(x, r, p);
      let res = responderPerguntaCnh(x, r, perguntaAtual(p)!.certa);
      while (res.continua) res = responderPerguntaCnh(x, r, perguntaAtual(p)!.certa);
      if (!p.teoricaOk) return;
      passou++;
      expect(res.texto).toMatch(/você acertou 3 das 3 que respondeu; das outras 2, que saem do estudo da apostila, [12]\. Total: [45] — aprovad/);
      expect(res.texto).not.toMatch(/acertos de 5/);
    });
    expect(passou).toBeGreaterThan(5);
  });
});

describe('VIDA 66 · número e gênero', () => {
  it('uma vitória, um empate, uma derrota, um torneio', () => {
    expect(campanhaPorExtenso(1, 1, 1)).toBe('1 vitória, 1 empate e 1 derrota');
    expect(campanhaPorExtenso(2, 0, 3)).toBe('2 vitórias, 0 empates e 3 derrotas');
    const v = atleta('tenis', 'feminino');
    expect(linhaDaTemporada(v, { ano: 2024, nivel: 1, partidas: 1, vitorias: 1, derrotas: 1, titular: 1, colocacao: 0, mesesFora: 0 } as unknown as Temporada, 'tenis')).toContain('1 torneio · 1 vitória e 1 derrota');
  });
  it('"você foi chamado" acompanha a vida; no masculino, o texto não muda', () => {
    expect(concordarVoce('masculino', 'Você foi chamado como levantador.')).toBe('Você foi chamado como levantador.');
    expect(concordarVoce('feminino', 'Você foi chamado como levantador.')).toBe('Você foi chamada como levantadora.');
    expect(concordarVoce('feminino', 'Você foi inscrito nos saltos.')).toBe('Você foi inscrita nos saltos.');
    for (const d of ['volei', 'natacao', 'basquete', 'futsal', 'atletismo'] as Dominio[]) for (let k = 0; k < 40; k++) expect(concordarVoce('feminino', variacaoDaSeletiva61(d, `v${k}`)!.comeco)).not.toMatch(/Você foi (chamado|inscrito)|como (levantador|armador|goleiro|ponteiro)\b/);
  });
  it('o vestiário e a torcida falam no gênero de quem joga', () => {
    const ela = atleta('volei', 'feminino'), ele = atleta('volei', 'masculino');
    const papeis = (v: Vida) => esp42De(v)!.grupo.map(p => p.papel);
    expect(papeis(ela)).toEqual(expect.arrayContaining(['a capitã', 'a veterana', 'a jovem da base']));
    expect(papeis(ele)).toEqual(expect.arrayContaining(['o capitão', 'o veterano', 'o jovem da base']));
    expect([nomeDoStatus42(ela, 'querido'), nomeDaFaseTorcida42(ela, 'recem')]).toEqual(['querida', 'Recém-chegada']);
    expect([nomeDoStatus42(ele, 'querido'), nomeDaFaseTorcida42(ele, 'recem')]).toEqual(['querido', 'Recém-chegado']);
  });
});
