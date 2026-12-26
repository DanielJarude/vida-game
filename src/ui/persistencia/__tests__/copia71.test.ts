// @vitest-environment jsdom
/**
 * VIDA 71 · a cópia de tudo: ninguém pode perder uma vida. O arquivo (cortado, de outra versão, com uma vida que não
 * abre), a troca (tudo ou nada, falta de espaço no meio), o desfazer e o trazer duas vezes. Nos dois armazéns.
 */
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { IDBFactory, IDBObjectStore } from 'fake-indexeddb';
import { Persistencia } from '../index';
import { compararVersao71, compararVida71, desfazerCopia71, dizerPref71, escreverCopia71, juntarEstatisticas71, lerAqui71, lerCopia71, novidades71, planoInicial71, trazerCopia71, type Copia71, type Plano71 } from '../copia71';
import { lerEstante70 } from '../estante70';
import { carregarMotor, type Motor } from '../../motor';
import { nova } from '../../../motor/__tests__/ajuda';
import { exportarVida } from '../../../motor/save';
import { livroDaVida70 } from '../../../motor/sistemas/livroDaVida70';
import type { Vida } from '../../../motor/tipos';

let motor: Motor;
const BASE = nova();
const vida = (id: string, anos = 0): Vida => ({ ...BASE, id, eu: { ...BASE.eu, nome: id }, t: BASE.t + anos * 12 });
const livro = (id: string) => ({ ...livroDaVida70(BASE), id, nome: id });
const estat = (x: object = {}) => JSON.stringify({ vidasJogadas: 2, totalAnosVividos: 100, maiorIdade: 60, maiorPatrimonio: 500, historico: [], ...x });
const passada = (id: string) => ({ id, nome: id, idadeMorte: 70, lugar: 'Recife', profissao: 'costureira', patrimonio: 10, causa: 'velhice', ano: 1990 });
beforeAll(async () => { motor = await carregarMotor(); });
beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

const abrir = (texto: string): Copia71 => { const r = lerCopia71(texto, motor, '71'); if (r.tipo !== 'ok') throw new Error(r.motivo); return r.copia; };
const erro = (texto: string) => { const r = lerCopia71(texto, motor, '71'); return r.tipo === 'erro' ? r : { motivo: 'ABRIU', nova: undefined }; };
const arquivo = (vidas: (Vida | null)[], mais: { jogo?: string; estat?: string; livros?: string[]; pref?: Record<string, string> } = {}) => escreverCopia71({
  vidas: vidas.map(v => (v ? { vida: v, bruto: JSON.stringify(v) } : null)), livros: (mais.livros ?? []).map(livro), pref: mais.pref ?? {},
  estatisticas: motor.lerEstatisticas({ getItem: () => mais.estat ?? null, setItem: () => undefined, removeItem: () => undefined })
}, mais.jogo ?? '71');

describe('o arquivo', () => {
  it('ida e volta: vidas, peças, estante, vidas passadas e preferências; o espaço vazio continua vazio', () => {
    const c = abrir(arquivo([vida('Ana'), null, vida('Bento', 3)], { estat: estat({ desbloqueios: ['ex70_cometa'], historico: [passada('Zica')] }), livros: ['Lia'], pref: { VIDA_SOM: '0', VIDA_APARENCIA: 'escuro' } }));
    expect(c.vidas.map(x => (x && 'vida' in x ? x.vida.eu.nome : null))).toEqual(['Ana', null, 'Bento']);
    expect(c.livros[0].nome).toBe('Lia'); expect(c.estatisticas.historico[0].nome).toBe('Zica');
    expect(dizerPref71(c.pref)).toMatch(/Memória Escura.*som desligado/);
  });
  it('cortado em qualquer ponto não abre, e diz que está cortado', () => {
    const t = arquivo([vida('Ana'), vida('Bento'), null]);
    for (const p of [0.02, 0.3, 0.6, 0.95, 0.99999]) expect(erro(t.slice(0, Math.max(60, Math.floor(t.length * p)))).motivo).toMatch(/cortado/);
    expect(erro(t.slice(0, -1)).motivo).toMatch(/cortado/);
  });
  it('o que não é do VIDA, o vazio e o grande demais são recusados', () => {
    for (const x of ['alert(1)', '[]', '{"a":1}', 'null', '3', '<!doctype html><title>x</title>']) expect(erro(x).motivo).toMatch(/não é uma cópia/);
    expect(erro('  ').motivo).toMatch(/vazio/);
    expect(erro('{"formato":"vida-copia","versao":1}').motivo).toMatch(/incompleto/);
  });
  it('de um jogo mais novo: não abre e manda atualizar; de um mais velho ou da mesma família de versão, abre', () => {
    expect(erro(arquivo([vida('Ana')], { jogo: '72' }))).toMatchObject({ nova: true });
    expect(erro(arquivo([{ ...vida('Ana'), versao: 21 } as unknown as Vida]))).toMatchObject({ nova: true });
    expect(erro(JSON.stringify({ formato: 'vida-save', vida: { ...vida('Ana'), versao: 99 } }))).toMatchObject({ nova: true });
    expect(abrir(arquivo([vida('Ana')], { jogo: '70.1' })).vidas).toHaveLength(1);
    expect(abrir(arquivo([vida('Ana')], { jogo: '71.2' })).vidas).toHaveLength(1);
    expect([compararVersao71('70.1', '71') < 0, compararVersao71('71', '71.0') === 0, compararVersao71('71.10', '71.9') > 0]).toEqual([true, true, true]);
  });
  it('uma vida que não abre não derruba as outras, e o texto dela segue dentro da cópia', async () => {
    const quebrada = { ...vida('Bia'), corpo: undefined } as unknown as Vida;
    const c = abrir(arquivo([vida('Ana'), quebrada, vida('Caio')]));
    expect(c.vidas.map(x => !!x && 'vida' in x)).toEqual([true, false, true]);
    const denovo = abrir(escreverCopia71(c, '71'));
    expect(denovo.vidas[1]).toMatchObject({ motivo: expect.stringMatching(/Já não abria/) });
    expect((denovo.vidas[1] as { ilegivel: string }).ilegivel).toContain('"Bia"');
  });
  it('o arquivo de uma vida só e o save cru de antes também abrem', () => {
    expect(abrir(exportarVida(vida('Ana')))).toMatchObject({ umaVida: true });
    expect(abrir(JSON.stringify(vida('Ana'))).vidas).toHaveLength(1);
  });
  it('livro, vida passada e preferência estragados ficam de fora (não podem quebrar a tela)', () => {
    const d = JSON.parse(arquivo([null], { livros: ['Lia'] })) as Record<string, unknown>;
    d.estante = [...(d.estante as object[]), { id: 'x', nome: {}, rosto: {}, capitulos: [], conquistas: [] }, null];
    d.estatisticas = { historico: [passada('Zica'), { id: 1, nome: { a: 1 } }, null], desbloqueios: ['inventada', 3] };
    d.preferencias = { VIDA_SOM: 'x', VIDA_GAME_SAVE_V1: 'roubo', VIDA_APARENCIA: 'horizonte', __proto__: 'x' };
    const c = abrir(JSON.stringify(d));
    expect(c.livros.map(l => l.nome)).toEqual(['Lia']); expect(c.estatisticas.historico.map(x => x.nome)).toEqual(['Zica']);
    expect(c.estatisticas.desbloqueios).toBeUndefined(); expect(c.pref).toEqual({ VIDA_APARENCIA: 'horizonte' });
  });
});

describe('comparar e juntar', () => {
  const l = (v: Vida) => ({ vida: v, bruto: JSON.stringify(v) });
  it('diz quem viveu mais, e não confunde outra geração com a mesma vida', () => {
    const aqui = [l(vida('Ana', 10)), null, null];
    expect(compararVida71(vida('Ana', 12), aqui)).toMatchObject({ igual: 0, texto: 'É a mesma da Vida 1, 2 anos à frente.' });
    expect(compararVida71(vida('Ana', 9), aqui)).toMatchObject({ igual: 0, atras: true });
    expect(compararVida71(vida('Ana', 10), aqui).texto).toMatch(/É igual/);
    const neta = vida('Ana', 40); neta.eu = { ...neta.eu, tNasc: neta.eu.tNasc + 300 };
    expect(compararVida71(neta, aqui).igual).toBeUndefined();
    expect(compararVida71(vida('Bia'), aqui).texto).toMatch(/não existe/);
  });
  it('sem ninguém pedir, só entra vida nova em espaço vazio, cada uma no seu', () => {
    const aqui = { vidas: [l(vida('Ana', 10)), null, null], estatisticas: motor.lerEstatisticas(null), livros: [], pref: {} };
    expect(planoInicial71(aqui, abrir(arquivo([vida('Ana', 20), vida('Bia'), vida('Caio')]))).vai).toEqual([-1, 1, 2]);
    expect(planoInicial71({ ...aqui, vidas: aqui.vidas.map((_, k) => l(vida(`x${k}`))) }, abrir(arquivo([vida('Bia'), null, vida('Caio')]))).vai).toEqual([-1, -1, -1]);
  });
  it('estatísticas: juntam sem somar as contagens nem repetir', () => {
    const a = motor.lerEstatisticas({ getItem: () => estat({ desbloqueios: ['ex70_cometa'], historico: [passada('A')] }), setItem: () => undefined, removeItem: () => undefined });
    const b = { ...a, historico: [passada('A'), passada('B')], maiorIdade: 90, vidasJogadas: 1, desbloqueios: [] };
    const j = juntarEstatisticas71(a, b, { pecas: true, livros: true });
    expect(j.historico.map(x => x.nome)).toEqual(['A', 'B']); expect(j).toMatchObject({ vidasJogadas: 2, maiorIdade: 90, totalAnosVividos: 140 });
    expect(juntarEstatisticas71(j, b, { pecas: true, livros: true })).toEqual(j);
  });
  it('a estante nunca perde um livro daqui: o que não cabe fica de fora, e é dito', () => {
    const aqui = { vidas: [null, null, null], estatisticas: motor.lerEstatisticas(null), livros: Array.from({ length: 23 }, (_, k) => livro(`d${k}`)), pref: {} };
    const n = novidades71(aqui, abrir(arquivo([null], { livros: ['a', 'b', 'c', 'd0'] })));
    expect([n.livros.map(x => x.id), n.sobram]).toEqual([['a'], 2]);
  });
});

for (const tipo of ['indexeddb', 'localstorage'] as const) describe(`a troca · ${tipo}`, () => {
  const criar = async (vidas: (Vida | null)[]) => {
    const p = new Persistencia({ validar: b => { const r = motor.interpretar(b); return r.tipo === 'invalido' ? r.motivo : null; }, indexedDB: tipo === 'indexeddb' ? new IDBFactory() : null, pedirPersistencia: false });
    for (const [k, v] of vidas.entries()) if (v) { await p.usarEspaco(k + 1); await p.salvar(JSON.stringify(v)); }
    await p.usarEspaco(1); await p.carregar();
    return p;
  };
  const nomes = async (p: Persistencia) => (await p.textosDosEspacos()).map(t => { if (!t) return null; const v = JSON.parse(t) as Vida; return `${v.eu.nome}${(v.t - BASE.t) / 12}`; });
  const plano = (vai: number[], x: Partial<Plano71> = {}): Plano71 => ({ vai, pecas: true, livros: true, pref: false, ...x });
  const trazer = async (p: Persistencia, texto: string, pl: Plano71) => trazerCopia71(motor, p, await lerAqui71(motor, p, null), abrir(texto), pl);

  it('traz, desfaz, refaz e desfaz: as vidas, as peças, a estante e as preferências vão e voltam inteiras', async () => {
    const p = await criar([vida('Ana', 5), null, vida('Caio')]);
    await p.salvarEstatisticas(estat({ desbloqueios: ['ex70_cometa'] })); localStorage.setItem('VIDA_SOM', '1'); localStorage.setItem('VIDA_ESTANTE_V1', JSON.stringify([livro('daqui')]));
    const antes = [await p.gavetasDosEspacos71(), p.estatisticas(), localStorage.getItem('VIDA_ESTANTE_V1'), localStorage.getItem('VIDA_SOM')];
    const t = arquivo([vida('Bia'), vida('Ana', 9), null], { estat: estat({ historico: [passada('Zica')] }), livros: ['dela'], pref: { VIDA_SOM: '0' } });
    await trazer(p, t, plano([1, 0, -1], { pref: true }));
    expect(await nomes(p)).toEqual(['Ana9', 'Bia0', 'Caio0']);
    expect(lerEstante70().map(l => l.id)).toEqual(['daqui', 'dela']); expect(localStorage.getItem('VIDA_SOM')).toBe('0');
    expect(motor.lerEstatisticas({ getItem: () => p.estatisticas(), setItem: () => undefined, removeItem: () => undefined })).toMatchObject({ desbloqueios: ['ex70_cometa'], historico: [{ nome: 'Zica' }] });
    const depois = [await p.gavetasDosEspacos71(), p.estatisticas()];
    expect(await desfazerCopia71(p)).toBe(true);
    expect([await p.gavetasDosEspacos71(), p.estatisticas(), localStorage.getItem('VIDA_ESTANTE_V1'), localStorage.getItem('VIDA_SOM')]).toEqual(antes);
    expect(await desfazerCopia71(p)).toBe(true);
    expect([await p.gavetasDosEspacos71(), p.estatisticas()]).toEqual(depois);
    expect(await desfazerCopia71(p)).toBe(true); expect(await nomes(p)).toEqual(['Ana5', null, 'Caio0']);
  });
  it('trazer duas vezes: na segunda não há nada para entrar e nada muda', async () => {
    const p = await criar([null]);
    const t = arquivo([vida('Bia'), null, null], { estat: estat({ desbloqueios: ['ex70_cometa'], historico: [passada('Zica')] }), livros: ['dela'] });
    await trazer(p, t, planoInicial71(await lerAqui71(motor, p, null), abrir(t)));
    const aqui = await lerAqui71(motor, p, null), pl = planoInicial71(aqui, abrir(t)), n = novidades71(aqui, abrir(t));
    expect(pl.vai).toEqual([-1, -1, -1]); expect(n).toMatchObject({ pecas: [], livros: [], passadas: 0 });
    const e = p.estatisticas(); await trazer(p, t, pl);
    expect(await nomes(p)).toEqual(['Bia0', null, null]); expect(p.estatisticas()).toBe(e); expect(lerEstante70()).toHaveLength(1);
  });
  it('faltou espaço no meio, em qualquer escrita: tudo continua como estava', async () => {
    const p = await criar([vida('Ana', 5), vida('Beto'), vida('Caio')]);
    localStorage.setItem('VIDA_ESTANTE_V1', JSON.stringify([livro('daqui')])); await p.salvarEstatisticas(estat());
    const foto = async () => [await p.gavetasDosEspacos71(), p.estatisticas(), localStorage.getItem('VIDA_ESTANTE_V1'), await p.antesDaCopia71()];
    const antes = await foto(), t = arquivo([vida('X'), vida('Y'), vida('Z')], { livros: ['dela'], estat: estat({ historico: [passada('Zica')] }) });
    for (let falha = 1; falha <= 7; falha++) {
      let n = 0;
      const cheio = () => { throw new DOMException('cheio', 'QuotaExceededError'); };
      if (tipo === 'indexeddb') { const put = IDBObjectStore.prototype.put; vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementation(function (this: IDBObjectStore, ...a: Parameters<typeof put>) { if (++n === falha) cheio(); return put.apply(this, a); }); }
      else { const set = Storage.prototype.setItem; vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (this: Storage, k, x) { if (++n === falha) cheio(); set.call(this, k, x); }); }
      await expect(trazer(p, t, plano([0, 1, 2]))).rejects.toThrow();
      vi.restoreAllMocks();
      expect(await foto()).toEqual(antes);
    }
    await trazer(p, t, plano([0, 1, 2])); expect(await nomes(p)).toEqual(['X0', 'Y0', 'Z0']);
  });
  it('a vida que não abre aqui não some: vai na cópia, e se for substituída o Desfazer a devolve igual', async () => {
    const p = await criar([null, vida('Beto')]);
    await p.salvar('{"versao":20,"eu":{"nome":"Ru');
    const aqui = await lerAqui71(motor, p, null);
    expect(aqui.vidas[0]).toMatchObject({ ilegivel: '{"versao":20,"eu":{"nome":"Ru' });
    expect(escreverCopia71(aqui, '71')).toContain('Ru');
    await trazer(p, arquivo([vida('Bia')]), plano([0]));
    expect((await p.gavetasDosEspacos71())[0].anterior).toContain('Ru');
    await desfazerCopia71(p); expect((await p.textosDosEspacos())[0]).toBe('{"versao":20,"eu":{"nome":"Ru');
  });
  it('um prêmio ganho depois da troca não some ao desfazer; e, vivido um ano, a volta acaba', async () => {
    const p = await criar([vida('Ana')]); await p.salvarEstatisticas(estat());
    await trazer(p, arquivo([vida('Bia')], { estat: estat({ historico: [passada('Zica')] }) }), plano([0]));
    const ganho = estat({ desbloqueios: ['ex70_cometa'] }); await p.salvarEstatisticas(ganho);
    await desfazerCopia71(p); expect(p.estatisticas()).toBe(ganho); expect(await nomes(p)).toEqual(['Ana0', null, null]);
    p.esquecerAntesDaCopia71(); await p.aguardarGravacoes();
    expect(await p.antesDaCopia71()).toBeNull(); expect(await desfazerCopia71(p)).toBe(false); expect(await nomes(p)).toEqual(['Ana0', null, null]);
  });
  it('a vida aberta vale mais que a gravada (a gravação dela pode ter falhado)', async () => {
    const p = await criar([vida('Ana', 1)]);
    const a = await lerAqui71(motor, p, vida('Ana', 2));
    expect(a.vidas[0] && 'vida' in a.vidas[0] && a.vidas[0].vida.t).toBe(BASE.t + 24);
  });
});
