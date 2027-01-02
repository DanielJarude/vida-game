/** VIDA 77 · os bichos das conquistas: a aparência fixa de cada um (a semente do desenho é o id do prêmio). */
import type { MorfoCao, MorfoGato } from './caesEGatos';

export const CAES_77: Record<string, Partial<MorfoCao>> = {
  cq77_arlequim: { porte: 'grande', corpo: 'atletico', pernas: 'longas', focinho: 'medio', orelhas: 'caidas', cauda: 'fina', pelo: 'curto', cabeca: 'larga', dorso: 'reto', cor: '#f3efe6', padrao: 'manchas', coleira: '#2f6f8f' },
  cq77_raposa: { porte: 'pequeno', corpo: 'compacto', pernas: 'medias', focinho: 'medio', orelhas: 'empe', cauda: 'enrolada', pelo: 'denso', cabeca: 'cunha', dorso: 'reto', cor: '#c8622a', padrao: 'peito', coleira: '#2e6b4f' }
};
export const GATOS_77: Record<string, Partial<MorfoGato>> = {
  cq77_meia_lua: { corpo: 'medio', cabeca: 'redonda', orelhas: 'medias', cauda: 'peluda', postura: 'em_volta', pelo: 'longo', cor: '#e08a3c', padrao: 'manchas', olho: '#d8b13a' },
  cq77_prata: { corpo: 'robusto', cabeca: 'redonda', orelhas: 'tufos', cauda: 'peluda', postura: 'em_volta', pelo: 'longo', cor: '#9aa3ab', padrao: 'tigrado', olho: '#5fa85a' }
};
