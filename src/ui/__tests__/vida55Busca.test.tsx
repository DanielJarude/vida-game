// @vitest-environment jsdom
/** VIDA 55 · bloco 3: a busca acha as carreiras que existiam escondidas, e cada uma diz o que falta (itens 29, 31, 54, 55, 62, 75–78, 83, 84, 93, 98, 104, 118). */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../../motor/mundo/carregar';
import { adulto } from '../../motor/__tests__/cenarios';
import { nova } from '../../motor/__tests__/ajuda';
import { trajetorias26 } from '../../motor/v26/carreira/trajetorias26';
import { buscarTrajetorias } from '../v26/central/buscaDeTrajetorias';
import { cabeNaSelecao55, proximaSelecao55, selecaoAberta55 } from '../../motor/v55/rumos/portas55';
import { faltaNoCrime55 } from '../../motor/v40/crime/crime40';
import { conteudoPorId } from '../../motor/conteudo/motor';
import { OCUPACOES } from '../../motor/dados/ocupacoes';
import { anoDe } from '../../motor/tempo';
import Trajetoria31 from '../v31/Trajetoria31';

beforeAll(async () => { await carregarMundo(); });
afterEach(cleanup);

describe('VIDA 55 · a busca de carreiras', () => {
  const casos: [string, string][] = [['samba', 'rumo_samba'], ['escola de samba', 'rumo_samba'], ['carnaval', 'rumo_samba'], ['bicho', 'crime_bicheiro'], ['banca', 'crime_bicheiro'], ['apontador', 'crime_bicheiro'],
    ['astronauta', 'rumo_astronauta'], ['nasa', 'rumo_astronauta'], ['diretor de cinema', 'rumo_cinema'], ['cinema', 'rumo_cinema'], ['filme', 'rumo_cinema'], ['torcida', 'rumo_torcida'], ['estelionato', 'crime_estelionatario'], ['traficante', 'crime_traficante']];
  for (const idade of [0, 11, 30]) it(`aos ${idade}, cada palavra das partidas de teste acha o seu caminho`, () => {
    const v = idade < 18 ? nova({ semente: 7, municipioId: 'rio-de-janeiro-rj' } as never) : adulto(idade, { semente: 7, municipioId: 'rio-de-janeiro-rj' });
    if (idade === 11) v.t = v.eu.tNasc + 11 * 12;
    for (const [q, id] of casos) expect(buscarTrajetorias(trajetorias26(v), q).slice(0, 5).map(t => t.id), q).toContain(id);
  });
  it('Caminhos mostra a carreira achada, com o que falta', () => {
    const v = adulto(30, { semente: 7, municipioId: 'rio-de-janeiro-rj' });
    render(<Trajetoria31 vida={v} irDivisao={() => {}} irPara={() => {}} />);
    fireEvent.change(screen.getByPlaceholderText(/Procurar/), { target: { value: 'astronauta' } });
    expect(document.querySelector('[data-trajeto="rumo_astronauta"]')).toBeTruthy();
    expect(screen.getByText(/O que você já tem e o que falta/)).toBeTruthy();
    expect(screen.queryByText(/Nenhum caminho com/)).toBeNull();
  });
});

const ENG = OCUPACOES.find(o => o.trilha === 'engenharia')!.id;
describe('VIDA 55 · as portas', () => {
  const engenheiro = () => {
    const v = adulto(30, { semente: 3, municipioId: 'sao-paulo-sp' });
    v.trabalho.atual = { ...(v.trabalho.atual ?? {}), ocupacaoId: ENG, empregador: 'Teste', salario: 8000, tInicio: v.t - 24, contrato: 'clt', carga: 'integral' } as never;
    v.educacao.concluidos.push({ cursoId: 'eng_mecanica', nivel: 'superior', area: 'engenharia', t: v.t - 60 } as never);
    return v;
  };
  it('quem cabe na seleção de astronautas a vê aberta dentro de quatro anos, na frente do sorteio', () => {
    const v = engenheiro();
    expect(cabeNaSelecao55(v)).toBeTruthy();
    let abriu = 0;
    for (let k = 0; k < 4; k++) { if (selecaoAberta55(v)) abriu++; v.t += 12; }
    expect(abriu).toBe(1);
    expect(conteudoPorId('espaco53_selecao')!.prioritario).toBe(true);
    expect(proximaSelecao55('BR', anoDe(v.t))).toBeGreaterThanOrEqual(anoDe(v.t));
  });
  it('sem diploma, a seleção não abre — e a tela diz por quê', () => {
    const v = engenheiro(); v.educacao.concluidos = [];
    expect(cabeNaSelecao55(v)).toBeUndefined();
    expect(trajetorias26(v).find(t => t.id === 'rumo_astronauta')!.faltam!.some(x => !x.ok && /diploma/.test(x.texto))).toBe(true);
  });
  it('o crime diz o que falta e não sobe dois degraus no mesmo ano', () => {
    const v = adulto(25, { semente: 3, municipioId: 'rio-de-janeiro-rj' });
    const ca = { id: 'bicheiro', degrau: 0, rep: 30, trabalhos: 5, desde: v.t } as never;
    expect(faltaNoCrime55(v, ca)).toEqual({ nome: 'gerente de banca', falta: 'falta 1 ano de casa' });
  });
});
