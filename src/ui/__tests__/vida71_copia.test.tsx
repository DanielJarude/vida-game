// @vitest-environment jsdom
/** VIDA 71 · a Cópia de tudo pela tela: guardar, trazer por cima, conferir, desfazer; e o aviso de versão no app. */
import { deflateRawSync } from 'node:zlib';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { App, precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { exportarVida, ler, salvar } from '../../motor/save';
import type { Vida } from '../../motor/tipos';
import { haNova71, procurarVersao71, ultimaProcura71 } from '../pwa/versaoNova71';
// @ts-expect-error módulo de build sem tipos
import { versaoDoApk71 } from '../../../scripts/build/versaoDoApk71.mjs';

beforeAll(async () => { await precarregar(); });
let guardado: Blob | undefined;
beforeEach(() => {
  localStorage.clear(); window.scrollTo = () => {}; guardado = undefined;
  URL.createObjectURL = (b: Blob | MediaSource) => { guardado = b as Blob; return 'blob:x'; }; URL.revokeObjectURL = () => {};
  HTMLAnchorElement.prototype.click = () => {};
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); delete (window as unknown as { Capacitor?: unknown }).Capacitor; });

const vida = (nome: string, id: string, anos = 30): Vida => { const v = adulto(anos); return { ...v, id, eu: { ...v.eu, nome } }; };
const lerBlob = (b: Blob) => new Promise<string>(ok => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.readAsText(b); });
const escolher = (texto: string, nome = 'copia.json') => fireEvent.change(document.querySelector('input[type="file"]')!, { target: { files: [new File([texto], nome, { type: 'application/json' })] } });
const abrirCopia = async (parte?: string) => { fireEvent.click(await screen.findByRole('button', { name: /Cópia de tudo/ })); const t = await screen.findByRole('tab', { name: parte ?? 'Guardar' }); if (parte) fireEvent.click(t); };
const nomeSalvo = () => { const r = ler(); return r.tipo === 'ok' ? r.vida.eu.nome : r.tipo; };

describe('cópia de tudo na tela', () => {
  it('guarda, e o arquivo volta igual noutro aparelho', async () => {
    salvar(vida('Clara', 'v-clara'));
    render(<App />);
    await abrirCopia();
    fireEvent.click(await screen.findByRole('button', { name: 'Guardar cópia de tudo' }));
    expect(await screen.findByText(/Cópia guardada nos downloads/)).toBeTruthy();
    const texto = await lerBlob(guardado!);
    cleanup(); localStorage.clear();
    render(<App />);
    await abrirCopia('Trazer');
    escolher(texto);
    fireEvent.click(await screen.findByRole('button', { name: 'Trazer' }));
    await screen.findByRole('heading', { name: 'Pronto' });
    expect(nomeSalvo()).toBe('Clara');
    fireEvent.click(screen.getByRole('button', { name: 'Está certo' }));
    expect(await screen.findByRole('button', { name: /Continuar a vida de Clara/ })).toBeTruthy();
  });

  it('por cima de uma vida: avisa, pede para conferir, troca, e desfazer devolve', async () => {
    salvar(vida('Clara', 'v-clara'));
    const antes = localStorage.getItem('VIDA_GAME_SAVE_V1');
    render(<App />);
    await abrirCopia('Trazer');
    escolher(exportarVida(vida('Joana', 'v-joana', 41)));
    fireEvent.click(await screen.findByRole('button', { name: 'Vida 1, no lugar de Clara' }));
    expect(screen.getByText(/Sai deste aparelho: Clara, 30/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Conferir o que sai' }));
    expect(nomeSalvo()).toBe('Clara');
    fireEvent.click(await screen.findByRole('button', { name: 'Trocar mesmo assim' }));
    await screen.findByRole('heading', { name: 'Pronto' });
    expect(nomeSalvo()).toBe('Joana');
    fireEvent.click(screen.getByRole('button', { name: 'Desfazer' }));
    expect(await screen.findByText(/Tudo voltou a ser como era antes/)).toBeTruthy();
    expect(nomeSalvo()).toBe('Clara');
    expect((JSON.parse(localStorage.getItem('VIDA_GAME_SAVE_V1')!) as Vida).t).toBe((JSON.parse(antes!) as Vida).t);
  });

  it('com a vida aberta, a trazida não é coberta pela gravação da que estava na tela', async () => {
    salvar(vida('Clara', 'v-clara'));
    render(<App />);
    fireEvent.click(await screen.findByRole('button', { name: /Continuar a vida de Clara/ }));
    fireEvent.click((await screen.findAllByRole('button', { name: /^Menu/ }))[0]);
    await abrirCopia('Trazer');
    escolher(exportarVida(vida('Joana', 'v-joana', 41)));
    fireEvent.click(await screen.findByRole('button', { name: 'Vida 1, no lugar de Clara' }));
    fireEvent.click(screen.getByRole('button', { name: 'Conferir o que sai' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Trocar mesmo assim' }));
    await screen.findByRole('heading', { name: 'Pronto' });
    await new Promise(r => setTimeout(r, 300));
    expect(nomeSalvo()).toBe('Joana');
    fireEvent.click(screen.getByRole('button', { name: 'Está certo' }));
    expect(await screen.findByRole('button', { name: /Continuar a vida de Joana/ })).toBeTruthy();
  });

  it('arquivo cortado: explica e não muda nada', async () => {
    salvar(vida('Clara', 'v-clara'));
    render(<App />);
    await abrirCopia('Trazer');
    escolher(exportarVida(vida('Joana', 'v-joana')).slice(0, 4000));
    expect((await screen.findByRole('alert')).textContent).toMatch(/está cortado/);
    expect(nomeSalvo()).toBe('Clara');
  });
});

describe('versão nova do app', () => {
  const responde = (corpo: string, ok = true) => vi.stubGlobal('fetch', vi.fn(async () => ({ ok, json: async () => JSON.parse(corpo) as unknown })));
  it('só vale a resposta certa: página no lugar do arquivo, texto estranho ou sem internet não viram aviso', async () => {
    responde('<!doctype html>'); expect((await procurarVersao71()).respondeu).toBe(false);
    responde('{"versao":"72","apk":null}'); expect((await procurarVersao71()).respondeu).toBe(false);
    responde('{"apk":"<b>99</b>"}'); expect((await procurarVersao71()).respondeu).toBe(false);
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('sem internet'); })); expect((await procurarVersao71()).respondeu).toBe(false);
    expect(ultimaProcura71()).toBeNull();
    responde('{"apk":"999"}'); const r = await procurarVersao71(); expect(r.respondeu && haNova71(r.procura)).toBe(true);
    responde('{"apk":"70"}'); expect(haNova71((await procurarVersao71()).procura)).toBe(false);
  });
  it('no app aparece uma vez por versão; no site não aparece nem pergunta', async () => {
    responde('{"apk":"999"}');
    render(<App />); await screen.findByRole('button', { name: /Cópia de tudo/ });
    expect(fetch).not.toHaveBeenCalled(); cleanup();
    (window as unknown as { Capacitor?: unknown }).Capacitor = {};
    render(<App />);
    expect(await screen.findByText(/Saiu a VIDA 999/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Agora não' }));
    await waitFor(() => expect(screen.queryByText(/Saiu a VIDA 999/)).toBeNull());
    cleanup(); render(<App />); await screen.findByRole('button', { name: /Cópia de tudo/ });
    expect(screen.queryByText(/Saiu a VIDA 999/)).toBeNull();
  });
});

describe('a versão dentro do APK', () => {
  /** Um zip mínimo com um arquivo. */
  const zip = (nome: string, texto: string) => {
    const n = Buffer.from(nome), d = deflateRawSync(Buffer.from(texto)), l = Buffer.alloc(30), c = Buffer.alloc(46), f = Buffer.alloc(22), t = Buffer.byteLength(texto);
    l.writeUInt32LE(0x04034b50, 0); l.writeUInt16LE(8, 8); l.writeUInt32LE(d.length, 18); l.writeUInt32LE(t, 22); l.writeUInt16LE(n.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(8, 10); c.writeUInt32LE(d.length, 20); c.writeUInt32LE(t, 24); c.writeUInt16LE(n.length, 28);
    f.writeUInt32LE(0x06054b50, 0); f.writeUInt16LE(1, 8); f.writeUInt16LE(1, 10); f.writeUInt32LE(46 + n.length, 12); f.writeUInt32LE(30 + n.length + d.length, 16);
    return Buffer.concat([l, n, d, c, n, f]);
  };
  it('lê a versao.json de dentro; sem ela, ou se não é um zip, não diz nada', () => {
    expect(versaoDoApk71(zip('assets/public/versao.json', '{"versao":"71"}'))).toBe('71');
    expect(versaoDoApk71(zip('assets/public/index.html', '<html>'))).toBeNull();
    expect(versaoDoApk71(Buffer.from('nada'))).toBeNull();
  });
});
