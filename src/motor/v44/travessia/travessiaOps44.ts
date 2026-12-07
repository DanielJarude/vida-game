/**
 * VIDA 46 · as ações da travessia: responder a um momento da fase (o ritual de entrada, o momento do ano, a saída). E os
 * ganchos: antes de o ano contar, o que ficou sem decisão se resolve pelo padrão e vira página do livro; depois, o ano
 * novo de cada travessia (a faculdade; a velhice, quando chegar).
 */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { anoQueFecha42 } from '../../v42/comum42';
import { decidirTrav44, escolhasTrav44, fecharAnoTrav44 } from './travessia44';
import { fac44De } from './faculdade44';
import { velhice44De } from './velhice44';

export type OpTravessia44 = { o: 'trav44'; acao: 'momento'; trav: string; id: string; escolha: string };

export function disponibilidadeTrav44(v: Vida, op: OpTravessia44): Veredito {
  const t = v.vp44?.trav?.[op.trav];
  if (!t) return bloqueio('impossivel', 'Essa fase não é sua.');
  const m = t.momentos.find(x => x.id === op.id);
  if (!m) return bloqueio('impossivel', 'Esse momento não é deste ano.');
  if (m.feito) return bloqueio('incompativel', 'Esse momento já foi decidido.');
  if (t.saida && m.ritual !== 'saida') return bloqueio('incompativel', 'Essa fase já terminou.');
  const e = escolhasTrav44(v, t, m).find(x => x.id === op.escolha);
  if (!e) return bloqueio('impossivel', 'Essa resposta não cabe aqui.');
  if (e.custo && v.financas.conta < e.custo) return bloqueio('requisito', 'Falta dinheiro para isso agora.');
  return PERMITIDO;
}

export const fazerTrav44 = (v: Vida, op: OpTravessia44): string => decidirTrav44(v, op.trav, op.id, op.escolha);

registrarExtra38(['trav44'], disponibilidadeTrav44 as never, fazerTrav44 as never);
registrarGanchoAntesDoAno43(v => { if (v.vp44?.trav) fecharAnoTrav44(v, anoQueFecha42(v)); });
registrarGanchoDoAno39(v => { fac44De(v); velhice44De(v); });
