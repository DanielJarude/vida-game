// @vitest-environment jsdom
/** VIDA 68 · as páginas: o cartão de decisão, o que ainda não dá, a coluna do lado, "Início" nas abas e as cores definidas. */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { useState } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { App, precarregar } from '../App';
import { executar, type Acao } from '../../motor/acoes';
import { criarRng } from '../../motor/rng';
import { criarVida } from '../../motor/criacao';
import { avancarAno } from '../../motor/ano';
import { salvar } from '../../motor/save';
import type { Vida } from '../../motor/tipos';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import { ResultadoNoLugar68, type NoLugar68 } from '../v68/contexto68';

beforeAll(async () => { await precarregar(); });
beforeEach(() => {
  localStorage.clear(); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');
  history.replaceState(null, '', '#'); window.scrollTo = () => {};
  const r = criarRng(20261224); vi.spyOn(Math, 'random').mockImplementation(() => r.next());
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

let guardada: Vida | undefined;
function vida(): Vida {
  if (!guardada) {
    let v = criarVida({ nome: 'Rita', sobrenome: 'Lopes', genero: 'feminino', municipioId: 'recife-pe', semente: 5 });
    for (let i = 0; i < 30; i++) { v = avancarAno(v).vida; v.momento = null; v.caminhos.pendente = undefined; }
    v.caminhos.processo = undefined; guardada = v;
  }
  return structuredClone(guardada);
}
const abrir = () => { salvar(vida()); render(<App />); fireEvent.click(screen.getByRole('button', { name: /Continuar/ })); };
const estilo = (valor: string) => ({ tipo: 'estilo', valor } as Acao);
const item = (id: string): Decisao68 => ({ id, titulo: `Caso ${id}`, corpo: <p>{`situação ${id}`}</p>, opcoes: [{ id: 'x', rotulo: `Resolver ${id}`, efeito: `efeito ${id}`, acao: estilo('apertado') }] });

function Mesa({ lugar, deu = true }: { lugar?: NoLugar68; deu?: boolean }) {
  const [ids, setIds] = useState(['a', 'b']);
  const m = <Decisoes68 vida={vida()} agir={() => { if (deu) setIds(x => x.slice(1)); return deu; }} itens={ids.map(item)} />;
  return lugar ? <ResultadoNoLugar68.Provider value={lugar}>{m}</ResultadoNoLugar68.Provider> : m;
}

describe('VIDA 68 · o cartão de decisão', () => {
  it('abre a primeira, põe o efeito no botão, mostra o resultado no lugar e leva à próxima', async () => {
    const lugar: NoLugar68 = { capturar: vi.fn(), soltar: vi.fn(), saida: { texto: 'Deu certo.', mudancas: ['Ânimo melhor'] } };
    render(<Mesa lugar={lugar} />);
    expect(screen.getByText('situação a')).toBeTruthy();
    expect(screen.queryByText('situação b')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Resolver a.*efeito a/ }));
    expect(lugar.capturar).toHaveBeenCalledTimes(1);
    expect(lugar.soltar).toHaveBeenCalled();
    expect(screen.getByRole('status').textContent).toMatch(/Deu certo\..*Ânimo melhor/);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Próxima decisão' })); });
    fireEvent.click(screen.getByRole('button', { name: /Resolver b/ }));
    expect(screen.getByRole('heading', { name: 'Tudo decidido por aqui' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Próxima decisão' })).toBeNull();
  });
  it('a ação que não aconteceu não vira resultado', () => {
    const lugar: NoLugar68 = { capturar: vi.fn(), soltar: vi.fn(), saida: null };
    render(<Mesa lugar={lugar} deu={false} />);
    fireEvent.click(screen.getByRole('button', { name: /Resolver a/ }));
    expect(lugar.soltar).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByText('situação a')).toBeTruthy();
  });
});

describe('VIDA 68 · o que ainda não dá', () => {
  it('separa o possível do bloqueado, com o motivo; quando nada dá, já vem aberto', () => {
    const v = vida(); v.financas.conta = 0; v.momento = null;
    const sim = { id: 's', rotulo: 'Viver apertado', acao: estilo('apertado') }, nao = { id: 'n', rotulo: 'Pôr capital', acao: { tipo: 'personalizar', op: { o: 'familia59', acao: 'aporte' } } as unknown as Acao };
    expect(executar(v, sim.acao).vida.financas.estilo).toBe('apertado');
    const r = render(<ListaDeAcoes68 vida={v} agir={() => true} itens={[sim, nao]} />);
    expect(screen.getByRole('button', { name: 'Viver apertado' })).toBeTruthy();
    expect(screen.getByText('Ainda não dá (1)').closest('details')!.open).toBe(false);
    expect(screen.getByText('Pôr capital').closest('li')!.querySelector('.falta68__motivo')!.textContent).not.toBe('');
    r.rerender(<ListaDeAcoes68 key="2" vida={v} agir={() => true} itens={[nao]} />);
    expect(screen.getByText('Ainda não dá (1)').closest('details')!.open).toBe(true);
  });
});

describe('VIDA 68 · as páginas', () => {
  it('toda área com seções tem "Início" na fileira, e ele volta à página inicial', () => {
    abrir();
    for (const [nome, papel] of [['Dinheiro e lugares', 'tab'], ['Pessoas', 'tab'], ['Eu', 'tab'], ['Semana', 'tab'], ['Carreira', 'button']] as const) {
      fireEvent.click(screen.getAllByRole('button', { name: nome })[0]);
      const main = screen.getByRole('main');
      const abas = [...main.querySelectorAll<HTMLElement>('.abas67--n1 .abas67__item')];
      expect(abas[0].textContent, nome).toBe('Início');
      expect(within(main).getAllByRole(papel, { name: 'Início' })).toHaveLength(1);
      fireEvent.click(abas[1]);
      expect(main.querySelectorAll('.traj31__voltar'), nome).toHaveLength(1);
      fireEvent.click(main.querySelector<HTMLElement>('.abas67--n1 .abas67__item')!);
      expect(main.querySelector('.traj31__voltar'), nome).toBeNull();
    }
  });
  it('a coluna do lado muda com a área, e os marcos da vida ficam na Biografia', () => {
    abrir();
    const lado = () => document.querySelector('.lado68')!;
    expect(lado().textContent).toMatch(/Quem mais importa/);
    expect(document.querySelector('.fita17')).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: 'Biografia' }));
    expect(document.querySelectorAll('.fita17')).toHaveLength(1);
    fireEvent.click(screen.getAllByRole('button', { name: 'Dinheiro e lugares' })[0]);
    expect(lado().textContent).toMatch(/O que é seu/);
    expect(within(lado() as HTMLElement).getByRole('button', { name: /Viver mais um ano/ })).toBeTruthy();
  });
  it('nenhuma folha usa uma das cores que ninguém definia', () => {
    const css: string[] = [];
    const andar = (d: string) => { for (const f of readdirSync(d)) { const c = join(d, f); if (statSync(c).isDirectory()) { if (f !== '__tests__') andar(c); } else if (f.endsWith('.css')) css.push(readFileSync(c, 'utf8')); } };
    andar(join(process.cwd(), 'src/ui'));
    const tudo = css.join('\n');
    for (const v of ['--linha', '--borda', '--acento', '--texto-suave', '--atencao']) expect(tudo, v).toMatch(new RegExp(`${v}: var\\(`));
  });
});
