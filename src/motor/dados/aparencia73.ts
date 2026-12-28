/** VIDA 73 — mais cortes, barbas, cores de tinta e maquiagem. Escolha de visual (grátis, fora dos genes), com desenho próprio. Puro. */
export const CORTES_73: { id: string; nome: string; curto?: boolean; restrito?: boolean }[] = [
  { id: 'crop_texturizado', nome: 'Crop (franja picotada, lados batidos)', curto: true },
  { id: 'jaca', nome: 'Corte do jaca (topo cheio, contorno na navalha)', curto: true },
  { id: 'topo_reto', nome: 'Flat top (topo quadrado)', curto: true },
  { id: 'moicano_baixo', nome: 'Moicano baixo (sem raspar)', curto: true },
  { id: 'ondas_360', nome: 'Ondas rentes (waves)', curto: true },
  { id: 'para_tras', nome: 'Penteado para trás', curto: true },
  { id: 'cortina_curta', nome: 'Repartido no meio (anos 90)', curto: true },
  { id: 'twists', nome: 'Twists curtos' },
  { id: 'wolf', nome: 'Wolf cut (repicado e volumoso)' },
  { id: 'chanel_bico', nome: 'Chanel de bico (mais longo na frente)' },
  { id: 'extra_longo', nome: 'Extralongo (até o meio das costas)' },
  { id: 'trancas_contas', nome: 'Tranças com contas nas pontas' },
  { id: 'trancas_boxeadoras', nome: 'Tranças boxeadoras (duas, rentes)' },
  { id: 'tranca_lateral', nome: 'Trança lateral' },
  { id: 'rabo_alto', nome: 'Rabo de cavalo alto' },
  { id: 'coque_solto', nome: 'Coque solto no alto' }
];
export const PRESOS_73 = ['twists', 'trancas_contas', 'trancas_boxeadoras', 'tranca_lateral', 'rabo_alto', 'coque_solto'];
export const BARBAS_73: { id: string; nome: string }[] = [
  { id: 'barba_degrade', nome: 'Em degradê (some na costeleta)' }, { id: 'garibaldi', nome: 'Garibaldi (larga e arredondada)' },
  { id: 'verdi', nome: 'Verdi (cheia, com bigode de pontas)' }, { id: 'imperial', nome: 'Imperial (bigode de pontas e mosca)' },
  { id: 'bifurcada', nome: 'Bifurcada (duas pontas)' }, { id: 'trancada', nome: 'Trançada (viking)' },
  { id: 'bigode_lapis', nome: 'Bigode lápis (dois traços)' }, { id: 'bigode_dali', nome: 'Bigode Dalí (pontas finas para o alto)' }
];
/** As novas que vão com ou sem bigode (as outras trazem o bigode no desenho). */
export const BARBAS_COM_BIGODE_73 = ['barba_degrade', 'garibaldi', 'bifurcada', 'trancada'];
export const BIGODES_73 = ['bigode_lapis', 'bigode_dali'];
export const TINTAS_73: Record<string, [string, string]> = {
  laranja: ['Laranja (tinta)', '#e0762c'], lilas: ['Lilás (tinta)', '#b79ad6'], borgonha: ['Borgonha (tinta)', '#6b1f35'], azul_claro: ['Azul-claro (tinta)', '#7fb7de'], grafite: ['Grafite (tinta)', '#5a5f66'], turquesa: ['Turquesa (tinta)', '#2f9a96']
};
export const SOMBRAS_73: Record<string, [string, string]> = { cobre: ['Cobre', '#b4673a'], turquesa: ['Turquesa', '#3f9c9a'], prata: ['Prata', '#b9bec6'], vinho: ['Vinho', '#7a2f45'] };
export const BATONS_73: Record<string, [string, string]> = { cereja: ['Cereja', '#8f1530'], laranja: ['Laranja', '#e2582f'], malva: ['Malva', '#a86a80'], azul: ['Azul', '#34508f'] };
export const BLUSHES_73: Record<string, [string, string]> = { malva: ['Malva', '#b9718c'], bronze: ['Bronze', '#b07a4f'] };
