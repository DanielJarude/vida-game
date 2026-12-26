/** VIDA 71 · as vidas do desastre de perto: cada uma com a sua casa, a sua gente e o seu perigo. */
import '../sistemas/extrasCarregar71';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { criarPessoa, vincular } from '../pessoas';
import { criarRng } from '../rng';
import type { Perigo } from '../dados14/mundo/catalogo';
import type { Vida } from '../tipos';
import { ctx71 } from '../v71/desastre/ctx71';
import { adulto, comFilho, comParceiro, sozinho } from './cenarios';

export function base(i: number, o: { semente?: number; municipioId?: string; genero?: 'masculino' | 'feminino'; modelo?: string; dono?: boolean; conta?: number } = {}): Vida {
  const v = adulto(i, { semente: o.semente ?? 5, municipioId: o.municipioId ?? 'recife-pe', genero: o.genero });
  if (i >= 18) sozinho(v);
  for (const [id, vin] of Object.entries(v.vinculos)) if (i >= 18 && vin.convivio.includes('casa')) { delete v.vinculos[id]; }
  v.momento = null; delete v.fila; v.processos = []; v.desastre71 = undefined; v.vistos53 = undefined; v.justica = undefined; v.financas.dividas = []; v.financas.negativado = false; v.corpo.saude = 85; v.corpo.condicoes = [];
  v.moradia.municipioId = o.municipioId ?? 'recife-pe';
  if (i >= 18) {
    v.financas.conta = o.conta ?? 300_000; v.financas.bens = []; v.moradia.tipo = 'aluguel'; v.moradia.imovelId = undefined; v.moradia.modeloId = o.modelo ?? 'casa_2q'; v.moradia.aluguel = 1500; v.moradia.padrao = 3;
    if (o.dono) { v.financas.bens = [{ id: 'casaT', tipo: 'imovel', modeloId: v.moradia.modeloId, nome: 'casa', valor: 400_000, tCompra: v.t - 60, municipioId: v.moradia.municipioId, estado: 80 }]; v.moradia.tipo = 'propria'; v.moradia.imovelId = 'casaT'; }
  }
  return v;
}
const morador = (v: Vida, i: number, genero: 'masculino' | 'feminino', vin: object) => { const p = criarPessoa(v, criarRng(v.seq + 3), { idade: i, genero, municipioId: v.moradia.municipioId }); vincular(v, p, { origem: 'familia', proximidade: 70, convivio: ['casa'], ...vin } as never); return p; };
const bicho = (v: Vida, especie: string, porte: 'pequeno' | 'grande') => { const p = morador(v, 4, 'masculino', { parentesco: 'pet' }); p.especie = especie as never; p.pet = { porte, origem: 'ninhada', tChegada: v.t, tutor: 'eu', jeito: 'calmo', vidaMax: 14 } as never; return p; };
const oficio = (v: Vida, id: string) => { v.trabalho.atual = undefined; contratar(v, criarRng(2), ocupacao(id), 'indicacao' as never); };
/** O apartamento no andar pedido (o andar vem do mês em que se mudou). */
const noAndar = (v: Vida, f: (n: number) => boolean) => { for (let k = 0; k < 400; k++) { v.moradia.tInicio = v.t - 12 - k; if (f(ctx71(v).andar)) return; } throw new Error('andar'); };

/** As vidas: cada uma com a sua casa, a sua gente e o seu perigo. */
export const VIDAS: Record<string, () => { v: Vida; perigo: Perigo }> = {
  maeComBebe: () => { const v = base(31); comFilho(v, 1, { casa: true }); comFilho(v, 7, { casa: true, genero: 'feminino' }); return { v, perigo: 'enchente' }; },
  avoAcamada: () => { const v = base(45, { dono: true }); comParceiro(v, { estagio: 'casamento' }); morador(v, 84, 'feminino', { parentesco: 'avo' }); bicho(v, 'cachorro', 'grande'); return { v, perigo: 'enchente' }; },
  oitavoAndar: () => { const v = base(38, { modelo: 'apto_2q' }); noAndar(v, n => n >= 7); bicho(v, 'gato', 'pequeno'); return { v, perigo: 'enchente' }; },
  terreo: () => { const v = base(27, { modelo: 'apto_2q' }); noAndar(v, n => n === 0); return { v, perigo: 'enchente' }; },
  menina: () => { const v = base(9, { municipioId: 'blumenau-sc' }); return { v, perigo: 'enchente' }; },
  toquio: () => { const v = base(40, { municipioId: 'jp:toquio', dono: true }); comFilho(v, 5, { casa: true }); return { v, perigo: 'terremoto' }; },
  miami: () => { const v = base(52, { municipioId: 'us:miami', dono: true }); comParceiro(v, { estagio: 'casamento' }); return { v, perigo: 'furacao' }; },
  fogo: () => { const v = base(35, { municipioId: 'ribeirao-preto-sp', dono: true }); bicho(v, 'cachorro', 'pequeno'); return { v, perigo: 'incendio' }; },
  bombeiro: () => { const v = base(33); comParceiro(v, { estagio: 'morando_junto' }); oficio(v, 'bombeiro'); return { v, perigo: 'enchente' }; },
  enfermeira: () => { const v = base(36, { modelo: 'apto_2q' }); noAndar(v, n => n >= 4); oficio(v, 'enfermeiro'); return { v, perigo: 'enchente' }; },
  calor: () => { const v = base(70, { municipioId: 'rio-de-janeiro-rj', modelo: 'apto_2q' }); morador(v, 88, 'masculino', { parentesco: 'pai' }); return { v, perigo: 'calor' }; },
  seca: () => { const v = base(41, { municipioId: 'fortaleza-ce', dono: true }); comParceiro(v, { estagio: 'casamento' }); comFilho(v, 14, { casa: true }); return { v, perigo: 'seca' }; }
};
