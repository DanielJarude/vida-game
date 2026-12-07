/** VIDA 48 · as ações da mesa do ofício comum (responder a um caso do ano) e os ganchos do ano. */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { anoQueFecha42 } from '../../v42/comum42';
import { sm44 } from '../criacao/criacao44';
import { fecharAnoOfi48, ofi48De, respostas48, responder48 } from './oficio48';

export type OpOficio48 = { o: 'ofi48'; acao: 'caso'; id: string; resposta: string };

export function disponibilidadeOfi48(v: Vida, op: OpOficio48): Veredito {
  const o = ofi48De(v);
  if (!o) return bloqueio('requisito', 'Só para quem está trabalhando.');
  const c = o.casos.find(x => x.id === op.id);
  if (!c) return bloqueio('impossivel', 'Esse caso não é deste ano.');
  if (c.feito) return bloqueio('incompativel', 'Esse caso já foi respondido.');
  const e = respostas48(v, o, c).find(x => x.id === op.resposta);
  if (!e) return bloqueio('impossivel', 'Essa resposta não cabe aqui.');
  if (e.din && e.din < 0 && v.financas.conta < sm44(v, -e.din)) return bloqueio('requisito', 'Falta dinheiro para isso agora.');
  return PERMITIDO;
}

export const fazerOfi48 = (v: Vida, op: OpOficio48): string => responder48(v, op.id, op.resposta);

registrarExtra38(['ofi48'], disponibilidadeOfi48 as never, fazerOfi48 as never);
registrarGanchoAntesDoAno43(v => { if (v.vp44?.ofi) fecharAnoOfi48(v, anoQueFecha42(v)); });
registrarGanchoDoAno39(v => { ofi48De(v); });
