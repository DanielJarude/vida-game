/**
 * VIDA 64 · O SELO DO CELULAR SOMA DE VERDADE. O cabeçalho dizia 6, os ícones somavam 9, e abrir Mensagens derrubava o
 * número sem ninguém responder. Agora há uma conta só (esta): o cabeçalho, a fila "Agora" e o selo de cada ícone leem dela.
 * A conta tem os mesmos filtros de época e de idade que a tela inicial do aparelho usa para mostrar cada app.
 */
import type { PlataformaId, Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { matches15, naoLidas15, temCelular15 } from '../../motor/v15/celular/celular15';
import { temAcesso } from '../../motor/eras/base/contexto';
import { meioDaVida, redeExiste66 } from '../eras/epoca';
import { contaAtiva } from '../../motor/sistemas/redesBase';

const REDES: PlataformaId[] = ['instagram', 'tiktok', 'youtube', 'x', 'facebook', 'twitch', 'onlyfans'];

/** A idade mínima de cada rede (as regras das plataformas: 13 anos; o conteúdo adulto, 18). Antes, o celular chegava aos 10 com todas. */
export const idadeMinimaDaRede64 = (r: PlataformaId): number => (r === 'onlyfans' ? 18 : 13);

export interface SelosDoCelular64 { total: number; mensagens: number; namoro: number; email: number; redes: Partial<Record<PlataformaId, number>> }

export function selosDoCelular64(v: Vida): SelosDoCelular64 {
  const vazio: SelosDoCelular64 = { total: 0, mensagens: 0, namoro: 0, email: 0, redes: {} };
  if (!temCelular15(v) || v.justica?.prisao) return vazio;
  const tem = (id: string) => !v.era || temAcesso(v, id);
  const smart = (v.era ? meioDaVida(v) : 'smartphone') === 'smartphone';
  const mensagens = naoLidas15(v);
  const namoro = idade(v) >= 18 && smart && tem('app_namoro') ? matches15(v).filter(x => x.etapa === 'match').length : 0;
  const email = tem('email') ? v.caminhos.oportunidades.filter(o => o.tFim >= v.t && o.tInicio >= v.t - 12).length : 0;
  const redes: SelosDoCelular64['redes'] = {};
  if (tem('redes_modernas')) {
    for (const r of REDES) {
      if (!redeExiste66(v, r) || idade(v) < idadeMinimaDaRede64(r)) continue;
      if ((r === 'twitch' || r === 'onlyfans') && !contaAtiva(v, r)) continue;
      const c = contaAtiva(v, r);
      const vista = v.fatos[`rede_vista64:${r}`] ?? -1;
      redes[r] = c ? c.publicacoes.filter(x => !x.apagada && x.t > vista && v.t - x.t <= 12 && (x.viral || x.polemica || (x.pessoas?.length ?? 0) > 0)).length : 0;
    }
  }
  const soRedes = Object.values(redes).reduce((s, n) => s + (n ?? 0), 0);
  return { total: mensagens + namoro + email + soRedes, mensagens, namoro, email, redes };
}
