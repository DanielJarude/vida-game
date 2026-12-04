/**
 * VIDA 40 · item 4 — MAIS CORTES E MAIS BARBAS, e a cor da barba separada da do cabelo. Tudo é escolha de visual (de
 * graça, como cortar o cabelo): nada vai para os genes. Cada opção tem desenho próprio no retrato (`ui/avatar/cabelos`
 * — `cortes40` — e a barba em `ui/avatar/Retrato`). Puro.
 */

/** Cortes novos. `restrito`: antes da idade de decidir o visual, a família não deixa. */
export const CORTES_40: { id: string; nome: string; curto?: boolean; restrito?: boolean }[] = [
  { id: 'social', nome: 'Social (curto e penteado)', curto: true },
  { id: 'militar', nome: 'Militar (laterais raspadas, topo rente)', curto: true },
  { id: 'cesar', nome: 'César (franja curta reta)', curto: true },
  { id: 'raspado_risco', nome: 'Raspado com risco na navalha', curto: true, restrito: true },
  { id: 'degrade_risca', nome: 'Degradê com risca lateral', curto: true },
  { id: 'pompadour', nome: 'Pompadour (topete alto, lados batidos)', curto: true, restrito: true },
  { id: 'cachos_topo', nome: 'Cachos no topo, laterais batidas', curto: true },
  { id: 'afro_curto', nome: 'Afro curto arredondado', curto: true },
  { id: 'afro_degrade', nome: 'Afro com degradê', curto: true },
  { id: 'nago', nome: 'Tranças nagô', restrito: true },
  { id: 'bantu', nome: 'Bantu knots (coquinhos)', restrito: true },
  { id: 'emo', nome: 'Franja de lado cobrindo o olho', restrito: true },
  { id: 'tigela', nome: 'Tigelinha (cuia)', curto: true },
  { id: 'surfista', nome: 'Médio desarrumado (surfista)' },
  { id: 'lob', nome: 'Long bob (na altura do ombro)' },
  { id: 'longo_camadas', nome: 'Longo em camadas' },
  { id: 'longo_franja_camadas', nome: 'Longo com franja e camadas' },
  { id: 'coque_samurai', nome: 'Coque samurai (meio coque no alto)' },
  { id: 'coque_baixo', nome: 'Coque baixo (bailarina)' }
];

/** Barbas e bigodes novos. */
export const BARBAS_40: { id: string; nome: string }[] = [
  { id: 'media', nome: 'Média (uns dois centímetros)' }, { id: 'quadrada', nome: 'Cheia de base reta' },
  { id: 'ponta', nome: 'Em ponta (espanhola)' }, { id: 'falhada', nome: 'Rala, com falhas' },
  { id: 'balbo', nome: 'Balbo (queixo sem costeleta, bigode solto)' }, { id: 'ancora', nome: 'Âncora (queixo em ponta e bigode)' },
  { id: 'cavanhaque_longo', nome: 'Cavanhaque longo' }, { id: 'costeletas_bigode', nome: 'Costeletas ligadas ao bigode' },
  { id: 'chevron', nome: 'Bigode chevron (largo e cheio)' }, { id: 'morsa', nome: 'Bigode morsa (caído sobre o lábio)' }
];
/** As novas que vão com ou sem bigode. */
export const BARBAS_COM_BIGODE_40 = ['media', 'quadrada', 'ponta', 'falhada', 'cavanhaque_longo'];
/** As que SÃO bigode, ou o trazem por desenho (o bigode não sai). */
export const SO_BIGODE_40 = ['balbo', 'ancora', 'costeletas_bigode', 'chevron', 'morsa'];
