/** VIDA 66 · o que os cartões do esporte e do trabalho dizem igual. Folha pura: não importa nada. */
export const cap66 = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** A chance em palavras de gente ("4 em dez"); nunca promete dez em dez. */
export const emDez66 = (p: number) => { const n = Math.min(9, Math.round(p * 10)); return n <= 0 ? 'menos de uma em dez' : n === 1 ? 'uma em dez' : `${n} em dez`; };
/** Com a braçadeira em você, quem a usava antes é "a antiga capitã" (antes, o vestiário mostrava duas pessoas com o mesmo cargo). */
export const papelNoGrupo66 = (papel: string, voceEhCapitao: boolean) => (voceEhCapitao ? papel.replace(/^o capitão$/, 'o antigo capitão').replace(/^a capitã$/, 'a antiga capitã') : papel);
