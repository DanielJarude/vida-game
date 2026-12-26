/** @vitest-environment jsdom */
/** VIDA 69 · as telas das mecânicas novas: o botão faz a coisa, e o "E se?" mostra as duas vidas. */
import 'fake-indexeddb/auto';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar69';
import { adulto, comParceiro } from '../../motor/__tests__/cenarios';
import { nova } from '../../motor/__tests__/ajuda';
import { executar, type Acao } from '../../motor/acoes';
import { avancarAno } from '../../motor/ano';
import { idade, parceiro, transacao, vinculosVivos } from '../../motor/nucleo';
import { caminhoComum57 } from '../../motor/v57/rapido/rapido57';
import type { Vida } from '../../motor/tipos';
import { guardarPasso69, lerMomentos69, LIMITE_MOMENTOS69 } from '../persistencia/momentos69';
import { AnoComo69, Lembrancas69 } from '../v69/Pessoa69';
import { Segredos69 } from '../v69/Segredos69';
import { ESe69 } from '../v69/ESe69';

afterEach(cleanup);
let atual: Vida;
function Com({ v, C }: { v: Vida; C: (p: { vida: Vida; agir: (a: Acao) => boolean }) => React.ReactNode }) {
  const [vida, setVida] = useState(v); atual = vida;
  return <>{C({ vida, agir: a => { const r = executar(vida, a); if (r.vida === vida) return false; setVida(r.vida); return true; } })}</>;
}
const casal = (semente: number, fn?: (x: Vida) => void) => transacao(adulto(34, { semente }), x => { comParceiro(x); fn?.(x); }).vida;

describe('VIDA 69 · as telas', () => {
  it('a lembrança mostra os dois lados, e ouvir muda a relação', () => {
    const v = casal(6901, x => { const p = parceiro(x)!; p.vin.tensao = 50; p.vin.confianca = 50; p.vin.ruptura = undefined; p.vin.historia = [{ t: x.t - 60, texto: 'Brigaram por dinheiro.', tipo: 'conflito', peso: 3 }]; });
    const id = parceiro(v)!.p.id;
    render(<Com v={v} C={q => <Lembrancas69 {...q} p={q.vida.pessoas[id]} />} />);
    expect(screen.getByText('Você lembra')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Ouvir o lado/ }));
    expect(atual.vinculos[id].confianca).toBeGreaterThan(50);
  });
  it('o segredo tem a quem contar, e aparece quem sabe', () => {
    const v = casal(6902, x => { const p = parceiro(x)!; p.vin.tensao = 60; x.mente.felicidade = 60; x.mente.estresse = 20; for (const o of vinculosVivos(x)) if (o.p.id !== p.p.id) { o.vin.proximidade = 70; o.vin.ruptura = undefined; } });
    render(<Com v={v} C={q => <Segredos69 {...q} />} />);
    fireEvent.click(screen.getByRole('button', { name: 'Segredos' }));
    fireEvent.click(screen.getByRole('button', { name: /dúvidas sobre a relação/ }));
    fireEvent.click(screen.getAllByRole('button', { name: /(guarda bem|costuma guardar|fala demais)/i })[0]);
    expect(atual.segredos69!.filter(s => s.de === 'eu')).toHaveLength(1);
    expect(screen.getByText('Quem sabe')).toBeTruthy();
  });
  it('o ano como outra pessoa vai até a terceira cena e volta', () => {
    const v = casal(6903, x => { parceiro(x)!.vin.ruptura = undefined; }); const id = parceiro(v)!.p.id;
    render(<Com v={v} C={q => <AnoComo69 {...q} p={q.vida.pessoas[id]} />} />);
    fireEvent.click(screen.getByRole('button', { name: /Viver o ano como/ }));
    for (let k = 0; k < 3; k++) fireEvent.click(document.querySelector<HTMLElement>('.opcoes68 .botao')!);
    expect(atual.ano69?.fim).toBe(true);
    expect(screen.getByText(/Você voltou a ser/)).toBeTruthy();
  });
  it('o "E se?" guarda os momentos fora do save, com limite, e mostra as duas vidas', async () => {
    let v = nova({ semente: 6910 });
    const agir = async (a: Acao) => { const r = executar(v, a); if (r.vida !== v) await guardarPasso69(v, a); v = r.vida; };
    while (idade(v) < 45 && !v.morte) { for (let k = 0; k < 20 && v.momento; k++) await agir({ tipo: 'decidir', opcaoId: caminhoComum57(v.momento)! }); v = avancarAno(v).vida; }
    const d = await lerMomentos69(v);
    expect(d.momentos.length).toBeGreaterThan(0);
    expect(d.momentos.length).toBeLessThanOrEqual(LIMITE_MOMENTOS69);
    expect((await lerMomentos69(transacao(v, x => { x.eu.tNasc += 300; }).vida)).momentos).toHaveLength(0);
    const antes = JSON.stringify(v);
    render(<ESe69 vida={v} />);
    fireEvent.click((await screen.findAllByRole('button', { name: /Você escolheu/ }))[0]);
    fireEvent.click(document.querySelector<HTMLElement>('.ese69__opcoes .botao:not(:disabled)')!);
    await waitFor(() => expect(screen.getByText('A outra vida')).toBeTruthy(), { timeout: 60000 });
    expect(JSON.stringify(v)).toBe(antes);
  }, 400000);
});
