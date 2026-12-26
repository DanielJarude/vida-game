/**
 * VIDA 71 · O AVISO DE VERSÃO NOVA NO APP. Dentro do app Android não há service worker: o jogo pergunta ao site, uma vez
 * por dia e em silêncio, qual é a versão do APK que está lá (`versao.json`, escrito pela build). Sem internet, nada muda.
 *
 * O site responde a página inicial (com status 200) para endereço que não existe: só vale uma resposta com a forma certa.
 */
import { useEffect, useState } from 'react';
import { VERSAO_ATUAL } from '../novidadesVersao';
import { compararVersao71 } from '../persistencia/copia71';

export const SITE71 = 'https://vida-game.pages.dev/';
const CHAVE = 'VIDA_PROCURA_VERSAO', UM_DIA = 24 * 60 * 60 * 1000;
export interface Procura71 { /** Quando procurou. */ em: number; /** A versão do app no site, se houve resposta. */ apk?: string; /** O aviso desta versão já foi dispensado. */ dispensada?: string }

export const noApp71 = (): boolean => typeof window !== 'undefined' && !!(window as unknown as { Capacitor?: unknown }).Capacitor;
export function ultimaProcura71(): Procura71 | null {
  try { const d = JSON.parse(localStorage.getItem(CHAVE) ?? 'null') as Procura71 | null; return d && typeof d.em === 'number' && (d.apk === undefined || ehVersao(d.apk)) ? d : null; } catch { return null; }
}
const ehVersao = (x: unknown): x is string => typeof x === 'string' && /^\d{1,4}(\.\d{1,3}){0,2}$/.test(x);
const guardar = (p: Procura71) => { try { localStorage.setItem(CHAVE, JSON.stringify(p)); } catch { /* sem armazenamento: procura de novo na próxima */ } };

/** Pergunta ao site. Devolve o que se sabe depois da pergunta e se o site respondeu. */
export async function procurarVersao71(agora = Date.now()): Promise<{ procura: Procura71 | null; respondeu: boolean }> {
  const antes = ultimaProcura71();
  try {
    const corte = new AbortController(), prazo = setTimeout(() => corte.abort(), 8000);
    const r = await fetch(`${SITE71}versao.json`, { cache: 'no-store', signal: corte.signal }).finally(() => clearTimeout(prazo));
    const d = r.ok ? await r.json() as { apk?: unknown } : null;
    if (!d || !ehVersao(d.apk)) return { procura: antes, respondeu: false };
    const p: Procura71 = { em: agora, apk: d.apk, ...(antes?.dispensada ? { dispensada: antes.dispensada } : {}) };
    guardar(p);
    return { procura: p, respondeu: true };
  } catch { return { procura: antes, respondeu: false }; }
}
export const haNova71 = (p: Procura71 | null): p is Procura71 & { apk: string } => !!p?.apk && compararVersao71(p.apk, VERSAO_ATUAL) > 0;

/** O que o aviso precisa: a versão nova (se há e não foi dispensada) e como dispensar. */
export function useVersaoNova71(): { nova: string | null; dispensar: () => void } {
  const [p, setP] = useState<Procura71 | null>(() => (noApp71() ? ultimaProcura71() : null));
  useEffect(() => {
    if (!noApp71()) return;
    const u = ultimaProcura71();
    if (u && Date.now() - u.em < UM_DIA && Date.now() >= u.em) return;
    let vivo = true;
    void procurarVersao71().then(r => { if (vivo) setP(r.procura); });
    return () => { vivo = false; };
  }, []);
  return {
    nova: haNova71(p) && p.dispensada !== p.apk ? p.apk : null,
    dispensar: () => { if (p) { const x = { ...p, dispensada: p.apk }; guardar(x); setP(x); } }
  };
}
