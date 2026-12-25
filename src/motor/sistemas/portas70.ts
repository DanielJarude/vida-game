/**
 * VIDA 70 · as portas: quando cada tela nova aparece. Folha (só lê a vida; não importa `v70/`), porque as telas que
 * decidem isso são do pacote do Jogo e as mecânicas são do pacote de extras.
 */
import type { Vida } from '../tipos';
import { idade, moraCom } from '../nucleo';
import { anoDe } from '../tempo';
import { moradores70, quartosParaDividir70 } from './divide70';
import { contasDaFamilia59 } from './familiaDaCasa59';
import { faixaDaCasa58 } from './posse58';
import { paisDaVida } from '../mundo/vida';

/** Casa · Quem divide. */
export const portaCasa70 = (v: Vida): boolean => {
  if (idade(v) < 18 || v.justica?.prisao) return false;
  if (v.moradia.tipo === 'republica') return true;
  if (v.moradia.tipo !== 'aluguel') return false;
  // Quem vive com a família não procura gente para o quarto; quem já divide vê sempre.
  return moradores70(v).length > 0 || (quartosParaDividir70(v) > 0 && !moraCom(v).some(p => !p.especie));
};
/** Casa · Quem trabalha aqui. */
export const portaPadrao70 = (v: Vida): boolean => {
  if (v.padrao70?.equipe?.length || v.padrao70?.casos?.length) return true;
  if (idade(v) < 21 || v.justica?.prisao || ['pais', 'parente', 'republica'].includes(v.moradia.tipo)) return false;
  return faixaDaCasa58(v) >= 3 || contasDaFamilia59(v).some(c => c.tipo === 'baba') || !!v.padrao70?.antigos?.length;
};
/** Viagens · A grande viagem. */
export const portaViagem70 = (v: Vida): boolean => !!v.viagem70 || (idade(v) >= 18 && idade(v) <= 80 && anoDe(v.t) >= 1960 && !v.justica?.prisao);
/** Carreira · Arte, Você · Fama: o reality show. De 2001 em diante, para adultos, onde a televisão faz programas assim. */
const SEM_REALITY70 = ['KP', 'CU', 'AF', 'IR', 'SA', 'YE', 'TM', 'ER', 'SO', 'SS'];
export const portaReality70 = (v: Vida): boolean => idade(v) >= 18 && !v.justica?.prisao && anoDe(v.t) >= 2001 && !SEM_REALITY70.includes(paisDaVida(v));
/** Tempo livre · Brincar. */
export const portaInfancia70 = (v: Vida): boolean => idade(v) >= 3 && idade(v) <= 12;
