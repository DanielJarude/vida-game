/**
 * VIDA 43 · as ações da campanha (a data, a equipe) e os ganchos: antes do ano, o que ficou sem escolha se resolve
 * (a tempo da apuração); depois, o livro da campanha fecha com o resultado.
 */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { escolhasDaData43, fazerData43, fazerEquipe43, fecharCampanha43, pol43De, simularCampanha43, type AcaoEquipe43 } from './campanha43';

export type OpCampanha43 =
  | { o: 'campanha43'; acao: 'data'; id: string; escolha: string }
  | { o: 'campanha43'; acao: 'equipe'; equipe: AcaoEquipe43; alvo?: string };

export function disponibilidadeCampanha43(v: Vida, op: OpCampanha43): Veredito {
  const x = pol43De(v);
  if (!x) return bloqueio('requisito', 'Só com uma candidatura registrada.');
  if (op.acao === 'data') {
    const k = x.datas.findIndex(d => d.id === op.id);
    if (k < 0) return bloqueio('impossivel', 'Essa data não é desta campanha.');
    if (x.datas[k].feito) return bloqueio('incompativel', 'Essa já passou.');
    if (x.datas.slice(0, k).some(d => !d.feito)) return bloqueio('incompativel', 'Uma data de cada vez, na ordem da campanha.');
    if (!escolhasDaData43(v, x, x.datas[k]).some(o => o.id === op.escolha)) return bloqueio('impossivel', 'Essa escolha não cabe aqui.');
    return PERMITIDO;
  }
  const chave = op.equipe === 'aproximar' ? `aproximar:${op.alvo}` : op.equipe;
  if (x.feitas[chave] === x.ano) return bloqueio('incompativel', 'Já foi feito nesta campanha.');
  if (op.equipe === 'aproximar' && !x.equipe.some(p => p.id === op.alvo && p.saiu === undefined)) return bloqueio('impossivel', 'Essa pessoa não está mais na campanha.');
  if (op.equipe === 'trocar_mkt' && x.datas.filter(d => d.feito).length >= 3) return bloqueio('incompativel', 'Na reta final, trocar o marqueteiro só desorganiza.');
  return PERMITIDO;
}

export function fazerCampanha43(v: Vida, op: OpCampanha43): string {
  const x = pol43De(v)!;
  return op.acao === 'data' ? fazerData43(v, op.id, op.escolha) : fazerEquipe43(v, x, op.equipe, op.alvo);
}

registrarExtra38(['campanha43'], disponibilidadeCampanha43 as never, fazerCampanha43 as never);
registrarGanchoAntesDoAno43(v => simularCampanha43(v));
registrarGanchoDoAno39(v => { fecharCampanha43(v); });
