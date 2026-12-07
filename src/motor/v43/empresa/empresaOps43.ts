/**
 * VIDA 43 · as ações da empresa (decidir o marco, a gente) e os ganchos: antes do ano, o marco sem decisão se resolve
 * (a tempo de a conta do ano sentir); depois, o livro do ano fecha.
 */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { anoQueFecha42 } from '../../v42/comum42';
import { alvo43, bracoDireito43, decidirMarco43, emp43De, escolhasDoMarco43, fazerGente43, fecharLivroEmp43, simularMarcos43, type AcaoGente43 } from './empresa43';

export type OpEmpresa43 =
  | { o: 'empresa43'; chave: string; acao: 'marco'; id: string; escolha: string }
  | { o: 'empresa43'; chave: string; acao: 'gente'; gente: AcaoGente43; alvo?: string };

export function disponibilidadeEmpresa43(v: Vida, op: OpEmpresa43): Veredito {
  const a = alvo43(v, op.chave);
  if (!a) return bloqueio('requisito', 'Só para a empresa em que você manda.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Preso, quem decide é quem ficou tocando.');
  const x = emp43De(v, op.chave)!;
  if (op.acao === 'marco') {
    const k = x.marcos.findIndex(m => m.id === op.id);
    if (k < 0) return bloqueio('impossivel', 'Esse marco não é deste ano.');
    if (x.marcos[k].feito) return bloqueio('incompativel', 'Esse já foi decidido.');
    if (x.marcos.slice(0, k).some(m => !m.feito)) return bloqueio('incompativel', 'Um de cada vez, na ordem do ano.');
    if (!escolhasDoMarco43(x.marcos[k]).some(o => o.id === op.escolha)) return bloqueio('impossivel', 'Essa decisão não cabe aqui.');
    return PERMITIDO;
  }
  const chave = op.gente === 'aproximar' ? `aproximar:${op.alvo}` : op.gente;
  if (x.feitas[chave] === x.ano) return bloqueio('incompativel', 'Já foi feito neste ano.');
  if (op.gente === 'aproximar') {
    const ok = x.gente.some(p => p.id === op.alvo && p.saiu === undefined) || bracoDireito43(v, a, x)?.id === op.alvo;
    if (!ok) return bloqueio('impossivel', 'Essa pessoa não está mais aqui.');
  }
  return PERMITIDO;
}

export function fazerEmpresa43(v: Vida, op: OpEmpresa43): string {
  return op.acao === 'marco' ? decidirMarco43(v, op.chave, op.id, op.escolha) : fazerGente43(v, op.chave, op.gente, op.alvo);
}

registrarExtra38(['empresa43'], disponibilidadeEmpresa43 as never, fazerEmpresa43 as never);
registrarGanchoAntesDoAno43(v => simularMarcos43(v, anoQueFecha42(v)));
registrarGanchoDoAno39(v => {
  fecharLivroEmp43(v, anoQueFecha42(v));
  // A empresa que fechou (ou foi vendida, ou ficou para trás): o ano dela sai do save.
  for (const k of Object.keys(v.c43?.emp ?? {})) if (!alvo43(v, k)) delete v.c43!.emp[k];
});
