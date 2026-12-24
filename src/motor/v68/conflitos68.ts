/**
 * VIDA 68 · OS CONFLITOS — morar, trabalhar ou servir num país em guerra.
 *
 * Duas camadas, nunca misturadas:
 *   - REAIS: guerras com data, até dezembro de 2026, do lado do país onde a vida está. O texto diz o que se vive ali e não
 *     julga nem conta mortos (as fontes estão em `docs/notas/FONTES-PAISES-ORIENTE-MEDIO.md`);
 *   - FICTÍCIOS: de 2028 em diante, cada mundo sorteia (`rngDe` pelo id da vida: a mesma vida, sempre o mesmo futuro) se e
 *     quando a tensão vira conflito. O jogo não inventa guerra entre países nomeados: diz "o conflito na fronteira".
 *
 * Quem lê: os envios da farda (`v40/farda`), o alistamento (`conteudo/caminhos`), as cenas de `conteudo/acontecimentos68`.
 * Nada aqui guarda estado nem gasta o acaso principal.
 */
import type { Vida } from '../tipos';
import { rngDe } from '../rng';

export interface Conflito68 {
  id: string;
  pais: string;
  /** [ano, mês 1–12], os dois inclusive. */
  de: [number, number];
  ate: [number, number];
  /** Com artigo: "a guerra em Gaza". */
  nome: string;
  /** O que quem é enviado vive (sem procedimento, sem tática). */
  envio: string;
  /** 1: longe das cidades; 2: a rotina muda; 3: o país inteiro em guerra. */
  intensidade: 1 | 2 | 3;
  real: boolean;
}

type Linha = [id: string, pais: string, de: [number, number], ate: [number, number], intensidade: 1 | 2 | 3, nome: string, envio: string];

const REAIS: Linha[] = [
  ['eg_1973', 'EG', [1973, 10], [1973, 10], 3, 'a guerra de outubro de 1973', 'Atravessou o Canal de Suez em outubro de 1973. Foram menos de três semanas, contadas pelo resto da vida.'],
  ['il_1973', 'IL', [1973, 10], [1973, 10], 3, 'a guerra do Yom Kippur', 'O rádio, mudo por causa do feriado, voltou ao ar chamando as unidades por código. Foram menos de três semanas, contadas pelo resto da vida.'],
  ['tr_1974', 'TR', [1974, 7], [1974, 8], 1, 'Chipre', 'Desembarcou em Chipre no verão de 1974.'],
  ['ir_iq_i', 'IR', [1980, 9], [1988, 8], 3, 'a guerra Irã–Iraque', 'Mandado para a frente, no Cuzistão: trincheira, sirene, e nomes que viravam cartaz no muro do bairro.'],
  ['ir_iq_q', 'IQ', [1980, 9], [1988, 8], 3, 'a guerra Irã–Iraque', 'Mandado para a frente, perto de Basra: trincheira, calor e uma guerra que prometia semanas e durou oito anos.'],
  ['il_libano', 'IL', [1982, 6], [2000, 5], 2, 'o sul do Líbano', 'Meses num posto do sul do Líbano: o morro, o rádio, a estrada que ninguém gostava de fazer.'],
  ['iq_kuwait', 'IQ', [1990, 8], [1991, 2], 3, 'a guerra do Golfo', 'Mandado para o deserto do Kuwait. A volta foi a pé, pela estrada.'],
  ['sa_golfo', 'SA', [1990, 8], [1991, 2], 2, 'a guerra do Golfo', 'Meses no deserto do norte, com soldados de dezenas de países, e as noites de sirene por causa dos mísseis.'],
  ['iq_2003', 'IQ', [2003, 3], [2011, 12], 3, 'a guerra no Iraque', 'Anos de posto de controle, patrulha e rua que mudava de dono.'],
  ['il_2006', 'IL', [2006, 7], [2006, 8], 2, 'a guerra no Líbano de 2006', 'Trinta e quatro dias no norte, entre a fronteira e as cidades vazias.'],
  ['eg_sinai', 'EG', [2013, 7], [2018, 12], 1, 'o norte do Sinai', 'Um período no norte do Sinai: posto isolado, calor e a ordem de não andar sozinho.'],
  ['iq_ei', 'IQ', [2014, 6], [2017, 12], 3, 'a guerra contra o Estado Islâmico', 'Rua por rua, até Mossul. Na volta, a cidade era outra.'],
  ['sa_iemen', 'SA', [2015, 3], [2022, 4], 1, 'a fronteira do Iêmen', 'Meses no sul, na fronteira com o Iêmen: montanha, vigília e a espera.'],
  ['ae_iemen', 'AE', [2015, 3], [2019, 7], 1, 'o Iêmen', 'Meses no Iêmen, com a coalizão. Em casa, falava-se baixo do assunto.'],
  ['tr_siria', 'TR', [2016, 8], [2019, 11], 1, 'o norte da Síria', 'Uma temporada do outro lado da fronteira, no norte da Síria.'],
  ['il_gaza', 'IL', [2023, 10], [2025, 10], 3, 'a guerra em Gaza', 'Meses em Gaza. O que se viu lá não coube nas mensagens para casa.'],
  ['ua_donbas', 'UA', [2014, 4], [2022, 1], 1, 'a guerra no Donbas', 'Meses no leste, numa linha que quase não se mexia, com trégua assinada e tiro toda noite.'],
  ['ua_2022', 'UA', [2022, 2], [2026, 12], 3, 'a guerra contra a invasão russa', 'Meses na frente leste. As mensagens para casa tinham sempre as mesmas três palavras: está tudo bem.'],
  ['ru_2022', 'RU', [2022, 2], [2026, 12], 1, 'a guerra na Ucrânia', 'Mandado para a Ucrânia, depois da invasão. As ligações para casa eram curtas, e havia palavras que ninguém dizia.'],
  ['ir_2025', 'IR', [2025, 6], [2025, 6], 2, 'os doze dias de junho de 2025', 'Doze dias de alarme e de céu aceso, sem saber o que ficaria de pé.'],
  // Em dezembro de 2026, a guerra seguia aberta, entre cessar-fogos: o jogo para no fim do ano que as fontes cobrem.
  ['ir_2026', 'IR', [2026, 2], [2026, 12], 3, 'a guerra de 2026', 'Meses de prontidão, com ataques, tréguas curtas e notícia desencontrada.'],
  ['il_2026', 'IL', [2026, 2], [2026, 12], 2, 'a guerra de 2026', 'Meses de prontidão entre a fronteira norte e os alarmes das cidades.'],
  ['ae_2026', 'AE', [2026, 2], [2026, 12], 2, 'a guerra de 2026 no Golfo', 'Meses de prontidão no litoral, de olho no céu e no estreito.'],
  ['sa_2026', 'SA', [2026, 2], [2026, 12], 2, 'a guerra de 2026 no Golfo', 'Meses de prontidão, guardando porto, refinaria e fronteira.'],
  ['qa_2026', 'QA', [2026, 2], [2026, 12], 2, 'a guerra de 2026 no Golfo', 'Meses de prontidão em volta da base e do porto de gás.']
];
export const CONFLITOS_REAIS68: readonly Conflito68[] = REAIS.map(([id, pais, de, ate, intensidade, nome, envio]) => ({ id, pais, de, ate, intensidade, nome, envio, real: true }));

/** A chance por ano de um conflito novo começar (calibração do jogo, não previsão). */
const TENSAO: Record<string, number> = { IL: 0.07, IQ: 0.05, IR: 0.045, EG: 0.02, TR: 0.022, SA: 0.02, AE: 0.012, QA: 0.01, UA: 0.035, RU: 0.02 };
/** Longe das cidades, mas com muita gente mandada: a chance de envio não segue a intensidade em casa. */
const ENVIO_PROPRIO: Record<string, number> = { ru_2022: 0.35 };
/** A região a que as coalizões do jogo vão (a Ucrânia não recebeu tropa de fora). */
const ORIENTE_MEDIO = ['IL', 'IQ', 'IR', 'EG', 'TR', 'SA', 'AE', 'QA'];
export const PAISES_COM_TENSAO68: readonly string[] = Object.keys(TENSAO);
const PRIMEIRO_FUTURO = 2028;
const DESCANSO = 4;

const ordem = (a: [number, number]) => a[0] * 12 + a[1] - 1;

/** Os conflitos fictícios de um país neste mundo, até um ano (determinístico). */
export function conflitosFuturos68(mundoId: string, pais: string, ateAno: number): Conflito68[] {
  const p = TENSAO[pais];
  if (!p) return [];
  const out: Conflito68[] = [];
  for (let a = PRIMEIRO_FUTURO; a <= ateAno; a++) {
    const r = rngDe(mundoId, 'conflito68', pais, a);
    if (!r.chance(p)) continue;
    const x = r.next();
    const intensidade = (x < 0.5 ? 1 : x < 0.88 ? 2 : 3) as 1 | 2 | 3;
    const fim = a + r.int(0, intensidade === 1 ? 1 : 3);
    out.push({
      id: `futuro_${pais.toLowerCase()}_${a}`, pais, de: [a, 1], ate: [fim, 12], intensidade, real: false,
      nome: intensidade === 1 ? 'a tensão na fronteira' : intensidade === 2 ? 'o conflito na fronteira' : 'a guerra',
      envio: intensidade === 1 ? 'Meses num posto de fronteira: vigília, poeira e a notícia que mudava toda noite.'
        : intensidade === 2 ? 'Meses na fronteira. As mensagens para casa diziam que estava tudo bem.'
          : 'Mandado para a frente. O que se viu lá não coube nas mensagens para casa.'
    });
    a = fim + DESCANSO; // depois de um conflito, uns anos sem outro
  }
  return out;
}

/** O conflito de um país num mês (o mais intenso, se houver dois). `t`: meses desde o ano zero. */
export function conflitoNoMes68(mundoId: string, pais: string, t: number): Conflito68 | undefined {
  const dentro = (c: Conflito68) => t >= ordem(c.de) && t <= ordem(c.ate);
  const reais = CONFLITOS_REAIS68.filter(c => c.pais === pais && dentro(c));
  const l = reais.length ? reais : conflitosFuturos68(mundoId, pais, Math.floor(t / 12)).filter(dentro);
  return [...l].sort((a, b) => b.intensidade - a.intensidade)[0];
}

/** O conflito que toca o ANO inteiro (a vida anda por ano: o que começou em fevereiro conta no ano dele). */
export function conflitoNoAno68(mundoId: string, pais: string, ano: number): Conflito68 | undefined {
  const toca = (c: Conflito68) => c.de[0] <= ano && c.ate[0] >= ano;
  const reais = CONFLITOS_REAIS68.filter(c => c.pais === pais && toca(c));
  const l = reais.length ? reais : conflitosFuturos68(mundoId, pais, ano).filter(toca);
  return [...l].sort((a, b) => b.intensidade - a.intensidade)[0];
}

const CHANCE_DE_ENVIO = [0, 0.12, 0.28, 0.5];

/** Os países de fora que costumam mandar tropa a uma coalizão, e a chance por ano de quem está na Força. */
const COALIZAO: Record<string, number> = { US: 0.16, GB: 0.07, FR: 0.05, IT: 0.03, ES: 0.02, DE: 0.02, CA: 0.03, AU: 0.04, NZ: 0.02 };
/** Só os conflitos em que esses países estiveram de verdade (2026: só os Estados Unidos entraram na guerra). */
const COALIZAO_REAL: Record<string, readonly string[]> = { ir_2026: ['US'] };

export interface EnvioDeConflito68 { id: string; nome: string; texto: string; chance: number; guerra: true }

/** Os envios abertos para quem serve nas Forças de um país neste ano. */
export function enviosDoConflito68(v: Pick<Vida, 'id'>, pais: string, ano: number): EnvioDeConflito68[] {
  const c = conflitoNoAno68(v.id, pais, ano);
  if (c) return [{ id: `c68_${c.id}`, nome: c.nome, texto: c.envio, chance: ENVIO_PROPRIO[c.id] ?? CHANCE_DE_ENVIO[c.intensidade], guerra: true }];
  const chance = COALIZAO[pais];
  if (!chance) return [];
  const la = ORIENTE_MEDIO.map(p => conflitoNoAno68(v.id, p, ano)).filter((x): x is Conflito68 => !!x && x.intensidade === 3)
    .find(x => (x.real ? COALIZAO_REAL[x.id]?.includes(pais) : true));
  return la ? [{ id: `c68_coalizao_${la.id}`, nome: 'a missão no Oriente Médio', texto: 'Meses numa base no Oriente Médio: calor, espera, alarme de madrugada e a contagem dos dias que faltavam.', chance, guerra: true }] : [];
}
