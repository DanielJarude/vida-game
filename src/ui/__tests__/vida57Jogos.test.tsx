// @vitest-environment jsdom
/** VIDA 57 · fase 8: a Copa e os Jogos na tela: o ciclo, a pré-lista, a camisa, a chave, a medalha e a volta. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { fecharTemporada } from '../../motor/sistemas/esporte';
import { processarSelecao } from '../../motor/sistemas/selecao';
import { escolhasDaFase57, fazerJogos57, torneioAberto57 } from '../../motor/v57/selecao/jogos57';
import { Jogos57, cenaDosJogos57 } from '../v57/Jogos57';
import type { CarreiraEsportiva, Dominio, Vida } from '../../motor/tipos';

const agir = () => true;
beforeAll(async () => { await precarregar(); });
afterEach(cleanup);
const BASE = adulto(26, { semente: 57, genero: 'masculino', municipioId: 'sao-paulo-sp' });
function atleta(mod: Dominio, id: string, ano: number, selecao = true): Vida {
  const v = transacao(BASE, x => {
    x.id = id; x.t = ano * 12 + 6; x.eu.tNasc = x.t - 26 * 12; x.corpo.forma = 80;
    x.caminhos.frentes[mod] = { habilidade: 97, interesse: 70, meses: 200, auge: 98, tInicio: x.t - 200 } as never;
    const e = { modalidade: mod, fase: 'profissional', clube: 'São Paulo', nivel: 4, tInicio: x.t - 72, tFase: x.t - 60, lesoes: 0, municipioId: 'sao-paulo-sp', reputacao: 95, espaco: 'titular', contratoAte: x.t + 36, temporadas: [] } as unknown as CarreiraEsportiva;
    if (selecao) e.selecao = { radar: x.t - 60, convocacoes: 5, jogos: 20, gols: 0, torneios: [], pais: 'BR', tUltima: x.t - 12 };
    x.caminhos.esporte = e;
  }).vida;
  v.rng = 1 + [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return v;
}
const convocar = (v: Vida) => transacao(v, (x, r) => { const e = x.caminhos.esporte!; processarSelecao(x, r, e, fecharTemporada(x, r, e)); }).vida;
function comCopa(prefixo: string): Vida {
  for (let k = 0; k < 12; k++) { const v = convocar(atleta('futebol', `${prefixo}:${k}`, 2026)); if (torneioAberto57(v)) return v; }
  throw new Error('nenhuma convocação em 12 tentativas');
}

describe('VIDA 57 · a Copa e os Jogos na tela', () => {
  it('o ciclo aparece para o atleta mesmo antes da seleção, com a Copa marcada', () => {
    const v = atleta('futebol', 'u57:ciclo', 2025, false);
    const { container } = render(<Jogos57 vida={v} agir={agir} carreira={v.caminhos.esporte!} />);
    expect(container.querySelectorAll('[data-ano57]').length).toBe(4);
    expect(container.querySelector('[data-ano57="2026"]')!.textContent).toMatch(/A Copa do Mundo \(Estados Unidos, México e Canadá\)/);
    expect(container.querySelector('[data-camisa57]')).toBeNull();
    expect(container.querySelector('[data-prelista57]')).toBeNull();
  });
  it('convocado: a camisa no armário, a chave com a fase de agora e as escolhas com o efeito dito', () => {
    const v = comCopa('u57:copa');
    const cena = cenaDosJogos57(v, v.caminhos.esporte!);
    expect(cena.camisa).toBe(true);
    expect(cena.chave).toEqual(['agora', 'depois', 'depois', 'depois', 'depois', 'depois', 'depois']);
    const { container } = render(<Jogos57 vida={v} agir={agir} carreira={v.caminhos.esporte!} />);
    expect(container.querySelector('[data-jogos57="torneio"]')).toBeTruthy();
    expect(container.querySelector('[data-camisa57]')!.textContent).toMatch(/A camisa da seleção está no armário/);
    expect(container.querySelectorAll('[data-fase57]').length).toBe(7);
    expect(container.querySelector('[data-estado57="agora"]')!.getAttribute('data-fase57')).toBe('g1');
    const t = torneioAberto57(v)!;
    expect(container.textContent).toContain(`Força do adversário: ${t.fases[0].corte}.`);
    const botoes = container.querySelectorAll('.jogos57__escolhas button');
    expect(botoes.length).toBe(3);
    for (const e of escolhasDaFase57(t)) expect(container.textContent).toContain(e.e);
  });
  it('depois de jogar: a chave preenchida, a história do torneio e a rua da volta (no ano da volta)', () => {
    let v = comCopa('u57:fim');
    for (let n = 0; n < 20 && torneioAberto57(v); n++) v = transacao(v, y => { fazerJogos57(y, { o: 'jogos57', escolha: escolhasDaFase57(torneioAberto57(y)!)[0].id }); }).vida;
    const cena = cenaDosJogos57(v, v.caminhos.esporte!);
    expect(cena.chave.some(c => c === 'ok' || c === 'caiu')).toBe(true);
    expect(cena.chave).not.toContain('agora');
    expect(cena.rua).toBe(v.jogos57!.volta!.tipo);
    const { container } = render(<Jogos57 vida={v} agir={agir} carreira={v.caminhos.esporte!} />);
    expect(container.querySelector('[data-rua57]')!.getAttribute('data-rua57')).toBe(cena.rua);
    expect(container.textContent).toContain(v.jogos57!.torneio!.fim!.texto);
    expect(container.querySelector('[data-prelista57]')).toBeTruthy();
    expect(container.querySelector('[data-voce57="1"]')!.textContent).toMatch(/\(você\)/);
    // Dois anos depois, a rua voltou ao normal; a medalha ou o título, se houve, continua na ficha.
    const depois = transacao(v, x => { x.t += 24; }).vida;
    expect(anoDe(depois.t)).toBe(anoDe(v.t) + 2);
    expect(cenaDosJogos57(depois, depois.caminhos.esporte!).rua).toBeUndefined();
    expect(cenaDosJogos57(depois, depois.caminhos.esporte!).medalhas).toEqual(cena.medalhas);
  });
  it('a medalha fica na ficha para sempre', () => {
    const v = transacao(atleta('natacao', 'u57:medalha', 2030), x => { x.caminhos.esporte!.selecao!.torneios.push({ ano: 2024, nome: 'os Jogos Olímpicos de Paris', campanha: 'medalha de prata', jogos: 3 }); x.caminhos.esporte!.selecao!.tUltima = x.t - 60; }).vida;
    const { container } = render(<Jogos57 vida={v} agir={agir} carreira={v.caminhos.esporte!} />);
    expect(container.querySelector('[data-medalha57]')!.textContent).toBe('Medalha de prata · 2024');
    expect(container.querySelector('[data-camisa57]')).toBeNull();
  });
});
