// @vitest-environment jsdom
/** VIDA 57 · fase 16 na tela: o salão com o seu lugar, a gente de lá, a promessa e a cobrança. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import type { Crenca14 } from '../../motor/dados14/crencas/crencas';
import { garantirCrenca14 } from '../../motor/v14/crencas/crencas';
import { viradaDaFe57 } from '../../motor/v57/fe/fe57';
import { Fe57, cenaDaFe57 } from '../v57/Fe57';

beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(35, { semente: 6031 });
const fiel = (crenca: Crenca14, regular: boolean, anos = 0, fn?: (x: Vida) => void): Vida => transacao(BASE, x => {
  x.fe57 = undefined; x.momento = null; x.velhice57 = undefined;
  const e = garantirCrenca14(x); e.atual = crenca; e.pratica = regular ? 'regular' : 'ocasional';
  x.rotinas = x.rotinas.filter(r => r.id !== 'igreja');
  if (regular) x.rotinas.push({ id: 'igreja', tInicio: x.t, nivel: 1 });
  x.trabalho.atual = { ocupacaoId: 'tecnico_publico', empregador: 'Prefeitura', contrato: 'servidor', salario: 5000, tInicio: x.t - 60, desempenho: 70, carga: 'integral', municipioId: x.moradia.municipioId } as never;
  x.financas.conta = 30000; x.financas.negativado = false; x.corpo.saude = 80;
  if (x.justica) { x.justica.prisao = undefined; x.justica.tSaida = undefined; }
  for (const p of Object.values(x.pessoas)) if (!p.vivo) p.tMorte = x.t - 240;
  for (let k = 0; k < anos; k++) { x.t += 12; viradaDaFe57(x); }
  fn?.(x);
}).vida;

describe('VIDA 57 · a comunidade na tela', () => {
  it('quem chega senta na última fileira; com três anos, anda para a terceira; servindo, para a segunda', () => {
    const um = fiel('catolica', true, 1);
    expect(cenaDaFe57(um)).toMatchObject({ tem: true, lugar: 'chegando', fileira: 3, frequenta: true, ajudas: 0 });
    const r1 = render(<Fe57 vida={um} agir={() => true} />);
    expect(r1.container.querySelector('.fe57')!.getAttribute('data-lugar57')).toBe('chegando');
    expect(r1.container.querySelector('[data-meu57]')!.parentElement!.getAttribute('data-fileira57')).toBe('3');
    expect(r1.container.querySelector('h4')!.textContent).toBe('A paróquia: quem está chegando');
    expect(r1.container.querySelectorAll('.fe57__gente li').length).toBe(3);
    expect(r1.container.querySelector('.fe57__gente li span')!.textContent).toBe('o padre');
    cleanup();
    const tres = fiel('catolica', true, 3);
    const r2 = render(<Fe57 vida={tres} agir={() => true} />);
    expect(r2.container.querySelector('[data-meu57]')!.parentElement!.getAttribute('data-fileira57')).toBe('2');
    expect(r2.container.querySelector('svg')!.getAttribute('aria-label')).toBe('O salão: o seu lugar é na terceira fileira (gente da casa)');
    cleanup();
    const serve = fiel('catolica', true, 3, x => { x.fe57!.serve = true; });
    expect(cenaDaFe57(serve).fileira).toBe(1);
    const feitas: Acao[] = [];
    const r3 = render(<Fe57 vida={serve} agir={a => { feitas.push(a); return true; }} />);
    expect(r3.container.querySelector('[data-meu57]')!.parentElement!.getAttribute('data-fileira57')).toBe('1');
    fireEvent.click([...r3.container.querySelectorAll('button')].find(b => b.textContent!.startsWith('Deixar a pastoral'))!);
    expect(feitas).toEqual([{ tipo: 'personalizar', op: { o: 'fe57', acao: 'servir', liga: false } }]);
  });

  it('quem não frequenta vê o banco vazio do lado de fora, e cada tradição aparece com as suas palavras', () => {
    const fora = fiel('candomble', false);
    expect(cenaDaFe57(fora)).toMatchObject({ tem: true, frequenta: false, gente: [] });
    const { container } = render(<Fe57 vida={fora} agir={() => true} />);
    expect(container.querySelector('[data-meu57]')).toBeNull();
    expect(container.querySelector('[data-fora57]')).not.toBeNull();
    expect(container.querySelector('h4')!.textContent).toBe('O terreiro: quem está chegando');
    expect(container.textContent).toContain('A comunidade só conhece (e só ajuda) quem aparece');
    cleanup();
    const mesquita = fiel('islamismo', true, 1);
    const r = render(<Fe57 vida={mesquita} agir={() => true} />);
    expect(r.container.querySelector('h4')!.textContent).toBe('A mesquita: quem está chegando');
    expect(r.container.querySelector('.fe57__gente li span')!.textContent).toBe('o imã');
    expect(r.container.textContent).not.toMatch(/padre|pastor|paróquia|dízimo/);
    cleanup();
    expect(render(<Fe57 vida={fiel('ateismo', false)} agir={() => true} />).container.innerHTML).toBe('');
  });

  it('no aperto aparece a promessa por fazer; feita, o prazo; vencida, que continua na história; e a cobrança com o efeito', () => {
    const doente = fiel('catolica', true, 1, x => { x.corpo.saude = 30; });
    const r1 = render(<Fe57 vida={doente} agir={() => true} />);
    expect(r1.container.querySelector('[data-promessa57]')!.getAttribute('data-promessa57')).toBe('pode');
    const prometer = [...r1.container.querySelectorAll('[data-promessa57] button')];
    expect(prometer.length).toBe(3);
    expect(prometer[0].textContent).toMatch(/^Prometer: a peregrinação a um santuário.*Pagar custa R\$\s?3\.000\./);
    cleanup();
    const aberta = fiel('catolica', true, 1, x => { x.fe57!.promessas = [{ t: x.t, motivo: 'doenca', paga: 'jornada', prazo: x.t + 36, crenca: 'catolica' }]; });
    expect(cenaDaFe57(aberta).promessa).toBe('aberta');
    const r2 = render(<Fe57 vida={aberta} agir={() => true} />);
    expect(r2.container.querySelector('[data-promessa57]')!.getAttribute('data-promessa57')).toBe('aberta');
    expect(r2.container.querySelector('[data-promessa57] p')!.textContent).toMatch(/^A peregrinação a um santuário, a pé no último trecho\. O prazo vai até \d{4}\.$/);
    cleanup();
    const vencida = fiel('catolica', true, 1, x => { x.fe57!.promessas = [{ t: x.t - 60, motivo: 'doenca', paga: 'jornada', prazo: x.t - 24, crenca: 'catolica', vencida: 2050 }]; });
    expect(cenaDaFe57(vencida).promessa).toBe('vencida');
    const r3 = render(<Fe57 vida={vencida} agir={() => true} />);
    expect(r3.container.querySelector('[data-promessa57] p')!.textContent).toMatch(/Venceu em 2050\. Ela continua na sua história até ser paga\.$/);
    cleanup();
    const cobrado = fiel('catolica', true, 4);
    expect(cenaDaFe57(cobrado).cobranca).toBe('contribuicao');
    const r4 = render(<Fe57 vida={cobrado} agir={() => true} />);
    expect(r4.container.querySelector('[data-cobranca57]')!.getAttribute('data-cobranca57')).toBe('contribuicao');
    expect([...r4.container.querySelectorAll('[data-cobranca57] button')].map(b => b.textContent!.replace(/(?<=mês|puder|cobra).*/, ''))).toEqual(['Passar a contribuir todo mês', 'Dar uma vez, o que puder', 'Dizer que fé não se cobra']);
  });
});
