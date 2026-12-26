/**
 * VIDA 51 · A TORCIDA VIVA. Na VIDA 41, o ano da organizada era sempre o mesmo: oito jogos, quatro modos, a caravana de
 * quatro etapas. Agora o ano traz SITUAÇÕES — até três, uma no começo da temporada, uma no meio, uma na reta final — tiradas
 * do que está acontecendo:
 *
 *   O MOMENTO DO CLUBE  a tabela de verdade até o último jogo que a torcida viveu (a crise de três derrotas, a briga pelo
 *                       título, a zona de rebaixamento) e o que o ano passado deixou (o rebaixamento, o título, o acesso)
 *   O CARGO             o que chega ao integrante não é o que chega ao presidente (o cambista, o político, o caixa)
 *   A ÉPOCA E A LEI     a ditadura, as Diretas, o Estatuto, as arenas, a torcida única, a pandemia, o vídeo que viraliza
 *   O RIVAL             o ódio alto traz a emboscada marcada e a bandeira roubada; o pacto, a provocação que testa o pacto
 *   O QUE FICOU         a escolha de um ano volta depois: o cambista vira operação policial, o político vira escândalo,
 *                       o menino que entrou na bateria vira mestre de bateria
 *
 * Cada situação tem a sua espera (não volta no ano seguinte) e as que ficam sem resposta no fim do ano têm o preço de quem
 * não decidiu. Sorteios derivados (`rngDe`): nada consome o acaso principal.
 */
import type { CategoriaDoProcesso, Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, filhos, idade, parceiro } from '../../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal } from '../../dados/lugares';
import { oClube } from '../../dados/clubes';
import { anoDe } from '../../tempo';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { abrirProcesso } from '../../sistemas/justica';
import { divisaoDoClube, tabelaDaUltimaTemporada } from '../../sistemas/ligas';
import { torcidaAtiva40, type Torcida40 } from '../../sistemas/torcida40';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { naEstrada70 } from '../../sistemas/estrada70';
import { brigar41, grupoBanido41, jogosDoAno41, momentoDoClube51, regimeTorcida41, s51De, t41De, type Momento51, type RegimeTorcida41, type Rival41, type T41, type TipoAla41, type TipoMarca41 } from './torcida41';
import { ESPERA_MIN53, sortear53 } from '../../v53/vistos53';

/* ------------------------------------------------------------------ o contexto */

export interface Ctx51 {
  v: Vida; t: Torcida40; x: T41; ano: number; reg: RegimeTorcida41;
  /** A tabela até o último jogo da liga que a torcida viveu. */
  m?: Momento51;
  /** O que a temporada passada deixou. */
  ult?: { pos: number; n: number; caiu: boolean; subiu: boolean; campeao: boolean };
  /** O rival mais odiado. */
  rv?: Rival41;
  pacto: boolean; banida: boolean; afastado: boolean; idade: number;
}

function ultimaDoClube(v: Vida, t: Torcida40): Ctx51['ult'] {
  try {
    const agora = divisaoDoClube(v, t.clube, t.pais);
    for (const n of [4, 3, 2]) {
      const tab = tabelaDaUltimaTemporada(v, t.pais, n);
      const pos = tab ? tab.linhas.findIndex(l => l[0] === t.clube) + 1 : 0;
      if (tab && pos > 0) return { pos, n: tab.linhas.length, caiu: agora < n, subiu: agora > n, campeao: n === 4 && pos === 1 };
    }
  } catch { /* sem liga */ }
  return undefined;
}

export function contexto51(v: Vida, t: Torcida40): Ctx51 {
  const x = t41De(v, t);
  const ano = anoDe(v.t);
  const rv = [...x.rivais].sort((a, b) => b.odio - a.odio)[0];
  return {
    v, t, x, ano, reg: regimeTorcida41(ano, t.pais), m: momentoDoClube51(v, t), ult: ultimaDoClube(v, t), rv,
    pacto: !!rv && (rv.pactoAte ?? -1) >= ano, banida: grupoBanido41(v, x), afastado: t.banidoAte !== undefined && v.t < t.banidoAte, idade: idade(v)
  };
}

/* ------------------------------------------------------------------ as peças */

const custo = (c: Ctx51) => economiaLocal(c.v.moradia.municipioId).custo;
const arred = (x: number) => Math.round(x / 10) * 10;
const preco = (c: Ctx51, base: number) => arred(base * custo(c));
const ala = (c: Ctx51, id: TipoAla41, d: number) => { const a = c.x.alas.find(y => y.id === id && y.saiu === undefined); if (a) a.apoio = clamp(a.apoio + d); };
const lider = (c: Ctx51, id: TipoAla41) => c.x.alas.find(y => y.id === id)?.lider.split(' ')[0] ?? 'o líder';
const rep = (c: Ctx51, d: number) => { c.t.reputacao = clamp(c.t.reputacao + d); };
const humor = (c: Ctx51, d: number) => { if (c.t.gestao) c.t.gestao.humor = clamp(c.t.gestao.humor + d); };
const diretoria = (c: Ctx51, d: number) => { if (c.t.gestao) c.t.gestao.diretoria = clamp(c.t.gestao.diretoria + d, -100, 100); };
const caixa = (c: Ctx51, d: number) => { if (c.t.gestao) c.t.gestao.caixa += d; };
const odio = (c: Ctx51, d: number) => { if (c.rv) c.rv.odio = clamp(c.rv.odio + d); };
const estresse = (c: Ctx51, d: number) => { c.v.mente.estresse = clamp(c.v.mente.estresse + d); };
const feliz = (c: Ctx51, d: number) => { c.v.mente.felicidade = clamp(c.v.mente.felicidade + d); };
const flag = (c: Ctx51, k: string) => { s51De(c.x).flags[k] = c.ano; };
const temFlag = (c: Ctx51, k: string, minAnos = 1, maxAnos = 6) => { const a = s51De(c.x).flags[k]; return a !== undefined && c.ano - a >= minAnos && c.ano - a <= maxAnos; };
const tirarFlag = (c: Ctx51, k: string) => { delete s51De(c.x).flags[k]; };
const marca = (c: Ctx51, tipo: TipoMarca41, texto: string) => { c.x.marcas.push({ tipo, ano: c.ano, texto }); if (c.x.marcas.length > 40) c.x.marcas.splice(0, c.x.marcas.length - 40); };
const bio = (c: Ctx51, texto: string, tom: 'bom' | 'ruim' | 'neutro' = 'neutro') => { escrever(c.v, { texto, relevancia: 'biografia', tema: 'escolha', ...(tom !== 'neutro' ? { tom } : {}) }); };
const dia = (c: Ctx51, texto: string) => { escrever(c.v, { texto, relevancia: 'cotidiano', tema: 'lazer' }); };
const processo = (c: Ctx51, r: Rng, tipo: CategoriaDoProcesso = 'violencia') => { if (c.idade >= 18 && !c.v.justica?.processo && !c.v.justica?.prisao) { abrirProcesso(c.v, r, tipo); return true; } return false; };
const clube = (c: Ctx51) => oClube(c.t.clube);
const rival = (c: Ctx51) => c.rv?.grupo ?? 'a torcida rival';
const perdeuSeguidas = (c: Ctx51, n: number) => !!c.m && c.m.ultimos.length >= n && c.m.ultimos.slice(-n).every(y => y === 'd');
const venceuSeguidas = (c: Ctx51, n: number) => !!c.m && c.m.ultimos.length >= n && c.m.ultimos.slice(-n).every(y => y === 'v');
const brigaTitulo = (c: Ctx51) => !!c.m && c.m.div === 4 && c.m.rodada >= 12 && c.m.pos <= 2;
const zona = (c: Ctx51) => !!c.m && c.m.rodada >= 12 && c.m.pos > c.m.n - 4;
const acesso = (c: Ctx51) => !!c.m && c.m.div < 4 && c.m.rodada >= 12 && c.m.pos <= 4;

/* ------------------------------------------------------------------ as situações */

export interface Opcao51 { id: string; nome: string; sobre?: string; cargo?: number; preco?: (c: Ctx51) => number; faz: (c: Ctx51, r: Rng) => string }
export interface Situacao51 {
  id: string;
  titulo: string;
  texto: (c: Ctx51) => string;
  quando: (c: Ctx51) => boolean;
  /** A parte do ano em que ela cabe (0 o começo, 1 o meio, 2 a reta final); sem, qualquer uma. */
  slot?: 0 | 1 | 2;
  /** O peso no sorteio (o que vem do momento do clube e do que ficou pesa mais). */
  peso?: number;
  /** Anos até poder voltar (VIDA 53: nunca menos de seis). */
  espera?: number;
  /** VIDA 53: uma vez na vida. */
  unica?: boolean;
  /** O cargo mínimo para a situação chegar (o resto vem em `quando`). */
  cargo?: number;
  /** O preço de não decidir (no fim do ano). */
  ignorar?: (c: Ctx51) => string;
  opcoes: Opcao51[];
}

export const SITUACOES51: Situacao51[] = [
  /* ---------------------------------------------------------------- o momento do clube */
  { id: 'tres_derrotas', titulo: 'Três derrotas seguidas', peso: 4, espera: 2,
    quando: c => perdeuSeguidas(c, 3),
    texto: c => `${cap(clube(c))} perdeu as três últimas. No grupo da torcida, a pergunta é uma só: vamos ao CT?`,
    ignorar: c => { humor(c, -4); rep(c, -2); return 'Ninguém da torcida apareceu depois das três derrotas: chamaram a organizada de omissa.'; },
    opcoes: [
      { id: 'ct', nome: 'Ir ao CT cobrar, com faixas', sobre: 'A diretoria do clube não gosta; a arquibancada, sim.', faz: (c, r) => {
        rep(c, 4); diretoria(c, -12); ala(c, 'radicais', 5); ala(c, 'velha', -2);
        if (r.chance(0.25)) { marca(c, 'detido', 'A cobrança no CT terminou com o portão arrombado e a polícia chamada.'); estresse(c, 6); return 'A cobrança saiu do controle: o portão do CT foi arrombado e a polícia chegou. A imprensa chamou de invasão.'; }
        return 'Faixas no portão do CT, conversa dura com o capitão através da grade. Na rodada seguinte, o time correu mais.';
      } },
      { id: 'capitao', nome: 'Pedir uma conversa com o capitão, sem faixa', faz: c => { ala(c, 'velha', 5); rep(c, 2); diretoria(c, 4); return 'O capitão recebeu três da torcida no estacionamento. Saíram com a promessa de raça — e com o respeito da velha guarda.'; } },
      { id: 'apoio', nome: 'Anunciar apoio incondicional no próximo jogo', faz: c => { ala(c, 'bateria', 4); ala(c, 'radicais', -4); humor(c, 3); return '"Na derrota, mais forte": a faixa na arquibancada virou foto de jornal. Os radicais acharam frouxo.'; } }
    ] },
  { id: 'arrancada', titulo: 'A arrancada', peso: 3, espera: 2,
    quando: c => venceuSeguidas(c, 3) && !brigaTitulo(c),
    texto: c => `Três vitórias seguidas. ${cap(clube(c))} subiu na tabela e a torcida voltou a lotar o setor.`,
    opcoes: [
      { id: 'festa', nome: 'Preparar uma festa grande para o próximo jogo em casa', preco: c => preco(c, 600), faz: c => { pagar(c.v, preco(c, 600)); rep(c, 4); humor(c, 6); ala(c, 'bateria', 5); return 'Bandeirão novo, papel picado, a bateria completa: o estádio inteiro cantou junto com a organizada.'; } },
      { id: 'socios', nome: 'Aproveitar a onda para filiar gente nova', faz: c => { if (c.t.gestao) c.t.gestao.socios = Math.round(c.t.gestao.socios * 1.08); ala(c, 'pista', 6); rep(c, 2); return 'Mesa na porta do estádio, carteirinha na hora: a pista dobrou de tamanho em um mês.'; } },
      { id: 'pe_chao', nome: 'Pé no chão: nada de festa antes da hora', faz: c => { ala(c, 'velha', 4); return 'A velha guarda gostou do juízo. A pista achou sem graça.'; } }
    ] },
  { id: 'briga_titulo', titulo: 'Na briga pelo título', slot: 2, peso: 5, espera: 2,
    quando: c => brigaTitulo(c),
    texto: c => `${cap(clube(c))} está em ${c.m!.pos}º, a ${c.m!.total - c.m!.rodada} rodadas do fim. A torcida quer um mosaico que a cidade nunca viu.`,
    opcoes: [
      { id: 'mosaico', nome: 'O mosaico de arquibancada inteira (vaquinha e o seu bolso)', preco: c => preco(c, 1500), faz: c => { pagar(c.v, preco(c, 1500)); rep(c, 7); humor(c, 8); ala(c, 'bateria', 4); ala(c, 'bairro', 4); feliz(c, 4); bio(c, `O mosaico da ${c.t.nome} na reta final do campeonato cobriu a arquibancada inteira.`, 'bom'); return 'Doze mil cartões, três noites montando: quando o time entrou, a arquibancada virou o escudo. Saiu em todos os jornais.'; } },
      { id: 'recepcao', nome: 'Receber o ônibus do time na chegada ao estádio', faz: (c, r) => { rep(c, 4); ala(c, 'pista', 4); if (r.chance(0.15)) { estresse(c, 4); return 'A recepção com sinalizador assustou o motorista: o ônibus parou longe e a polícia dispersou todo mundo.'; } return 'Fumaça colorida e a rua inteira cantando: os jogadores filmaram da janela do ônibus.'; } },
      { id: 'concentrar', nome: 'Deixar o time em paz: concentração é sagrada', faz: c => { ala(c, 'velha', 3); diretoria(c, 5); return 'A diretoria do clube agradeceu a postura. A arquibancada fez a parte dela no jogo.'; } }
    ] },
  { id: 'zona', titulo: 'A zona de rebaixamento', peso: 5, espera: 2,
    quando: c => zona(c),
    texto: c => `${cap(clube(c))} está em ${c.m!.pos}º de ${c.m!.n}. Na quadra da torcida, a reunião começa com o grito de "time sem vergonha".`,
    ignorar: c => { humor(c, -6); return 'A torcida não se mexeu na zona de rebaixamento: a arquibancada achou que a organizada desistiu.'; },
    opcoes: [
      { id: 'protesto', nome: 'Protesto na sede do clube contra a diretoria', faz: (c, r) => { rep(c, 4); diretoria(c, -15); ala(c, 'radicais', 4); if (r.chance(0.2)) { marca(c, 'detido', 'Detido no protesto na sede do clube, com o time na zona.'); return 'O protesto virou pedrada na fachada da sede. Dois foram detidos — você entre eles.'; } return 'Faixas na fachada, presidente do clube vaiado na janela. O assunto da semana foi a organizada.'; } },
      { id: 'joga_junto', nome: '"A torcida joga junto": apoio total até o fim', faz: c => { ala(c, 'bateria', 5); ala(c, 'velha', 4); humor(c, 4); diretoria(c, 6); return 'A campanha "Ninguém solta a mão" encheu o estádio nos jogos que faltavam. O time sentiu.'; } },
      { id: 'invadir_treino', nome: 'Entrar no treino para "conversar" com os jogadores', faz: (c, r) => { rep(c, 5); ala(c, 'radicais', 8); ala(c, 'velha', -8); diretoria(c, -25); const p = processo(c, r); marca(c, 'processo', 'A invasão do treino com o time na zona de rebaixamento.'); return `A invasão do treino foi filmada: jogador acuado no vestiário, o técnico pediu demissão.${p ? ' O Ministério Público denunciou os que apareceram nas imagens — você está na lista.' : ''}`; } }
    ] },
  { id: 'acesso', titulo: 'O acesso na mão', slot: 2, peso: 4, espera: 2,
    quando: c => acesso(c),
    texto: c => `${cap(clube(c))} está no ${c.m!.pos}º lugar da divisão: o acesso depende das últimas rodadas.`,
    opcoes: [
      { id: 'caravana_gratis', nome: 'Ônibus de graça para o jogo decisivo fora (do seu bolso)', preco: c => preco(c, 2500), faz: c => { pagar(c.v, preco(c, 2500)); rep(c, 6); ala(c, 'pista', 8); ala(c, 'bairro', 4); return 'Cinco ônibus de graça: o setor visitante parecia a casa. Seu nome rodou a torcida inteira.'; } },
      { id: 'vigilia', nome: 'Vigília na porta do estádio na véspera', faz: c => { humor(c, 5); ala(c, 'bateria', 3); return 'A noite inteira cantando na porta do estádio; de manhã, os jogadores passaram buzinando.'; } }
    ] },
  { id: 'rebaixado', titulo: 'Recomeçar lá embaixo', slot: 0, peso: 5, espera: 6,
    quando: c => !!c.ult?.caiu,
    texto: c => `${cap(clube(c))} caiu no ano passado. A primeira reunião da torcida no ano decide o tom da temporada.`,
    opcoes: [
      { id: 'nunca_abandona', nome: '"Na segundona, o dobro de gente": campanha de sócio', faz: c => { if (c.t.gestao) c.t.gestao.socios = Math.round(c.t.gestao.socios * 1.05); humor(c, 5); ala(c, 'bairro', 5); rep(c, 3); bio(c, `Depois do rebaixamento, a ${c.t.nome} fez a campanha "o dobro de gente na queda".`, 'bom'); return 'A campanha pegou: o primeiro jogo na divisão de baixo teve mais gente que o último na de cima.'; } },
      { id: 'eleicao_clube', nome: 'Exigir a renúncia da diretoria do clube', faz: c => { diretoria(c, -20); ala(c, 'radicais', 5); rep(c, 3); return 'A torcida colheu assinaturas pela renúncia. O presidente do clube não saiu, mas não anda mais sem segurança.'; } },
      { id: 'silencio', nome: 'Primeiro jogo em silêncio, de costas para o campo', faz: c => { rep(c, 2); ala(c, 'velha', -3); ala(c, 'radicais', 3); return 'Noventa minutos de costas para o campo: o silêncio mais alto que o estádio já ouviu.'; } }
    ] },
  { id: 'campeao', titulo: 'A festa do título que ficou', slot: 0, peso: 5, espera: 5,
    quando: c => !!c.ult?.campeao,
    texto: c => `${cap(clube(c))} foi campeão no ano passado. A torcida ainda canta o título — e quer marcar o ano novo.`,
    opcoes: [
      { id: 'tatuagem', nome: 'Tatuagem coletiva do título, na quadra', preco: c => preco(c, 300), faz: c => { pagar(c.v, preco(c, 300)); feliz(c, 5); ala(c, 'pista', 5); return 'Quarenta tatuados no mesmo dia: a data do título no braço, para sempre.'; } },
      { id: 'faixa_rival', nome: 'Faixa gigante "campeão" no clássico, virada para o rival', faz: c => { odio(c, 12); ala(c, 'radicais', 6); rep(c, 3); return `A faixa ocupou o setor inteiro, virada para a ${rival(c)}. O próximo clássico vai ser quente.`; } },
      { id: 'livro', nome: 'Juntar as fotos da campanha num livro da torcida', preco: c => preco(c, 800), faz: c => { pagar(c.v, preco(c, 800)); ala(c, 'velha', 6); rep(c, 2); return 'O livro "A campanha vista da arquibancada" esgotou na loja da torcida.'; } }
    ] },

  /* ---------------------------------------------------------------- o time e os jogadores */
  { id: 'gesto_jogador', titulo: 'O gesto do jogador', espera: 3,
    quando: c => !!c.m && c.m.ultimos.includes('d'),
    texto: c => `Depois de uma derrota, um jogador ${c.t.pais === 'BR' ? 'mandou a torcida calar a boca' : 'fez um gesto obsceno para a arquibancada'} na saída do campo. O vídeo está em todo lugar.`,
    opcoes: [
      { id: 'nota', nome: 'Nota oficial exigindo desculpas públicas', faz: c => { rep(c, 3); ala(c, 'velha', 3); flag(c, 'jogador_cobrado'); return 'O jogador pediu desculpas no dia seguinte, com a camisa da torcida nas mãos.'; } },
      { id: 'casa_dele', nome: 'Ir à porta da casa dele', faz: (c, r) => { ala(c, 'radicais', 6); ala(c, 'velha', -6); rep(c, 2); const p = r.chance(0.4) && processo(c, r); marca(c, 'processo', 'A "visita" à casa de um jogador, que registrou ameaça.'); return `A "visita" foi filmada pelo vizinho. O jogador pediu para sair do clube${p ? ', e registrou ameaça: agora é processo' : ''}.`; } },
      { id: 'perdoar', nome: 'Deixar para lá: cabeça quente de jogo', faz: c => { ala(c, 'radicais', -5); diretoria(c, 4); return 'A torcida engoliu. Os radicais acharam que a organizada amoleceu.'; } }
    ] },
  { id: 'idolo_rival', titulo: 'O ídolo com a camisa do rival', espera: 6, peso: 1,
    quando: c => !!c.rv,
    texto: c => `Um ídolo da última década acertou com ${oClube(c.rv!.clube)}. Ele volta ao estádio no clássico — com a outra camisa.`,
    opcoes: [
      { id: 'vaiar', nome: 'Vaiar do aquecimento ao apito final', faz: c => { ala(c, 'pista', 4); odio(c, 4); return 'Cada toque na bola dele foi uma vaia. Ele não acertou um passe.'; } },
      { id: 'aplaudir', nome: 'Aplaudir a história, uma vez, na entrada', faz: c => { ala(c, 'velha', 6); ala(c, 'radicais', -6); rep(c, 2); return 'Um aplauso só, na entrada. Ele chorou. Os radicais não perdoaram a organizada.'; } },
      { id: 'faixa_traidor', nome: 'Faixa gigante: "Traidor"', faz: c => { ala(c, 'radicais', 6); odio(c, 6); rep(c, 2); return 'A faixa "traidor" foi a foto do clássico.'; } }
    ] },
  { id: 'resposta_jogador', titulo: 'O jogador que se desculpou', peso: 4, espera: 8,
    quando: c => temFlag(c, 'jogador_cobrado', 1, 3),
    texto: () => 'O jogador que se desculpou com a torcida ano passado virou titular absoluto — e pediu para conhecer a sede.',
    opcoes: [
      { id: 'receber', nome: 'Receber na quadra, com churrasco', faz: c => { tirarFlag(c, 'jogador_cobrado'); rep(c, 4); ala(c, 'bairro', 5); feliz(c, 3); return 'Ele tocou na bateria, comeu churrasco e saiu de camisa da torcida. Vira e mexe aparece por lá.'; } },
      { id: 'recusar', nome: 'Recusar: jogador não entra na sede', faz: c => { tirarFlag(c, 'jogador_cobrado'); ala(c, 'radicais', 4); ala(c, 'pista', -3); return 'A organizada manteve a distância. Ele entendeu o recado.'; } }
    ] },
  { id: 'idolo_visita', titulo: 'O ídolo na quadra', espera: 6, peso: 1,
    quando: c => c.t.cargo >= 2 && (!c.m || !perdeuSeguidas(c, 2)),
    texto: () => 'Um ídolo aposentado do clube quer visitar a quadra da torcida e gravar um vídeo para as redes do clube.',
    opcoes: [
      { id: 'evento', nome: 'Fazer um evento aberto à comunidade', faz: c => { rep(c, 4); ala(c, 'velha', 6); ala(c, 'bairro', 4); return 'A quadra lotou de criança com camisa velha para autografar. A melhor noite do ano.'; } },
      { id: 'patrocinio', nome: 'Pedir que ele ajude a arrumar um patrocínio para a bateria', faz: (c, r) => { const deu = r.chance(0.5); if (deu) { caixa(c, preco(c, 8000)); ala(c, 'bateria', 6); } return deu ? 'O ídolo trouxe um amigo empresário: a bateria vai ter instrumentos novos.' : 'Ele prometeu ajudar. Não voltou a ligar.'; } }
    ] },

  /* ---------------------------------------------------------------- o dinheiro e a tentação */
  { id: 'cambista', titulo: 'A proposta do cambista', espera: 6, cargo: 2,
    quando: c => c.t.cargo >= 2,
    texto: () => 'Um cambista conhecido quer a cota de ingressos da torcida para revender: metade do lucro fica com quem entregar.',
    opcoes: [
      { id: 'aceitar', nome: 'Aceitar a parceria', faz: c => { const v = preco(c, 4000); c.v.financas.conta += v; flag(c, 'cambio'); ala(c, 'pista', -5); return `Dinheiro rápido: ${Math.round(v)} na sua mão. Metade da pista ficou sem ingresso e reclamou do preço.`; } },
      { id: 'recusar', nome: 'Recusar', faz: c => { ala(c, 'pista', 3); return 'O cambista foi oferecer para outra torcida. A cota ficou com quem vai ao estádio.'; } },
      { id: 'denunciar', nome: 'Denunciar à polícia', faz: c => { rep(c, -2); ala(c, 'radicais', -4); diretoria(c, 8); flag(c, 'denunciou_cambio'); return 'O cambista foi preso na porta do estádio. Na torcida, uns chamaram de certo; outros, de dedo-duro.'; } }
    ] },
  { id: 'operacao_cambio', titulo: 'A operação contra os cambistas', peso: 5, espera: 10,
    quando: c => temFlag(c, 'cambio', 1, 4),
    texto: () => 'A polícia deflagrou uma operação contra a máfia dos ingressos. O cambista com quem você fechou foi preso — e falou.',
    ignorar: c => { tirarFlag(c, 'cambio'); marca(c, 'processo', 'Citado na operação contra a máfia dos ingressos.'); rep(c, -5); return 'Seu nome apareceu na lista da operação dos ingressos. Na torcida, ninguém olha mais do mesmo jeito.'; },
    opcoes: [
      { id: 'advogado', nome: 'Contratar advogado antes de ser chamado', preco: c => preco(c, 6000), faz: (c, r) => { pagar(c.v, preco(c, 6000)); tirarFlag(c, 'cambio'); if (r.chance(0.6)) return 'O advogado conseguiu que você fosse ouvido só como testemunha.'; processo(c, r, 'fraude'); marca(c, 'processo', 'Denunciado na operação contra a máfia dos ingressos.'); return 'Mesmo com advogado, o Ministério Público denunciou: agora é processo.'; } },
      { id: 'negar', nome: 'Negar tudo', faz: (c, r) => { tirarFlag(c, 'cambio'); if (r.chance(0.5)) { processo(c, r, 'fraude'); marca(c, 'processo', 'Denunciado na operação contra a máfia dos ingressos.'); rep(c, -6); return 'As mensagens no celular do cambista contradisseram você. Denunciado.'; } return 'Sem prova além da palavra dele, o caso contra você foi arquivado.'; } }
    ] },
  { id: 'politico', titulo: 'O candidato quer a torcida', espera: 4, cargo: 3,
    quando: c => c.t.cargo >= 3 && c.ano % 2 === 0 && c.ano >= 1986,
    texto: c => `Ano de eleição. Um candidato a ${c.ano % 4 === 0 ? 'vereador' : 'deputado'} oferece dinheiro para a sede em troca de "apoio" da torcida.`,
    opcoes: [
      { id: 'aceitar', nome: 'Aceitar: a sede precisa', faz: c => { caixa(c, preco(c, 20000)); c.v.financas.conta += preco(c, 3000); flag(c, 'politico'); ala(c, 'velha', -5); return 'A reforma da quadra saiu. O santinho do candidato ficou colado na parede.'; } },
      { id: 'recusar', nome: 'Recusar: a torcida não tem dono', faz: c => { ala(c, 'velha', 5); rep(c, 3); return '"A torcida não tem dono": a frase virou faixa.'; } },
      { id: 'pedir_obra', nome: 'Pedir uma obra no bairro, não dinheiro', faz: (c, r) => { const fez = r.chance(0.45); ala(c, 'bairro', fez ? 8 : 2); return fez ? 'O campinho do bairro ganhou iluminação. A placa leva o nome da torcida.' : 'O candidato prometeu a obra. Ganhou a eleição e esqueceu.'; } }
    ] },
  { id: 'escandalo_politico', titulo: 'O santinho na parede', peso: 5, espera: 10,
    quando: c => temFlag(c, 'politico', 1, 4),
    texto: () => 'O candidato que financiou a reforma da sede está sendo investigado por compra de votos. Um jornal publicou a foto da quadra.',
    opcoes: [
      { id: 'devolver', nome: 'Devolver o dinheiro e romper publicamente', preco: c => preco(c, 3000), faz: c => { pagar(c.v, preco(c, 3000)); tirarFlag(c, 'politico'); rep(c, 2); ala(c, 'velha', 4); return 'A nota de rompimento saiu no mesmo jornal. O estrago ficou menor.'; } },
      { id: 'silencio', nome: 'Ficar em silêncio', faz: (c, r) => { tirarFlag(c, 'politico'); rep(c, -5); marca(c, 'indenizacao', 'A torcida citada na investigação de compra de votos.'); if (r.chance(0.3)) processo(c, r, 'fraude'); return 'O silêncio foi lido como culpa. A torcida virou personagem do escândalo.'; } }
    ] },
  { id: 'caixa_vazio', titulo: 'O caixa no vermelho', espera: 3, cargo: 5,
    quando: c => c.t.cargo === 5 && (c.t.gestao?.caixa ?? 0) < 0,
    texto: () => 'A conta de luz da sede venceu, o aluguel do depósito também. O tesoureiro diz que não fecha o mês.',
    ignorar: c => { humor(c, -5); caixa(c, -preco(c, 2000)); return 'A luz da sede foi cortada: ensaio da bateria no escuro, na frente de todo mundo.'; },
    opcoes: [
      { id: 'rifa', nome: 'Rifa de uma camisa autografada', faz: (c, r) => { const v = preco(c, r.int(3000, 9000)); caixa(c, v); ala(c, 'bairro', 3); return 'A rifa rodou o bairro inteiro e pagou as contas do mês.'; } },
      { id: 'bolso', nome: 'Pagar do seu bolso', preco: c => preco(c, 5000), faz: c => { pagar(c.v, preco(c, 5000)); caixa(c, preco(c, 5000)); rep(c, 3); return 'Você pagou. Ninguém agradeceu em voz alta, mas todo mundo soube.'; } },
      { id: 'cortar', nome: 'Cortar as caravanas do semestre', faz: c => { caixa(c, preco(c, 4000)); ala(c, 'pista', -8); humor(c, -4); return 'Sem caravana até julho. A pista foi para o estádio por conta própria — e reclamando.'; } }
    ] },
  { id: 'ingressos_diretoria', titulo: 'A oferta da diretoria do clube', espera: 4, cargo: 3,
    quando: c => c.t.cargo >= 3,
    texto: () => 'A diretoria do clube oferece mil ingressos por jogo para a torcida — "desde que acabem os protestos".',
    opcoes: [
      { id: 'aceitar', nome: 'Aceitar', faz: c => { caixa(c, preco(c, 6000)); diretoria(c, 20); flag(c, 'acordo_diretoria'); ala(c, 'radicais', -6); marca(c, 'acordo', 'Acordo com a diretoria do clube: ingressos em troca do fim dos protestos.'); return 'Mil ingressos por jogo. As faixas contra a diretoria sumiram do estádio — e os radicais notaram.'; } },
      { id: 'recusar', nome: 'Recusar: a torcida não se vende', faz: c => { diretoria(c, -8); ala(c, 'radicais', 5); ala(c, 'velha', 3); rep(c, 3); return 'A recusa virou nota oficial. A diretoria cortou até a água do setor.'; } }
    ] },
  { id: 'diretoria_cobra', titulo: 'O acordo cobrado', peso: 4, espera: 8,
    quando: c => temFlag(c, 'acordo_diretoria', 1, 3) && (!!c.m && c.m.ultimos.filter(y => y === 'd').length >= 2),
    texto: () => 'O time vai mal, a arquibancada quer protestar — e a diretoria lembra o acordo dos ingressos.',
    opcoes: [
      { id: 'cumprir', nome: 'Cumprir o acordo: sem protesto', faz: c => { ala(c, 'radicais', -8); humor(c, -5); rep(c, -3); return 'A organizada ficou quieta com o time afundando. A arquibancada vaiou a própria torcida.'; } },
      { id: 'romper', nome: 'Romper o acordo e protestar', faz: c => { tirarFlag(c, 'acordo_diretoria'); diretoria(c, -30); ala(c, 'radicais', 8); rep(c, 4); return 'O acordo acabou com uma faixa: "Nossa voz não tem preço". Os ingressos também acabaram.'; } }
    ] },

  /* ---------------------------------------------------------------- o crime por perto */
  { id: 'trafico_sede', titulo: 'Alguém vendendo na sede', espera: 6, cargo: 3,
    quando: c => c.t.cargo >= 3,
    texto: () => 'Um grupo começou a vender droga nos ensaios da bateria. Todo mundo sabe quem é; ninguém fala.',
    opcoes: [
      { id: 'expulsar', nome: 'Expulsar na frente de todos', faz: (c, r) => { ala(c, 'velha', 6); rep(c, 3); if (r.chance(0.3)) { estresse(c, 10); return 'Eles saíram — e deixaram um recado no seu portão. Você passou a voltar para casa por outro caminho.'; } return 'Eles saíram sem conversa. O ensaio voltou a ser ensaio.'; } },
      { id: 'olhos', nome: 'Fechar os olhos: não é problema da torcida', faz: c => { flag(c, 'trafico'); return 'A venda continuou. Por enquanto, ninguém de fora reparou.'; } },
      { id: 'policia', nome: 'Avisar a polícia, por baixo do pano', faz: c => { ala(c, 'radicais', -6); diretoria(c, 5); return 'A polícia pegou o grupo na esquina, longe da sede. Ninguém soube de onde veio o aviso — ou quase ninguém.'; } }
    ] },
  { id: 'operacao_sede', titulo: 'A polícia na sede', peso: 6, espera: 10,
    quando: c => temFlag(c, 'trafico', 1, 4),
    texto: () => 'Seis da manhã, a polícia entrou na sede com mandado: a venda nos ensaios chegou até o delegado.',
    ignorar: c => { tirarFlag(c, 'trafico'); rep(c, -6); marca(c, 'grupo_banido', 'A sede interditada depois de uma operação contra o tráfico nos ensaios.'); return 'A sede ficou interditada por meses. A torcida virou notícia de página policial.'; },
    opcoes: [
      { id: 'colaborar', nome: 'Colaborar e abrir tudo', faz: c => { tirarFlag(c, 'trafico'); rep(c, -2); diretoria(c, 4); return 'Você abriu os armários e entregou as chaves. A torcida não foi indiciada como grupo.'; } },
      { id: 'resistir', nome: 'Dizer que a sede é da torcida e não sabe de nada', faz: (c, r) => { tirarFlag(c, 'trafico'); rep(c, -4); if (r.chance(0.5)) { processo(c, r, 'mercado'); marca(c, 'processo', 'Indiciado na operação contra o tráfico na sede da torcida.'); return 'O depoimento não colou: indiciado como responsável pela sede.'; } return 'Não acharam nada que ligasse você. A sede ficou fechada um mês.'; } }
    ] },
  { id: 'amigo_preso', titulo: 'O amigo preso', espera: 4,
    quando: c => c.t.brigas > 0 || c.x.marcas.some(m => m.tipo === 'detido' || m.tipo === 'processo'),
    texto: () => 'Um amigo da torcida, dos tempos de pista, foi preso depois de uma briga. A mãe dele ligou para você.',
    opcoes: [
      { id: 'vaquinha', nome: 'Organizar uma vaquinha para o advogado', preco: c => preco(c, 800), faz: c => { pagar(c.v, preco(c, 800)); ala(c, 'pista', 5); ala(c, 'bairro', 4); rep(c, 2); return 'A vaquinha pagou o advogado. Ele saiu em três semanas e foi direto agradecer na quadra.'; } },
      { id: 'visitar', nome: 'Visitar na cadeia', faz: c => { feliz(c, -2); estresse(c, 3); ala(c, 'pista', 2); return 'A visita foi de meia hora através do vidro. Ele pediu para ninguém esquecer dele.'; } },
      { id: 'distancia', nome: 'Manter distância: não quer seu nome perto disso', faz: c => { ala(c, 'pista', -6); return 'Ele saiu meses depois e nunca mais falou com você.'; } }
    ] },

  /* ---------------------------------------------------------------- o rival */
  { id: 'bandeira_roubada', titulo: 'A bandeira roubada', espera: 5, peso: 2,
    quando: c => !!c.rv && c.rv.odio >= 40 && !c.pacto,
    texto: c => `A ${rival(c)} roubou o bandeirão da torcida, numa emboscada a dois integrantes. A foto com a bandeira de cabeça para baixo já circula.`,
    ignorar: c => { rep(c, -6); ala(c, 'radicais', -6); return 'A bandeira roubada ficou com o rival. Virou troféu deles — e vergonha da sua torcida.'; },
    opcoes: [
      { id: 'retomar', nome: 'Retomar à força', faz: c => { const txt = brigar41(c.v, c.t, c.rv, true, c.t.cargo >= 2); return `A bandeira tinha que voltar. ${txt}`; } },
      { id: 'negociar', nome: 'Negociar a devolução por intermediário', faz: (c, r) => { const deu = r.chance(0.4); ala(c, 'radicais', -5); if (deu) { odio(c, -5); return 'Depois de duas semanas de conversa, a bandeira voltou — rasgada num canto, mas voltou.'; } return 'A negociação não andou. A bandeira continua do outro lado.'; } },
      { id: 'nova', nome: 'Fazer uma bandeira nova, maior', preco: c => preco(c, 2000), faz: c => { pagar(c.v, preco(c, 2000)); ala(c, 'bateria', 4); rep(c, 2); return 'A bandeira nova tem o dobro do tamanho e uma frase: "Bandeira se faz, história não se rouba".'; } }
    ] },
  { id: 'emboscada', titulo: 'A emboscada marcada', espera: 3, peso: 2, cargo: 1,
    quando: c => !!c.rv && c.rv.odio >= 60 && !c.pacto && c.t.cargo >= 1 && !c.afastado,
    texto: c => `Mensagem no grupo: a ${rival(c)} marcou um confronto num terreno baldio, dia e hora, longe da polícia.`,
    ignorar: c => { ala(c, 'radicais', -5); return 'A torcida não apareceu no confronto marcado. Os radicais chamaram de covardia.'; },
    opcoes: [
      { id: 'ir', nome: 'Ir', faz: c => { flag(c, 'foi_emboscada'); return brigar41(c.v, c.t, c.rv, true, c.t.cargo >= 2); } },
      { id: 'nao_ir', nome: 'Não ir: não se marca briga', faz: c => { ala(c, 'radicais', -6); ala(c, 'velha', 4); return 'Você não foi. Os radicais foram sem você — e cobram até hoje.'; } },
      { id: 'policia', nome: 'Avisar a polícia', faz: c => { ala(c, 'radicais', -12); rep(c, -4); diretoria(c, 6); flag(c, 'avisou_policia'); return 'A polícia chegou antes de todo mundo. Ninguém se machucou; alguém da sua torcida desconfia de você.'; } }
    ] },
  { id: 'vinganca', titulo: 'O troco do rival', peso: 4, espera: 6,
    quando: c => temFlag(c, 'foi_emboscada', 1, 2) && !!c.rv && !c.pacto,
    texto: c => `A ${rival(c)} não esqueceu o confronto marcado. Pichações com o seu apelido apareceram no bairro.`,
    opcoes: [
      { id: 'sumir', nome: 'Sumir dos jogos por uns meses', faz: c => { tirarFlag(c, 'foi_emboscada'); ala(c, 'radicais', -4); estresse(c, -2); return 'Três meses longe do estádio. Quando voltou, o assunto tinha esfriado.'; } },
      { id: 'encarar', nome: 'Responder com pichação maior', faz: c => { tirarFlag(c, 'foi_emboscada'); odio(c, 10); ala(c, 'radicais', 5); estresse(c, 5); return 'Muro por muro, a guerra de pichação tomou a cidade. A prefeitura multou as duas torcidas.'; } }
    ] },
  /* ---------------------------------------------------------------- VIDA 60 · a briga e o que vem dela */
  { id: 't60_aviso', titulo: 'O aviso de um amigo na rival', espera: 6, peso: 3, cargo: 1,
    quando: c => !!c.rv && c.rv.odio >= 55 && !c.pacto && (temFlag(c, 'ganhou_briga', 0, 1) || c.rv.odio >= 70),
    texto: c => `Um amigo de infância que torce para o outro lado mandou mensagem, com medo de ser visto: a ${rival(c)} anda falando em esperar a próxima caravana numa curva da estrada.`,
    ignorar: c => { flag(c, 'avisado_sem_resposta'); return 'O aviso ficou sem resposta. Na estrada, ninguém estava preparado para o que o amigo contou.'; },
    opcoes: [
      { id: 'escolta', nome: 'Reforçar a escolta das caravanas do ano', cargo: 3, preco: c => preco(c, 2500), faz: c => { pagar(c.v, preco(c, 2500)); c.v.fatos['torcida60:escolta'] = c.ano; ala(c, 'velha', 3); return 'Os veteranos foram escalados para todas as caravanas, e a polícia recebeu o trajeto por escrito. Se a rival esperar numa curva, não vai ser surpresa.'; } },
      { id: 'rota', nome: 'Mudar o trajeto e a hora de saída, sem avisar quase ninguém', faz: c => { c.v.fatos['torcida60:escolta'] = c.ano; estresse(c, 2); return 'A caravana saiu duas horas antes, por uma estrada pior. Chegou cansada, mas inteira; só quem organizou sabia do caminho.'; } },
      { id: 'policia', nome: 'Passar o aviso à polícia', faz: c => { ala(c, 'radicais', -6); ala(c, 'velha', 3); diretoria(c, 4); flag(c, 'avisou_policia'); return 'A polícia rodoviária passou a escoltar a caravana até a divisa do estado. Os radicais acharam que você tinha entregado o amigo; o amigo sumiu das mensagens.'; } },
      { id: 'ignorar', nome: 'Não dar importância: conversa de torcida', faz: c => { flag(c, 'avisado_sem_resposta'); return 'Você guardou a mensagem sem responder. A caravana do jogo seguinte saiu como sempre.'; } }
    ] },
  { id: 't60_revanche', titulo: 'A torcida pede o troco', espera: 6, peso: 5,
    quando: c => !!c.rv && temFlag(c, 'perdeu_briga', 0, 1) && !c.pacto,
    texto: c => `Na quadra, o assunto da semana é só um: ${c.rv?.ultimo?.texto ?? 'a última briga com a ' + rival(c)}. ${c.rv && c.rv.perdidas > c.rv.vencidas ? 'Faz tempo que a torcida só apanha deles.' : 'Os radicais dizem que a conta não está fechada.'}`,
    ignorar: c => { ala(c, 'radicais', -6); tirarFlag(c, 'perdeu_briga'); return 'Ninguém respondeu aos radicais. Eles resolveram o assunto por conta própria, e a diretoria soube pelo jornal.'; },
    opcoes: [
      { id: 'armar', nome: 'Armar a resposta: uma emboscada na volta do clássico', cargo: 4, preco: c => preco(c, 6000), faz: c => { pagar(c.v, preco(c, 6000)); tirarFlag(c, 'perdeu_briga'); c.v.fatos['torcida60:planejou'] = c.ano; const txt = brigar41(c.v, c.t, c.rv, true, true, { tipo: 'emboscada_nossa', preparo: 0.3 }); odio(c, 8); return `A resposta foi combinada no fundo da sede. ${txt}`; } },
      { id: 'cobrar', nome: 'Cobrar a resposta dos radicais, sem entrar em briga', faz: c => { tirarFlag(c, 'perdeu_briga'); ala(c, 'radicais', 4); ala(c, 'velha', -3); odio(c, 6); return 'A torcida respondeu como sabe: faixas, cantos e muro pichado. Os radicais ficaram satisfeitos pela metade.'; } },
      { id: 'deixar', nome: 'Deixar para lá: uma briga perdida não se conserta com outra', faz: c => { tirarFlag(c, 'perdeu_briga'); ala(c, 'velha', 6); ala(c, 'radicais', -7); odio(c, -4); return 'A velha guarda aprovou. Os radicais ficaram de cara fechada por meses.'; } },
      { id: 'paz', nome: 'Propor um pacto de paz', cargo: 3, faz: (c, r) => { tirarFlag(c, 'perdeu_briga'); if (c.rv && r.chance(0.5)) { c.rv.pactoAte = c.ano + 1; odio(c, -10); ala(c, 'radicais', -6); return `A ${rival(c)} aceitou o pacto por um ano, depois de duas reuniões no Ministério Público.`; } ala(c, 'radicais', -4); return `A ${rival(c)} recusou: acha que está ganhando.`; } }
    ] },
  { id: 't60_delatado', titulo: 'Alguém falou', espera: 6, peso: 5, cargo: 3,
    quando: c => c.t.cargo >= 3 && (c.v.fatos['torcida60:planejou'] === c.ano - 1 || c.v.fatos['torcida60:planejou'] === c.ano) && !!c.rv,
    texto: c => `Um ex-integrante, que você tirou da diretoria, procurou o Ministério Público e contou quem armou a briga com a ${rival(c)}.${c.v.fatos['torcida60:mandou'] !== undefined ? ' Seu nome estava na lista, mesmo você não tendo ido.' : ''}`,
    ignorar: c => { flag(c, 'delatado_sem_defesa'); c.x.marcas.push({ tipo: 'processo', ano: c.ano, texto: 'Denunciado como mandante de uma briga de torcida planejada.' }); return 'Sem defesa montada, a denúncia foi aceita como estava.'; },
    opcoes: [
      { id: 'advogado', nome: 'Pagar um bom advogado', preco: c => preco(c, 5000), faz: (c, r) => { pagar(c.v, preco(c, 5000)); if (r.chance(0.65)) { rep(c, -1); return 'O advogado mostrou que a delação não tinha provas: nenhuma mensagem, nenhuma testemunha além do ex-integrante. O processo foi arquivado.'; } processo(c, r); marca(c, 'processo', 'Processo por uma briga de torcida planejada.'); return 'O advogado não conseguiu derrubar a delação inteira: virou processo.'; } },
      { id: 'negar', nome: 'Negar tudo e esperar', faz: (c, r) => { if (r.chance(0.4)) return 'Sem provas, a denúncia não foi adiante. O ex-integrante virou tema de música de arquibancada.'; processo(c, r); marca(c, 'processo', 'Denunciado como mandante de uma briga de torcida.'); estresse(c, 6); return 'A negativa não bastou: o Ministério Público tinha mais do que a delação. Virou processo.'; } },
      { id: 'assumir', nome: 'Assumir a responsabilidade para poupar a torcida', faz: (c, r) => { processo(c, r); marca(c, 'processo', 'Assumiu a responsabilidade por uma briga de torcida planejada.'); ala(c, 'velha', 5); ala(c, 'radicais', 6); rep(c, 3); estresse(c, 5); return 'Você assumiu o que fez. A torcida inteira ficou de fora da denúncia, e os mais velhos disseram que era assim que se fazia.'; } }
    ] },
  /* VIDA 61 · a torcida como alvo, o ataque surpresa e o inquérito */
  { id: 't61_alvo', titulo: 'A emboscada foi contra a torcida', espera: 5, peso: 6, cargo: 2,
    quando: c => !!c.rv && (c.x.brigas60 ?? []).slice(-1).some(b => b.tipo === 'emboscada_deles' && b.ano === c.ano),
    texto: c => { const b = (c.x.brigas60 ?? []).slice(-1)[0]; return `Esperaram a caravana numa curva, com barras de ferro e a cara coberta: foi a ${rival(c)}. ${b && b.vencedor === 'eles' ? 'A torcida apanhou e voltou sem faixa nem bandeira.' : b && b.vencedor === 'nos' ? 'A torcida reagiu e a emboscada deles virou correria.' : 'Ninguém levou a melhor: foi só pânico no escuro.'} Na sede, todo mundo quer saber o que a diretoria vai fazer.`; },
    ignorar: c => { ala(c, 'radicais', -5); ala(c, 'velha', -3); return 'A diretoria não respondeu a ninguém. Os radicais disseram que a torcida ficou sem comando; a velha guarda, que ficou sem respeito.'; },
    opcoes: [
      { id: 'registrar', nome: 'Registrar boletim de ocorrência e pedir policiamento nos jogos', faz: c => { ala(c, 'velha', 5); ala(c, 'radicais', -4); rep(c, 2); odio(c, 3); flag(c, 'policiamento_pedido'); c.v.fatos['torcida60:escolta'] = c.ano; return 'O boletim foi registrado com nomes e placas dos ônibus. A polícia prometeu acompanhar as caravanas do ano; os radicais acharam fraco, mas a Justiça tinha o registro.'; } },
      { id: 'escolta', nome: 'Reforçar a escolta e mudar o trajeto das próximas caravanas', cargo: 3, preco: c => preco(c, 2500), faz: c => { pagar(c.v, preco(c, 2500)); c.v.fatos['torcida60:escolta'] = c.ano; ala(c, 'velha', 4); ala(c, 'radicais', -1); return 'Os veteranos foram escalados para todas as caravanas e a rota passou a ser decidida na véspera. A rival vai ter de procurar outra curva.'; } },
      { id: 'surpresa', nome: 'Devolver de surpresa na semana seguinte, antes que eles esperem', cargo: 4, preco: c => preco(c, 6000), faz: c => { pagar(c.v, preco(c, 6000)); c.v.fatos['torcida60:planejou'] = c.ano; const txt = brigar41(c.v, c.t, c.rv, true, true, { tipo: 'emboscada_nossa', preparo: 0.4 }); odio(c, 10); ala(c, 'radicais', 4); flag(c, 'alvo66_caravana'); return `O ataque surpresa foi combinado em duas conversas, sem anotar nada. ${txt}`; } },
      { id: 'tregua', nome: 'Procurar a diretoria deles e propor uma trégua', sobre: 'Quem apanhou e estende a mão surpreende: metade das vezes vira pacto por um ano. Os radicais não engolem.', cargo: 3, faz: (c, r) => { ala(c, 'radicais', -7); ala(c, 'velha', 4); if (c.rv && r.chance(0.5)) { c.rv.pactoAte = c.ano + 1; odio(c, -15); return `A ${rival(c)} esperava o troco e recebeu um telefonema. Um ano de trégua, combinado de boca e depois no papel.`; } odio(c, 2); return `A ${rival(c)} riu do telefonema e contou para todo mundo. A velha guarda disse que você tinha feito a sua parte.`; } }
    ] },
  /* VIDA 66 · o que cada alvo e cada resposta trazem depois */
  { id: 't66_faixas', titulo: 'Querem as faixas de volta', espera: 6, peso: 7, cargo: 3,
    quando: c => !!c.rv && temFlag(c, 'alvo66_material', 1, 3),
    texto: c => `As faixas da ${rival(c)} seguem no fundo da sede. Um senhor de cabelo branco, que pintou uma delas à mão há muitos anos, mandou perguntar se dá para devolver ao menos a dele.`,
    ignorar: c => { tirarFlag(c, 'alvo66_material'); odio(c, 6); return 'A pergunta do senhor ficou sem resposta. Do outro lado, ninguém esqueceu quem está com as faixas.'; },
    opcoes: [
      { id: 'devolver', nome: 'Devolver todas, no Ministério Público', sobre: 'O ódio cai muito, e pode sair um pacto. Os radicais não perdoam.', faz: (c, r) => { tirarFlag(c, 'alvo66_material'); odio(c, -18); ala(c, 'velha', 6); ala(c, 'radicais', -7); if (c.rv && r.chance(0.45)) { c.rv.pactoAte = c.ano + 1; return `As faixas voltaram dobradas, numa sala com ar-condicionado e ata. Na saída, a ${rival(c)} propôs um ano de paz, e ficou assinado.`; } return 'As faixas voltaram dobradas, numa sala com ar-condicionado e ata. O senhor de cabelo branco conferiu a dele e apertou a sua mão.'; } },
      { id: 'uma', nome: 'Devolver só a do senhor', sobre: 'O ódio cai um pouco; ninguém da sua torcida reclama.', faz: c => { tirarFlag(c, 'alvo66_material'); odio(c, -6); ala(c, 'velha', 3); rep(c, 1); return 'A faixa dele foi entregue num saco de feira, sem conversa. As outras continuam na sede.'; } },
      { id: 'expor', nome: 'Pendurar de cabeça para baixo no clássico', sobre: 'Os radicais vibram, o ódio dispara, e o troco vem.', faz: c => { tirarFlag(c, 'alvo66_material'); flag(c, 'perdeu_faixa_exposta'); odio(c, 16); ala(c, 'radicais', 8); ala(c, 'velha', -5); rep(c, 3); estresse(c, 4); return `O estádio inteiro viu. A ${rival(c)} ficou em silêncio o jogo todo, e esse silêncio foi o pior sinal.`; } }
    ] },
  { id: 't66_cerco', titulo: 'Agora é com você', espera: 6, peso: 8, cargo: 2,
    quando: c => !!c.rv && temFlag(c, 'alvo66_lideranca', 1, 2),
    texto: c => `Um carro parado na sua rua, dois dias seguidos. No para-brisa do seu vizinho, por engano, um bilhete com o seu apelido. A ${rival(c)} não esqueceu quem escolheu a diretoria deles como alvo.`,
    ignorar: c => { tirarFlag(c, 'alvo66_lideranca'); estresse(c, 10); feliz(c, -4); return 'Você fingiu que não viu. Numa noite, quebraram a janela da frente. Ninguém se feriu; ninguém em casa dormiu direito por meses.'; },
    opcoes: [
      { id: 'policia', nome: 'Ir à delegacia', sobre: 'O cerco acaba; os radicais torcem o nariz, e a polícia passa a saber quem você é.', faz: (c, r) => { tirarFlag(c, 'alvo66_lideranca'); ala(c, 'radicais', -6); ala(c, 'velha', 3); estresse(c, -2); if (r.chance(0.2) && processo(c, r)) { marca(c, 'processo', 'Ao denunciar a ameaça, acabou respondendo pela ação do ano anterior.'); return 'O delegado ouviu tudo e puxou a pasta do ano passado. A ameaça parou, mas a pergunta agora era outra: virou processo.'; } return 'O carro sumiu da rua no mesmo dia. O delegado disse que preferia não ver você de novo.'; } },
      { id: 'sumir', nome: 'Passar uns meses na casa de parentes', sobre: 'Seguro e cansativo: a torcida sente a falta.', faz: c => { tirarFlag(c, 'alvo66_lideranca'); rep(c, -3); estresse(c, 3); odio(c, -4); return 'Três meses de mala no canto do quarto. Quando você voltou, o carro não estava mais lá.'; } },
      { id: 'sentar', nome: 'Pedir uma conversa, com a velha guarda dos dois lados', sobre: 'Cinco ou seis em dez de acabar em pacto; se não, o ódio sobe.', cargo: 3, faz: (c, r) => { tirarFlag(c, 'alvo66_lideranca'); ala(c, 'radicais', -4); if (c.rv && r.chance(0.55)) { c.rv.pactoAte = c.ano + 1; odio(c, -14); ala(c, 'velha', 6); return 'Foi num salão de igreja, com café em copo de plástico. Dois senhores que brigaram nos anos de juventude falaram mais do que você. Saiu um pacto de um ano.'; } odio(c, 6); estresse(c, 4); return 'A conversa durou dez minutos. Disseram que certas coisas não se resolvem com café.'; } }
    ] },
  { id: 't66_onibus', titulo: 'Quem estava no ônibus', espera: 6, peso: 6, cargo: 2,
    quando: c => !!c.rv && temFlag(c, 'alvo66_caravana', 1, 3),
    texto: c => `Uma cozinheira que estava no ônibus da ${rival(c)}, e que só tinha ido ver o jogo com o filho, contou a história dela a um jornal. Não citou nomes. Disse que o menino não quis mais saber de estádio.`,
    ignorar: c => { tirarFlag(c, 'alvo66_caravana'); rep(c, -4); estresse(c, 3); return 'A torcida não respondeu à reportagem. Outros jornais responderam por ela.'; },
    opcoes: [
      { id: 'procurar', nome: 'Procurar a família e pagar o que ela perdeu', sobre: 'Sai do seu bolso. A velha guarda respeita; os radicais, não.', preco: c => preco(c, 2000), faz: c => { pagar(c.v, preco(c, 2000)); tirarFlag(c, 'alvo66_caravana'); ala(c, 'velha', 7); ala(c, 'bairro', 3); ala(c, 'radicais', -5); odio(c, -8); feliz(c, 1); return 'Ela aceitou o dinheiro dos dias parados e não aceitou o café. O menino ficou olhando da porta.'; } },
      { id: 'nota', nome: 'Publicar uma nota da torcida pedindo desculpa', sobre: 'A reputação melhora; admitir em público pesa se houver investigação.', faz: (c, r) => { tirarFlag(c, 'alvo66_caravana'); rep(c, 2); odio(c, -5); ala(c, 'radicais', -6); if (r.chance(0.2) && processo(c, r)) { marca(c, 'processo', 'A nota de desculpa virou prova da emboscada planejada.'); return 'A nota foi elogiada por dois dias. No terceiro, o Ministério Público a juntou ao inquérito: virou processo.'; } return 'A nota tinha quatro linhas e nenhuma desculpa pronta. Foi mais lida do que qualquer faixa do ano.'; } },
      { id: 'calar', nome: 'Não comentar', sobre: 'Nada muda na sede; a imagem da torcida piora.', faz: c => { tirarFlag(c, 'alvo66_caravana'); rep(c, -3); feliz(c, -2); return 'Ninguém comentou na sede. Você leu a reportagem duas vezes, em casa.'; } }
    ] },
  { id: 't66_boletim', titulo: 'O boletim deu em alguma coisa', espera: 6, peso: 6, cargo: 2,
    quando: c => !!c.rv && temFlag(c, 'policiamento_pedido', 1, 2),
    texto: c => `O boletim da emboscada andou: o promotor chamou você para dizer se reconhece, por foto, quem da ${rival(c)} estava na estrada.`,
    ignorar: c => { tirarFlag(c, 'policiamento_pedido'); ala(c, 'velha', -3); return 'Você faltou à audiência. O caso foi arquivado, e a polícia deixou de acompanhar as caravanas.'; },
    opcoes: [
      { id: 'reconhecer', nome: 'Reconhecer quem você viu', sobre: 'Eles respondem na Justiça e a polícia escolta o ano inteiro. O ódio sobe, e os radicais chamam de delação.', faz: c => { tirarFlag(c, 'policiamento_pedido'); c.v.fatos['torcida60:escolta'] = c.ano; odio(c, 8); ala(c, 'velha', 5); ala(c, 'radicais', -7); if (c.rv) c.rv.ultimo = { ano: c.ano, texto: 'os três afastados dos estádios pelo seu depoimento' }; return `Você apontou três fotos. Os três ficaram longe dos estádios, e a escolta da polícia virou regra. Um muro perto da sua casa ganhou uma palavra só.`; } },
      { id: 'acordo', nome: 'Pedir ao promotor um acordo entre as duas torcidas', sobre: 'Seis em dez de virar pacto por dois anos, com o Ministério Público no meio.', cargo: 3, faz: (c, r) => { tirarFlag(c, 'policiamento_pedido'); if (c.rv && r.chance(0.6)) { c.rv.pactoAte = c.ano + 2; odio(c, -16); ala(c, 'velha', 6); ala(c, 'radicais', -5); return `As duas diretorias assinaram na mesma mesa, sem se olhar: dois anos sem briga, com multa para quem quebrar.`; } odio(c, 2); return `A ${rival(c)} mandou só o advogado, e o advogado mandou dizer que não.`; } },
      { id: 'calar', nome: 'Dizer que estava escuro', sobre: 'Os radicais gostam; o caso morre ali.', faz: c => { tirarFlag(c, 'policiamento_pedido'); ala(c, 'radicais', 5); ala(c, 'velha', -4); return 'O promotor fechou o álbum devagar. Na sede, bateram palmas quando você entrou.'; } }
    ] },
  { id: 't61_surpresa', titulo: 'Pegar a rival desprevenida', espera: 7, peso: 4, cargo: 4,
    quando: c => c.t.cargo >= 4 && !!c.rv && c.rv.odio >= 60 && !c.pacto && c.v.fatos['torcida60:planejou'] !== c.ano,
    texto: c => `Você ficou sabendo, por quem tem amigo lá dentro, que a ${rival(c)} vai estar com a diretoria quase toda num churrasco no sábado, sem a escolta de sempre. A raiva entre as duas torcidas está no ponto, e alguém da sede sugeriu aparecer lá.`,
    ignorar: c => { ala(c, 'radicais', -3); return 'Você deixou passar a oportunidade. Dois radicais foram por conta própria, e a diretoria soube só depois.'; },
    opcoes: [
      { id: 'ir', nome: 'Ir junto, com o grupo menor e mais preparado', preco: c => preco(c, 4000), faz: c => { pagar(c.v, preco(c, 4000)); c.v.fatos['torcida60:planejou'] = c.ano; const txt = brigar41(c.v, c.t, c.rv, true, true, { tipo: 'emboscada_nossa', preparo: 0.55, presente: true }); odio(c, 12); ala(c, 'radicais', 5); return `Foram em carros separados e sem camisa. ${txt}`; } },
      { id: 'mandar', nome: 'Mandar o grupo e ficar longe, sem ir', preco: c => preco(c, 4000), faz: c => { pagar(c.v, preco(c, 4000)); c.v.fatos['torcida60:planejou'] = c.ano; c.v.fatos['torcida60:mandou'] = c.ano; const txt = brigar41(c.v, c.t, c.rv, true, true, { tipo: 'emboscada_nossa', preparo: 0.45, presente: false }); odio(c, 12); ala(c, 'radicais', 4); return `Você ficou em casa, com o celular desligado, e o grupo foi sem o seu nome. ${txt}`; } },
      { id: 'recusar', nome: 'Recusar: briga com diretoria não é briga de torcida', faz: c => { ala(c, 'velha', 6); ala(c, 'radicais', -5); odio(c, -3); return 'A velha guarda respirou. Os radicais disseram que você tem medo; a rival nunca soube que o churrasco quase acabou mal.'; } }
    ] },
  { id: 't61_inquerito', titulo: 'O inquérito da briga', espera: 5, peso: 6, cargo: 2,
    quando: c => c.x.marcas.some(m => m.tipo === 'processo' && m.ano === c.ano) && !temFlag(c, 'inquerito_aberto', 0, 1),
    texto: () => 'A delegacia especializada em eventos esportivos abriu um inquérito sobre a briga e chamou a diretoria para depor. Há quem fale em pedir ao juiz que a organizada fique afastada do estádio por alguns meses.',
    ignorar: c => { flag(c, 'inquerito_aberto'); ala(c, 'pista', -3); rep(c, -2); return 'A convocação foi tratada como formalidade. O delegado anotou a ausência e o pedido de afastamento da torcida foi para o juiz.'; },
    opcoes: [
      { id: 'advogado', nome: 'Pagar advogado e depor com a diretoria preparada', preco: c => preco(c, 4500), faz: (c, r) => { pagar(c.v, preco(c, 4500)); flag(c, 'inquerito_aberto'); if (r.chance(0.65)) { rep(c, 1); return 'O advogado levou as imagens do clube e as listas de presença. O inquérito seguiu sem pedir o afastamento da torcida.'; } ala(c, 'velha', -3); return 'Mesmo com advogado, o delegado pediu o afastamento da torcida por três jogos. A diretoria recorreu, e a torcida perdeu a próxima caravana.'; } },
      { id: 'acordo', nome: 'Aceitar um acordo: reparar os feridos e ficar fora dos próximos jogos de risco', faz: c => { flag(c, 'inquerito_aberto'); ala(c, 'radicais', -5); ala(c, 'velha', 4); rep(c, 2); odio(c, -3); return 'A diretoria assumiu pagar os tratamentos e ficou fora de dois jogos de risco. A torcida não gostou de perder a viagem, mas o inquérito foi arquivado.'; } },
      { id: 'enfrentar', nome: 'Responder ao inquérito sem acordo e esperar a decisão', faz: (c, r) => { flag(c, 'inquerito_aberto'); if (r.chance(0.5)) { ala(c, 'radicais', 4); return 'O juiz não viu provas para o afastamento. Os radicais comemoraram na quadra; o delegado ficou de olho na torcida.'; } processo(c, r); marca(c, 'processo', 'Respondeu a um processo por briga de torcida e não fechou acordo.'); ala(c, 'velha', -4); return 'O juiz decidiu pelo afastamento da torcida por seis meses e abriu processo contra quem assinava a diretoria.'; } }
    ] },
  /* VIDA 63 · as alas que se pegam por dentro, o político na arquibancada e a conta que ele manda no ano seguinte */
  { id: 't63_alas', titulo: 'As alas se pegaram na sede', espera: 6, peso: 5, cargo: 2,
    quando: c => { const r = c.x.alas.find(a => a.id === 'radicais' && a.saiu === undefined); const v = c.x.alas.find(a => a.id === 'velha' && a.saiu === undefined); return !!r && !!v && r.apoio >= 45 && v.apoio >= 30 && !temFlag(c, 'alas_brigaram', 0, 2); },
    texto: c => `Depois do jogo, na sede, ${lider(c, 'radicais')}, dos radicais, e ${lider(c, 'velha')}, da velha guarda, discutiram a prestação de contas da caravana e a conversa virou empurrão. Nenhum dos dois pediu desculpas, e cada ala já tem a sua versão rodando pelo grupo.`,
    ignorar: c => { flag(c, 'alas_brigaram'); ala(c, 'radicais', -3); ala(c, 'velha', -3); rep(c, -2); return 'Ninguém foi chamado para conversar. As duas alas passaram o resto do ano sem se sentar na mesma mesa, e quem era de fora da briga reparou.'; },
    opcoes: [
      { id: 'mediar', nome: 'Reunir as duas alas e abrir a prestação de contas na frente de todos', sobre: 'Dá certo em duas de três vezes: as duas alas sobem um pouco e a reputação também. Se der errado, as duas descem.', cargo: 3, faz: (c, r) => { flag(c, 'alas_brigaram'); if (r.chance(0.65)) { ala(c, 'velha', 3); ala(c, 'radicais', 2); rep(c, 3); return 'As contas foram lidas em voz alta, linha por linha. O dinheiro estava certo; o problema era a desconfiança, e ela cedeu um pouco.'; } ala(c, 'velha', -2); ala(c, 'radicais', -2); return 'A reunião virou segunda rodada da discussão. Você ficou com a fama de quem tentou, mas as duas alas saíram mais ressentidas.'; } },
      { id: 'radicais', nome: 'Ficar com os radicais: a velha guarda que preste contas primeiro', sobre: 'Os radicais sobem muito; a velha guarda desce muito; a diretoria do clube gosta menos.', faz: c => { flag(c, 'alas_brigaram'); ala(c, 'radicais', 6); ala(c, 'velha', -6); diretoria(c, -3); return 'Os radicais saíram da sede cantando. A velha guarda calou e passou a ir aos jogos em outro setor.'; } },
      { id: 'velha', nome: 'Ficar com a velha guarda: quem empurra não viaja na próxima caravana', sobre: 'A velha guarda sobe muito; os radicais descem muito; a reputação sobe um pouco.', faz: c => { flag(c, 'alas_brigaram'); ala(c, 'velha', 6); ala(c, 'radicais', -6); rep(c, 1); return 'O líder dos radicais ficou de fora da caravana seguinte. A velha guarda agradeceu; os radicais passaram a chamar a sede de "o escritório".'; } }
    ] },
  { id: 't63_politico', titulo: 'O vereador quer a torcida no comício', espera: 6, peso: 4, cargo: 3,
    quando: c => c.ano % 2 === 0 && c.t.reputacao >= 45 && !temFlag(c, 'politico_apoio', 0, 3),
    texto: () => 'Um vereador que não perde jogo mandou recado pela bateria: está em campanha e quer a organizada num comício, de camisa e instrumentos. Em troca, fala em ônibus para as caravanas e ingressos para a sede. Quem fala é político; quem sobe no palanque é a torcida.',
    ignorar: c => { ala(c, 'bateria', -2); return 'O recado ficou sem resposta. O vereador achou outra torcida para o comício, e a bateria comentou que a sede deixou passar um ônibus de graça.'; },
    opcoes: [
      { id: 'apoiar', nome: 'Aceitar: a torcida vai ao comício, de camisa, em troca dos ônibus e dos ingressos', sobre: 'Entra dinheiro no caixa da torcida e a bateria e a reputação sobem; a velha guarda desce. A conta pode chegar no ano seguinte.', faz: c => { flag(c, 'politico_apoio'); caixa(c, preco(c, 3000)); ala(c, 'bateria', 4); ala(c, 'velha', -4); rep(c, 2); return 'A bateria tocou na praça e o ônibus das caravanas do ano ficou garantido. A velha guarda não gostou de ver a camisa do clube ao lado de um nome de campanha.'; } },
      { id: 'contrapartida', nome: 'Aceitar, mas por escrito: sem faixa de partido e com a prestação de contas aberta', sobre: 'Em três de cinco vezes o vereador cumpre: entra caixa e a reputação sobe. Nas outras, vira foto de campanha e a reputação cai.', faz: (c, r) => { flag(c, 'politico_apoio'); if (r.chance(0.6)) { caixa(c, preco(c, 2000)); ala(c, 'velha', 2); rep(c, 3); return 'O vereador topou as condições. A torcida foi ao comício sem bandeira de partido, e a imprensa reparou que o grupo não tinha dono.'; } ala(c, 'bateria', 2); rep(c, -3); return 'Na hora do comício, a assessoria pôs adesivo do candidato nos instrumentos. Foi foto, foi notícia, e a conversa por escrito não adiantou.'; } },
      { id: 'recusar', nome: 'Recusar: torcida não tem partido', sobre: 'A velha guarda sobe; a bateria desce um pouco; a reputação sobe um pouco. Sem o ônibus.', faz: c => { ala(c, 'velha', 5); ala(c, 'bateria', -2); rep(c, 2); return 'O recado de volta foi curto. A velha guarda aprovou em voz alta; a bateria, que contava com o ônibus, aprovou baixinho.'; } }
    ] },
  { id: 't63_politico_cobra', titulo: 'A conta do vereador', espera: 6, peso: 6, cargo: 3,
    quando: c => temFlag(c, 'politico_apoio', 1, 3) && !temFlag(c, 'politico_cobrou', 0, 5),
    texto: () => 'O vereador que a torcida ajudou foi eleito e voltou ao estádio. Agora quer um favor: que a torcida apareça numa audiência na Câmara a favor de um projeto dele, e que alguém da sede fale em nome do grupo.',
    ignorar: c => { flag(c, 'politico_cobrou'); rep(c, -1); return 'Ninguém atendeu. O vereador nunca mais mandou ônibus e passou a dizer que a sede "some quando precisa".'; },
    opcoes: [
      { id: 'ir', nome: 'Mandar uma delegação à audiência e falar em nome da torcida', sobre: 'Metade das vezes dá caixa e reputação; na outra metade o vídeo circula e a reputação cai. A velha guarda desce e o bairro sobe de qualquer jeito.', faz: (c, r) => { flag(c, 'politico_cobrou'); ala(c, 'velha', -3); ala(c, 'bairro', 3); if (r.chance(0.5)) { caixa(c, preco(c, 2500)); rep(c, 2); return 'A delegação foi à Câmara de camisa lavada e falou pouco. O projeto passou, e o ônibus das caravanas do ano seguinte também.'; } rep(c, -3); return 'A audiência foi mal. O projeto era polêmico, e o vídeo da fala da sede circulou com a camisa do clube por cima de um nome que a torcida preferia não ter defendido.'; } },
      { id: 'quitar', nome: 'Devolver os ônibus e os ingressos e dizer que acabou o acordo', sobre: 'Custa dinheiro seu. A velha guarda sobe e a reputação também; a bateria desce um pouco.', preco: c => preco(c, 3500), faz: c => { pagar(c.v, preco(c, 3500)); flag(c, 'politico_cobrou'); ala(c, 'velha', 5); ala(c, 'bateria', -2); rep(c, 1); return 'A torcida pagou o que tinha recebido. O vereador ficou ofendido, mas ninguém mais podia dizer que a organizada devia favor a político.'; } }
    ] },
  { id: 't60_infiltrado', titulo: 'O rapaz novo na bateria', espera: 8, peso: 3, cargo: 2,
    quando: c => !!c.rv && c.rv.odio >= 50 && !c.pacto && c.t.cargo >= 2,
    texto: c => `Um rapaz que entrou há dois meses na bateria foi visto numa foto ao lado de gente da ${rival(c)}. Ele sabe os horários e os trajetos de todas as caravanas.`,
    opcoes: [
      { id: 'expulsar', nome: 'Expulsar na frente de todo mundo', faz: c => { rep(c, 3); ala(c, 'radicais', 4); ala(c, 'bateria', -4); odio(c, 6); return 'A expulsão foi na quadra, com a bateria parada. Foi um espetáculo triste; a rival soube no mesmo dia.'; } },
      { id: 'ardil', nome: 'Deixar ele "descobrir" um horário e um trajeto falsos', faz: (c, r) => { if (r.chance(0.6)) { rep(c, 4); ala(c, 'radicais', 3); return 'A rival esperou a caravana na curva errada, a noite inteira. No dia seguinte, a torcida só falava disso.'; } return 'Ele desconfiou do horário falso e não repassou nada. Nada mudou, mas você ficou de olho nele.'; } },
      { id: 'conversar', nome: 'Chamar para uma conversa sem plateia', faz: (c, r) => { if (r.chance(0.5)) { ala(c, 'bateria', 3); return 'Ele chorou: era irmão de alguém da outra torcida e tinha sido pressionado. Você o afastou da bateria sem expor.'; } return 'Ele negou tudo, e a conversa só serviu para avisá-lo de que estavam de olho.'; } }
    ] },
  { id: 't60_feridos', titulo: 'Os feridos da briga', espera: 6, peso: 4,
    quando: c => (temFlag(c, 'perdeu_briga', 0, 1) || temFlag(c, 'ganhou_briga', 0, 1)) && (c.x.brigas60 ?? []).slice(-1).some(b => b.feridosNossos >= 2 && b.ano === c.ano),
    texto: c => { const b = (c.x.brigas60 ?? []).slice(-1)[0]; return `${b?.feridosNossos ?? 'Alguns'} da torcida ficaram feridos na briga ${b && b.vencedor === 'eles' ? 'em que a torcida apanhou' : 'da semana'}. Um deles trabalha de diarista e não vai receber os dias parados.`; },
    ignorar: c => { ala(c, 'pista', -4); ala(c, 'bairro', -3); return 'Ninguém organizou nada. Os feridos voltaram a pé para o trabalho e lembraram quem apareceu.'; },
    opcoes: [
      { id: 'vaquinha', nome: 'Organizar uma vaquinha para os dias parados', preco: c => preco(c, 1000), faz: c => { pagar(c.v, preco(c, 1000)); ala(c, 'pista', 4); ala(c, 'bairro', 4); rep(c, 2); return 'A vaquinha cobriu os dias parados dos feridos. A foto da entrega na casa deles correu o grupo da torcida.'; } },
      { id: 'visitar', nome: 'Visitar um por um', faz: c => { ala(c, 'bairro', 3); ala(c, 'pista', 2); feliz(c, -1); return 'Cada visita levou uma hora e ninguém quis falar da briga. Quem foi visitado não esqueceu.'; } },
      { id: 'esquecer', nome: 'Deixar com o plano de saúde de cada um', faz: c => { ala(c, 'pista', -3); return 'Quem não tinha plano esperou na fila do posto de saúde.'; } }
    ] },
  { id: 'pacto_testado', titulo: 'O pacto posto à prova', peso: 4, espera: 3,
    quando: c => c.pacto,
    texto: c => `Em pleno pacto de paz, uma faixa da ${rival(c)} ofendeu a memória de um fundador da sua torcida.`,
    opcoes: [
      { id: 'segurar', nome: 'Segurar a torcida e cobrar pelo canal combinado', faz: c => { ala(c, 'radicais', -6); ala(c, 'velha', 5); odio(c, -3); return 'A cobrança foi pelo telefone combinado. A faixa sumiu no jogo seguinte, com um pedido de desculpas.'; } },
      { id: 'responder', nome: 'Responder na mesma moeda', faz: c => { if (c.rv) delete c.rv.pactoAte; odio(c, 12); ala(c, 'radicais', 6); return 'A resposta veio no jogo seguinte. O pacto de paz acabou ali.'; } }
    ] },
  { id: 'morte', titulo: 'O torcedor morto', espera: 12, peso: 1,
    quando: c => !!c.rv && c.rv.odio >= 70 && c.ano >= 1988,
    texto: c => `Um torcedor da ${rival(c)} morreu depois de uma briga com gente da sua torcida, longe do estádio. A cidade parou.`,
    opcoes: [
      { id: 'luto', nome: 'Nota de luto, colaboração com a investigação, pacto de paz', faz: c => { odio(c, -25); ala(c, 'velha', 8); ala(c, 'radicais', -10); rep(c, -3); if (c.rv) c.rv.pactoAte = c.ano + 2; bio(c, `Depois de uma morte numa briga de torcidas, você assinou um pacto de paz em nome da ${c.t.nome}.`); return 'A nota de luto foi lida no estádio. O pacto, assinado no Ministério Público, vale por dois anos.'; } },
      { id: 'proteger', nome: 'Proteger os seus: ninguém fala nada', faz: (c, r) => { odio(c, 15); ala(c, 'radicais', 8); rep(c, -6); if (r.chance(0.5)) { processo(c, r); marca(c, 'processo', 'Investigado por obstrução no caso da morte de um torcedor.'); } c.x.grupoBanidoAte = Math.max(c.x.grupoBanidoAte ?? 0, c.ano + 1); marca(c, 'grupo_banido', 'A torcida banida depois da morte de um torcedor rival.'); return 'O silêncio da torcida virou manchete. A Justiça baniu a organizada dos estádios.'; } }
    ] },
  { id: 'aliada', titulo: 'A aliança com outra torcida', espera: 6, cargo: 3,
    quando: c => c.t.cargo >= 3 && c.ano >= 1980,
    texto: () => 'Uma organizada de outro estado, inimiga do mesmo rival, propõe uma aliança: caravanas juntas, faixas trocadas.',
    opcoes: [
      { id: 'aceitar', nome: 'Aceitar a aliança', faz: c => { rep(c, 4); odio(c, 5); ala(c, 'radicais', 5); flag(c, 'aliada'); return 'A aliança foi selada com troca de faixas. Nas caravanas longas, agora tem onde parar.'; } },
      { id: 'recusar', nome: 'Recusar: briga dos outros não é nossa', faz: c => { ala(c, 'velha', 3); return 'A torcida ficou na dela. A outra organizada achou desfeita.'; } }
    ] },

  /* ---------------------------------------------------------------- a sede, a bateria, a comunidade */
  { id: 'bateria_nova', titulo: 'A bateria pede instrumentos', espera: 4, cargo: 1,
    quando: c => c.t.cargo >= 1,
    texto: c => `${lider(c, 'bateria')}, da bateria, diz que os surdos estão rachados e as caixas não aguentam mais um ano.`,
    opcoes: [
      { id: 'bolso', nome: 'Pagar parte do seu bolso', preco: c => preco(c, 1500), faz: c => { pagar(c.v, preco(c, 1500)); ala(c, 'bateria', 10); rep(c, 3); return 'Instrumentos novos no ensaio de sábado. A bateria tocou até a vizinhança reclamar.'; } },
      { id: 'festa', nome: 'Fazer uma feijoada para arrecadar', faz: (c, r) => { const ok = r.chance(0.65); ala(c, 'bateria', ok ? 6 : 2); ala(c, 'bairro', 3); return ok ? 'A feijoada encheu a quadra e pagou metade dos instrumentos.' : 'Choveu no dia da feijoada. Sobrou feijão e faltou dinheiro.'; } },
      { id: 'adiar', nome: 'Pedir para segurar mais um ano', faz: c => { ala(c, 'bateria', -6); return 'A bateria segurou — e tocou mais baixo.'; } }
    ] },
  { id: 'menino_bateria', titulo: 'O menino do surdo', espera: 20, cargo: 1,
    quando: c => c.t.cargo >= 1 && !s51De(c.x).flags.menino,
    texto: () => 'Um menino de doze anos aparece em todo ensaio e fica olhando o surdo de primeira. Não tem dinheiro nem para o ônibus.',
    opcoes: [
      { id: 'adotar', nome: 'Ensinar a tocar e pagar a passagem dele', preco: c => preco(c, 200), faz: c => { pagar(c.v, preco(c, 200)); flag(c, 'menino'); feliz(c, 3); ala(c, 'bateria', 3); return 'No terceiro ensaio, ele já segurava o ritmo. A bateria ganhou um mascote.'; } },
      { id: 'deixar', nome: 'Deixar ele olhando', faz: () => 'Ele continuou aparecendo, sempre do lado de fora da roda.' }
    ] },
  { id: 'menino_cresceu', titulo: 'O menino virou mestre', peso: 5, espera: 50,
    quando: c => s51De(c.x).flags.menino !== undefined && c.ano - s51De(c.x).flags.menino >= 6,
    texto: () => 'O menino do surdo, que você ensinou, é agora o mestre da bateria. Na primeira apresentação, ele chamou você ao centro da roda.',
    opcoes: [
      { id: 'tocar', nome: 'Tocar com ele', faz: c => { tirarFlag(c, 'menino'); s51De(c.x).flags.menino_mestre = c.ano; feliz(c, 8); ala(c, 'bateria', 10); bio(c, 'O menino a quem você ensinou o surdo virou mestre de bateria — e chamou você para tocar com ele.', 'bom'); return 'Vocês tocaram juntos. Metade da quadra filmou; a outra metade chorou.'; } }
    ] },
  { id: 'enchente', titulo: 'A enchente no bairro', espera: 6, peso: 1,
    quando: () => true,
    texto: () => 'A chuva levou casas no bairro da sede. Família de integrante dormindo na quadra.',
    opcoes: [
      { id: 'mutirao', nome: 'Transformar a sede em ponto de doação', faz: c => { ala(c, 'bairro', 10); ala(c, 'velha', 5); rep(c, 5); diretoria(c, 6); bio(c, `Na enchente, a sede da ${c.t.nome} virou abrigo e ponto de doação.`, 'bom'); return 'Por duas semanas, a quadra virou abrigo. A TV mostrou a outra cara da organizada.'; } },
      { id: 'doar', nome: 'Doar do seu bolso', preco: c => preco(c, 1000), faz: c => { pagar(c.v, preco(c, 1000)); ala(c, 'bairro', 5); return 'Colchões, água e comida: a sua parte chegou no dia seguinte.'; } },
      { id: 'nada', nome: 'Deixar para a Defesa Civil', faz: c => { ala(c, 'bairro', -6); return 'A torcida não apareceu. O bairro lembra.'; } }
    ] },
  { id: 'aniversario', titulo: 'O aniversário da torcida', slot: 0, espera: 5, peso: 2,
    quando: c => c.t.cargo >= 2,
    texto: c => `A ${c.t.nome} faz aniversário. A diretoria da torcida quer festa à altura.`,
    opcoes: [
      { id: 'grande', nome: 'Festa grande, com show e bateria convidada', preco: c => preco(c, 2500), faz: c => { pagar(c.v, preco(c, 2500)); humor(c, 8); rep(c, 4); ala(c, 'pista', 5); return 'Show, bateria convidada e bolo gigante com o escudo. A quadra não coube.'; } },
      { id: 'fundadores', nome: 'Homenagem aos fundadores', faz: c => { ala(c, 'velha', 10); marca(c, 'homenagem', 'A homenagem aos fundadores no aniversário da torcida.'); return 'Os fundadores vivos receberam placa. Teve fundador que não pisava na quadra havia vinte anos.'; } }
    ] },
  { id: 'samba', titulo: 'O convite da escola de samba', espera: 5, cargo: 1,
    quando: c => c.t.pais === 'BR' && c.t.cargo >= 1,
    texto: () => 'A bateria da torcida foi convidada para tocar no ensaio técnico de uma escola de samba da cidade.',
    opcoes: [
      { id: 'ir', nome: 'Ir com a bateria inteira', faz: c => { ala(c, 'bateria', 8); feliz(c, 4); rep(c, 2); return 'A bateria da torcida no sambódromo: a escola pediu para voltar no ano seguinte.'; } },
      { id: 'nao', nome: 'Recusar: bateria de torcida não é escola', faz: c => { ala(c, 'bateria', -4); return 'O mestre de bateria ficou chateado. Os surdos ficaram em casa.'; } }
    ] },

  /* ---------------------------------------------------------------- a época */
  { id: 'dops', titulo: 'A visita do DOPS', espera: 8,
    quando: c => c.t.pais === 'BR' && c.ano >= 1969 && c.ano <= 1982 && c.t.cargo >= 2,
    texto: () => 'Dois homens de terno apareceram na sede perguntando quem escreve as faixas e quem frequenta as reuniões.',
    opcoes: [
      { id: 'neutro', nome: 'Responder que a torcida é só futebol', faz: c => { estresse(c, 4); return 'Eles anotaram nomes e foram embora. As faixas, por um tempo, ficaram só no futebol.'; } },
      { id: 'enfrentar', nome: 'Dizer que a sede é da torcida e não responde a ninguém', faz: (c, r) => { estresse(c, 10); ala(c, 'radicais', 5); if (r.chance(0.35)) { marca(c, 'detido', 'Levado para depor no DOPS por causa das faixas da torcida.'); bio(c, 'Você foi levado para depor no DOPS por causa das faixas da torcida.', 'ruim'); return 'Na semana seguinte, você foi levado para depor. Voltou três dias depois e não falou do assunto.'; } return 'Eles olharam por um tempo, anotaram seu nome e foram embora.'; } }
    ] },
  { id: 'diretas', titulo: 'A faixa das Diretas', espera: 10,
    quando: c => c.t.pais === 'BR' && c.ano >= 1983 && c.ano <= 1985,
    texto: () => 'O país pede eleições diretas. Na quadra, a discussão é se a torcida leva a faixa "Diretas Já" para o estádio.',
    opcoes: [
      { id: 'levar', nome: 'Levar a faixa', faz: c => { rep(c, 3); ala(c, 'pista', 6); ala(c, 'velha', -2); bio(c, 'Você ajudou a levar a faixa "Diretas Já" para a arquibancada.', 'bom'); return 'A faixa abriu a arquibancada no clássico. Saiu na capa do jornal do dia seguinte.'; } },
      { id: 'nao', nome: 'Torcida é futebol', faz: c => { ala(c, 'velha', 3); ala(c, 'pista', -3); return 'A faixa ficou na sede. A pista levou uma menor, por conta própria.'; } }
    ] },
  { id: 'arena', titulo: 'A arena nova', espera: 20,
    quando: c => c.t.pais === 'BR' && c.ano >= 2012 && c.ano <= 2017,
    texto: () => 'O estádio virou arena. A geral acabou, o ingresso triplicou e o setor da torcida vai ter cadeira numerada.',
    opcoes: [
      { id: 'lutar', nome: 'Lutar por um setor popular, em pé', faz: (c, r) => { const ganhou = r.chance(0.5); rep(c, 4); diretoria(c, ganhou ? 3 : -10); ala(c, 'pista', ganhou ? 8 : 3); return ganhou ? 'Depois de meses de reunião, a arena reservou um setor em pé, com ingresso popular.' : 'A arena não cedeu. A torcida canta de pé, em cima das cadeiras numeradas.'; } },
      { id: 'boicote', nome: 'Boicotar os primeiros jogos', faz: c => { humor(c, -4); ala(c, 'radicais', 4); diretoria(c, -12); return 'Os primeiros jogos da arena tiveram o setor da torcida vazio. O silêncio virou matéria.'; } },
      { id: 'aceitar', nome: 'Aceitar: o futebol mudou', faz: c => { ala(c, 'pista', -6); diretoria(c, 6); return 'A organizada se acomodou nas cadeiras. Parte da pista deixou de ir.'; } }
    ] },
  { id: 'torcida_unica', titulo: 'Clássico com torcida única', espera: 4,
    quando: c => c.t.pais === 'BR' && c.ano >= 2016 && !!c.rv && c.reg.id !== 'nenhum',
    texto: c => `O Ministério Público determinou torcida única no clássico contra ${oClube(c.rv!.clube)}: o jogo fora, só a torcida da casa.`,
    opcoes: [
      { id: 'telão', nome: 'Assistir no telão da quadra', faz: c => { ala(c, 'bairro', 4); humor(c, 2); return 'Telão, churrasco e a bateria tocando para a TV. Quase como estar lá.'; } },
      { id: 'disfarçado', nome: 'Ir disfarçado, sem camisa, no meio da outra torcida', faz: (c, r) => { if (r.chance(0.3)) return brigar41(c.v, c.t, c.rv, false, false); feliz(c, 3); estresse(c, 6); return 'Noventa minutos sem poder comemorar o gol, no meio da torcida rival. Você nunca mais esquece.'; } }
    ] },
  { id: 'pandemia', titulo: 'Os portões fechados', espera: 10,
    quando: c => c.ano >= 2020 && c.ano <= 2021,
    texto: () => 'Pandemia: jogos sem público, a quadra fechada, metade dos integrantes sem trabalho.',
    opcoes: [
      { id: 'cestas', nome: 'Campanha de cestas básicas para os integrantes', faz: c => { ala(c, 'bairro', 8); ala(c, 'velha', 5); rep(c, 4); bio(c, `Na pandemia, você ajudou a ${c.t.nome} a distribuir cestas básicas.`, 'bom'); return 'Mil cestas básicas em seis meses. A torcida descobriu quem passava fome do lado dela.'; } },
      { id: 'carreata', nome: 'Carreata até o estádio nos dias de jogo', faz: (c, r) => { ala(c, 'pista', 5); if (r.chance(0.25)) { marca(c, 'detido', 'Multado pela carreata da torcida em plena pandemia.'); return 'A carreata foi parada pela polícia: aglomeração em plena pandemia. Multa para os organizadores.'; } return 'Buzinaço na porta do estádio vazio: os jogadores ouviram do vestiário.'; } }
    ] },
  { id: 'video', titulo: 'O vídeo que viralizou', espera: 4,
    quando: c => c.ano >= 2012,
    texto: () => 'Um vídeo de um integrante agredindo um torcedor comum na saída do estádio está em todas as redes.',
    opcoes: [
      { id: 'expulsar', nome: 'Expulsar o integrante e entregar à polícia', faz: c => { ala(c, 'radicais', -8); ala(c, 'velha', 4); diretoria(c, 8); rep(c, -2); return 'A nota de expulsão saiu antes do meio-dia. Os radicais chamaram de traição; a imprensa, de responsabilidade.'; } },
      { id: 'defender', nome: 'Defender: o vídeo não mostra o começo', faz: c => { ala(c, 'radicais', 6); flag(c, 'video'); rep(c, 2); return 'A torcida fechou com o integrante. O Ministério Público abriu inquérito contra a organizada.'; } },
      { id: 'silencio', nome: 'Silêncio', faz: c => { rep(c, -3); return 'O silêncio da torcida foi o assunto do programa esportivo da noite.'; } }
    ] },
  { id: 'video_processo', titulo: 'O inquérito do vídeo', peso: 5, espera: 8,
    quando: c => temFlag(c, 'video', 1, 3) && c.reg.civil,
    texto: () => 'O inquérito do vídeo terminou: o Ministério Público pede que a torcida indenize a vítima.',
    opcoes: [
      { id: 'acordo', nome: 'Fazer um acordo e pagar', faz: c => { tirarFlag(c, 'video'); const v = preco(c, 15000); caixa(c, -v); marca(c, 'indenizacao', 'O acordo para indenizar a vítima do vídeo que viralizou.'); return 'O acordo fechou o caso. O caixa da torcida sentiu.'; } },
      { id: 'brigar', nome: 'Brigar na Justiça', faz: (c, r) => { tirarFlag(c, 'video'); if (r.chance(0.55)) { const v = preco(c, 30000); caixa(c, -v); c.x.grupoBanidoAte = Math.max(c.x.grupoBanidoAte ?? 0, c.ano); marca(c, 'grupo_banido', 'A torcida condenada e banida no caso do vídeo que viralizou.'); return 'A torcida perdeu: indenização dobrada e um ano longe dos estádios.'; } return 'O juiz entendeu que a torcida não respondia pelo integrante. Caso encerrado.'; } }
    ] },
  { id: 'redes_rival', titulo: 'A guerra nas redes', espera: 3,
    quando: c => c.ano >= 2005 && !!c.rv,
    texto: c => `${c.ano < 2012 ? 'Na comunidade da torcida' : 'Nas redes'}, perfis da ${rival(c)} publicaram fotos dos integrantes da sua torcida com endereço.`,
    opcoes: [
      { id: 'responder', nome: 'Responder com as fotos deles', faz: c => { odio(c, 10); ala(c, 'radicais', 5); return 'A troca de fotos e endereços escalou. A polícia abriu investigação sobre as duas torcidas.'; } },
      { id: 'denunciar', nome: 'Denunciar os perfis e orientar os integrantes', faz: c => { ala(c, 'velha', 4); return 'Os perfis caíram. Uns integrantes trocaram de foto; outros, de caminho para casa.'; } }
    ] },
  { id: 'reportagem', titulo: 'A reportagem da TV', espera: 6, cargo: 3,
    quando: c => c.t.cargo >= 3 && c.ano >= 1975,
    texto: () => 'Um programa de TV quer gravar uma reportagem sobre violência nas torcidas — e quer entrar na sua sede.',
    opcoes: [
      { id: 'abrir', nome: 'Abrir a sede e mostrar o trabalho social', faz: (c, r) => { const bem = r.chance(0.6); rep(c, bem ? 4 : -4); diretoria(c, bem ? 6 : -4); return bem ? 'A reportagem mostrou a escolinha e a feijoada. Pela primeira vez, a torcida saiu bem na TV.' : 'Na edição, sobraram só as imagens de briga de arquivo. Confiança na imprensa: zero.'; } },
      { id: 'recusar', nome: 'Recusar', faz: c => { ala(c, 'radicais', 3); return 'A reportagem saiu sem a torcida — e com o título "o silêncio das organizadas".'; } }
    ] },
  { id: 'racha_ameaca', titulo: 'A ala ameaça sair', espera: 3, peso: 3, cargo: 4,
    quando: c => c.t.cargo >= 4 && c.x.alas.some(a => a.saiu === undefined && a.apoio < 28 && a.peso >= 12),
    texto: c => { const a = [...c.x.alas].filter(y => y.saiu === undefined).sort((p, q) => p.apoio - q.apoio)[0]; return `${cap(a.nome)}, de ${a.lider.split(' ')[0]}, avisou: ou tem espaço na direção, ou funda outra torcida.`; },
    opcoes: [
      { id: 'ceder', nome: 'Dar um cargo na diretoria ao líder', faz: c => { const a = [...c.x.alas].filter(y => y.saiu === undefined).sort((p, q) => p.apoio - q.apoio)[0]; a.apoio = clamp(a.apoio + 20); ala(c, 'velha', -3); return `${a.lider.split(' ')[0]} ganhou a cadeira. A ala ficou — por enquanto.`; } },
      { id: 'enfrentar', nome: 'Pagar para ver', faz: (c, r) => { const a = [...c.x.alas].filter(y => y.saiu === undefined).sort((p, q) => p.apoio - q.apoio)[0]; if (r.chance(0.45)) { a.saiu = c.ano; if (c.t.gestao) c.t.gestao.socios = Math.max(100, Math.round(c.t.gestao.socios * (1 - a.peso / 100))); marca(c, 'racha', `${cap(a.nome)} rachou e fundou outra torcida.`); return `${cap(a.nome)} saiu e fundou outra torcida. A arquibancada ficou dividida.`; } rep(c, 3); return 'Ninguém saiu. O blefe era blefe.'; } }
    ] },

  /* ---------------------------------------------------------------- a sua vida */
  { id: 'trabalho', titulo: 'O jogo no dia de trabalho', espera: 3,
    quando: c => !!c.v.trabalho.atual,
    texto: () => 'O jogo decisivo do mês é numa quarta, às quatro da tarde. O seu turno vai até as seis.',
    opcoes: [
      { id: 'faltar', nome: 'Faltar ao trabalho', faz: (c, r) => { rep(c, 2); if (c.v.trabalho.atual) c.v.trabalho.atual.desempenho = clamp(c.v.trabalho.atual.desempenho - (r.chance(0.3) ? 10 : 4)); return 'Você foi. No dia seguinte, o chefe perguntou do atestado.'; } },
      { id: 'radio', nome: 'Ouvir pelo rádio, escondido', faz: c => { ala(c, 'pista', -2); return 'Você ouviu o jogo pelo fone, fingindo trabalhar. Na torcida, notaram a falta.'; } }
    ] },
  { id: 'parceria', titulo: 'Em casa, a cobrança', espera: 4,
    quando: c => !!parceiro(c.v),
    texto: c => `${parceiro(c.v)!.p.nome.split(' ')[0]} reclama: todo fim de semana é torcida, caravana, quadra. "E a gente?"`,
    opcoes: [
      { id: 'casa', nome: 'Ficar um mês longe da torcida', faz: c => { const p = parceiro(c.v); if (p) p.vin.proximidade = clamp(p.vin.proximidade + 8); ala(c, 'pista', -3); return 'Um mês sem jogo. Em casa, o clima voltou ao normal.'; } },
      { id: 'levar', nome: 'Levar junto ao próximo jogo', faz: (c, r) => { const p = parceiro(c.v); const gostou = r.chance(0.5); if (p) p.vin.proximidade = clamp(p.vin.proximidade + (gostou ? 6 : -3)); return gostou ? 'Gostou. Agora pergunta quando é a próxima caravana.' : 'Não gostou do aperto nem do grito. Não vai de novo.'; } },
      { id: 'torcida', nome: 'A torcida vem primeiro', faz: c => { const p = parceiro(c.v); if (p) p.vin.tensao = clamp(p.vin.tensao + 12); rep(c, 2); return 'Você foi ao jogo. Em casa, a conversa ficou para depois — e ficou pior.'; } }
    ] },
  { id: 'filho', titulo: 'O filho quer ir junto', espera: 6,
    quando: c => filhos(c.v).some(f => f.vivo && Math.floor((c.v.t - f.tNasc) / 12) >= 10 && Math.floor((c.v.t - f.tNasc) / 12) <= 17),
    texto: () => 'O seu filho quer vestir a camisa da torcida e ir ao jogo com você, no meio da organizada.',
    opcoes: [
      { id: 'levar', nome: 'Levar, ao seu lado o jogo inteiro', faz: c => { feliz(c, 6); ala(c, 'velha', 3); bio(c, 'Você levou seu filho pela primeira vez ao jogo, no meio da torcida.', 'bom'); return 'Ele cantou tudo, sem errar uma letra. Você não viu o jogo: viu ele.'; } },
      { id: 'outro_setor', nome: 'Ir com ele, mas em outro setor', faz: c => { feliz(c, 3); return 'Vocês foram para a arquibancada comum. Ele ficou olhando a organizada o jogo inteiro.'; } },
      { id: 'nao', nome: 'Não: lugar de criança não é ali', faz: c => { feliz(c, -2); return 'Ele ficou em casa, emburrado. Pediu de novo no jogo seguinte.'; } }
    ] }
];

function cap(s: string): string { return s.replace(/^./, c => c.toUpperCase()); }

/* ------------------------------------------------------------------ o ano das situações */

/** Em que parte do ano a torcida está: o começo, o meio (depois de três jogos vividos), a reta final (depois de seis). */
export function parteDoAno51(v: Vida, t: Torcida40): 0 | 1 | 2 {
  const feitos = jogosDoAno41(v, t).filter(j => j.feito).length;
  return feitos >= 6 ? 2 : feitos >= 3 ? 1 : 0;
}

/** Vira o ano das situações: as que ficaram sem resposta cobram o preço; a lista do ano novo começa vazia. */
function virar51(v: Vida, t: Torcida40, x: T41): void {
  const s = s51De(x);
  const ano = anoDe(v.t);
  if (s.ano === undefined || s.ano === ano) { s.ano ??= ano; return; }
  const c = contexto51(v, t);
  for (const a of s.abertas) {
    if (a.feita || naEstrada70(v)) continue; // VIDA 71: quem está longe não é cobrado pelo que não viu
    const sit = SITUACOES51.find(y => y.id === a.id);
    const txt = sit?.ignorar?.(c);
    if (txt && sit) { s.hist.push({ ano: s.ano, titulo: sit.titulo, escolha: 'sem resposta', texto: txt }); dia(c, txt); }
  }
  if (s.hist.length > 30) s.hist.splice(0, s.hist.length - 30);
  s.abertas = [];
  s.ano = ano;
}

/**
 * As situações do ano (até três): cada parte do ano abre a sua quando chega — o começo já no primeiro dia, o meio depois
 * de três jogos vividos, a reta final depois de seis. O sorteio prefere o que o momento pede e o que ficou de antes.
 */
export function situacoesDoAno51(v: Vida, t: Torcida40): { sit: Situacao51; aberta: S51Aberta }[] {
  const x = t41De(v, t);
  const s = s51De(x);
  virar51(v, t, x);
  const ano = anoDe(v.t);
  const parte = parteDoAno51(v, t);
  for (let slot = 0; slot <= parte; slot++) {
    if (s.abertas.some(a => a.slot === slot)) continue;
    const c = contexto51(v, t);
    const r = rngDe(v.id, 'torcida51', ano, slot);
    // VIDA 53: a memória única (`v53/vistos53`): nada volta antes de seis anos; o que já veio pesa menos; marcos, uma vez.
    const pool = SITUACOES51.filter(y => (y.slot === undefined || y.slot === slot) && !s.abertas.some(a => a.id === y.id) && (s.vistas[y.id] === undefined || ano - s.vistas[y.id] >= Math.max(ESPERA_MIN53, y.espera ?? 4)) && (!y.unica || s.vistas[y.id] === undefined) && seguro(() => y.quando(c)));
    const esc = sortear53(v, 'torcida51', pool, y => y.id, r, ano, { peso: y => (y.peso ?? 1) * (y.slot === slot ? 1.5 : 1), regra: y => ({ espera: y.espera, unica: y.unica }) });
    if (!esc) { s.abertas.push({ id: '', slot }); continue; }
    s.vistas[esc.id] = ano;
    s.abertas.push({ id: esc.id, slot });
  }
  return s.abertas.filter(a => a.id).map(a => ({ sit: SITUACOES51.find(y => y.id === a.id)!, aberta: a })).filter(y => y.sit);
}
type S51Aberta = ReturnType<typeof s51De>['abertas'][number];
const seguro = (f: () => boolean) => { try { return f(); } catch { return false; } };

/* ------------------------------------------------------------------ a ação */

export type OpTorcida51 = { o: 'torcida51'; acao: 'situacao'; id: string; escolha: string };

export function disponibilidadeTorcida51(v: Vida, op: OpTorcida51): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const t = torcidaAtiva40(v);
  if (!t) return bloqueio('incompativel', 'Você não é de nenhuma torcida organizada.');
  const x = t41De(v, t);
  const s = s51De(x);
  const a = s.abertas.find(y => y.id === op.id);
  if (!a || s.ano !== anoDe(v.t)) return bloqueio('impossivel', 'Essa situação não é deste ano.');
  if (a.feita) return bloqueio('incompativel', 'Isso já foi decidido.');
  const sit = SITUACOES51.find(y => y.id === op.id);
  const o = sit?.opcoes.find(y => y.id === op.escolha);
  if (!sit || !o) return bloqueio('impossivel', 'Essa escolha não existe.');
  if (o.cargo !== undefined && t.cargo < o.cargo) return bloqueio('requisito', 'Isso é decisão de quem tem cargo mais alto na torcida.');
  if (o.preco) return vereditoDePagar(v, o.preco(contexto51(v, t)), 'Custa');
  return PERMITIDO;
}

export function fazerTorcida51(v: Vida, op: OpTorcida51): string {
  const t = torcidaAtiva40(v)!;
  const x = t41De(v, t);
  const s = s51De(x);
  const a = s.abertas.find(y => y.id === op.id)!;
  const sit = SITUACOES51.find(y => y.id === op.id)!;
  const o = sit.opcoes.find(y => y.id === op.escolha)!;
  const c = contexto51(v, t);
  const r = rngDe(v.id, 'torcida51_faz', op.id, c.ano, op.escolha);
  const texto = o.faz(c, r);
  a.feita = o.id;
  a.texto = texto;
  s.hist.push({ ano: c.ano, titulo: sit.titulo, escolha: o.nome, texto });
  if (s.hist.length > 30) s.hist.splice(0, s.hist.length - 30);
  t.historico.push({ t: v.t, texto: `${sit.titulo}: ${o.nome.toLowerCase()}.` });
  if (t.historico.length > 40) t.historico.splice(0, t.historico.length - 40);
  return texto;
}

registrarExtra38(['torcida51'], disponibilidadeTorcida51 as never, fazerTorcida51 as never);
registrarGanchoDoAno39(v => { const t = torcidaAtiva40(v); if (t) virar51(v, t, t41De(v, t)); });
