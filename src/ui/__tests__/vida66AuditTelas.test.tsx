// @vitest-environment jsdom
/** VIDA 66 · auditoria das telas: o que foi achado abrindo o jogo no navegador, uma prova por achado. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import '../../motor/sistemas/extrasCarregar64';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor, within } from '@testing-library/react';
import { precarregar } from '../App';
import { Folha } from '../comum';
import { adulto, comParceiro } from '../../motor/__tests__/cenarios';
import { nova, viverAte } from '../../motor/__tests__/ajuda';
import { transacao } from '../../motor/nucleo';
import { criarRng } from '../../motor/rng';
import { ocupacao } from '../../motor/dados/ocupacoes';
import { MARCAS } from '../../motor/dados/lojas';
import { contratar } from '../../motor/sistemas/trabalho';
import { rotuloFazerEmCasa } from '../../motor/sistemas/casaNoDia';
import { daMesmaMarca } from '../../motor/sistemas/lojas';
import { buscarIntencoes, GRUPO_DA_INTENCAO, MAPA_DE_INTENCOES, resolverDestino, rotuloDoLugar } from '../navegacao';
import Celular from '../v15/celular/Celular';
import { Cracha15 } from '../v15/carreira/Cracha15';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17';
import { barrasDaVida } from '../v31/StatusDaVida31';
import { Fim } from '../telas/Fim';
import { antesDasRedes66 } from '../eras/epoca';
import { PainelDaEpoca } from '../eras/PainelDaEpoca';
import { VidaPublica } from '../jogo/DivisoesCaminhos';
import { Tempo } from '../jogo/Tempo';
import type { Vida } from '../../motor/tipos';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const nada = () => undefined;
const sim = () => true;
const historica = () => viverAte(nova({ semente: 77, municipioId: 'sao-paulo-sp', ano: 1905, era: true }), 11);
/** Uma vida com uma conversa só, com mensagens já respondidas de tantos anos atrás. */
const comArquivo = (anosAtras: number[]): Vida => transacao(adulto(50, { semente: 662 }), x => {
  const { p } = comParceiro(x, {});
  // VIDA 70: só as conversas deste teste (o cenário pode trazer mensagem de alguém da família).
  for (const vin of Object.values(x.vinculos)) vin.chamado = undefined;
  x.celular15 = { ano: Math.floor(x.t / 12), msgs: [], arquivo16: anosAtras.map((a, k) => ({ id: `velha${k}`, t: x.t - a * 12, tipo: 'papo', de: p.id, texto: `Recado número ${k}.`, lida: true, resposta: { op: 'ok', t: x.t - a * 12, texto: 'Conversaram.' } })) } as never;
}).vida;
const celular = (vida: Vida) => render(<Celular vida={vida} agir={sim} aoFechar={nada} irPara={nada} irLugar={nada} abrirPessoa={nada} appInicial="mensagens" />);
const texto = () => document.body.textContent!;

describe('VIDA 66 · auditoria das telas', () => {
  it('Esc fecha só a folha de cima', () => {
    const baixo = vi.fn(), cima = vi.fn();
    const duas = (c: boolean) => <><Folha rotulo="De baixo" aoFechar={baixo}><button>a</button></Folha>{c && <Folha rotulo="De cima" aoFechar={cima}><button>b</button></Folha>}</>;
    const r = render(duas(true));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect([cima.mock.calls.length, baixo.mock.calls.length]).toEqual([1, 0]);
    r.rerender(duas(false));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect([cima.mock.calls.length, baixo.mock.calls.length]).toEqual([1, 1]);
  });

  it('nenhuma tela chama lazy() antes de importar react (o jogo não abria no servidor de desenvolvimento)', () => {
    const ruins: string[] = [];
    const ver = (d: string) => {
      for (const e of readdirSync(d, { withFileTypes: true })) {
        const p = join(d, e.name);
        if (e.isDirectory()) { if (e.name !== '__tests__') ver(p); continue; }
        if (!/\.tsx?$/.test(e.name)) continue;
        const t = readFileSync(p, 'utf8');
        const usa = t.search(/^(export )?const \w+ = lazy\(/m), imp = t.search(/from ['"]react['"]/);
        if (usa >= 0 && imp > usa) ruins.push(p);
      }
    };
    ver(join(process.cwd(), 'src/ui'));
    expect(ruins).toEqual([]);
  });

  it('a busca: toda intenção tem grupo, e a aparência e o salvar moram no Menu', () => {
    expect(MAPA_DE_INTENCOES.filter(x => !GRUPO_DA_INTENCAO[x.id]).map(x => x.id)).toEqual([]);
    for (const q of ['salvar o jogo', 'mudar a aparência do jogo']) {
      const x = buscarIntencoes(q)[0];
      expect(x.lugar.menu).toBe(true);
      expect(rotuloDoLugar(x.lugar)).toBe('Menu · O jogo');
    }
    expect(MAPA_DE_INTENCOES.map(x => JSON.stringify(x)).filter(x => /Tempo livre|"Você · |"História · /.test(x))).toEqual([]);
  });

  it('a marca com dois cadastros é uma só no filtro', () => {
    const dup = MARCAS.find((m, i) => MARCAS.findIndex(y => y.nome === m.nome) < i)!;
    const outra = MARCAS.find(m => m.nome === dup.nome && m.id !== dup.id)!;
    expect(daMesmaMarca(dup.id, outra.id)).toBe(true);
    expect(daMesmaMarca(dup.id, MARCAS.find(m => m.nome !== dup.nome)!.id)).toBe(false);
  });

  it('o preço do conserto diz que é dinheiro', () => {
    const v = adulto(30, { semente: 663 });
    expect(rotuloFazerEmCasa(v, 'consertar')).toMatch(/\(R\$\s?[\d.]+\)/);
  });

  it('as barras de Eu levam a uma tela diferente da página inicial de Eu', () => {
    const parados = barrasDaVida(adulto(30, { semente: 669 })).filter(b => { const l = resolverDestino(b.ir); return l.area === 'voce' && !l.voce; });
    expect(parados.map(b => b.id)).toEqual([]);
  });

  it('o crachá mostra o nome do lugar sem o artigo solto', () => {
    const v = transacao(adulto(33, { semente: 667 }), x => { contratar(x, criarRng(5), ocupacao('enfermeiro') ?? ocupacao('vendedor')); x.trabalho.atual!.empregador = 'o Centro Médico Coral'; }).vida;
    expect(render(<Cracha15 vida={v} />).container.querySelector('.cracha15__sub')!.textContent).toBe('Centro Médico Coral');
  });

  it('Vida pública abre nos concursos para quem não está na política; a política e as carreiras públicas ficam a um toque (VIDA 67)', async () => {
    const r = render(<VidaPublica vida={adulto(28, { semente: 664 })} agir={sim} irPara={nada} />);
    await waitFor(() => expect(document.getElementById('titulo-editais')).toBeTruthy());
    fireEvent.click(r.getByRole('tab', { name: 'Política' }));
    expect(document.getElementById('titulo-editais')).toBeNull();
    expect(r.getByRole('heading', { name: 'A política: como começa' })).toBeTruthy();
    fireEvent.click(r.getByRole('tab', { name: 'Concursos' }));
    await waitFor(() => expect(document.getElementById('titulo-editais')).toBeTruthy());
  });

  it('em 1916 não há aba de redes nem orelhão, e a moeda é "do tempo do Império"', () => {
    const v = historica();
    expect(antesDasRedes66(v)).toBe(true);
    expect(antesDasRedes66(adulto(30, { semente: 665 }))).toBe(false);
    const t = render(<Tempo vida={v} agir={sim} irPara={nada} aba="semana" irAba={nada} abrirPessoa={nada} />);
    expect(within(t.container).queryByRole('tab', { name: /Redes sociais/ })).toBeNull();
    t.unmount();
    const p = render(<PainelDaEpoca vida={v} />).container.textContent!;
    expect(p).toMatch(/a moeda do tempo do Império/);
    expect(p).not.toMatch(/orelhão|de o tempo/);
  });
});

describe('VIDA 66 · os pendentes da 65 (celular e tatuagem)', () => {
  it('a conversa parada há anos sai da lista, mas continua a um toque', () => {
    const r = celular(comArquivo([30, 20]));
    expect(document.querySelectorAll('.cel__fio').length).toBe(0);
    fireEvent.click(r.getByRole('button', { name: /Ver a conversa antiga/ }));
    expect(document.querySelectorAll('.cel__fio').length).toBe(1);
  });
  it('a conversa longa abre pelos balões mais novos; o resto fica em "mais antigas"', () => {
    const r = celular(comArquivo([30, 28, 25, 22, 20, 18, 15, 12, 9, 5, 1, 0]));
    fireEvent.click(document.querySelector('.cel__fio')!);
    expect(texto()).toContain('Recado número 11.');
    expect(texto()).not.toContain('Recado número 0.');
    fireEvent.click(r.getByRole('button', { name: 'Ver as 4 mais antigas' }));
    expect(texto()).toContain('Recado número 0.');
  });
  it('a tatuagem do rosto aparece no retrato do jogador, inclusive na tela do fim', () => {
    const v = transacao(adulto(30, { semente: 666 }), x => { x.eu.tatuagens = [{ id: 't1', desenho: 'estrela', local: 'cabeca', regiao: 'bochecha', lado: 'esq', t: x.t }] as never; }).vida;
    const so = render(<RetratoDoJogador17 vida={v} visual={v.eu.visual} genero={v.eu.genero} idade={30} tamanho={140} rotulo="eu" />);
    expect(so.container.querySelector('.retrato__tatuagens')).toBeTruthy();
    so.unmount();
    const morto = { ...v, morte: { t: v.t, causa: 'velhice', idade: 30 } } as unknown as Vida;
    expect(render(<Fim vida={morto} c={{} as never} />).container.querySelector('.retrato__tatuagens')).toBeTruthy();
  });
});
