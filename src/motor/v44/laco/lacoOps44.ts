/**
 * VIDA 45 · as ações do laço: responder a uma vontade da outra pessoa e fazer (ou não) um gesto numa data. E os
 * ganchos: antes de o ano contar, as datas sem gesto e as vontades paradas se resolvem; depois, o ano novo de cada laço.
 */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { anoQueFecha42 } from '../../v42/comum42';
import { comLaco44, fecharAnoLaco44, gestoNaData44, gestosDaData44, laco44De, respostasDaVontade44, responderVontade44 } from './laco44';

export type OpLaco44 =
  | { o: 'laco44'; acao: 'vontade'; pessoa: string; resposta: string }
  | { o: 'laco44'; acao: 'data'; pessoa: string; id: string; gesto: string };

export function disponibilidadeLaco44(v: Vida, op: OpLaco44): Veredito {
  const p = v.pessoas[op.pessoa];
  if (!p || !p.vivo) return bloqueio('impossivel', 'Essa pessoa não está mais aqui.');
  const l = laco44De(v, p);
  if (!l) return bloqueio('requisito', 'Não há um laço assim com essa pessoa.');
  if (op.acao === 'vontade') {
    if (!l.vontade) return bloqueio('incompativel', 'Isso já foi respondido.');
    const e = respostasDaVontade44(v, p, l.vontade).find(x => x.id === op.resposta);
    if (!e) return bloqueio('impossivel', 'Essa resposta não cabe aqui.');
    if (e.custo && v.financas.conta < e.custo) return bloqueio('requisito', 'Falta dinheiro para isso agora.');
    return PERMITIDO;
  }
  const d = l.datas.find(x => x.id === op.id);
  if (!d) return bloqueio('impossivel', 'Essa data não é deste ano.');
  if (d.feito) return bloqueio('incompativel', 'Essa data já passou.');
  const g = gestosDaData44(v, p, d).find(x => x.id === op.gesto);
  if (!g) return bloqueio('impossivel', 'Esse gesto não cabe aqui.');
  if (g.custo && v.financas.conta < g.custo) return bloqueio('requisito', 'Falta dinheiro para isso agora.');
  return PERMITIDO;
}

export function fazerLaco44(v: Vida, op: OpLaco44): string {
  return op.acao === 'vontade' ? responderVontade44(v, op.pessoa, op.resposta) : gestoNaData44(v, op.pessoa, op.id, op.gesto);
}

registrarExtra38(['laco44'], disponibilidadeLaco44 as never, fazerLaco44 as never);
registrarGanchoAntesDoAno43(v => { if (v.vp44?.laco) fecharAnoLaco44(v, anoQueFecha42(v)); });
registrarGanchoDoAno39(v => { for (const x of comLaco44(v)) laco44De(v, x.p); });
