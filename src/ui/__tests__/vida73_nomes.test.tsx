/** @vitest-environment jsdom */
/** VIDA 73 — os nomes que o jogador escreve: o do bebê, os dos gêmeos, o da adoção e os da família em que se nasce. */
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { adulto } from '../../motor/__tests__/cenarios';
import { carregarMundo } from '../../motor/mundo/carregar';
import { criarVida, previaDoNascimento } from '../../motor/criacao';
import { limparNome73 } from '../../motor/dados73/nomes73';
import { disponibilidade, executar } from '../../motor/acoes';
import { podeTentar } from '../../motor/plausibilidade';
import type { Pessoa, Vida } from '../../motor/tipos';
import { NomeDoBebe73, NomeNaAdocao73 } from '../v73/NomeDoBebe73';

beforeAll(async () => { await carregarMundo(); });
const nascer = { nome: 'Rui', sobrenome: 'Sousa', genero: 'masculino' as const, municipioId: 'rio-de-janeiro-rj', semente: 4242 };

/** Uma vida com a decisão do nome aberta, para um bebê ou dois. */
function esperando(quantos: 1 | 2): { v: Vida; ids: string[] } {
  const v = adulto(30, { semente: 11 });
  const molde = Object.values(v.pessoas)[0];
  const ids = ['bebe_a', 'bebe_b'].slice(0, quantos);
  for (const [k, id] of ids.entries()) {
    v.pessoas[id] = { ...structuredClone(molde), id, nome: '', genero: k ? 'masculino' : 'feminino', tNasc: v.t, vivo: true, minutos70: k * 9, ...(quantos === 2 ? { gemeoDe: ids[1 - k] } : {}) } as Pessoa;
    v.vinculos[id] = { ...structuredClone(Object.values(v.vinculos)[0]), pessoaId: id, parentesco: 'filho' };
  }
  v.momento = { id: 'm73', situacaoId: 'fam_nome_bebe', titulo: 'Como vai se chamar?', texto: '', papeis: { bebe: 'bebe_a' }, opcoes: ['a', 'b', 'c'].map(id => ({ id, texto: id })) } as unknown as Vida['momento'];
  return { v, ids };
}

describe('VIDA 73 · nomes', () => {
  it('limpa o nome: sem número nem símbolo, com a primeira maiúscula, e vazio quando não sobra letra', () => {
    expect(limparNome73('  maria  clara ')).toBe('Maria clara');
    expect(limparNome73("d'ávila <b>3")).toBe("D'ávila b");
    expect(limparNome73('123 !!')).toBe('');
    expect(limparNome73('x'.repeat(80)).length).toBe(30);
  });

  it('nascer: os nomes escritos valem para cada parente que a vida tem, e nada mais muda', () => {
    const previa = previaDoNascimento(nascer).familia73;
    expect(previa.map(x => x.quem)).toEqual(expect.arrayContaining(['mae']));
    const nomes73 = Object.fromEntries(previa.map((x, k) => [x.quem, `Parente${'abcdefghijkl'[k]}`]));
    const antes = criarVida(nascer), depois = criarVida({ ...nascer, nomes73 });
    expect(previaDoNascimento({ ...nascer, nomes73 }).familia73.map(x => x.nome)).toEqual(Object.values(nomes73));
    expect(Object.keys(depois.pessoas)).toEqual(Object.keys(antes.pessoas));
    for (const id of Object.keys(antes.pessoas)) { expect(depois.pessoas[id].tNasc).toBe(antes.pessoas[id].tNasc); expect(depois.pessoas[id].visual).toEqual(antes.pessoas[id].visual); }
  });

  it('o bebê e os gêmeos: a tela manda os nomes escritos; nome igual ou vazio não passa', () => {
    const um = esperando(1);
    const agir = vi.fn(() => true);
    const a = render(<NomeDoBebe73 vida={um.v} agir={agir} />);
    fireEvent.change(a.container.querySelector('input')!, { target: { value: 'yasmin' } });
    fireEvent.submit(a.container.querySelector('form')!);
    expect(agir).toHaveBeenCalledWith(expect.objectContaining({ tipo: 'decidir', nomes73: ['yasmin'] }));
    a.unmount();
    const dois = esperando(2);
    const agir2 = vi.fn(() => true);
    const b = render(<NomeDoBebe73 vida={dois.v} agir={agir2} />);
    const campos = [...b.container.querySelectorAll('input')];
    expect(campos).toHaveLength(2);
    campos.forEach(c => fireEvent.change(c, { target: { value: 'Noa' } }));
    fireEvent.submit(b.container.querySelector('form')!);
    expect(agir2).not.toHaveBeenCalled();
    expect(b.container.textContent).toContain('Os dois precisam de nomes diferentes.');
    fireEvent.change(campos[1], { target: { value: 'Ivo' } });
    fireEvent.submit(b.container.querySelector('form')!);
    expect(agir2).toHaveBeenCalledWith(expect.objectContaining({ nomes73: ['Noa', 'Ivo'] }));
  });

  it('na adoção, o nome muda uma vez só, no primeiro ano', () => {
    const { v } = esperando(1);
    v.momento = undefined;
    v.pessoas.bebe_a.nome = 'Bia';
    v.fatos.adotado_bebe_a = v.t - 3;
    const tela = render(<NomeNaAdocao73 vida={v} agir={() => true} id="bebe_a" />);
    expect(tela.container.textContent).toContain('O nome na certidão nova');
    const acao = { tipo: 'nome73', pessoaId: 'bebe_a', nome: 'Lia' } as const;
    expect(podeTentar(disponibilidade(v, acao))).toBe(true);
    const w = executar(v, acao).vida;
    expect(w.pessoas.bebe_a.nome).toBe('Lia');
    expect(podeTentar(disponibilidade(w, { ...acao, nome: 'Eva' }))).toBe(false);
    v.fatos.adotado_bebe_a = v.t - 20;
    expect(podeTentar(disponibilidade(v, acao))).toBe(false);
  });
});
