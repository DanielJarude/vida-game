/**
 * Onde a vida fica guardada: IndexedDB (o principal) ou localStorage (a reserva).
 *
 * Os dois falam a mesma língua — `Armazem` — e só guardam TEXTO: o save cru,
 * do jeito que o motor o serializa. Ler, validar e migrar continua sendo do
 * motor (`interpretar`); aqui não se sabe o que é uma vida.
 *
 * Gavetas:
 *   principal    — o save atual;
 *   anterior     — o save bom de antes da última gravação (recuperação);
 *   backup       — um save que não abriu ou que veio de versão antiga (nunca se perde);
 *   estatisticas — as vidas passadas (o placar global);
 *   antesDaCopia — VIDA 71: os espaços como estavam antes de uma cópia de tudo entrar (o Desfazer lê daqui).
 *
 * A gravação do save é ATÔMICA no IndexedDB: uma transação só copia o
 * principal para o anterior e grava o novo principal — se ela cair no meio, o
 * navegador desfaz tudo e os dois saves de antes continuam lá.
 */

import { apertar77, soltar77, soltarOuNada77 } from './aperto77';

export type Gaveta = 'principal' | 'anterior' | 'backup' | 'estatisticas' | 'antesDaCopia';
/** VIDA 71: uma escrita num espaço qualquer (null apaga a gaveta). */
export interface Escrita71 { g: Gaveta; n: number; bruto: string | null }

/**
 * As chaves do localStorage. São as MESMAS do motor (`save.ts`: CHAVE_SAVE, CHAVE_BACKUP,
 * CHAVE_ESTATISTICAS) — repetidas aqui de propósito, para a interface não puxar o pacote do motor só por três
 * textos. Um teste confere que não se separaram.
 */
export const CHAVES_LOCAIS: Record<Gaveta, string> = {
  principal: 'VIDA_GAME_SAVE_V1',
  anterior: 'VIDA_GAME_SAVE_ANTERIOR',
  backup: 'VIDA_GAME_SAVE_BACKUP',
  estatisticas: 'VIDA_GLOBAL_STATS_V1',
  antesDaCopia: 'VIDA_ANTES_DA_COPIA'
};

/**
 * VIDA 56 · fase 9, os TRÊS ESPAÇOS: cada espaço guarda uma vida inteira (o save e o anterior dele). O espaço 1 usa as
 * chaves de sempre — a vida que já existia continua onde estava, sem conversão; os espaços 2 e 3 têm chaves próprias.
 * O backup e as estatísticas (as vidas passadas) são do jogo, não do espaço.
 */
export const ESPACOS = [1, 2, 3] as const;
export const espacoValido = (n: unknown): n is number => n === 1 || n === 2 || n === 3;
const doEspaco = (g: Gaveta) => g === 'principal' || g === 'anterior';
/** A chave de uma gaveta no IndexedDB, no espaço dado. */
export const chaveDoEspaco = (g: Gaveta, espaco: number): string => (doEspaco(g) && espaco > 1 ? `${g}:${espaco}` : g);
/** A chave de uma gaveta no localStorage, no espaço dado. */
export const chaveLocalDoEspaco = (g: Gaveta, espaco: number): string => (doEspaco(g) && espaco > 1 ? `${CHAVES_LOCAIS[g]}_E${espaco}` : CHAVES_LOCAIS[g]);
/** Onde o jogo lembra o espaço em uso (no localStorage: é lido antes de o IndexedDB abrir). */
export const CHAVE_ESPACO = 'VIDA_ESPACO';
/** VIDA 73: as vidas deste aparelho moram no IndexedDB (ele já abriu aqui ao menos uma vez). */
export const CHAVE_BANCO73 = 'VIDA_BANCO_ABRIU';
/** Quanto esperar o banco: num celular lento ele leva bem mais que os 4 s de antes, e desistir cedo mostrava "Espaço vazio". */
export const PRAZO_DO_BANCO73 = { primeira: 20_000, conhecido: 90_000 };

export interface Armazem {
  /** VIDA 56: troca o espaço em que `principal` e `anterior` são lidos e gravados (1 a 3). */
  definirEspaco(n: number): void;
  /** VIDA 56: lê uma gaveta de outro espaço, sem trocar o espaço em uso (para a lista da tela inicial). */
  lerDoEspaco(g: Gaveta, espaco: number): Promise<string | null>;
  /** Só nos síncronos. */
  lerDoEspacoJa?(g: Gaveta, espaco: number): string | null;
  readonly tipo: 'indexeddb' | 'localstorage';
  /** Síncrono (o localStorage): dá para ler na hora, sem esperar — a primeira tela abre já com a vida salva. */
  readonly sincrono: boolean;
  ler(g: Gaveta): Promise<string | null>;
  /** Só nos síncronos. */
  lerJa?(g: Gaveta): string | null;
  /** Grava o save: o principal de agora vira o anterior, o novo vira o principal — tudo ou nada. */
  gravarSave(bruto: string): Promise<void>;
  /** Grava (ou apaga, com null) uma gaveta qualquer. */
  gravar(g: Gaveta, bruto: string | null): Promise<void>;
  /** VIDA 71: várias gavetas de vários espaços de uma vez. Tudo ou nada: se uma não couber, nenhuma muda. */
  escreverTudo(xs: Escrita71[]): Promise<void>;
  /** Apaga a vida (principal e anterior); o backup e as estatísticas ficam. */
  apagarSave(): Promise<void>;
  /** Marca de migração (só o IndexedDB tem). */
  lerMeta?(): Promise<Meta | null>;
  gravarMeta?(m: Meta): Promise<void>;
}

export interface Meta {
  /** Quando os dados do localStorage foram copiados para cá (nunca se copiam de novo). */
  migradoDoLocalStorage?: number;
}

/* ------------------------------------------------------------ localStorage */

function localDisponivel(): Storage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

/**
 * A reserva: síncrona, pequena (uns 5 MB por origem) e sem transação. A ordem
 * da gravação compensa: o anterior é escrito ANTES do principal, e um
 * `setItem` que falha não mexe no valor que já estava lá — o principal de
 * antes só some quando o novo já entrou. Se faltar espaço, o anterior é
 * sacrificado primeiro (a vida de agora importa mais que a de um ano atrás).
 */
export function armazemLocal(s: Storage | null = localDisponivel()): Armazem | null {
  if (!s) return null;
  let espaco = 1;
  const k = (g: Gaveta) => chaveLocalDoEspaco(g, espaco);
  const lerJa = (g: Gaveta): string | null => { try { return soltarOuNada77(s.getItem(k(g))); } catch { return null; } };
  return {
    tipo: 'localstorage',
    sincrono: true,
    definirEspaco(n) { if (espacoValido(n)) espaco = n; },
    async lerDoEspaco(g, n) { try { return soltarOuNada77(s.getItem(chaveLocalDoEspaco(g, n))); } catch { return null; } },
    lerDoEspacoJa(g, n) { try { return soltarOuNada77(s.getItem(chaveLocalDoEspaco(g, n))); } catch { return null; } },
    lerJa,
    ler: async g => lerJa(g),
    async gravarSave(bruto) {
      const atual = lerJa('principal');
      let anteriorNovo = true;
      if (atual !== null && atual !== bruto) {
        try { s.setItem(k('anterior'), atual); } catch { anteriorNovo = false; }
      }
      try { if (!anteriorNovo) throw new Error('Sem espaço.'); s.setItem(k('principal'), bruto); return; } catch { /* não coube: aperta */ }
      // VIDA 77: sem espaço, tudo o que está guardado em texto puro encolhe (a gravação de cada um troca pelo mesmo conteúdo),
      // e a vida de agora entra apertada. Nada se apaga enquanto houver outro jeito.
      for (const g of Object.keys(CHAVES_LOCAIS) as Gaveta[]) for (const n of ESPACOS) {
        const c = chaveLocalDoEspaco(g, n), x = s.getItem(c);
        if (x !== null && x.length > 4000) { const menor = apertar77(soltar77(x)); if (menor.length < x.length) { try { s.setItem(c, menor); } catch { /* fica como estava */ } } }
      }
      const menor = apertar77(bruto);
      try { if (!anteriorNovo && atual !== null) s.setItem(k('anterior'), apertar77(atual)); s.setItem(k('principal'), menor); } catch {
        // Nem apertado: abre mão do anterior (a vida de agora importa mais que a de um ano atrás) e tenta uma última vez.
        try { s.removeItem(k('anterior')); } catch { /* segue */ }
        s.setItem(k('principal'), menor);
      }
    },
    async gravar(g, bruto) {
      if (bruto === null) s.removeItem(k(g));
      else s.setItem(k(g), bruto);
    },
    async escreverTudo(xs) {
      const cs = xs.map(x => ({ c: chaveLocalDoEspaco(x.g, x.n), bruto: x.bruto }));
      const antes = cs.map(x => ({ c: x.c, bruto: s.getItem(x.c) }));
      try {
        for (const x of cs) if (x.bruto === null) s.removeItem(x.c); else s.setItem(x.c, x.bruto);
      } catch (e) {
        // Devolve o que havia: primeiro libera o espaço, depois regrava (cabia antes, cabe de novo).
        for (const x of antes) s.removeItem(x.c);
        for (const x of antes) if (x.bruto !== null) s.setItem(x.c, x.bruto);
        throw e;
      }
    },
    async apagarSave() {
      try { s.removeItem(k('principal')); s.removeItem(k('anterior')); } catch { /* sem armazenamento */ }
    }
  };
}

/* --------------------------------------------------------------- IndexedDB */

export const NOME_BANCO = 'VIDA';
const VERSAO_BANCO = 1;
const LOJA = 'gavetas';

/** O registro de cada gaveta: o texto e quando foi gravado (para diagnóstico; ninguém decide nada por ele). */
interface Registro { bruto: string; em: number }

const pedido = <T>(r: IDBRequest<T>): Promise<T> => new Promise((ok, falha) => {
  r.onsuccess = () => ok(r.result);
  r.onerror = () => falha(r.error ?? new Error('IndexedDB'));
});

/** A transação inteira: resolve quando o navegador confirma (complete), falha se ela abortar. */
const concluida = (tx: IDBTransaction): Promise<void> => new Promise((ok, falha) => {
  tx.oncomplete = () => ok();
  tx.onabort = () => falha(tx.error ?? new Error('Transação abortada.'));
  tx.onerror = () => falha(tx.error ?? new Error('Transação falhou.'));
});

/**
 * Abre o banco. Alguns navegadores travam o `open` sem responder (Safari antigo,
 * modos privados): passado o prazo, desiste e a interface cai no localStorage.
 */
export function abrirBanco(fabrica: IDBFactory, prazoMs = PRAZO_DO_BANCO73.primeira): Promise<IDBDatabase> {
  return new Promise((ok, falha) => {
    let resolvido = false;
    const prazo = setTimeout(() => { if (!resolvido) { resolvido = true; falha(new Error('IndexedDB não respondeu.')); } }, prazoMs);
    let r: IDBOpenDBRequest;
    try { r = fabrica.open(NOME_BANCO, VERSAO_BANCO); } catch (e) { clearTimeout(prazo); falha(e); return; }
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(LOJA)) r.result.createObjectStore(LOJA); };
    r.onsuccess = () => {
      clearTimeout(prazo);
      if (resolvido) { r.result.close(); return; }
      resolvido = true;
      // Outra aba com versão nova do banco pede passagem: fecha esta conexão em vez de travar a outra.
      r.result.onversionchange = () => r.result.close();
      ok(r.result);
    };
    r.onerror = () => { clearTimeout(prazo); if (!resolvido) { resolvido = true; falha(r.error ?? new Error('IndexedDB')); } };
    r.onblocked = () => { /* espera a outra aba soltar — o prazo cuida do pior caso */ };
  });
}

export function armazemIndexado(db: IDBDatabase): Armazem {
  // `durability: 'strict'`: a transação só se diz concluída depois de o navegador gravar em disco
  // (o padrão 'relaxed' pode confirmar antes). Um save por ano vivido — a pressa não vale o risco.
  const tx = (modo: IDBTransactionMode) => db.transaction(LOJA, modo, modo === 'readwrite' ? { durability: 'strict' } : undefined);
  const lerRegistro = async (chave: string): Promise<unknown> => pedido(tx('readonly').objectStore(LOJA).get(chave));
  const confirmar = (t: IDBTransaction) => { try { t.commit?.(); } catch { /* já concluída */ } };
  /** Grava numa transação; se uma operação lançar no meio, aborta (nada do que veio antes fica). */
  const escrever = (operar: (loja: IDBObjectStore) => void): Promise<void> => {
    const t = tx('readwrite');
    const fim = concluida(t);
    try { operar(t.objectStore(LOJA)); confirmar(t); } catch (e) { try { t.abort(); } catch { /* já abortada */ } return fim.then(() => { throw e; }, () => { throw e; }); }
    return fim;
  };
  let espaco = 1;
  const k = (g: Gaveta) => chaveDoEspaco(g, espaco);
  const lerTexto = async (chave: string): Promise<string | null> => {
    const r = await lerRegistro(chave) as Registro | undefined;
    return r && typeof r.bruto === 'string' ? soltar77(r.bruto) : null;
  };
  // As chaves são as do espaço em uso quando a gravação foi pedida (uma troca de espaço depois não a desvia).
  const gravarVida = (bruto: string, apertado: boolean, kPrincipal = k('principal'), kAnterior = k('anterior')): Promise<void> => {
    const t = tx('readwrite');
    const fim = concluida(t);
    try {
      const loja = t.objectStore(LOJA), novo = apertado ? apertar77(bruto) : bruto;
      const atual = loja.get(kPrincipal);
      // Ler e escrever na MESMA transação: ninguém grava entre a cópia para o anterior e o novo principal.
      atual.onsuccess = () => {
        try {
          const antes = atual.result as Registro | undefined;
          if (antes && soltar77(antes.bruto) !== bruto) loja.put(apertado ? { ...antes, bruto: apertar77(soltar77(antes.bruto)) } : antes, kAnterior);
          loja.put({ bruto: novo, em: Date.now() } satisfies Registro, kPrincipal);
          confirmar(t);
        } catch (e) {
          try { t.abort(); } catch { /* já abortada */ }
          void e;
        }
      };
    } catch (e) {
      try { t.abort(); } catch { /* já abortada */ }
      return fim.then(() => { throw e; }, () => { throw e; });
    }
    return fim;
  };
  return {
    tipo: 'indexeddb',
    sincrono: false,
    definirEspaco(n) { if (espacoValido(n)) espaco = n; },
    lerDoEspaco: (g, n) => lerTexto(chaveDoEspaco(g, n)),
    ler: g => lerTexto(k(g)),
    gravarSave(bruto) { const a = k('principal'), b = k('anterior'); return gravarVida(bruto, false, a, b).catch(() => gravarVida(bruto, true, a, b)); }, // VIDA 77: não coube? apertada, cabe
    gravar(g, bruto) {
      return escrever(loja => { if (bruto === null) loja.delete(k(g)); else loja.put({ bruto, em: Date.now() } satisfies Registro, k(g)); });
    },
    escreverTudo(xs) {
      return escrever(loja => { for (const x of xs) { const c = chaveDoEspaco(x.g, x.n); if (x.bruto === null) loja.delete(c); else loja.put({ bruto: x.bruto, em: Date.now() } satisfies Registro, c); } });
    },
    apagarSave() {
      return escrever(loja => { loja.delete(k('principal')); loja.delete(k('anterior')); });
    },
    async lerMeta() {
      const m = await lerRegistro('meta');
      return m && typeof m === 'object' ? m as Meta : null;
    },
    gravarMeta(m) {
      return escrever(loja => { loja.put(m, 'meta'); });
    }
  };
}
