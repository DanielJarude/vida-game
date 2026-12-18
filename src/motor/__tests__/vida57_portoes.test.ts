/** VIDA 57 · fase 2: todo portão fechado diz o que falta — com número, quando é número. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viver } from './ajuda';
import { adulto } from './cenarios';
import { deFrases57, deItens57, linhaDaFalta57, numero57, portaoBemDito57 } from '../v57/portoes/portao57';
import { LEITORES57, portoes57 } from '../v57/portoes/registro57';

beforeAll(async () => { await carregarMundo(); });

describe('o formato', () => {
  it('a falta de número só entra quando falta, e a linha diz o que se tem e o que se pede', () => {
    expect(numero57('Nome', 70, 68)).toEqual([]);
    const [f] = numero57('Nome no mercado', 52.4, 68, 'sobe com temporada boa');
    expect(f).toEqual({ o: 'Nome no mercado', tem: 52, precisa: 68, como: 'sobe com temporada boa' });
    expect(linhaDaFalta57(f)).toBe('Nome no mercado: 52 de 68. Sobe com temporada boa.');
  });
  it('lista vazia é portão aberto; item sem ok é falta', () => {
    expect(deFrases57('a', 'A', 'x', []).estado).toBe('aberto');
    expect(deFrases57('a', 'A', 'x', ['dois anos de casa']).faltas[0].o).toBe('Dois anos de casa');
    expect(deItens57('a', 'A', 'x', [{ ok: true, texto: 'ter 26' }, { ok: false, texto: 'ser piloto' }])).toMatchObject({ estado: 'falta', faltas: [{ o: 'ser piloto' }] });
  });
  it('portão fechado sem motivo não é bem dito', () => {
    expect(portaoBemDito57({ id: 'a', nome: 'A', area: '', onde: '', estado: 'falta', faltas: [] })).toBe(false);
    expect(portaoBemDito57({ id: 'a', nome: 'A', area: '', onde: '', estado: 'espera', faltas: [] })).toBe(false);
    expect(portaoBemDito57({ id: 'a', nome: 'A', area: '', onde: '', estado: 'espera', faltas: [], quando: 'em março de 2031' })).toBe(true);
    expect(portaoBemDito57({ id: 'a', nome: 'A', area: '', onde: '', estado: 'nao_existe', faltas: [] })).toBe(false);
  });
});

describe('o registro', () => {
  it('em 10 vidas inteiras, nenhum portão fechado fica sem dizer por quê; os ids não se repetem', () => {
    let vistos = 0;
    const areas = new Set<string>();
    for (let s = 1; s <= 10; s++) {
      let v = nova({ semente: s * 13, municipioId: s % 2 ? 'sao-paulo-sp' : 'salvador-ba' });
      for (let k = 0; k < 90 && !v.morte; k++) {
        v = viver(v, 1);
        const lista = portoes57(v);
        expect(new Set(lista.map(p => p.id)).size).toBe(lista.length);
        for (const p of lista) { expect(portaoBemDito57(p), `${p.id}: ${JSON.stringify(p)}`).toBe(true); expect(p.onde.length).toBeGreaterThan(3); areas.add(p.area); vistos++; }
      }
    }
    expect(vistos).toBeGreaterThan(50);
    expect(areas.has('Trabalho')).toBe(true);
    expect(LEITORES57.length).toBeGreaterThanOrEqual(10);
  });

  it('a convocação diz o olhar da comissão em número e o que o faz subir', () => {
    const v = adulto(24, { semente: 9, genero: 'masculino' });
    const base = { ano: 2040, nivel: 4, posicao: 'meia', partidas: 30, titular: 26, gols: 4, assistencias: 5, colocacao: 8 };
    v.caminhos.esporte = { modalidade: 'futebol', fase: 'profissional', clube: 'Clube Teste', nivel: 4, tInicio: v.t - 60, tFase: v.t - 48, lesoes: 0, municipioId: v.moradia.municipioId, reputacao: 40, temporadas: [{ ...base, nota: 6.4 }] } as never;
    const p = portoes57(v).find(x => x.id === 'selecao')!;
    expect(p.estado).toBe('falta');
    expect(p.nome).toMatch(/seleção/);
    expect(typeof p.faltas[0].tem).toBe('number');
    expect(p.faltas[0].precisa).toBe(76);
    expect(p.faltas[0].tem as number).toBeLessThan(76);
    expect(p.faltas[0].como).toMatch(/temporada boa/);
    // Com nome e temporada de craque, o portão abre e aparece o seguinte (a titularidade).
    const e = v.caminhos.esporte as unknown as { reputacao: number; temporadas: unknown[] };
    e.reputacao = 95;
    e.temporadas = [{ ...base, nota: 8.6, gols: 14, assistencias: 16, colocacao: 1 }];
    const depois = portoes57(v);
    expect(depois.find(x => x.id === 'selecao')!.estado).toBe('aberto');
    expect(depois.some(x => x.id === 'selecao_titular')).toBe(true);
  });
});

describe('VIDA 57 · os portões que faltavam: o edital e o nome', () => {
  it('quem estuda para concurso lê cada cargo da área: o que falta, que está aberto, ou o ano em que o edital abre', async () => {
    const { proximoEdital57 } = await import('../v57/portoes/registro57');
    const { anoDe } = await import('../tempo');
    const { transacao } = await import('../nucleo');
    let comData = 0, total = 0;
    for (const foco of ['administrativo', 'policial', 'educacao', 'fiscal'] as const) {
      const v = transacao(adulto(24, { semente: 571, municipioId: 'campinas-sp' }), x => { x.caminhos.concurso.foco = foco; }).vida;
      const ps = portoes57(v).filter(p => p.area === 'Concurso');
      expect(ps.length, foco).toBeGreaterThanOrEqual(1);
      for (const p of ps) {
        total++;
        expect(portaoBemDito57(p), `${p.id}: ${JSON.stringify(p)}`).toBe(true);
        expect(p.nome).toMatch(/^Edital: /);
        if (p.estado === 'espera') { comData++; const ano = proximoEdital57(v, p.id.replace('edital:', ''))!; expect(p.quando).toBe(`o edital abre em ${ano}`); expect(ano).toBeGreaterThan(anoDe(v.t)); }
        if (p.estado === 'aberto') expect(proximoEdital57(v, p.id.replace('edital:', ''))).toBe(anoDe(v.t));
        if (p.estado === 'falta') expect(p.faltas[0].o.length).toBeGreaterThan(8);
      }
    }
    expect(total).toBeGreaterThanOrEqual(6);
    expect(comData).toBeGreaterThanOrEqual(1);
    // Sem área de estudo escolhida, não há portão de edital.
    expect(portoes57(adulto(24, { semente: 571 })).filter(p => p.area === 'Concurso')).toEqual([]);
  });
  it('o nome: a próxima camada, com o reconhecimento que se tem e o que se pede', async () => {
    const { transacao } = await import('../nucleo');
    const v = transacao(adulto(30, { semente: 572 }), x => { x.notoriedade = { valor: 33, pico: 33, fonte: 'arte', t: x.t, origens: { arte: 33 } }; }).vida;
    const p = portoes57(v).find(q => q.area === 'Fama')!;
    expect(p).toMatchObject({ id: 'nome:pais', nome: 'Ser conhecido no país', estado: 'falta', onde: 'Você › Fama' });
    expect(p.faltas[0]).toMatchObject({ o: 'Reconhecimento', tem: 33, precisa: 50 });
    expect(portaoBemDito57(p)).toBe(true);
    expect(portoes57(adulto(30, { semente: 572 })).some(q => q.area === 'Fama')).toBe(false);
  });
});
