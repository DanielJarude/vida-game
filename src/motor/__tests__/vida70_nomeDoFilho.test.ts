/** VIDA 70 · escrever o nome do filho: vale até o primeiro aniversário e corrige o registro. */
import { expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { disponibilidade, executar } from '../acoes';
import { filhos } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { criarRng } from '../rng';
import { processarGestacoes, registrarGemeos70 } from '../sistemas/familia';
import { adulto, comParceiro } from './cenarios';

it('os dois gêmeos podem receber o nome escrito; depois do primeiro ano, não', () => {
  const v = structuredClone(adulto(30, { semente: 5 }));
  v.momento = null;
  for (const f of filhos(v)) { delete v.pessoas[f.id]; delete v.vinculos[f.id]; }
  const { p } = comParceiro(v);
  v.processos = [{ tipo: 'gestacao', id: 'g', tConcepcao: v.t - 9, tParto: v.t, gestanteId: 'eu', outroId: p.id, descoberta: true, planejada: true, bebes: 2, identicos: true } as never];
  processarGestacoes(v, criarRng(1));
  const [a, b] = filhos(v);
  registrarGemeos70(v, a, b, 'Lia', 'Nina');
  const acao = (nome: string) => ({ tipo: 'renomear', alvo: 'filho', nome, pessoaId: b.id }) as const;
  expect(podeTentar(disponibilidade(v, acao('x')))).toBe(false);
  const w = executar(v, acao('Aurora')).vida;
  expect(w.pessoas[b.id].nome).toBe('Aurora');
  expect(w.pessoas[a.id].nome).toBe('Lia');
  const registro = w.biografia.filter(l => l.pessoas?.includes(b.id)).map(l => l.texto).join(' ');
  expect(registro).toContain('Lia e Aurora'); expect(registro).not.toContain('Nina');
  expect(podeTentar(disponibilidade({ ...w, t: w.t + 13 }, acao('Outra')))).toBe(false);
  expect(podeTentar(disponibilidade(w, { tipo: 'renomear', alvo: 'filho', nome: 'Outra', pessoaId: p.id }))).toBe(false);
});
