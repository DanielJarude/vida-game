/**
 * VIDA 60 · A BRIGA CONTADA. Até a 59, a briga de torcida chegava como uma frase só ("na saída, a confusão começou do
 * nada") e o resto ficava escondido: quem começou, se foi emboscada, quantos eram, quem saiu por cima. Agora cada briga é
 * uma cena:
 *
 *   COMO COMEÇOU   a confusão na saída, a briga dentro do estádio, o cruzamento no posto de estrada, a emboscada DELES
 *                  na caravana, a emboscada NOSSA (armada pela diretoria), o confronto marcado (dia, hora e lugar)
 *   QUANTOS        dos dois lados, em palavras (nunca um número exato: ninguém conta no meio da briga)
 *   QUEM SAIU      a torcida ou o rival por cima, ou a polícia separando sem vencedor — e POR QUÊ (os números, a surpresa,
 *                  o preparo, a escolta, a polícia perto)
 *   O QUE FICOU    feridos dos dois lados, o vídeo que circulou; o que vem da lei (afastamento, processo, indenização) é
 *                  somado por `brigar41`
 *
 * É uma folha (só importa o sorteio): quem aplica no estado é `torcida41` (e `torcida40`, na confusão simples). Os textos são abstração do jogo: não
 * descrevem nenhuma briga real, e a violência fica no que ela custa, não no detalhe (Manual §12).
 */
import type { Rng } from '../rng';
import { clamp } from '../rng';

export type ComoComecou60 = 'saida' | 'arquibancada' | 'posto' | 'emboscada_deles' | 'emboscada_nossa' | 'marcada';
export type Vencedor60 = 'nos' | 'eles' | 'ninguem';

export const NOME_DO_COMECO60: Record<ComoComecou60, string> = {
  saida: 'confusão na saída do jogo',
  arquibancada: 'briga na arquibancada',
  posto: 'encontro no posto de estrada',
  emboscada_deles: 'emboscada deles na estrada',
  emboscada_nossa: 'emboscada nossa',
  marcada: 'confronto marcado'
};

/** A briga como a torcida guarda: o que foi, contra quem, quem saiu por cima e o que se contou. */
export interface Briga60 {
  ano: number;
  tipo: ComoComecou60;
  /** O grupo do outro lado (`undefined`: não se sabe quem era). */
  contra?: string;
  clube?: string;
  vencedor: Vencedor60;
  /** Quantos de cada lado, em palavras. */
  nossos: string;
  deles: string;
  feridosNossos: number;
  feridosDeles: number;
  /** Por que deu no que deu (numa frase). */
  motivo: string;
  /** Alguém filmou e o vídeo circulou. */
  filmada?: boolean;
  /** A cena inteira, como o jogador leu. */
  texto: string;
}

export interface Entrada60 {
  tipo: ComoComecou60;
  /** O grupo do outro lado; sem ele, "um grupo de torcedores". */
  contra?: string;
  /** O tamanho da torcida (sócios) e o do outro lado (pelo porte do grupo rival; sem dado, 1). */
  socios: number;
  porteDeles: number;
  /** O apoio da ala radical a você (0..100) e o ódio do rival (0..100). */
  radicais: number;
  odio: number;
  /** O preparo de quem armou ou se defendeu (0..1): a escolta, a reunião com a polícia, o treino. */
  preparo: number;
  escolta: boolean;
  /** Quanto a polícia está perto (0..1): dentro e na saída do estádio é muito; na estrada, quase nada. */
  policia: number;
  ano: number;
  /** Se você estava lá. */
  presente: boolean;
  r: Rng;
}

const EM_PALAVRAS = (n: number) => (n < 8 ? 'meia dúzia' : n < 14 ? 'uns dez' : n < 25 ? 'uns vinte' : n < 40 ? 'uns trinta' : n < 70 ? 'uma cinquentena' : n < 120 ? 'perto de cem' : 'mais de cem');

/** Quantos de cada lado: o tamanho da torcida e o jeito da briga (a marcada junta mais gente; a emboscada, menos e preparada). */
function gente(r: Rng, base: number, tipo: ComoComecou60, porte = 1): number {
  const fatia = tipo === 'marcada' ? 0.35 + r.next() * 0.25 : tipo.startsWith('emboscada') ? 0.1 + r.next() * 0.15 : 0.05 + r.next() * 0.12;
  return Math.max(4, Math.round(clamp(base / 160, 6, 260) * fatia * 2.2 * porte));
}

/** A chance de a torcida (nós) sair por cima, e a razão em uma frase. */
function quemLeva(e: Entrada60, nos: number, eles: number): { p: number; razao: string } {
  const peso = (nos - eles) / (nos + eles);
  let p = 0.5 + peso * 0.32 + (e.preparo - 0.4) * 0.22 + (e.radicais - 40) / 500;
  let razao = peso > 0.18 ? 'a vantagem no número decidiu' : peso < -0.18 ? 'o número do outro lado pesou' : 'os dois lados tinham mais ou menos a mesma gente';
  if (e.tipo === 'emboscada_nossa') { p += 0.22; razao = 'a surpresa: eles não esperavam, e a gente chegou preparada'; }
  if (e.tipo === 'emboscada_deles') { p -= e.escolta ? 0.08 : 0.22; razao = e.escolta ? 'a escolta segurou a primeira investida e deu tempo de reagir' : 'foi surpresa: a caravana não estava preparada'; }
  if (e.tipo === 'marcada') razao = peso > 0.1 ? 'num confronto marcado, quem levou mais gente levou a briga' : peso < -0.1 ? 'num confronto marcado, quem levou menos gente apanhou' : 'num confronto marcado, os dois lados chegaram parelhos';
  return { p: clamp(p, 0.1, 0.9), razao };
}

const filmou = (ano: number) => ano >= 2008;

/** Conta a briga: quem começou, quantos eram, quem saiu por cima e por quê. */
export function contarBriga60(e: Entrada60): { briga: Omit<Briga60, 'ano' | 'texto'>; cena: string[] } {
  const r = e.r;
  const nos = gente(r, e.socios, e.tipo);
  const eles = gente(r, e.socios, e.tipo, e.porteDeles);
  const a = e.contra ? `a ${e.contra}` : 'um grupo de torcedores rivais';
  const { p, razao } = quemLeva(e, nos, eles);
  // A polícia que apita no meio: separa sem vencedor (mais perto do estádio; menos na estrada e no marcado).
  const pNinguem = e.tipo.startsWith('emboscada') ? 0.1 + e.policia * 0.15 : e.tipo === 'marcada' ? 0.08 + e.policia * 0.1 : 0.12 + e.policia * 0.38;
  const separou = r.chance(pNinguem);
  const vencedor: Vencedor60 = separou ? 'ninguem' : r.chance(p) ? 'nos' : 'eles';
  const motivo = separou ? 'a polícia chegou e separou os dois lados antes de alguém levar a melhor' : razao;
  // Os feridos de cada lado.
  const frac = (lado: 'nos' | 'eles') => (vencedor === 'ninguem' ? 0.1 : vencedor === lado ? 0.06 : 0.22) * (0.5 + r.next());
  const feridosNossos = Math.round(nos * frac('nos'));
  const feridosDeles = Math.round(eles * frac('eles'));
  const nossos = EM_PALAVRAS(nos);
  const deles = EM_PALAVRAS(eles);

  const abre: Record<ComoComecou60, string[]> = {
    saida: [
      `Na saída do estádio, ${a} estava esperando na esquina da avenida, ${deles} deles, de camisa virada do avesso.`,
      `A confusão começou na calçada, vinte minutos depois do apito: uma provocação com ${a}, um empurrão, e de repente eram ${nossos} de um lado e ${deles} do outro.`,
      `No fim do jogo, um grupo de ${a} cruzou com a torcida na passarela. Ninguém soube dizer quem gritou primeiro.`
    ],
    arquibancada: [
      `Dentro do estádio, no intervalo, uns de ${a} subiram pela escada do setor misto. Começou com a troca de provocações e acabou em empurra-empurra na grade.`,
      `A briga começou na arquibancada, depois de um gol: um bandeirão cruzou o setor e ${a} reagiu. ${nossos} de um lado, ${deles} do outro, no meio dos que só queriam ver o jogo.`
    ],
    posto: [
      `No posto de estrada, a caravana cruzou com ${a}, que também parava para abastecer. ${nossos} de um lado, ${deles} do outro, o estacionamento no meio.`,
      `O ônibus parou no posto para o lanche e, vinte metros adiante, ${a} descia do dela. Os dois lados se encararam — ninguém quis ser o primeiro a recuar.`
    ],
    emboscada_deles: [
      `Foi emboscada. ${a.charAt(0).toUpperCase()}${a.slice(1)} esperava a caravana num trecho escuro da estrada, com ${deles}, os rostos cobertos. Pararam o ônibus na frente, fecharam atrás.`,
      `A caravana foi parada na curva por um carro atravessado. Era armação de ${a}: ${deles} saíram do mato dos dois lados da pista.`,
      `Quando o ônibus parou no acostamento, a emboscada já estava armada: ${a}, com ${deles}, vinha em dois carros que ninguém tinha visto seguir a caravana.`
    ],
    emboscada_nossa: [
      `A emboscada foi armada pela diretoria. ${nossos[0].toUpperCase()}${nossos.slice(1)} saíram em dois carros e uma van, esperaram ${a} no posto combinado e fecharam a saída do estacionamento.`,
      `O recado tinha sido passado em voz baixa, sem grupo de mensagem: ${nossos} esperaram o ônibus de ${a} numa curva, com carros dos dois lados.`,
      `Vocês seguiram ${a} desde a rodoviária. No trecho sem câmera, ${nossos} passaram na frente e fecharam a pista.`
    ],
    marcada: [
      `Era o confronto marcado: dia, hora e lugar combinados com ${a}, num terreno baldio longe da polícia. Chegaram ${nossos} de um lado e ${deles} do outro, e ficou um silêncio estranho antes de começar.`,
      `No terreno baldio combinado, os dois lados chegaram quase juntos: ${nossos} de vocês, ${deles} de ${a}. Alguém contou até três e foi.`
    ]
  };
  const lance: Record<Vencedor60, string[]> = {
    nos: [
      'Durou pouco: a torcida segurou a linha, avançou e o outro lado recuou até desmontar. No fim, era a torcida que ficava no lugar.',
      'No começo foi parelho, mas a gente da torcida abriu pela lateral e o outro lado quebrou. Correram.',
      'A torcida levou a melhor: o outro lado recuou, deixou faixa e boné pelo chão e se foi em desordem.'
    ],
    eles: [
      'Foi rápido e foi ruim: o outro lado entrou firme, a torcida recuou, e quem ficou para trás apanhou até a polícia aparecer.',
      'A linha da torcida quebrou logo no começo. Uns correram para o ônibus, outros ficaram para trás e levaram a pior.',
      'A torcida levou a pior: o outro lado foi mais forte e mais organizado, e a bandeira que estava no ônibus não voltou inteira.'
    ],
    ninguem: [
      'Ninguém levou a melhor: foram socos, pedras e correria nos dois lados até as viaturas chegarem.',
      'Foi empurra-empurra e pedras por alguns minutos, sem ninguém dominar, até o apito da polícia.'
    ]
  };
  const fim: Record<Vencedor60, string[]> = {
    nos: ['O rival saiu em desordem e a torcida voltou cantando — e levando o assunto para a semana inteira.', 'A torcida ficou com a rua. A notícia correu mais depressa que a caravana.'],
    eles: ['A torcida voltou calada, contando quem faltava. O outro lado já estava postando o resultado.', 'Na volta, ninguém cantou. Quem não foi machucado ajudava quem foi.'],
    ninguem: ['As duas torcidas voltaram por caminhos diferentes, cada uma contando a sua versão em que tinha levado a melhor.', 'A polícia levou alguns para a delegacia dos dois lados. A rivalidade ficou onde estava.']
  };
  const policia = separou
    ? e.tipo.startsWith('emboscada') || e.tipo === 'marcada' ? 'A viatura da rodovia chegou no meio, com sirene, e os dois lados se dispersaram.' : 'A tropa de choque entrou com os escudos e separou os dois lados.'
    : r.chance(e.policia) ? 'A polícia chegou depois: já tinha acabado.' : 'Quando a polícia chegou, não havia mais ninguém para prender.';
  const quemTeveFeridos = [feridosNossos > 0 ? `${feridosNossos} da torcida` : '', feridosDeles > 0 ? `${feridosDeles} do outro lado` : ''].filter(Boolean);
  const feridos = quemTeveFeridos.length ? `Saíram feridos ${quemTeveFeridos.join(' e ')}.` : 'Ninguém saiu ferido a ponto de ir ao hospital.';
  const filmada = filmou(e.ano) && r.chance(0.5);
  const cena = [
    r.pick(abre[e.tipo]),
    r.pick(lance[vencedor]),
    feridos,
    policia,
    r.pick(fim[vencedor]),
    ...(filmada ? ['Alguém filmou, e o vídeo circulou nas redes antes de a caravana chegar.'] : []),
    ...(e.presente ? [] : ['Você soube por telefone, longe de tudo.'])
  ];
  return { briga: { tipo: e.tipo, contra: e.contra, vencedor, nossos, deles, feridosNossos, feridosDeles, motivo, filmada }, cena };
}

/** A frase da lista: "2031 · emboscada deles na estrada contra a Mancha Verde: levamos a pior (...)". */
export function linhaDaBriga60(b: Briga60): string {
  const quem = b.vencedor === 'nos' ? 'a torcida levou a melhor' : b.vencedor === 'eles' ? 'a torcida levou a pior' : 'sem vencedor';
  return `${NOME_DO_COMECO60[b.tipo].replace(/^./, c => c.toUpperCase())}${b.contra ? `, com ${b.contra}` : ''}: ${quem} — ${b.motivo}.`;
}
