/**
 * VIDA 64 · a prova do ano (ENEM) chama quem se prepara; a fila única do Agora ordena o que pede o jogador; o Horizonte
 * só mostra o que se escolheu seguir.
 */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar64';
import { criarVida } from '../criacao';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { idade } from '../nucleo';
import { provaDoAno64 } from '../v64/enem64';
import { dispensadoDoHorizonte64, seguindoNoHorizonte64 } from '../v64/horizonte64';
import { filaAgora64 } from '../../ui/v64/fila64';
import type { Vida } from '../tipos';

function ate(idadeAlvo: number, semente = 6401): Vida {
  let v = criarVida({ nome: 'Lívia', sobrenome: 'Teste', genero: 'feminino', municipioId: 'manaus-am', semente });
  for (let k = 0; k < 40 && idade(v) < idadeAlvo && !v.morte; k++) {
    for (let j = 0; j < 12 && v.momento && !v.morte; j++) { const m = v.momento; v = executar(v, { tipo: 'decidir', opcaoId: (m.opcoes.find(o => !o.bloqueio) ?? m.opcoes[0]).id }).vida; }
    v = avancarAno(v).vida;
  }
  for (let j = 0; j < 12 && v.momento && !v.morte; j++) { const m = v.momento; v = executar(v, { tipo: 'decidir', opcaoId: (m.opcoes.find(o => !o.bloqueio) ?? m.opcoes[0]).id }).vida; }
  return v;
}

describe('VIDA 64 · a prova do ano', () => {
  it('quem faz cursinho no médio vê a prova na fila, com o botão que a faz; feita, ela sai da fila', () => {
    let v = ate(17);
    expect(idade(v)).toBeGreaterThanOrEqual(17);
    v = executar(v, { tipo: 'rotina', id: 'cursinho', ativa: true, nivel: 1 }).vida;
    const p = provaDoAno64(v);
    expect(p?.rumo).toBe(true);
    expect(p?.pode).toBe(true);
    expect(filaAgora64(v).some(x => x.id === 'prova' && x.destino.tipo === 'acao')).toBe(true);
    v = executar(v, { tipo: 'enem' }).vida;
    expect(provaDoAno64(v)?.feita).toBe(true);
    expect(filaAgora64(v).some(x => x.id === 'prova')).toBe(false);
  }, 120_000);

  it('o ano que fecha sem a prova de quem se preparava fica registrado', () => {
    let v = ate(17);
    v = executar(v, { tipo: 'rotina', id: 'cursinho', ativa: true, nivel: 1 }).vida;
    expect(v.educacao.enem.length).toBe(0);
    // O gancho registra o ano que fechou: aqui o ano da vida é o de antes do avanço.
    const anoAntes = Math.floor(v.t / 12);
    v = avancarAno(v).vida;
    expect(v.fatos[`enem64_passou_${anoAntes}`] ?? 0).toBeGreaterThan(0);
    expect(v.biografia.some(b => /passou sem você prestar/.test(b.texto))).toBe(true);
  }, 120_000);
});

describe('VIDA 64 · a fila única e o Horizonte', () => {
  it('a fila vem ordenada da mais urgente para a menos', () => {
    const v = ate(30);
    const f = filaAgora64(v);
    for (let k = 1; k < f.length; k++) expect(f[k - 1].peso).toBeGreaterThanOrEqual(f[k].peso);
  }, 120_000);

  it('seguir uma meta a põe no Horizonte; "não me interessa" a aposenta; voltar a recoloca', () => {
    let v = ate(20);
    v = executar(v, { tipo: 'horizonte64', id: 'teste', op: 'seguir', nome: 'Teste' }).vida;
    expect(seguindoNoHorizonte64(v, 'teste')).toBe(true);
    v = executar(v, { tipo: 'horizonte64', id: 'teste', op: 'dispensar' }).vida;
    expect(seguindoNoHorizonte64(v, 'teste')).toBe(false);
    expect(dispensadoDoHorizonte64(v, 'teste')).toBe(true);
    v = executar(v, { tipo: 'horizonte64', id: 'teste', op: 'voltar' }).vida;
    expect(dispensadoDoHorizonte64(v, 'teste')).toBe(false);
  }, 120_000);
});
