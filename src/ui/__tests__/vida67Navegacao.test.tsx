// @vitest-environment jsdom
/** VIDA 67 · a navegação: um modelo de abas, a Semana com página inicial, o título de cada seção, uma volta só (na mesma altura), as partes e as ligações. */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { App, precarregar } from '../App';
import { criarRng } from '../../motor/rng';
import { criarVida } from '../../motor/criacao';
import { avancarAno } from '../../motor/ano';
import { salvar } from '../../motor/save';
import type { Vida } from '../../motor/tipos';
import { DIVISOES_CAMINHOS, resolverDestino, rotuloDoLugar, SECOES_TEMPO, SECOES_VIDA, type Aba } from '../navegacao';
import { Partes67 } from '../v67/Partes67';
import { ligacoes67, type OndeLigacao67 } from '../v67/Ligacoes67';
import { Lista67 } from '../v67/Lista67';

let ultimaAltura = -1;
beforeAll(async () => { await precarregar(); });
beforeEach(() => {
  localStorage.clear();
  ultimaAltura = -1;
  history.replaceState(null, '', '#');
  Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
  window.scrollTo = ((x: ScrollToOptions) => { ultimaAltura = x?.top ?? 0; (window as { scrollY: number }).scrollY = ultimaAltura; }) as typeof window.scrollTo;
  const r = criarRng(20261223);
  vi.spyOn(Math, 'random').mockImplementation(() => r.next());
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const guardadas = new Map<number, Vida>();
function vida(idade: number): Vida {
  if (!guardadas.has(idade)) {
    let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
    for (let i = 0; i < idade; i++) { v = avancarAno(v).vida; v.momento = null; v.caminhos.pendente = undefined; }
    v.caminhos.processo = undefined;
    guardadas.set(idade, v);
  }
  return structuredClone(guardadas.get(idade)!);
}
function abrir(v: Vida) { salvar(v); render(<App />); fireEvent.click(screen.getByRole('button', { name: /Continuar/ })); }
const area = (nome: string) => fireEvent.click(screen.getAllByRole('button', { name: nome })[0]);
const main = () => screen.getByRole('main');

describe('VIDA 67 · um modelo de abas', () => {
  it('nenhuma tela do jogo desenha as próprias abas (só o componente, a página inicial, a agenda por dia e os aplicativos do celular)', () => {
    const livres = ['v67/Abas67.tsx', 'v31/Inicio31.tsx', 'jogo/Agenda.tsx', 'jogo/Redes.tsx', 'v15/celular/Celular.tsx', 'v19/conectada/Feed19.tsx'];
    const raiz = join(process.cwd(), 'src/ui'), fora: string[] = [];
    const andar = (d: string) => { for (const f of readdirSync(d)) { const c = join(d, f); if (statSync(c).isDirectory()) { if (f !== '__tests__') andar(c); } else if (f.endsWith('.tsx') && /role="tablist"/.test(readFileSync(c, 'utf8'))) fora.push(c.slice(raiz.length + 1).replace(/\\/g, '/')); } };
    andar(raiz);
    expect(fora.filter(f => !livres.includes(f))).toEqual([]);
  });
});

describe('VIDA 67 · a Semana', () => {
  it('abre numa página inicial; a seção abre com um toque; tocar em Semana de novo volta ao início', () => {
    abrir(vida(30));
    area('Semana');
    expect(within(main()).getByRole('heading', { name: 'Explorar a semana' })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'Hobbies' }));
    expect(within(main()).getByRole('heading', { level: 1 }).textContent).toBe('Hobbies');
    area('Semana');
    expect(within(main()).getByRole('heading', { name: 'Explorar a semana' })).toBeTruthy();
  });
  it('a torcida, o samba e o tiro têm seção própria, e Hobbies não os repete', () => {
    abrir(vida(30));
    area('Semana');
    fireEvent.click(screen.getByRole('tab', { name: 'Torcida e clubes' }));
    expect(screen.getByRole('heading', { name: 'Torcida organizada' })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'Escola de samba' }));
    expect(main().textContent).toMatch(/ficam no Rio de Janeiro e em São Paulo/);
    fireEvent.click(screen.getByRole('tab', { name: 'Clube de tiro' }));
    expect(screen.getByRole('heading', { name: 'Clube de tiro e caça' })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'Hobbies' }));
    expect(screen.queryByRole('heading', { name: /Torcida organizada|Clube de tiro/ })).toBeNull();
  });
  it('o bebê não ganha uma página cheia de coisas que não faz', () => {
    abrir(vida(1));
    area('Semana');
    expect(main().textContent).toMatch(/O tempo é de quem cuida de você/);
  });
});

describe('VIDA 67 · o título e a volta', () => {
  it('cada seção de Dinheiro e lugares diz o próprio nome, e só Casa fala de onde se mora', () => {
    abrir(vida(30));
    area('Dinheiro e lugares');
    for (const s of SECOES_VIDA) {
      fireEvent.click(screen.getByRole('tab', { name: s.rotulo }));
      const cabeca = document.querySelector('.cabeca-area')!;
      expect(cabeca.querySelector('h1')!.textContent).toBe(s.rotulo);
      if (s.id !== 'casa') expect(cabeca.textContent).not.toMatch(/Mora (de|com|na|no|num|numa)/);
    }
  });
  it('em Carreira há uma volta só, e as divisões não repetem "Minha trajetória"', () => {
    abrir(vida(30));
    area('Carreira');
    for (const d of DIVISOES_CAMINHOS.filter(x => x.id !== 'inicio')) {
      fireEvent.click(within(screen.getByRole('navigation', { name: 'Divisões de Carreira' })).getByRole('button', { name: d.rotulo }));
      expect(within(main()).getAllByRole('button', { name: /Minha trajetória/ })).toHaveLength(1);
    }
  });
  it('ir começa no alto; voltar devolve a altura em que se estava', async () => {
    abrir(vida(30));
    area('Dinheiro e lugares');
    act(() => { (window as { scrollY: number }).scrollY = 640; window.dispatchEvent(new Event('scroll')); });
    fireEvent.click(screen.getByRole('tab', { name: 'Cidade' }));
    expect(ultimaAltura).toBe(0);
    fireEvent.click(within(main()).getByRole('button', { name: 'Dinheiro e lugares' }));
    expect(ultimaAltura).toBe(640);
  });
});

describe('VIDA 67 · as partes', () => {
  it('todo destino com parte tem nome e cai num lugar que existe', () => {
    for (const d of ['concursos', 'politica', 'esporte', 'pistas', 'arte', 'fe', 'estresse', 'praticas', 'calendario', 'torcida', 'samba', 'tiro', 'casa_por_dentro'] as Aba[]) {
      const l = resolverDestino(d);
      expect(l.sub, d).toBeTruthy();
      expect(rotuloDoLugar(l), d).not.toMatch(/undefined/);
    }
  });
  it('uma parte que deixou de existir cai na que o estado pede; uma parte só não vira aba', () => {
    const p = (id: string) => ({ id, rotulo: id.toUpperCase(), ver: () => <p>{`tela ${id}`}</p> });
    const r = render(<Partes67 chave="x" rotulo="X" padrao="a" partes={[p('a'), p('b')]} />);
    fireEvent.click(r.getByRole('tab', { name: 'B' }));
    expect(r.getByText('tela b')).toBeTruthy();
    r.rerender(<Partes67 chave="x" rotulo="X" padrao="a" partes={[p('a'), p('c')]} />);
    expect(r.getByText('tela a')).toBeTruthy();
    r.rerender(<Partes67 chave="x" rotulo="X" padrao="a" partes={[p('a')]} />);
    expect(r.queryByRole('tablist')).toBeNull();
  });
  it('a lista longa diz quantos faltam e abre inteira', () => {
    render(<Lista67 itens={[...Array(12).keys()]} de={4} nome="ofertas">{v => <ul>{v.map(x => <li key={x}>{x}</li>)}</ul>}</Lista67>);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    fireEvent.click(screen.getByRole('button', { name: 'Mostrar mais 8 ofertas' }));
    expect(screen.getAllByRole('listitem')).toHaveLength(12);
  });
});

describe('VIDA 67 · as ligações', () => {
  const ONDE: OndeLigacao67[] = ['trabalho', 'publica', 'outros', 'submundo', 'dinheiro', 'pertences', 'viagens', 'cidade', 'campo', 'corpo', 'clubes', 'gente', 'redes'];
  it('em qualquer idade, com ou sem carreira no esporte, no máximo duas, e todas levam a outro lugar', () => {
    for (const i of [1, 9, 16, 30]) {
      const v = vida(i);
      for (const semCarreira of [true, false]) {
        const x = structuredClone(v); if (semCarreira) x.caminhos.esporte = undefined;
        for (const onde of ONDE) {
          const l = ligacoes67(x, onde);
          expect(l.length).toBeLessThanOrEqual(2);
          for (const y of l) { const alvo = resolverDestino(y.ir); expect([alvo.divisao, alvo.aba, alvo.secao], `${onde} → ${y.ir}`).not.toContain(SECOES_TEMPO.some(s => s.id === onde) || SECOES_VIDA.some(s => s.id === onde) || onde === 'trabalho' || onde === 'publica' || onde === 'outros' || onde === 'submundo' ? onde : '—'); }
        }
      }
    }
  });
});
