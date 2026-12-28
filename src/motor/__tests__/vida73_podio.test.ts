/** VIDA 73 · ganhar vale: os Jogos, o Mundial, o Pan, o nacional e o cinturão deixam medalha ou título registrados. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar57';
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { viver } from './ajuda';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { entrarNaBase, profissionalizar } from '../sistemas/esporte';
import { garantirFrente } from '../sistemas/frentes';
import { contradicoesEsportivas } from '../sistemas/esportes129';
import { leituraDoPalmares } from '../sistemas/palmares';
import { deCompeticao73, escopo73, normalizarPodios73 } from '../sistemas/podio73';
import { ganharMedalha73, normalizarMedalhas73 } from '../sistemas/medalhas73';
import { esp42De, jogar42 } from '../v42/esporte/temporada42';
import { itensDaGaleria } from '../../ui/jogo/Galeria';
import type { Dominio, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
function atleta(d: Dominio, ano: number, semente: number, nivel: 1 | 2 | 3 | 4 = 4, hab = 99): Vida {
  return transacao(adulto(24, { semente, genero: semente % 2 ? 'masculino' : 'feminino', municipioId: 'rio-de-janeiro-rj' }), x => {
    const dt = ano * 12 + 1 - x.t; x.t += dt; x.eu.tNasc += dt;
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: hab, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 95;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, d, x.moradia.municipioId, `equipe de ${d}`);
    profissionalizar(x, criarRng(semente), nivel);
  }).vida;
}
/** Joga a agenda toda do ano (a escolha `k`). */
const jogarAno = (v: Vida, k = 'tudo') => transacao(v, x => { for (const j of [...esp42De(x)!.jogos]) jogar42(x, j.id, k); }).vida;

describe('VIDA 73 · o pódio que fica', () => {
  it.each(['natacao', 'atletismo', 'tenis'] as const)('%s: a medalha dos Jogos vai para a ficha, a galeria, a seleção e a conta', d => {
    let medalhas = 0;
    for (let s = 1; s <= 24 && medalhas < 4; s++) {
      const v0 = atleta(d, 2024, 7300 + s);
      expect(esp42De(v0)!.jogos.some(j => j.tipo === 'olimpiada')).toBe(true);
      const v = jogarAno(v0);
      const f = v.c42!.esp!.jogos.find(j => j.tipo === 'olimpiada')!.feito!;
      if (!f.medalha) { expect(itensDaGaleria(v).some(i => /Jogos Olímpicos/.test(i.nome))).toBe(false); continue; }
      medalhas++;
      const metal = ['', 'ouro', 'prata', 'bronze'][f.medalha];
      expect(leituraDoPalmares(v).medalhas.join()).toContain(`Medalha de ${metal} — Jogos Olímpicos de Paris`);
      expect(itensDaGaleria(v).some(i => i.metal === metal && /Jogos Olímpicos de Paris/.test(i.nome))).toBe(true);
      expect(v.caminhos.esporte!.selecao!.medalhas).toBeGreaterThanOrEqual(1);
      expect(f.texto).toMatch(/A medalha é sua: está na galeria e na ficha\. O comitê olímpico pagou R\$/);
      // E o ano fecha sem abrir os mesmos Jogos de novo.
      const w = viver(v, 1);
      expect(w.jogos57?.torneio?.id ?? '').not.toContain('jogos:');
      expect((w.caminhos.palmares ?? []).filter(c => c.ano === 2024 && /Jogos Olímpicos/.test(c.texto))).toHaveLength(1);
    }
    expect(medalhas).toBeGreaterThanOrEqual(2);
  });

  it('todo ouro da agenda, em qualquer competição, tem registro; nenhum título fica sem dono', () => {
    let ouros = 0;
    for (const d of ['natacao', 'atletismo', 'lutas'] as const) for (const [ano, s] of [[2023, 1], [2022, 2], [2019, 3], [2007, 4]] as const) for (const nivel of [2, 3, 4] as const) {
      const v = jogarAno(atleta(d, ano, 7400 + s * 10 + nivel, nivel));
      for (const j of v.c42!.esp!.jogos) {
        const ganhou = d === 'lutas' ? j.tipo === 'cinturao' && j.feito?.resultado === 'v' : j.feito?.col === 1 && !!escopo73(j.titulo);
        if (!ganhou) continue;
        ouros++;
        expect((v.caminhos.palmares ?? []).some(c => c.ano === ano && (c.tipo === 'titulo' || /^Medalha de ouro/.test(c.texto))), `${d} ${ano} ${j.titulo}`).toBe(true);
      }
      expect(contradicoesEsportivas(v), `${d} ${ano} ${nivel}`).toEqual([]);
    }
    expect(ouros).toBeGreaterThan(10);
  });

  it('os Jogos que ninguém jogou: ou abrem fase a fase, ou valem como foram; nunca os dois', () => {
    for (const d of ['natacao', 'tenis'] as const) for (let s = 1; s <= 5; s++) {
      const v = viver(atleta(d, 2024, 7500 + s), 1);
      const naAgenda = v.c42?.esp?.jogos.some(j => j.ano === 2024 && j.tipo === 'olimpiada') ?? false;
      const aberto = v.jogos57?.torneio?.ano === 2024;
      const naLista = (v.caminhos.palmares ?? []).filter(c => c.ano === 2024 && /Jogos Olímpicos/.test(c.texto)).length;
      expect(naAgenda && aberto).toBe(false);
      expect(naLista).toBeLessThanOrEqual(1);
    }
  });

  it('o calendário é o real: sem Jogos em 2020 nem no tênis de 1960; com Jogos em 2021', () => {
    const tem = (d: Dominio, ano: number) => esp42De(atleta(d, ano, 7600))!.jogos.some(j => j.tipo === 'olimpiada');
    expect(tem('natacao', 2020)).toBe(false);
    expect(tem('natacao', 2021)).toBe(true);
    expect(tem('tenis', 1960)).toBe(false);
  });

  it('a vida salva recupera a medalha que a história contou, uma vez só', () => {
    const v = transacao(atleta('natacao', 2025, 7701), x => {
      x.caminhos.esporte!.tInicio = 2020 * 12;
      x.biografia.push({ t: 2024 * 12 + 9, texto: 'Os Jogos Olímpicos: ouro, no lugar mais alto do pódio, com o tempo da vida.', relevancia: 'marco', tema: 'trabalho' } as never);
    }).vida;
    const w = structuredClone(v); normalizarPodios73(w); normalizarPodios73(w);
    expect(leituraDoPalmares(w).medalhas).toEqual(['2024 · Medalha de ouro — Jogos Olímpicos']);
    expect(itensDaGaleria(w).filter(i => i.metal === 'ouro' && /Jogos Olímpicos/.test(i.nome))).toHaveLength(1);
  });

  it('a medalha de fora do esporte profissional também vai para a galeria: a da escola, a do tiro e a da farda; a vida salva recupera a dela', () => {
    const v = adulto(24, { semente: 3 });
    v.educacao.vivencias = [{ tipo: 'olimpiada', t: v.t - 100, anos: 2, instituicao: 'escola', feito: 'medalha de prata (fase estadual)' }];
    normalizarMedalhas73(v); normalizarMedalhas73(v);
    expect(v.medalhas73).toHaveLength(1);
    ganharMedalha73(v, 'Olimpíada de matemática', 'de ouro', 'fase nacional');
    ganharMedalha73(v, 'Olimpíada de matemática', 'de ouro', 'fase nacional');
    v.armas40 = { armas: [], mira: 60, treinos: 9, provas: 1, medalhas: [{ ano: 2030, nivel: 'nacional', lugar: 2, modalidade: 'precisão' }], cacadas: 0, historico: [] };
    const g = itensDaGaleria(v);
    expect(g.filter(i => /^Olimpíada de matemática/.test(i.nome)).map(i => i.metal).sort()).toEqual(['ouro', 'prata']);
    expect(g.filter(i => i.id.startsWith('tiro:')).map(i => i.metal)).toEqual(['prata']);
    expect(new Set(g.map(i => i.id)).size).toBe(g.length);
  });

  it('a preposição certa no nome do troféu', () => {
    expect(['O US Open', 'Wimbledon', 'Um Masters 1000', 'os Jogos', 'a final do circuito'].map(deCompeticao73)).toEqual(['do US Open', 'de Wimbledon', 'de um Masters 1000', 'dos Jogos', 'da final do circuito']);
  });
});
