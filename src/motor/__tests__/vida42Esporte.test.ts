/** VIDA 42 · a temporada vivida do atleta: os cinco marcantes, a nota do ano, o grupo, a torcida, o circuito, a luta. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { viver } from './ajuda';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { executar, disponibilidade, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { entrarNaBase, profissionalizar } from '../sistemas/esporte';
import { garantirFrente } from '../sistemas/frentes';
import { clubesDoPais } from '../dados/clubes';
import { esp42De } from '../v42/esporte/temporada42';
import { statusDaTorcida42 } from '../v42/esporte/torcida42';
import type { Dominio, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);

function atleta(d: Dominio, nivel: 1 | 2 | 3 | 4, semente = 4201, hab = 90): Vida {
  return transacao(adulto(21, { semente, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: hab, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 90;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, d, x.moradia.municipioId, d === 'futebol' ? clubesDoPais('BR').find(c => c.nome === 'Flamengo')!.nome : `equipe de ${d}`);
    profissionalizar(x, criarRng(semente), nivel);
  }).vida;
}

describe('VIDA 42 · o atleta', () => {
  it('futebol: cinco jogos marcantes, na ordem, com escolha; o livro fecha e soma na nota do ano', () => {
    let v = atleta('futebol', 4);
    const x = esp42De(v)!;
    expect(x.familia).toBe('coletivo');
    // VIDA 50: os cinco da liga, mais o mata-mata da copa quando o time chega lá.
    expect(x.jogos.filter(j => !j.copa)).toHaveLength(5);
    expect(x.jogos.some(j => j.tipo === 'classico' || j.tipo === 'lider')).toBe(true);
    expect(x.grupo.length).toBeGreaterThanOrEqual(5);
    // Fora de ordem, não.
    expect(podeTentar(disponibilidade(v, P({ o: 'esporte42', acao: 'jogar', id: x.jogos[2].id, escolha: 'coletivo' })))).toBe(false);
    for (let n = 0; n < 12; n++) {
      const j = esp42De(v)!.jogos.filter(y => !y.feito).sort((a, b) => a.mes - b.mes)[0];
      if (!j) break;
      const a = P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: 'arriscar' });
      expect(podeTentar(disponibilidade(v, a))).toBe(true);
      v = executar(v, a).vida;
    }
    expect(esp42De(v)!.jogos.every(j => j.feito && j.feito.placar)).toBe(true);
    const ano = esp42De(v)!.ano;
    v = viver(v, 1);
    const l = v.c42!.esp!.livro.find(y => y.ano === ano && y.linhas.length);
    expect(l!.linhas.length).toBeGreaterThanOrEqual(5);
    expect(typeof l?.soma).toBe('number');
  });

  it('o ano sem decidir: os cinco são simulados e entram no livro', () => {
    let v = atleta('basquete', 3, 4202);
    const ano = esp42De(v)!.ano;
    v = viver(v, 1);
    const l = v.c42?.esp?.livro.find(y => y.ano === ano && y.linhas.length);
    expect(l?.linhas.every(x => /sem você decidir/.test(x.resultado))).toBe(true);
  });

  it('a torcida: o ídolo ganha apelido; quem beija o escudo e sai vira traidor; o ex-clube lembra', () => {
    let v = atleta('futebol', 4, 4203);
    const x = esp42De(v)!;
    x.torcida = 84;
    v = executar(v, P({ o: 'esporte42', acao: 'torcida', torcida: 'escudo' })).vida;
    let y = esp42De(v)!;
    expect(statusDaTorcida42(y.torcida)).toBe('idolo');
    for (const j of y.jogos) { y.torcida = 90; v = executar(v, P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: 'arriscar' })).vida; y = esp42De(v)!; }
    const antigo = y.clube!;
    expect(y.torcidas?.[antigo]?.apelido).toBeTruthy();
    // Sai para outro clube: a torcida antiga guarda a mágoa.
    v.caminhos.esporte!.clube = 'Vasco da Gama';
    y = esp42De(v)!;
    expect(y.clube).toBe('Vasco da Gama');
    expect(y.torcidas![antigo].relacao).toBeLessThan(70);
  });

  it('circuito: o pico se escolhe antes da primeira prova e pesa nela', () => {
    let v = atleta('natacao', 4, 4204);
    const x = esp42De(v)!;
    expect(x.familia).toBe('circuito');
    const alvo = x.jogos[4].id;
    v = executar(v, P({ o: 'esporte42', acao: 'grupo', grupo: 'pico', alvo })).vida;
    expect(esp42De(v)!.pico).toBe(alvo);
    expect(podeTentar(disponibilidade(v, P({ o: 'esporte42', acao: 'grupo', grupo: 'pico', alvo: x.jogos[3].id })))).toBe(false);
    for (const j of esp42De(v)!.jogos) v = executar(v, P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: 'consistente' })).vida;
    expect(esp42De(v)!.jogos.every(j => j.feito)).toBe(true);
    expect(esp42De(v)!.ranking).toBeGreaterThan(0);
  });

  it('a despedida: quem para de jogar ídolo ganha o jogo de despedida', () => {
    let v = atleta('futebol', 4, 4206);
    const x = esp42De(v)!;
    x.torcida = 92;
    v = executar(v, P({ o: 'esporte42', acao: 'torcida', torcida: 'autografos' })).vida;
    v = transacao(v, y => { y.caminhos.esporte!.fase = 'encerrada'; }).vida;
    v = viver(v, 1);
    expect(v.c42!.esp!.despedida).toBeDefined();
    expect(v.c42!.marcas.some(m => /despedida/.test(m.texto))).toBe(true);
  });

  it('luta: o corte de peso, o cartel e o ranking', () => {
    let v = atleta('lutas', 3, 4205);
    const x = esp42De(v)!;
    expect(x.familia).toBe('luta');
    v = executar(v, P({ o: 'esporte42', acao: 'grupo', grupo: 'corte', alvo: 'moderado' })).vida;
    for (const j of esp42De(v)!.jogos) v = executar(v, P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: 'pressao' })).vida;
    const c = esp42De(v)!.cartel!;
    expect(c.v + c.d).toBe(esp42De(v)!.jogos.length);
  });
});
