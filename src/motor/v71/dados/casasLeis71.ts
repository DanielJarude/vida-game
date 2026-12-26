/**
 * VIDA 71 · quem decide a casa dos filhos, por país e por época. Só entra aqui o que foi conferido em fonte
 * (`docs/notas/FONTES-71-casas.md`); nos outros países a tela não cita lei nenhuma.
 *
 *   'um'    a guarda é de um dos dois; o outro visita
 *   'pode'  o juiz pode dividir a semana, mas não é a regra
 *   'dois'  sem acordo, a primeira escolha do juiz é dividir
 */
export type TipoDeGuarda71 = 'um' | 'pode' | 'dois';
export interface LeiDaGuarda71 { tipo: TipoDeGuarda71; texto?: string; /** A culpa pela separação pesa na decisão. */ culpa?: boolean }
type Faixa = LeiDaGuarda71 & { desde: number };

const LEIS: Record<string, Faixa[]> = {
  BR: [
    { desde: 0, tipo: 'um', culpa: true, texto: 'No desquite, os filhos ficam com quem o juiz considerar inocente na separação.' },
    { desde: 1978, tipo: 'um', culpa: true, texto: 'Pela Lei do Divórcio, sem acordo, os filhos ficam com quem não deu causa à separação.' },
    { desde: 2009, tipo: 'pode', texto: 'Desde 2008 a lei prevê a guarda compartilhada, e o juiz pode dividir a semana.' },
    { desde: 2015, tipo: 'dois', texto: 'Desde o fim de 2014, sem acordo e com os dois em condições, o juiz aplica a guarda compartilhada.' }
  ],
  AR: [{ desde: 0, tipo: 'um' }, { desde: 2016, tipo: 'dois', texto: 'O Código Civil de 2015 manda o juiz pensar primeiro no cuidado compartilhado.' }],
  CL: [{ desde: 0, tipo: 'um' }, { desde: 2014, tipo: 'pode', texto: 'Desde 2013 a lei chilena não dá mais preferência à mãe.' }],
  PT: [{ desde: 0, tipo: 'um' }, { desde: 2009, tipo: 'pode', texto: 'Desde 2008, em Portugal, os dois respondem juntos pelas decisões importantes da vida do filho.' }],
  ES: [{ desde: 0, tipo: 'um' }, { desde: 2006, tipo: 'pode', texto: 'A lei espanhola de 2005 abriu a porta para a guarda compartilhada.' }],
  FR: [{ desde: 0, tipo: 'um' }, { desde: 2003, tipo: 'pode', texto: 'Desde 2002 o juiz francês pode fixar residência alternada.' }],
  IT: [{ desde: 0, tipo: 'um' }, { desde: 2007, tipo: 'dois', texto: 'Desde 2006 a guarda dividida é a regra na Itália.' }],
  BE: [{ desde: 0, tipo: 'um' }, { desde: 2007, tipo: 'dois', texto: 'Desde 2006 o juiz belga examina primeiro a divisão igual, quando um dos dois pede.' }],
  JP: [{ desde: 0, tipo: 'um', texto: 'Depois do divórcio, só um dos dois tem a autoridade sobre o filho.' }, { desde: 2027, tipo: 'pode', texto: 'Desde abril de 2026 os dois podem manter a autoridade sobre o filho depois do divórcio.' }]
};
const SEM_FONTE: Faixa[] = [{ desde: 0, tipo: 'um' }, { desde: 2000, tipo: 'pode' }];

export const leiDaGuarda71 = (pais: string, ano: number): LeiDaGuarda71 => [...(LEIS[pais] ?? SEM_FONTE)].reverse().find(x => ano >= x.desde)!;

/** A festa que a família disputa, pela crença (`dados14/crencas`). */
export const FESTAS71: Record<string, string> = {
  catolica: 'o Natal', evangelica: 'o Natal', protestante: 'o Natal', espirita: 'o Natal', outra_crista: 'o Natal', ortodoxa: 'o Natal ortodoxo',
  islamismo: 'o Eid al-Fitr', judaismo: 'o Pessach', hinduismo: 'o Diwali', budismo: 'o Vesak', sikhismo: 'o Vaisakhi',
  xintoismo: 'o Ano-Novo', candomble: 'o dia de Iemanjá', umbanda: 'o dia de Iemanjá'
};
