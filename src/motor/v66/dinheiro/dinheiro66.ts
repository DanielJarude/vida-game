/** VIDA 66 · dinheiro e bens: a porta das ações (`{ o: 'dinheiro66' }`) e o ano. Carregado por `sistemas/extrasCarregar66`. */
import type { Imovel, Veiculo, Vida } from '../../tipos';
import { bloqueio, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import type { OpDinheiro66 } from './regras66';
import { dispAcordo66, fazerAcordo66 } from './acordo66';
import { dispSeguro66, fazerSeguro66 } from './seguro66';
import { dispInquilino66, dispRenovar66, fazerInquilino66, fazerRenovar66 } from './inquilino66';
import { anoDaFrota66, dispFrota66, fazerFrota66 } from './frota66';
import { anoDaTemporada66, dispTemporada66, fazerTemporada66 } from './temporada66';
import { anoDaFranquia66, dispFranquia66, dispTaxa66, dispUnidade66, fazerFranquia66, fazerTaxa66, fazerUnidade66 } from './franquia66';
import { anoDoRival66, dispRival66, fazerRival66 } from './rival66';

const imovel = (v: Vida, id: string) => v.financas.bens.find((b): b is Imovel => b.id === id && b.tipo === 'imovel');
const veiculo = (v: Vida, id: string) => v.financas.bens.find((b): b is Veiculo => b.id === id && b.tipo === 'veiculo');

function disp(v: Vida, op: OpDinheiro66): Veredito {
  switch (op.acao) {
    case 'acordo': return dispAcordo66(v, op.modo);
    case 'seguro': return dispSeguro66(veiculo(v, op.bemId), op.seguro);
    case 'inquilino': return dispInquilino66(v, imovel(v, op.bemId), op.qual);
    case 'renovar': return dispRenovar66(v, imovel(v, op.bemId), op.como);
    case 'frota': return dispFrota66(v, op.id, op.como);
    case 'temporada': return dispTemporada66(v, veiculo(v, op.bemId));
    case 'franquia': return dispFranquia66(v, op.como);
    case 'taxa': return dispTaxa66(v, op.taxa);
    case 'unidade': return dispUnidade66(v, op.id, op.como);
    case 'rival': return dispRival66(v, op.resposta);
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}
function fazer(v: Vida, op: OpDinheiro66): string {
  switch (op.acao) {
    case 'acordo': return fazerAcordo66(v, op.modo);
    case 'seguro': return fazerSeguro66(v, veiculo(v, op.bemId)!, op.seguro);
    case 'inquilino': return fazerInquilino66(v, imovel(v, op.bemId)!, op.qual);
    case 'renovar': return fazerRenovar66(v, imovel(v, op.bemId)!, op.como);
    case 'frota': return fazerFrota66(v, op.id, op.como);
    case 'temporada': return fazerTemporada66(v, veiculo(v, op.bemId)!, op.plano, op.via);
    case 'franquia': return fazerFranquia66(v, op.como);
    case 'taxa': return fazerTaxa66(v, op.taxa);
    case 'unidade': return fazerUnidade66(v, op.id, op.como);
    case 'rival': return fazerRival66(v, op.resposta);
  }
}
registrarExtra38(['dinheiro66'], disp as never, fazer as never);
registrarGanchoDoAno39(function anoDoDinheiro66(v) { anoDaFrota66(v); anoDaFranquia66(v); anoDoRival66(v); anoDaTemporada66(v); });
