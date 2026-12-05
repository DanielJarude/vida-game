/**
 * VIDA 40 · item 11 — OS EQUIPAMENTOS ESPECIAIS (para o dia a dia e para o crime). O jogo nunca descreve como se usa
 * coisa alguma: o equipamento existe, custa, tem regra (a lei do país) e muda o que acontece.
 *
 *   A LEI        a arma registrada segue a lei do lugar. No Brasil (Estatuto do Desarmamento, Lei 10.826/2003): posse em
 *                casa a partir dos 25 anos, sem antecedentes, com comprovação de capacidade técnica e aptidão
 *                psicológica, registro na Polícia Federal; o porte (andar armado) é exceção. Nos EUA, a regra é estadual;
 *                no jogo, a partir dos 21 anos e sem antecedentes. No resto do mundo, a posse civil é restrita: o jogo
 *                não oferece a compra legal. Colete balístico e carro blindado no Brasil pedem autorização do Exército
 *                (produto controlado) — no jogo, um custo de regularização.
 *   O ILEGAL     a arma sem registro e o colete sem autorização vêm do mercado do crime (só para quem tem a porta aberta):
 *                mais exposição, e ser pego com eles é processo
 *   O EFEITO     a arma: um pouco mais de chance no trabalho violento — e mais gravidade quando dá errado; o colete: a morte
 *                no crime cai pela metade; o blindado: a vingança e o assalto chegam menos; as câmeras e o alarme: a casa
 *                protegida (o recado na porta); o rádio e o celular descartável: menos calor em cada trabalho; o
 *                cofre: numa busca da polícia, levam menos do dinheiro de casa
 */
import type { Vida } from '../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever, idade } from '../nucleo';
import { dinheiro as fmt } from '../texto';
import { economiaLocal, paisDaCidade } from '../dados/lugares';
import { anoDe } from '../tempo';
import { vereditoDePagar, pagar } from '../sistemas/dinheiro';

export type Equip40 = 'arma_registrada' | 'arma_ilegal' | 'colete' | 'colete_ilegal' | 'blindado' | 'cameras' | 'cofre' | 'radio' | 'descartavel'
  | 'canivete' | 'multiferramenta' | 'binoculo' | 'lanterna' | 'camping' | 'gps' | 'drone' | 'radio_portatil' | 'spray'
  // VIDA 40.3 · os equipamentos de tiro e caça (cada um muda alguma coisa: a prova, a caçada, a estrada, a arma em casa)
  | 'luneta' | 'red_dot' | 'maleta' | 'kit_limpeza' | 'epi' | 'roupa_caca' | 'coldre' | 'cevador';
/** `dia`: equipamento do dia a dia (a loja de equipamentos). `desde`: o ano em que existe para o consumidor. `paises`: só onde é legal. */
export interface ItemEquip40 { id: Equip40; nome: string; sobre: string; preco: number; ilegal?: boolean; crime?: boolean; dia?: boolean; desde?: number; paises?: string[]; /** VIDA 40.3: da loja de tiro e caça (aparece com as armas). */ tiro?: boolean; /** O que ele faz no jogo, dito na loja. */ efeito?: string }

export const EQUIPAMENTOS40: Record<Equip40, ItemEquip40> = {
  arma_registrada: { id: 'arma_registrada', nome: 'Arma registrada (posse em casa)', sobre: 'Com registro, exame técnico e psicológico. Fica em casa: andar armado é outra autorização.', preco: 7000 },
  arma_ilegal: { id: 'arma_ilegal', nome: 'Arma sem registro', sobre: 'Do mercado do crime. Ser pego com ela é processo.', preco: 5000, ilegal: true, crime: true },
  colete: { id: 'colete', nome: 'Colete balístico (com autorização)', sobre: 'Produto controlado: o preço já inclui a regularização.', preco: 6000 },
  colete_ilegal: { id: 'colete_ilegal', nome: 'Colete sem autorização', sobre: 'Do mercado do crime: metade do risco de morte no trabalho violento.', preco: 3500, ilegal: true, crime: true },
  blindado: { id: 'blindado', nome: 'Blindagem do carro', sobre: 'A vingança e o assalto na rua chegam menos.', preco: 80000 },
  cameras: { id: 'cameras', nome: 'Câmeras e alarme em casa', sobre: 'Quem quer deixar recado na porta pensa duas vezes.', preco: 4000 },
  cofre: { id: 'cofre', nome: 'Cofre em casa', sobre: 'Guarda documentos e dinheiro; numa busca da polícia, o que está nele não fica à vista.', preco: 2500 },
  radio: { id: 'radio', nome: 'Rádios comunicadores para a equipe', sobre: 'A equipe se fala sem celular: menos rastro em cada trabalho.', preco: 2000, crime: true },
  descartavel: { id: 'descartavel', nome: 'Celulares descartáveis', sobre: 'Troca-se de número a cada trabalho: menos calor.', preco: 1500, crime: true, desde: 1995 },
  // O dia a dia (a loja de equipamentos): ferramentas de quem acampa, caça, pesca, trabalha no campo ou só gosta de ter.
  canivete: { id: 'canivete', nome: 'Canivete', sobre: 'Do bolso do avô ao seu: abre embalagem, corta corda, descasca fruta.', preco: 180, dia: true },
  multiferramenta: { id: 'multiferramenta', nome: 'Multiferramenta (alicate de bolso)', sobre: 'Alicate, chave de fenda, lâmina e serra num só — conserta a cerca e o carro na estrada.', preco: 450, dia: true, desde: 1983 },
  binoculo: { id: 'binoculo', nome: 'Binóculo', sobre: 'Para ver o pasto do alto, os pássaros, o jogo na arquibancada — e a caça de longe.', preco: 900, dia: true },
  lanterna: { id: 'lanterna', nome: 'Lanterna tática', sobre: 'Forte, à prova d’água: a queda de luz, a trilha, a estrada de terra à noite.', preco: 350, dia: true },
  camping: { id: 'camping', nome: 'Kit de camping', sobre: 'Barraca, saco de dormir, fogareiro: o fim de semana no mato sai mais barato e mais confortável.', preco: 1600, dia: true },
  gps: { id: 'gps', nome: 'GPS portátil', sobre: 'Ninguém se perde na trilha nem na caça. (O sinal civil ficou preciso em maio de 2000.)', preco: 1400, dia: true, desde: 2000 },
  drone: { id: 'drone', nome: 'Drone com câmera', sobre: 'A fazenda vista de cima, a viagem filmada — e regras de onde pode voar.', preco: 5500, dia: true, desde: 2013 },
  radio_portatil: { id: 'radio_portatil', nome: 'Rádio portátil (walkie-talkie)', sobre: 'Para a trilha, a fazenda, o acampamento — onde o celular não pega.', preco: 600, dia: true, desde: 1975 },
  luneta: { id: 'luneta', nome: 'Luneta (mira telescópica)', sobre: 'Aproxima o alvo: para a carabina de precisão e a caça de longe.', preco: 2200, tiro: true, efeito: 'Mais pontos no tiro de precisão e mais acerto na caça com arma longa.' },
  red_dot: { id: 'red_dot', nome: 'Mira de ponto vermelho (red dot)', sobre: 'Um ponto luminoso no lugar da alça e da massa: rapidez no tiro prático.', preco: 1800, desde: 1975, tiro: true, efeito: 'Mais pontos no tiro prático.' },
  maleta: { id: 'maleta', nome: 'Maleta com cadeado', sobre: 'A arma vai ao clube desmuniciada e trancada, com a guia — como manda a regra.', preco: 450, tiro: true, efeito: 'Sem ela, levar a arma ao clube pode acabar em blitz, multa e apreensão.' },
  kit_limpeza: { id: 'kit_limpeza', nome: 'Kit de limpeza e manutenção', sobre: 'Varetas, escovas, óleo: a arma limpa não falha.', preco: 280, tiro: true, efeito: 'Sem ele, a arma pode engasgar no meio de uma prova.' },
  epi: { id: 'epi', nome: 'Protetor auricular e óculos de tiro', sobre: 'O ouvido e os olhos de quem atira toda semana.', preco: 350, tiro: true, efeito: 'Treinar sem eles cansa mais (e o zumbido fica).' },
  roupa_caca: { id: 'roupa_caca', nome: 'Roupa de caça (camuflada) e botas', sobre: 'Para sumir no mato e aguentar a madrugada fria e o carrapato.', preco: 900, tiro: true, efeito: 'Mais chance na caça e menos tombo na mata.' },
  coldre: { id: 'coldre', nome: 'Coldre', sobre: 'A arma curta presa ao corpo, com trava: para quem tem porte (ou para a prova de tiro prático).', preco: 320, tiro: true, efeito: 'Mais pontos no tiro prático; para quem anda armado, a arma fica segura.' },
  cevador: { id: 'cevador', nome: 'Ceva e câmera de trilha', sobre: 'O milho na clareira e a câmera no tronco: saber a que horas o javali passa.', preco: 1300, desde: 2008, tiro: true, efeito: 'No controle do javali, a espera rende muito mais.' },
  spray: { id: 'spray', nome: 'Spray de pimenta', sobre: 'Defesa pessoal. Legal onde a lei deixa; no Brasil é produto controlado.', preco: 120, dia: true, paises: ['US'] }
};

export const temEquip40 = (v: Vida, id: Equip40) => !!v.equip40?.[id];
const pais = (v: Vida) => paisDaCidade(v.moradia.municipioId).toUpperCase();
const preco = (v: Vida, id: Equip40) => Math.round(EQUIPAMENTOS40[id].preco * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
export const precoEquip40 = preco;

/** O que aparece para a pessoa: o legal (se a lei do lugar deixa) e, para quem está no crime, o mercado ilegal. */
export function equipamentosDisponiveis40(v: Vida, noCrime: boolean): Equip40[] {
  const p = pais(v);
  const a = anoDe(v.t);
  return (Object.keys(EQUIPAMENTOS40) as Equip40[]).filter(id => {
    const x = EQUIPAMENTOS40[id];
    if (x.crime && !noCrime) return false;
    // a arma legal agora se compra na loja de armas (armas40), com a lei de cada época
    if (id === 'arma_registrada') return false;
    if (x.desde && a < x.desde) return false;
    if (x.paises && !x.paises.includes(p)) return false;
    return true;
  });
}
/** Só os do dia a dia (a loja de equipamentos). */
export function equipamentosDoDia40(v: Vida): Equip40[] { return equipamentosDisponiveis40(v, false).filter(id => EQUIPAMENTOS40[id].dia); }
/** VIDA 40.3: os da loja de tiro e caça. */
export function equipamentosDeTiro40(v: Vida): Equip40[] { return equipamentosDisponiveis40(v, false).filter(id => EQUIPAMENTOS40[id].tiro); }

export type OpEquip40 = { o: 'equip40'; acao: 'comprar' | 'desfazer'; item: Equip40 };

export function disponibilidadeEquip40(v: Vida, op: OpEquip40): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const x = EQUIPAMENTOS40[op.item];
  if (!x) return bloqueio('impossivel', 'Isso não existe.');
  if (op.acao === 'desfazer') return temEquip40(v, op.item) ? PERMITIDO : bloqueio('incompativel', 'Você não tem isso.');
  if (temEquip40(v, op.item)) return bloqueio('incompativel', 'Você já tem.');
  const i = idade(v);
  if (i < ((x.dia || x.tiro) && op.item !== 'spray' ? 14 : 18)) return bloqueio('impossivel', x.dia || x.tiro ? 'A partir dos 14.' : 'Coisa de adulto.');
  if (x.desde && anoDe(v.t) < x.desde) return bloqueio('impossivel', 'Isso ainda não existe.');
  if (x.paises && !x.paises.includes(pais(v))) return bloqueio('requisito', 'Aqui não é vendido ao civil.');
  if (x.ilegal && !(v.crime40?.contato || v.caminhos.envolvimento)) return bloqueio('requisito', 'Isso só se consegue com gente do crime.');
  if (op.item === 'arma_registrada') {
    const p = pais(v);
    if (p === 'BR' && i < 25) return bloqueio('requisito', 'No Brasil, a posse de arma é a partir dos 25 anos (Estatuto do Desarmamento).');
    if (p === 'US' && i < 21) return bloqueio('requisito', 'A partir dos 21 anos.');
    if (v.justica?.antecedentes?.some(a => a.desfecho !== 'absolvicao') || v.justica?.processo) return bloqueio('requisito', 'Com antecedentes ou processo, o registro é negado.');
  }
  return vereditoDePagar(v, preco(v, op.item), 'Custa');
}

export function fazerEquip40(v: Vida, op: OpEquip40): string {
  const x = EQUIPAMENTOS40[op.item];
  const eq = (v.equip40 ??= {});
  if (op.acao === 'desfazer') {
    delete eq[op.item];
    return `${x.nome}: você se desfez.${x.ilegal ? ' Sem rastro, espera-se.' : ''}`;
  }
  const valor = preco(v, op.item);
  pagar(v, valor);
  eq[op.item] = v.t;
  if (x.ilegal) { const env = v.caminhos.envolvimento; if (env) env.exposicao = Math.min(100, env.exposicao + 4); }
  if (op.item === 'arma_registrada') escrever(v, { texto: 'Registrou uma arma para ter em casa. A família tem opiniões a respeito.', relevancia: 'cotidiano', tema: 'casa', escolha: true });
  return `${x.nome}: ${fmt(valor)}. ${x.sobre}`;
}

import { registrarExtra38 } from '../sistemas/extras38';
registrarExtra38(['equip40'], disponibilidadeEquip40 as never, fazerEquip40 as never);
