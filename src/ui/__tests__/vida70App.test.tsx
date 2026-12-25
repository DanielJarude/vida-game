// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { paginaDoLink57 } from '../v57/Compartilhar57';

const w = window as unknown as { Capacitor?: unknown };
afterEach(() => { delete w.Capacitor; });

describe('VIDA 70 · o link da vida dentro do app Android', () => {
  it('no navegador, usa a própria página', () => { expect(paginaDoLink57()).toBe(location.href); });
  it('no app, aponta para o site, nunca para localhost', () => { w.Capacitor = {}; expect(paginaDoLink57()).toBe('https://vida-game.pages.dev/'); });
});
