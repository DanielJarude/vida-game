// @vitest-environment jsdom
/** VIDA 70 · as telas dos gêmeos, da busca pela origem e do álbum da família. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import { disponibilidade, executar, type Acao } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import type { Vida } from '../../motor/tipos';
import { filhos } from '../../motor/nucleo';
import { registrarGemeos70 } from '../../motor/sistemas/familia';
import { segundoGemeo70 } from '../../motor/sistemas/gemeos70base';
import { vincular } from '../../motor/pessoas';
import { anoDosGemeos70 } from '../../motor/v70/gemeos70';
import { adulto, comFilho } from '../../motor/__tests__/cenarios';
import { nova, viverAte } from '../../motor/__tests__/ajuda';
import { precarregar } from '../App';
import { Album70 } from '../v70/Album70';
import { Gemeos70 } from '../v70/Gemeos70';
import { Origem70 } from '../v70/Origem70';

afterEach(cleanup);
beforeAll(async () => { await precarregar(); });
let ultima: Vida;
type Tela = (p: { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void }) => React.ReactNode;
function Palco({ v0, T, abrir }: { v0: Vida; T: Tela; abrir?: (id: string) => void }) {
  const [v, setV] = useState(v0); ultima = v;
  return <T vida={v} abrirPessoa={abrir} agir={a => { if (!podeTentar(disponibilidade(v, a))) return false; setV(executar(v, a).vida); return true; }} />;
}
const base = () => { const v = adulto(35, { semente: 21, municipioId: 'sao-paulo-sp' }); v.momento = null; delete v.fila; v.financas.conta = 50_000; for (const f of filhos(v)) { delete v.pessoas[f.id]; delete v.vinculos[f.id]; } return v; };

describe('gêmeos', () => {
  it('a decisão vem aberta, escolher muda o medidor e mostra o que houve; o rosto abre a página', () => {
    const v = base(), { p: a } = comFilho(v, 0, { casa: true, genero: 'feminino' });
    const b = segundoGemeo70(v, a, true, [undefined, undefined]);
    vincular(v, b, { parentesco: 'filho', origem: 'familia', proximidade: 80, convivio: ['casa'] });
    registrarGemeos70(v, a, b, 'Lia', 'Nina');
    anoDosGemeos70(v);
    let aberta = '';
    render(<Palco v0={v} T={Gemeos70} abrir={id => { aberta = id; }} />);
    expect(screen.getByText('Duas de uma vez')).toBeTruthy();
    expect(screen.getByText(/Gêmeas idênticas/)).toBeTruthy();
    const antes = ultima.gemeos70!.pares[0].va;
    fireEvent.click(screen.getByRole('button', { name: /Dar conta sem ajuda/ }));
    expect(ultima.gemeos70!.pares[0].va).toBeGreaterThan(antes);
    fireEvent.click(screen.getByRole('button', { name: /^Nina/ }));
    expect(aberta).toBe(b.id);
  });
  it('sem gêmeos, nada na tela', () => {
    const v = base(); v.gemeos70 = undefined; v.eu.gemeoDe = undefined;
    const { container } = render(<Palco v0={v} T={Gemeos70} />);
    expect(container.textContent).toBe('');
  });
});

describe('a origem', () => {
  it('das opções da dúvida às pistas, com o passo marcado', () => {
    let s = 4, v = viverAte(nova({ semente: s, adotado70: true, gemeo70: 'nao' }), 25);
    while (v.morte || v.justica?.prisao) v = viverAte(nova({ semente: s += 100, adotado70: true, gemeo70: 'nao' }), 25);
    v.momento = null; delete v.fila; v.financas.conta = 50_000;
    render(<Palco v0={v} T={Origem70} />);
    if (!screen.queryByText('A dúvida')) fireEvent.click(screen.getByRole('button', { name: /por adoção/ }));
    expect(screen.getByText('A dúvida').getAttribute('aria-current')).toBe('step');
    fireEvent.click(screen.getByRole('button', { name: /Procurar sem contar em casa/ }));
    expect(ultima.origem70!.etapa).toBe(1);
    expect(screen.getByText('As pistas').getAttribute('aria-current')).toBe('step');
    expect(screen.getByRole('button', { name: /Pedir o processo da adoção/ })).toBeTruthy();
  });
  it('a adoção escondida não deixa rastro na tela', () => {
    const v = viverAte(nova({ semente: 6, adotado70: true, gemeo70: 'nao' }), 12);
    v.fatos['adocao_escondida70'] = 0; v.origem70 = undefined;
    const { container } = render(<Palco v0={v} T={Origem70} />);
    expect(container.textContent).toBe('');
  });
});

it('o álbum: tocar numa pessoa mostra o retrato em várias idades, e as partes trocam', () => {
  const v = base(), { p } = comFilho(v, 20); p.nome = 'Davi';
  v.reliquias69 = [{ id: 'r1', tipo: 'relogio', nome: 'relógio de pulso', preco: 1800, donos: [{ nome: 'Antônio', de: 1958, ate: 2010 }], viu: [] }];
  render(<Palco v0={v} T={Album70} />);
  fireEvent.click(screen.getAllByRole('button').find(b => b.getAttribute('aria-pressed') !== null && b.textContent!.startsWith('Davi'))!);
  const lado = screen.getByRole('complementary', { name: 'Retrato de Davi' });
  expect(within(lado).getByText('9 anos')).toBeTruthy();
  expect(within(lado).getByText('20 anos')).toBeTruthy();
  fireEvent.click(screen.getByRole('tab', { name: 'O que passou de mão' }));
  expect(screen.getByText(/Foi de Antônio/)).toBeTruthy();
  fireEvent.click(screen.getByRole('tab', { name: 'As fotos' }));
  expect(screen.queryByRole('tab', { name: 'As vidas de antes' })).toBeNull();
});
