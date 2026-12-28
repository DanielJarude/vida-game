/** VIDA 74: o texto cabe naquele ano e naquele país? (o detector das eras, mais o que ele não conhece) */
import { anacronismosNoTexto } from '../../eras/base/anacronismos';

/** A palavra e o ano a partir do qual ela cabe. */
export const DATADO74: [RegExp, number][] = [
  [/internet|\bsite\b|\bsites\b|e-mail|on-?line|digital|código de barras|\blogin\b/i, 1996], [/aplicativo|rede social|redes sociais|\bvírus\b|viraliz|seguidor|curtida|influenc|hashtag|\bmeme\b|\bselfie|streaming|playlist|podcast|QR|drone|nuvem|algoritmo|inteligência artificial/i, 2012],
  [/celular/i, 2000], [/vídeo|filmou|filmar|filmagem|câmera de segurança/i, 1985], [/computador|planilha|programador|impressora|\bsenha\b|teclado|robô|software|\bchip\b/i, 1985], [/carro elétrico|placa solar|energia solar|painel solar|painéis solares|eólic|híbrido|3D/i, 2010],
  [/cartão de crédito|máquina de cartão|no cartão\b|pagar com cartão/i, 1975], [/televis|\bTV\b|novela/i, 1955], [/micro-ondas/i, 1985], [/videogame|fliperama/i, 1980], [/carregador de/i, 1995], [/ônibus/i, 1925], [/microfone/i, 1932], [/adesivo|plastific/i, 1970], [/crachá/i, 1965],
  [/mochila/i, 1965], [/síndico/i, 1950], [/\bgps\b/i, 2005], [/pilates|crossfit|spinning/i, 1998], [/ressonância|tomografia/i, 1988], [/ultrassom/i, 1980], [/guitarra/i, 1956], [/aeroporto|avião|aviões|\bvoos?\b|comissári/i, 1945], [/satélite|foguete|astronaut|lua de verdade/i, 1965], [/shopping/i, 1970], [/pizza|lasanha/i, 1955], [/ar-condicionado/i, 1960], [/plástico/i, 1955],
  [/vegano|sem glúten|orgânic/i, 2000], [/recicla|sustentável|carbono|ecológic/i, 1990], [/diet\b|light\b/i, 1990], [/franquia/i, 1980], [/acessib|rampa/i, 1985], [/karaok/i, 1990], [/autoatendimento|caixa eletrônico/i, 1985], [/\bsamu\b/i, 2004], [/telefon|\bligou\b|\bligar para\b/i, 1950], [/freezer/i, 1970], [/cinto de segurança|airbag/i, 1975], [/caixa automático|câmbio automático/i, 1975], [/injeção eletrônica/i, 1990]
];
/** Só faz sentido no Brasil. */
const DAQUI = /R\$|\breais\b|\bcruzeiros?\b|\bsamba\b|\bforró\b|feijoada|\bpagode\b|festa junina|\bcarnaval\b|coxinha|pão de queijo|brigadeiro|\bCPF\b|Brasil|caipir|capoeira|\bINSS\b|sertanej|\bcapivara|\bcuscuz|carteira assinada|loteria/i;
const memoria = new Map<string, boolean>();
export function cabe74(t: string, ano: number, br: boolean): boolean {
  if (!br && DAQUI.test(t)) return false;
  const k = `${ano}${br ? 'b' : 'x'}${t}`, ja = memoria.get(k);
  if (ja !== undefined) return ja;
  const anos = [...t.matchAll(/\b(1[89]\d\d|20\d\d)\b/g)].map(m => Number(m[1]));
  const ok = !DATADO74.some(([re, desde]) => ano < desde && re.test(t)) && !anos.some(a => a > ano - 4) && !anacronismosNoTexto(t, ano, br ? 'BR' : 'US').length;
  if (memoria.size > 20000) memoria.clear();
  memoria.set(k, ok);
  return ok;
}
