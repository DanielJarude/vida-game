/** VIDA 57 · fase 4: o modo dev só existe com `?dev=1` no endereço (nenhum botão do jogo leva a ele). */
export const modoDev57 = (): boolean => { try { return new URLSearchParams(window.location.search).get('dev') === '1'; } catch { return false; } };
