/**
 * VIDA 71 · os perigos de cada lugar. Folha: só dados e leitura. O catálogo do mundo diz o que o país conhece; aqui, onde
 * dentro do país. Terremoto em Belém ou furacão em Madri não existem, então não aparecem.
 */
import type { Vida } from '../tipos';
import type { Perigo } from '../dados14/mundo/catalogo';
import { municipio } from '../dados/lugares';

/** `true`: em todo o país. Lista: só nessas divisões. `~`: só no litoral (do país ou das divisões da lista). */
type Onde = true | '~' | readonly string[] | { litoral: readonly string[] };
const s = (x: string) => x.split(' ');
const PERIGOS_POR_LUGAR: Readonly<Record<string, Partial<Record<Perigo, Onde>>>> = {
  BR: { enchente: true, calor: true, seca: s('AL BA CE MA PB PE PI RN SE MG ES DF GO SP RS TO'), incendio: s('AC AM PA RO RR TO MT MS GO DF MA PI BA MG SP') },
  US: { enchente: true, calor: true, terremoto: s('CA WA OR'), furacao: s('FL TX GA NJ NY'), incendio: s('CA OR WA MT') },
  CA: { enchente: true, calor: s('ON QC BC AB MB SK'), incendio: s('BC AB SK MB'), furacao: s('NS'), seca: s('AB SK') },
  MX: { terremoto: s('CMX MEX PUE HID JAL MIC BCN'), furacao: s('YUC VER NLE'), seca: s('NLE COA GUA BCN HID'), calor: s('NLE COA YUC BCN VER'), enchente: s('VER YUC NLE MEX') },
  PT: { incendio: s('18 03 06 08 04 30'), calor: true, seca: s('07 08'), enchente: s('11 13 06 30'), terremoto: s('20') },
  ES: { calor: s('MD AN EX AR CT VC'), incendio: s('GA EX AS CN VC'), seca: s('CT AN'), enchente: s('VC AR AN PV') },
  FR: { enchente: true, calor: true, incendio: s('PAC NAQ OCC') }, DE: { enchente: true, calor: true },
  IT: { terremoto: s('72 82 45 34'), enchente: true, calor: true, incendio: s('82 88 75') }, GB: { enchente: true, calor: s('ENG') },
  NL: { enchente: true, calor: true }, BE: { enchente: true, calor: true }, PL: { enchente: true, calor: true }, UA: { enchente: true, calor: true },
  RU: { enchente: s('KDA ORE PRI VOR'), calor: true, incendio: s('MOW VOR SVE ROS') }, GR: { terremoto: true, incendio: true, calor: true, enchente: s('TH AT') },
  HR: { terremoto: s('ZG KK VZ DN SD'), enchente: true, incendio: s('SD ZD IS DN PG') }, CH: { enchente: true, calor: true }, SE: { enchente: true }, NO: { enchente: true },
  AR: { enchente: true, seca: s('X S B M'), calor: true, incendio: s('X'), terremoto: s('M') }, CL: { terremoto: true, incendio: s('VS BI AR LI'), seca: s('RM CO VS LI'), calor: s('RM LI') },
  UY: { enchente: true, seca: true }, CO: { terremoto: s('VAC RIS CAL NAR SAN TOL DC ANT'), enchente: true, seca: s('ATL BOL DC') }, PE: { terremoto: s('LMA CAL ARE LAL LAM PIU CUS JUN'), enchente: s('PIU LAL LAM LOR LMA PUN'), seca: s('PUN APU PIU') },
  PY: { enchente: true, calor: true, incendio: s('BOQ CON AMA') }, EC: { terremoto: s('P M T I E H A G'), enchente: s('G O M E') }, BO: { enchente: s('B S L C N'), incendio: s('S B N'), seca: s('L O P C') },
  CR: { terremoto: true, enchente: true }, DO: { furacao: true, enchente: true }, JM: { furacao: true, enchente: true, seca: s('CLA MAN KSA'), terremoto: s('KSA') },
  ZA: { seca: true, incendio: s('WC'), enchente: s('KZN EC GP') }, KE: { seca: s('07 22 31 44 30'), enchente: true }, NG: { enchente: true, calor: true }, AO: { seca: s('HUI NAM BGU CUS'), enchente: s('LUA BGU LSU CAB') },
  MA: { terremoto: s('07 01 09'), seca: true, calor: true }, EG: { calor: true, terremoto: s('C GZ'), enchente: s('ALX AST ASN') }, SN: { enchente: s('DK TH SL KL'), seca: s('SL LG TC'), calor: true },
  IE: { enchente: true }, CZ: { enchente: true, calor: true }, MZ: { furacao: { litoral: s('S Q N P I') }, enchente: s('G S Q L MPM'), seca: s('G I T') }, CV: { seca: true, enchente: s('ST SV') },
  DZ: { terremoto: s('16 09 02 06 15'), incendio: s('15 06 23'), calor: true, seca: s('31 27 13 08') }, ET: { seca: s('SO OR TI AM'), enchente: s('AA DD SO') }, VN: { furacao: { litoral: s('HP QN TH NA HT HU DN KH GL') }, enchente: true, calor: true },
  MY: { enchente: true, calor: true }, DK: { enchente: true }, AT: { enchente: true, calor: true }, RS: { enchente: true, calor: true }, PA: { enchente: true },
  GH: { enchente: true, seca: s('NP UE NE') }, CI: { enchente: s('AB CM BS LG') }, CM: { enchente: s('LT EN NO'), seca: s('EN NO') },
  JP: { terremoto: true, furacao: s('11 13 14 22 23 26 27 28 34 40 47 08'), enchente: true, calor: true }, CN: { terremoto: s('SC XJ'), furacao: { litoral: s('GD ZJ SH GX') }, enchente: s('CQ HB BJ GX GD SC'), calor: true },
  IN: { furacao: s('WB TN'), enchente: s('MH WB TN BR KL UP TS KA'), calor: s('DL UP GJ BR TS PB JH'), seca: s('TN MH TS KA'), terremoto: s('GJ') },
  KR: { furacao: s('26 31 49 47'), enchente: true, calor: true, terremoto: s('47') }, SA: { calor: true, enchente: s('02 10 14') }, AE: { calor: true, enchente: true }, QA: { calor: true },
  IL: { calor: true, incendio: s('HA JM') }, TR: { terremoto: s('16 21 25 27 34 35 41 55 01'), enchente: s('53 61 55 34'), incendio: s('07 35') }, IR: { terremoto: s('01 07 08 09 23 26 03'), enchente: s('07 06 15'), seca: s('10 08 23'), calor: s('06 10') },
  IQ: { calor: true, seca: s('BA DQ MA') }, SG: { enchente: true, calor: true }, ID: { terremoto: s('YO JT JB SN PA'), enchente: s('JK JB BT JT JI SU') }, TH: { enchente: s('BKK NBI PTE AYA CRI NMA SKA UTI'), calor: true, seca: s('BRM NMA KKN SSK') },
  PH: { furacao: s('NCR CAL ILO VII VI VIII CLZ COR X'), enchente: s('NCR X CLZ'), terremoto: s('COR XI VII NCR') }, PK: { enchente: s('SD PB KP'), calor: s('SD PB'), terremoto: s('BA KP IS'), seca: s('BA') },
  AU: { incendio: s('NSW VIC SA WA ACT TAS'), seca: s('NSW VIC SA'), enchente: s('QLD NSW'), calor: s('NSW VIC SA WA'), furacao: s('NT QLD') },
  NZ: { terremoto: s('WGN CAN HKB NSN MWT OTA'), enchente: true }
};

/** Os perigos de verdade desta cidade. */
export function perigosDaCidade71(municipioId: string): Perigo[] {
  const m = municipio(municipioId), p = PERIGOS_POR_LUGAR[m.pais];
  if (!p) return ['enchente', 'calor'];
  return (Object.keys(p) as Perigo[]).filter(k => {
    const o = p[k]!;
    if (o === true) return true;
    if (o === '~') return !!m.litoral;
    return 'litoral' in o ? o.litoral.includes(m.uf) && !!m.litoral : (o as readonly string[]).includes(m.uf);
  });
}
/** O que acontece neste país fora da divisão `menos` (a região de casa): serve à notícia "em outra parte do país". */
export function perigosDoPais71(pais: string, menos?: string): Perigo[] | undefined {
  const p = PERIGOS_POR_LUGAR[pais];
  if (!p) return undefined;
  return (Object.keys(p) as Perigo[]).filter(k => { const o = p[k]!; return o === true || o === '~' || ('litoral' in o ? o.litoral : (o as readonly string[])).some(d => d !== menos); });
}
/** Como se chama a tempestade grande em cada canto. */
export function nomeDaTempestade71(pais: string): { nome: string; o: 'o' } {
  return { o: 'o', nome: ['JP', 'CN', 'KR', 'PH'].includes(pais) ? 'tufão' : ['IN', 'AU'].includes(pais) ? 'ciclone' : 'furacão' };
}

/**
 * O gancho da travessia (preenchido por `v71/desastre71`, do pacote de extras; o motor base não o importa). `abrir`
 * devolve `true` quando a travessia tomou conta da casa: quem chamou não cobra conserto nenhum.
 */
export const DESASTRE71: { abrir?: (v: Vida, perigo: Perigo, de: { regiao?: boolean; real?: string }) => boolean; podeNaRua?: (v: Vida) => boolean } = {};
/** Houve desastre em casa há menos de `anos`? */
export const houveDesastre71 = (v: Vida, anos: number): boolean => !!v.desastre71?.atual || !!v.desastre71?.passados.some(p => v.t - p.t < anos * 12);
