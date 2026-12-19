/**
 * VIDA 58 · fase 14 · O VOLTAR DO NAVEGADOR ANDA DENTRO DO JOGO.
 *
 * Antes, toda a navegação morava em estado de tela: o voltar do navegador (e o gesto de voltar do celular) saía do
 * jogo de uma vez, e nenhum lugar tinha endereço. Agora:
 *
 *   · cada tela (início, criação, jogo, vidas) é uma entrada do histórico (`useTelas58`);
 *   · dentro do jogo, cada lugar (a área, a seção, a pessoa aberta) é uma entrada, com endereço (`useLugares58`);
 *   · o que abre por cima (o menu, o celular, o convite) fecha no primeiro voltar.
 *
 * O endereço mora depois do `#/` (o link de uma vida para ler usa `#vida=` e não é tocado). VIDA 59: recarregar a
 * página dentro do jogo reabre a vida salva e o lugar (`telaNaCarga59`, `lugarNaCarga59`); o endereço não guarda a vida.
 */
import { useEffect, useRef } from 'react';

interface Estado58 { tela58?: string; lugar58?: unknown; sobre58?: string }
const estado = (): Estado58 => (typeof history === 'undefined' ? {} : ((history.state as Estado58 | null) ?? {}));
const temLink = () => typeof location !== 'undefined' && location.hash.includes('#vida=');
const url = (endereco?: string) => (endereco === undefined || temLink() ? undefined : `#/${endereco}`);
const gravar = (como: 'push' | 'replace', s: Estado58, endereco?: string) => {
  try { if (como === 'push') history.pushState(s, '', url(endereco)); else history.replaceState(s, '', url(endereco)); } catch { /* o histórico é um conforto: sem ele, o jogo segue */ }
};

/**
 * VIDA 59: o que o histórico guardava quando a página carregou (o navegador mantém o estado da entrada ao recarregar).
 * Lido uma vez, antes de qualquer gravação: recarregar dentro do jogo reabre a vida e o lugar em que se estava.
 */
const NA_CARGA: Estado58 = estado();
export const telaNaCarga59 = (): string | undefined => NA_CARGA.tela58;
let lugarPendente: unknown = NA_CARGA.tela58 === 'jogo' ? NA_CARGA.lugar58 : undefined;
/** O lugar de antes de recarregar (entregue uma vez só). */
export function lugarNaCarga59<T>(): T | undefined { const l = lugarPendente; lugarPendente = undefined; return l && typeof l === 'object' ? l as T : undefined; }

/** As telas do jogo no histórico. `pode` diz se dá para voltar a uma tela (o jogo, só com uma vida aberta). */
export function useTelas58(tela: string, setTela: (t: never) => void, pode: (t: string) => boolean): void {
  const primeira = useRef(true);
  const restaurando = useRef(false);
  const atual = useRef(tela);
  atual.current = tela;
  const podeRef = useRef(pode);
  podeRef.current = pode;
  useEffect(() => {
    if (primeira.current) { primeira.current = false; gravar('replace', { tela58: tela }, tela === 'inicio' ? '' : tela); return; }
    if (restaurando.current) { restaurando.current = false; return; }
    gravar('push', { tela58: tela }, tela === 'inicio' ? '' : tela);
    window.scrollTo?.({ top: 0 });
  }, [tela]);
  useEffect(() => {
    const voltar = (e: PopStateEvent) => {
      const t = (e.state as Estado58 | null)?.tela58 ?? 'inicio';
      if (t === atual.current) return;
      if (!podeRef.current(t)) { gravar('replace', { tela58: atual.current }, atual.current === 'inicio' ? '' : atual.current); return; }
      restaurando.current = true;
      setTela(t as never);
      window.scrollTo?.({ top: 0 });
    };
    window.addEventListener('popstate', voltar);
    return () => window.removeEventListener('popstate', voltar);
  }, [setTela]);
}

/**
 * Os lugares de dentro do jogo. `lugar` é o retrato do lugar (serializável); `restaurar` o repõe; `sobre` é o nome do
 * que está aberto por cima ('' = nada) e `fecharSobre` fecha tudo o que estiver.
 */
export function useLugares58<T>(lugar: T, endereco: string, restaurar: (l: T) => void, sobre: string, fecharSobre: () => void): void {
  const chave = JSON.stringify(lugar);
  const primeira = useRef(true);
  const restaurando = useRef<string | null>(null);
  const ref = useRef({ chave, restaurar, fecharSobre, sobre, lugar, endereco });
  ref.current = { chave, restaurar, fecharSobre, sobre, lugar, endereco };

  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      // Depois do efeito do App (que grava a entrada da tela): os efeitos do filho rodam antes dos do pai.
      void Promise.resolve().then(() => gravar('replace', { tela58: 'jogo', lugar58: ref.current.lugar }, ref.current.endereco));
      return;
    }
    if (restaurando.current === chave) { restaurando.current = null; return; }
    restaurando.current = null;
    gravar('push', { tela58: 'jogo', lugar58: lugar }, endereco);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);

  // O que abre por cima ganha uma entrada: o primeiro voltar fecha, sem sair do lugar.
  useEffect(() => {
    if (sobre) { if (estado().sobre58 !== sobre) gravar('push', { tela58: 'jogo', lugar58: ref.current.lugar, sobre58: sobre }, ref.current.endereco); }
    else if (estado().sobre58) { try { history.back(); } catch { /* idem */ } }
  }, [sobre]);

  useEffect(() => {
    const voltar = (e: PopStateEvent) => {
      const s = (e.state as Estado58 | null) ?? {};
      if (s.tela58 !== 'jogo') return;
      if (!s.sobre58 && ref.current.sobre) ref.current.fecharSobre();
      if (s.lugar58 === undefined) return;
      const k = JSON.stringify(s.lugar58);
      if (k === ref.current.chave) return;
      restaurando.current = k;
      ref.current.restaurar(s.lugar58 as T);
    };
    window.addEventListener('popstate', voltar);
    return () => window.removeEventListener('popstate', voltar);
  }, []);
}
