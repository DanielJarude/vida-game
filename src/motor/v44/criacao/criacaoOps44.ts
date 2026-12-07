/**
 * VIDA 44 · as ações da criação: responder a um marco do ano de um filho. E os ganchos: antes de o ano contar, o que
 * ficou sem decisão se resolve pelo jeito da casa e quem fez 18 recebe o "quem virou"; depois, o ano novo de cada criança.
 */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { filhos } from '../../nucleo';
import { anoQueFecha42 } from '../../v42/comum42';
import { anoDaCriacao44, cria44De, decidirMarco44, emCriacao44, escolhasDoMarco44 } from './criacao44';

export type OpCriacao44 = { o: 'criacao44'; acao: 'marco'; pessoa: string; id: string; escolha: string };

export function disponibilidadeCriacao44(v: Vida, op: OpCriacao44): Veredito {
  const p = v.pessoas[op.pessoa];
  if (!p || !emCriacao44(v, p)) return bloqueio('requisito', 'Só para os filhos que você está criando.');
  const c = cria44De(v, p)!;
  const m = c.marcos.find(x => x.id === op.id);
  if (!m) return bloqueio('impossivel', 'Esse momento não é deste ano.');
  if (m.feito) return bloqueio('incompativel', 'Esse momento já foi decidido.');
  const e = escolhasDoMarco44(v, p, m).find(x => x.id === op.escolha);
  if (!e) return bloqueio('impossivel', 'Essa resposta não cabe aqui.');
  if (e.custo && v.financas.conta < e.custo) return bloqueio('requisito', 'Falta dinheiro para isso agora.');
  return PERMITIDO;
}

export function fazerCriacao44(v: Vida, op: OpCriacao44): string {
  return decidirMarco44(v, op.pessoa, op.id, op.escolha);
}

registrarExtra38(['criacao44'], disponibilidadeCriacao44 as never, fazerCriacao44 as never);
registrarGanchoAntesDoAno43(v => { if (v.vp44) anoDaCriacao44(v, anoQueFecha42(v)); });
// O ano novo de cada criança (os marcos já montados: o que não se decidir também conta, pelo jeito da casa).
registrarGanchoDoAno39(v => { for (const p of filhos(v)) if (emCriacao44(v, p)) cria44De(v, p); });
