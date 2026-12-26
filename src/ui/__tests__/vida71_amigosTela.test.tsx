// @vitest-environment jsdom
/** VIDA 71 · o cartão de quem está sem notícia sua. */
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar70';
import '../../motor/sistemas/extrasCarregar71';
import { executar } from '../../motor/acoes';
import type { Vida, Vinculo } from '../../motor/tipos';
import { adulto, pessoaNova } from '../../motor/__tests__/cenarios';
import { limpa } from '../../motor/__tests__/palco71';
import { Amigos71 } from '../v71/Amigos71';

afterEach(cleanup);
let ultima: Vida;
function Tela({ v0 }: { v0: Vida }) {
  const [v, setV] = useState(v0); ultima = v;
  return <Amigos71 vida={v} abrirPessoa={() => {}} agir={a => { const r = executar(v, a); if (r.vida !== v) setV(r.vida); return r.vida !== v; }} />;
}
it('tira um da lista, fala com o resto de uma vez e liga o contato de todo ano', () => {
  const v = limpa(adulto(30, { semente: 5 }));
  for (const id of Object.keys(v.vinculos)) if (!v.vinculos[id].parentesco) delete v.vinculos[id];
  for (let k = 0; k < 4; k++) { const p = pessoaNova(v, 30); v.vinculos[p.id] = { pessoaId: p.id, origem: 'escola', tInicio: v.t - 120, proximidade: 65, confianca: 60, tensao: 0, convivio: [], tUltimoContato: v.t - 24, historia: [], estagio: 'amigo' } as Vinculo; }
  const { container } = render(<Tela v0={v} />);
  expect(screen.getByText('4 pessoas sem notícia sua')).toBeTruthy();
  fireEvent.click(container.querySelector('.amigos71__nomes button')!);
  fireEvent.click(screen.getByRole('button', { name: /Mandar mensagem para 3/ }));
  expect(screen.getByText(/está sem notícia sua/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /Manter contato todo ano/ }));
  expect(ultima.amigos71?.sempre).toBe(true);
  expect(container.textContent).toMatch(/Você manda notícia todo ano para 4 amigos/);
  expect(container.textContent).not.toMatch(/undefined|NaN|[{}]|\[object/);
});
