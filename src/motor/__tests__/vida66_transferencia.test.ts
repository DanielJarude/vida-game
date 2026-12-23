/** VIDA 66 · trocar de clube troca a temporada: os jogos que faltam são os do clube novo; os jogados ficam com o antigo. */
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
import { executar, type Acao } from '../acoes';
import { emprestar, entrarNaBase, profissionalizar, transferirPara, voltarDoEmprestimo } from '../sistemas/esporte';
import { clubesNaDivisao, divisaoDoClube } from '../sistemas/ligas';
import { garantirFrente } from '../sistemas/frentes';
import { clubePorNome, clubesDoPais } from '../dados/clubes';
import { atletaAtivo42, calendario42, classicosDe42, esp42De, escolhasDo42, pesoDaLiga50 } from '../v42/esporte/temporada42';
import type { PropostaDeClube, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

function atleta(semente = 6601): Vida {
  return transacao(adulto(21, { semente, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), x => {
    garantirFrente(x, 'futebol');
    Object.assign(x.caminhos.frentes.futebol!, { habilidade: 92, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 90;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, 'futebol', x.moradia.municipioId, 'Flamengo');
    profissionalizar(x, criarRng(semente), 4);
  }).vida;
}
const proposta = (v: Vida, clube: string, origem: PropostaDeClube['origem'] = 'mercado'): PropostaDeClube => {
  const c = clubePorNome(clube, 'BR')!;
  return { id: 'p', clube, municipioId: c.cidade, nivel: divisaoDoClube(v, clube, 'BR'), meses: 24, salario: 30000, salarioTitular: 30000, espaco: 'titular', t: v.t, validaAte: v.t + 11, origem } as PropostaDeClube;
};
const ir = (v: Vida, clube: string) => transacao(v, x => transferirPara(x, x.caminhos.esporte!, proposta(x, clube))).vida;
const jogar = (v: Vida, n: number) => {
  for (let k = 0; k < n; k++) {
    const j = esp42De(v)!.jogos.find(y => !y.feito)!;
    v = executar(v, P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: escolhasDo42(v, j, 'coletivo')[1].id })).vida;
  }
  return v;
};
/** Um clube da segunda divisão, de outra cidade: tudo no calendário muda. */
const daSegunda = (v: Vida) => clubesNaDivisao(v, 3, 'Flamengo', 'BR').find(c => c.cidade !== 'rio-de-janeiro-rj')!.nome;

describe('VIDA 66 · a transferência e os jogos', () => {
  it('transferido antes do primeiro jogo (o calendário já existia): a temporada inteira é a do clube novo', () => {
    let v = atleta();
    esp42De(v);
    const novo = daSegunda(v);
    v = ir(v, novo);
    const x = esp42De(v)!;
    const liga = x.jogos.filter(j => !j.copa);
    const divisao = clubesNaDivisao(v, v.caminhos.esporte!.nivel, novo, 'BR').map(c => c.nome);
    expect(x.clube).toBe(novo);
    expect(liga).toHaveLength(5);
    for (const j of liga) { expect(j.adversario).not.toBe(novo); if (j.tipo !== 'classico') expect(divisao).toContain(j.adversario); }
    const cl = liga.find(j => j.tipo === 'classico');
    if (cl) expect(classicosDe42(novo, 'BR')).toContain(cl.adversario);
  });

  it('transferido no meio do ano: os jogados ficam com o clube antigo e não contam na tabela do novo', () => {
    let v = jogar(atleta(6602), 2);
    const antes = esp42De(v)!.jogos.filter(j => j.feito).map(j => j.id);
    const novo = daSegunda(v);
    v = ir(v, novo);
    const x = esp42De(v)!;
    expect(x.jogos.filter(j => j.feito).map(j => j.id)).toEqual(antes);
    expect(x.jogos.filter(j => j.feito).every(j => j.clube === 'Flamengo')).toBe(true);
    expect(new Set(x.jogos.map(j => j.id)).size).toBe(x.jogos.length);
    expect(x.jogos.filter(j => !j.copa)).toHaveLength(5);
    expect(pesoDaLiga50(x, x.ano)).toBe(0);
    v = jogar(v, 1);
    expect(esp42De(v)!.jogos.filter(j => j.feito)).toHaveLength(3);
  });

  it('emprestado e de volta: o calendário acompanha as duas mudanças', () => {
    let v = atleta(6603);
    esp42De(v);
    const novo = daSegunda(v);
    v = transacao(v, x => { emprestar(x, x.caminhos.esporte!, proposta(x, novo, 'emprestimo')); }).vida;
    expect(esp42De(v)!.jogos.every(j => j.adversario !== novo)).toBe(true);
    v = transacao(v, x => { esp42De(x); voltarDoEmprestimo(x, x.caminhos.esporte!); }).vida;
    const x = esp42De(v)!;
    expect(x.clube).toBe('Flamengo');
    expect(x.jogos.every(j => j.adversario !== 'Flamengo')).toBe(true);
  });

  it('save antigo que já trazia o calendário do clube anterior: conserta sozinho, uma vez', () => {
    let v = atleta(6604);
    const velho = structuredClone(esp42De(v)!.jogos.filter(j => !j.copa));
    const novo = clubesDoPais('BR').find(c => c.nome === velho[0].adversario)!.nome;
    v = ir(v, novo);
    v = transacao(v, y => { const x = esp42De(y)!; x.jogos = structuredClone(velho); delete x.calendarioDe; }).vida;
    const x = esp42De(v)!;
    expect(x.jogos.some(j => j.adversario === novo)).toBe(false);
    expect(x.calendarioDe).toBe(novo);
    const ids = JSON.stringify(x.jogos);
    expect(JSON.stringify(esp42De(v)!.jogos)).toBe(ids);
  });

  it('quem não troca de clube não tem o calendário mexido', () => {
    const v = atleta(6605);
    const x = esp42De(v)!;
    const antes = JSON.stringify(x.jogos);
    expect(JSON.stringify(esp42De(v)!.jogos)).toBe(antes);
    expect(calendario42(v, atletaAtivo42(v)!, x.ano)).toHaveLength(5);
  });
});
