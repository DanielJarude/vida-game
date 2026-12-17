/**
 * VIDA 56 · fase 9, os três espaços de save: cada um guarda uma vida inteira; a vida de antes dos espaços continua no
 * espaço 1, nas chaves de sempre; trocar de espaço não apaga nem mistura nada; apagar só apaga o espaço em uso.
 * No IndexedDB (fake-indexeddb) e no localStorage.
 */
import { describe, expect, it } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import { Persistencia } from '../index';
import { CHAVE_ESPACO, CHAVES_LOCAIS, chaveLocalDoEspaco } from '../armazens';
import { interpretar } from '../../../motor/save';
import { nova } from '../../../motor/__tests__/ajuda';
import type { Vida } from '../../../motor/tipos';

class Local implements Storage {
  private m = new Map<string, string>();
  get length() { return this.m.size; }
  clear() { this.m.clear(); }
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  removeItem(k: string) { this.m.delete(k); }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
}
const validar = (b: string) => { const r = interpretar(b); return r.tipo === 'invalido' ? r.motivo : null; };
const VIDA = nova();
const vida = (nome: string): string => JSON.stringify({ ...VIDA, eu: { ...VIDA.eu, nome } } satisfies Vida);
const nomeDe = (bruto: string | null) => (bruto === null ? null : (JSON.parse(bruto) as Vida).eu.nome);
const criar = (idb: IDBFactory | null, local: Storage) => new Persistencia({ validar, indexedDB: idb, localStorage: local, pedirPersistencia: false });

for (const tipo of ['indexeddb', 'localstorage'] as const) {
  describe(`os três espaços · ${tipo}`, () => {
    const fabrica = () => (tipo === 'indexeddb' ? new IDBFactory() : null);

    it('três vidas diferentes, uma em cada espaço, sem se misturar', async () => {
      const idb = fabrica(), local = new Local();
      const p = criar(idb, local);
      expect(p.espacoAtual()).toBe(1);
      await p.salvar(vida('Ana'));
      await p.usarEspaco(2);
      expect(nomeDe((await p.carregar()).principal)).toBeNull();
      await p.salvar(vida('Bento'));
      await p.usarEspaco(3);
      await p.salvar(vida('Clara'));
      expect((await p.textosDosEspacos()).map(nomeDe)).toEqual(['Ana', 'Bento', 'Clara']);
      await p.usarEspaco(1);
      expect(nomeDe((await p.carregar()).principal)).toBe('Ana');
      await p.usarEspaco(2);
      expect(nomeDe((await p.carregar()).principal)).toBe('Bento');
      // Fechar e abrir de novo: o jogo volta ao espaço em que estava.
      const q = criar(idb, local);
      expect(q.espacoAtual()).toBe(2);
      expect(nomeDe((await q.carregar()).principal)).toBe('Bento');
      expect(await q.tipoDeArmazem()).toBe(tipo);
    });

    it('apagar só apaga a vida do espaço em uso; o anterior de cada espaço é dele', async () => {
      const p = criar(fabrica(), new Local());
      await p.salvar(vida('Ana'));
      await p.salvar(vida('Ana aos dois'));
      await p.usarEspaco(2);
      await p.salvar(vida('Bento'));
      expect((await p.carregar()).anterior).toBeNull();
      await p.apagar();
      expect((await p.textosDosEspacos()).map(nomeDe)).toEqual(['Ana aos dois', null, null]);
      await p.usarEspaco(1);
      const c = await p.carregar();
      expect(nomeDe(c.principal)).toBe('Ana aos dois');
      expect(nomeDe(c.anterior)).toBe('Ana');
    });

    it('a gravação que esperava a vez vai para o espaço de onde veio, e a seguinte para o novo', async () => {
      const p = criar(fabrica(), new Local());
      void p.salvar(vida('Ana'));
      void p.salvar(vida('Ana mais velha'));
      const troca = p.usarEspaco(2);
      void p.salvar(vida('Bento'));
      await troca;
      await p.aguardarGravacoes();
      expect((await p.textosDosEspacos()).map(nomeDe)).toEqual(['Ana mais velha', 'Bento', null]);
    });

    it('um espaço que não existe é ignorado', async () => {
      const p = criar(fabrica(), new Local());
      await p.salvar(vida('Ana'));
      await p.usarEspaco(7);
      await p.usarEspaco(0);
      expect(p.espacoAtual()).toBe(1);
      expect(nomeDe((await p.carregar()).principal)).toBe('Ana');
    });
  });
}

describe('os três espaços · a vida de antes', () => {
  it('quem já tinha uma vida salva (antes dos espaços) encontra essa vida no espaço 1, nas chaves de sempre', async () => {
    const local = new Local();
    local.setItem(CHAVES_LOCAIS.principal, vida('Antiga'));
    const p = criar(null, local);
    expect(p.espacoAtual()).toBe(1);
    expect(nomeDe(p.carregarJa()!.principal)).toBe('Antiga');
    expect((await p.textosDosEspacos()).map(nomeDe)).toEqual(['Antiga', null, null]);
    // E a do IndexedDB também: migrada do localStorage para o espaço 1.
    const q = criar(new IDBFactory(), local);
    expect((await q.textosDosEspacos()).map(nomeDe)).toEqual(['Antiga', null, null]);
    // As vidas dos espaços 2 e 3 que estavam no localStorage também são levadas.
    const l2 = new Local();
    l2.setItem(CHAVES_LOCAIS.principal, vida('Um'));
    l2.setItem(chaveLocalDoEspaco('principal', 3), vida('Três'));
    expect((await criar(new IDBFactory(), l2).textosDosEspacos()).map(nomeDe)).toEqual(['Um', null, 'Três']);
    expect(chaveLocalDoEspaco('principal', 1)).toBe(CHAVES_LOCAIS.principal);
    expect(chaveLocalDoEspaco('principal', 2)).not.toBe(CHAVES_LOCAIS.principal);
    expect(chaveLocalDoEspaco('estatisticas', 3)).toBe(CHAVES_LOCAIS.estatisticas);
  });

  it('as estatísticas (as vidas passadas) são do jogo, não do espaço; um espaço guardado inválido volta ao 1', async () => {
    const local = new Local();
    const p = criar(null, local);
    await p.salvarEstatisticas('{"vidasJogadas":3}');
    await p.usarEspaco(3);
    expect(p.estatisticas()).toBe('{"vidasJogadas":3}');
    expect(local.getItem(CHAVE_ESPACO)).toBe('3');
    local.setItem(CHAVE_ESPACO, 'nove');
    expect(criar(null, local).espacoAtual()).toBe(1);
  });
});
