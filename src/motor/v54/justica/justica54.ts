/**
 * VIDA 54 · A JUSTIÇA POR DENTRO: o juiz, o promotor, o defensor.
 *
 *   a pilha        o gabinete recebe processos todo ano e despacha conforme o trabalho (o desempenho, o mutirão); a
 *                  pilha que cresce cansa e pesa na corregedoria. Até 2010 é papel; depois, processo eletrônico
 *                  (Lei 11.419/2006; o PJe a partir de 2011) — o desenho troca as pastas pela tela;
 *   a mesa         dois ou três casos por ano, de cada carreira e de cada época (a audiência de custódia só a partir de
 *                  2015, o acordo de não persecução a partir de 2020, a Lei Maria da Penha a partir de 2006, a guarda
 *                  compartilhada como regra a partir de 2014...); nada volta antes de oito anos; o caso não decidido
 *                  no ano a pilha engole;
 *   o júri         o caso de júri tem os sete jurados; desde 2008 (Lei 11.689) a contagem para no quarto voto igual;
 *   a carreira     entrância inicial, intermediária e final, por antiguidade ou por merecimento (CF, art. 93, II): quem
 *                  se inscreve e tem bom nome na corregedoria sobe antes. [A] os pesos são abstração.
 */
import { temCarro55 } from '../../sistemas/transporte';
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { flex, ge } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { municipio } from '../../dados/lugares';
import { ocupacao } from '../../dados/ocupacoes';
import { abalar } from '../../sistemas/abalo';
import { subirDeCargo } from '../../sistemas/trabalho';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { nome42 } from '../../v42/comum42';
import { VERBOS_MESA42 } from '../../v42/mesa42';
import type { OpJustica54 } from '../ops54';
import { paisDaVida } from '../../mundo/vida';
import { perfilPenal } from '../../mundo/justicaPorPais';

export type Carreira54 = 'juiz' | 'promotor' | 'defensor';
const TRILHA54: Record<string, Carreira54> = { magistratura: 'juiz', ministerio_publico: 'promotor', defensoria: 'defensor' };

export interface Juri54 { ano: number; votos: boolean[]; condenou: boolean; papel: Carreira54; parou?: number; titulo: string }
export interface Jus54 {
  carreira: Carreira54;
  desde: number;
  /** Processos no gabinete (os autos que esperam). */
  pilha: number;
  /** O que já saiu da mesa (sentenças, denúncias e pareceres, atendimentos). */
  feitos: number;
  /** O nome na corregedoria e no tribunal (0–100): pesa na promoção por merecimento. */
  rep: number;
  /** O nome fora (a imprensa, a cidade). */
  imprensa: number;
  /** A entrância (0 inicial, 1 intermediária, 2 final) e desde quando. */
  entrancia: 0 | 1 | 2;
  tEntrancia: number;
  comarca: string;
  /** Os casos do ano, ainda por decidir. */
  ano: number;
  casos: string[];
  vistos: Record<string, number>;
  /** Os casos que voltam (o desdobramento de uma decisão). */
  seguir?: { id: string; ano: number }[];
  juri?: Juri54;
  /** O ano em que se inscreveu na promoção por merecimento. */
  merecimento?: number;
  mutirao?: number;
  livro: { ano: number; texto: string }[];
}

export const carreiraJus54 = (v: Vida): Carreira54 | undefined => {
  const e = v.trabalho.atual;
  if (!e) return undefined;
  const c = TRILHA54[ocupacao(e.ocupacaoId).trilha];
  if (!c) return undefined;
  return e.formacaoAte && e.formacaoAte > v.t ? undefined : c;
};
export const jus54De = (v: Vida): Jus54 | undefined => {
  const c = carreiraJus54(v);
  if (!c) return undefined;
  const x = v.jus54;
  if (x && x.carreira === c) return x;
  const nova: Jus54 = { carreira: c, desde: anoDe(v.t), pilha: 600, feitos: 0, rep: 50, imprensa: 0, entrancia: 0, tEntrancia: v.t, comarca: municipio(v.moradia.municipioId).nome, ano: 0, casos: [], vistos: {}, livro: [] };
  v.jus54 = nova;
  return nova;
};

export const NOME_CARREIRA54: Record<Carreira54, string> = { juiz: 'a magistratura', promotor: 'o Ministério Público', defensor: 'a Defensoria Pública' };
export const NOME_ENTRANCIA54 = ['entrância inicial', 'entrância intermediária', 'entrância final'] as const;
/** Os degraus desenhados na escada da carreira. */
/** VIDA 56: a escada das carreiras de fora do Brasil, por cargo (preenchida por `v56/justica`). */
export const ESCADA_FORA54: Record<string, { nomes: string[]; degrau: number }> = {};
export const foraDoBrasil54 = (v: Vida) => paisDaVida(v) !== 'BR';
export function degraus54(c: Carreira54, v?: Vida): string[] {
  const f = v && ESCADA_FORA54[v.trabalho.atual?.ocupacaoId ?? ''];
  if (f) return f.nomes;
  if (c === 'juiz') return ['Juiz substituto', 'Entrância inicial', 'Intermediária', 'Final', 'Tribunal'];
  if (c === 'promotor') return ['Promotor substituto', 'Entrância inicial', 'Intermediária', 'Final', 'Procuradoria'];
  return ['Curso de formação', 'Defensor', 'Segunda classe', 'Classe especial'];
}
/** Em que degrau da escada a vida está. */
export function degrauAtual54(v: Vida, x: Jus54): number {
  const id = v.trabalho.atual?.ocupacaoId ?? '';
  if (ESCADA_FORA54[id]) return ESCADA_FORA54[id].degrau;
  if (x.carreira === 'defensor') return id === 'defensor_especial' ? 3 : id === 'defensor_segunda' ? 2 : 1;
  if (/substituto$/.test(id)) return 0;
  if (id === 'desembargador' || id === 'procurador_justica') return 4;
  return 1 + x.entrancia;
}
/** Papel ou tela: o processo eletrônico chega aos poucos (Lei 11.419/2006; o PJe a partir de 2011). */
export const eletronico54 = (ano: number) => ano >= 2012;

/* ------------------------------------------------------------------ a mesa */

export interface Ctx54 { v: Vida; x: Jus54; ano: number; nome: string; nome2: string; r: Rng }
export interface Opcao54 { id: string; nome: string; sobre: string; fazer: (c: Ctx54) => string }
export interface Caso54 {
  id: string; quem: Carreira54[]; desde?: number; ate?: number; peso?: number; juri?: boolean;
  /** O gênero de quem está no caso (o nome sorteado combina com o texto). Padrão: masculino. */
  ela?: boolean;
  quando?: (c: Ctx54) => boolean;
  /** VIDA 56: caso de fora do Brasil (os sem a marca são presos à lei brasileira e ficam no Brasil); e a família jurídica, quando só vale numa. */
  fora?: boolean;
  familia?: 'civil' | 'common';
  titulo: string;
  texto: (c: Ctx54) => string;
  opcoes: Opcao54[];
}

const pilha = (c: Ctx54, n: number) => { c.x.pilha = Math.max(0, Math.round(c.x.pilha + n)); };
const rep = (c: Ctx54, n: number) => { c.x.rep = clamp(c.x.rep + n); };
const imp = (c: Ctx54, n: number) => { c.x.imprensa = clamp(c.x.imprensa + n); };
const cabeca = (c: Ctx54, n: number) => abalar(c.v, 'o gabinete', n > 0 ? -Math.round(n / 2) : Math.round(-n / 2), n);
const alma = (c: Ctx54, n: number) => abalar(c.v, 'a consciência', n, n < 0 ? -n : 0);
const seguir = (c: Ctx54, id: string, anos = 1) => { (c.x.seguir ??= []).push({ id, ano: c.ano + anos }); };
const feito = (c: Ctx54, n = 1) => { c.x.feitos += n; };
const op = (id: string, nome: string, sobre: string, fazer: (c: Ctx54) => string): Opcao54 => ({ id, nome, sobre, fazer });

/** VIDA 56: os verbos dos casos, para os casos de fora do Brasil (`v56/justica`). */
export const AJUDA_JUS54 = { pilha, rep, imp, cabeca, alma, seguir, feito, op };

/** O júri: sete jurados; a chance de condenar sai do caso e da escolha. Desde 2008, a leitura para no quarto voto igual. */
function juri(c: Ctx54, chanceCondenar: number, titulo: string): Juri54 {
  const votos: boolean[] = [];
  for (let i = 0; i < 7; i++) votos.push(c.r.chance(chanceCondenar));
  const sim = votos.filter(Boolean).length;
  const condenou = sim >= 4;
  let parou: number | undefined;
  if (c.ano >= 2008) { let s = 0, n = 0; for (let i = 0; i < 7; i++) { if (votos[i]) s++; else n++; if (s === 4 || n === 4) { parou = i + 1; break; } } }
  const j: Juri54 = { ano: c.ano, votos, condenou, papel: c.x.carreira, titulo, ...(parou && parou < 7 ? { parou } : {}) };
  c.x.juri = j;
  return j;
}
const placar = (j: Juri54) => j.parou ? `a leitura parou no ${j.parou}º voto (${j.condenou ? 'quatro pela condenação' : 'quatro pela absolvição'})` : `${j.votos.filter(Boolean).length} a ${j.votos.filter(x => !x).length}`;

const JUIZ: Caso54[] = [
  { id: 'j_liminar_saude', quem: ['juiz'], desde: 1999, titulo: 'A liminar da cirurgia',
    texto: c => `Sexta, seis da tarde: o plano de saúde negou a cirurgia cardíaca de ${c.nome}, 61 anos. O advogado pede liminar; o laudo diz "urgente".`,
    opcoes: [
      op('conceder', 'Conceder a liminar agora', 'O paciente opera; o plano recorre.', c => { rep(c, 2); alma(c, 4); feito(c); return 'Você despachou às 19h40. Na segunda, a cirurgia estava marcada. O plano recorreu; o tribunal manteve.'; }),
      op('pericia', 'Pedir parecer técnico antes', 'Mais seguro; mais lento.', c => { rep(c, 1); pilha(c, 5); if (c.r.chance(0.3)) { alma(c, -6); return 'O parecer veio em nove dias, favorável. Mas o paciente piorou na espera e foi para a UTI.'; } return 'O núcleo técnico respondeu em três dias: urgente mesmo. Você concedeu com o laudo na mão.'; })
    ] },
  { id: 'j_custodia', quem: ['juiz'], desde: 2015, titulo: 'A audiência de custódia',
    texto: c => `${c.nome}, 19 anos, preso em flagrante por furtar dois pacotes de carne no mercado. Sem antecedentes, mora com a avó. A promotoria pede a preventiva.`,
    opcoes: [
      op('liberdade', 'Liberdade provisória, com comparecimento mensal', 'A lei manda a prisão ser exceção.', c => { feito(c); if (c.r.chance(0.15)) { imp(c, 6); rep(c, -2); return 'Seis meses depois ele foi preso de novo, e o programa de rádio da cidade leu o seu nome no ar.'; } alma(c, 3); return 'Ele assinou o termo e saiu com a avó. Nunca faltou a um comparecimento.'; }),
      op('preventiva', 'Converter em preventiva', 'A fila do presídio aumenta.', c => { feito(c); alma(c, -5); rep(c, -1); return 'Ele foi para o presídio. O habeas corpus da Defensoria saiu em três semanas: o tribunal chamou a prisão de desproporcional.'; }),
      op('cautelar', 'Liberdade com tornozeleira', 'Um meio-termo que custa ao Estado.', c => { feito(c); return 'Tornozeleira por seis meses. Ele cumpriu; a avó contou que ele escondia o aparelho com a calça até no calor.'; })
    ] },
  { id: 'j_protetiva', ela: true, quem: ['juiz'], desde: 2006, titulo: 'A medida protetiva das onze da noite',
    texto: c => `${c.nome} chegou à delegacia com o rosto marcado. O pedido de medida protetiva caiu no plantão, às 23h. A lei dá 48 horas.`,
    opcoes: [
      op('agora', 'Despachar na hora', 'O afastamento sai esta noite.', c => { feito(c); alma(c, 5); rep(c, 1); return 'O oficial de justiça entregou a intimação à 1h da manhã. Ele saiu de casa com uma mochila.'; }),
      op('manha', 'Deixar para a manhã, com o processo completo', 'Dentro do prazo, e com calma.', c => { feito(c); if (c.r.chance(0.25)) { alma(c, -10); imp(c, 5); return 'Ele voltou para casa naquela madrugada. Ela sobreviveu; você nunca mais deixou um pedido desses para a manhã.'; } return 'Você despachou às 8h. Ela estava na casa da irmã; deu tempo.'; })
    ] },
  { id: 'j_guarda', quem: ['juiz'], desde: 1990, titulo: 'A guarda',
    texto: c => `${c.nome} e ${c.nome2} brigam pela guarda da filha de 7 anos. Cada um traz um laudo que diz o contrário do outro.`,
    opcoes: [
      op('ouvir', 'Ouvir a criança com a psicóloga do fórum', 'Mais um mês; uma decisão mais justa.', c => { pilha(c, 4); alma(c, 3); feito(c); return 'A menina desenhou as duas casas, uma com cachorro. A guarda ficou compartilhada, com a casa de referência a do cachorro.'; }),
      op('compartilhada', 'Guarda compartilhada, já', 'A regra da lei — se os dois conseguirem conversar.', c => { feito(c); if (c.ano < 2014) { rep(c, -1); return 'Antes de 2014, a compartilhada não era a regra: o tribunal reformou a sua decisão no recurso.'; } return 'Compartilhada, como a lei manda desde 2014. Os dois saíram brigando no corredor; voltaram a conversar só no Natal.'; }),
      op('mae', 'Dar a guarda a quem cuidou até aqui', 'Rápido; um dos dois sai ferido.', c => { feito(c); alma(c, -2); return 'Decisão em uma audiência. Quem perdeu escreveu à corregedoria; a reclamação foi arquivada.'; })
    ] },
  { id: 'j_juri', quem: ['juiz'], juri: true, titulo: 'O júri da praça',
    texto: c => `${c.nome} matou o vizinho numa briga de bar e diz que foi em legítima defesa. Você preside o júri; a cidade inteira quer saber o resultado.`,
    opcoes: [
      op('rigor', 'Conduzir com rigor: quesitos curtos, debates no tempo exato', 'Nada a anular no recurso.', c => { const j = juri(c, 0.55, 'O júri da praça'); rep(c, 3); feito(c); return `Sete jurados, ${placar(j)}: ${j.condenou ? 'condenado' : 'absolvido'}. A sessão terminou às 2h; o recurso não achou uma vírgula para anular.`; }),
      op('folga', 'Dar folga aos debates (as duas partes falam mais)', 'Mais justo para quem fala; mais longo para todos.', c => { const j = juri(c, 0.48, 'O júri da praça'); feito(c); cabeca(c, 4); return `A sessão entrou pela madrugada. Os jurados ouviram tudo: ${placar(j)}, ${j.condenou ? 'condenado' : 'absolvido'}.`; })
    ] },
  { id: 'j_prefeito', quem: ['juiz'], desde: 1992, titulo: 'O prefeito na sua mesa',
    texto: () => 'A ação de improbidade contra o prefeito está pronta para sentença. A eleição é em quatro meses; ele é candidato.',
    opcoes: [
      op('agora', 'Julgar agora, como manda a ordem dos autos', 'A cidade vai dizer que é política.', c => { feito(c); imp(c, 10); if (c.r.chance(0.5)) { rep(c, 3); return 'Condenado. O comício seguinte foi contra você; o tribunal manteve a sentença.'; } rep(c, 1); return 'Absolvido: a prova não fechava. Os adversários dele picharam o muro do fórum.'; }),
      op('depois', 'Deixar para depois da eleição', 'Ninguém diz que você interferiu — e dizem que você protegeu.', c => { pilha(c, 1); imp(c, 4); rep(c, -2); return 'O jornal da oposição publicou: "o juiz sentou no processo". A corregedoria perguntou; você explicou.'; })
    ] },
  { id: 'j_entrevista', quem: ['juiz'], titulo: 'O repórter na porta',
    texto: c => `Um repórter de TV quer entrevista sobre o caso de ${c.nome}, o que a cidade inteira acompanha. A lei da magistratura proíbe opinar sobre processo pendente.`,
    opcoes: [
      op('nao', 'Recusar, educadamente', 'O fórum fala nos autos.', c => { rep(c, 2); return '"O juiz fala nos autos." Viraram meme a sua frase e a sua cara de cansaço na porta.'; }),
      op('geral', 'Falar só do funcionamento da Justiça, sem o caso', 'Explicar sem julgar.', c => { imp(c, 8); if (c.r.chance(0.3)) { rep(c, -4); return 'Editaram a fala e pareceu que você comentou o caso. A corregedoria abriu um pedido de explicação.'; } rep(c, 1); return 'Três minutos sobre como funciona uma sentença. Professores de direito compartilharam.'; })
    ] },
  { id: 'j_conciliacao', quem: ['juiz'], desde: 1995, titulo: 'O sábado de conciliação',
    texto: () => 'O tribunal organizou um mutirão de conciliação no sábado: 140 audiências do juizado especial em um dia.',
    opcoes: [
      op('ir', 'Ir e presidir as mesas', 'O sábado vai; a pilha diminui.', c => { pilha(c, -90); feito(c, 70); cabeca(c, 5); rep(c, 2); return 'Setenta acordos em um dia. Uma senhora te abraçou por causa de uma geladeira devolvida.'; }),
      op('folga', 'Ficar com a família', 'Outro juiz vai.', c => { alma(c, 3); return 'Você ficou em casa. O mutirão foi bem sem você.'; })
    ] },
  { id: 'j_suspeicao', quem: ['juiz'], titulo: 'O colega de faculdade',
    texto: c => `O advogado de uma das partes é ${c.nome}, seu colega de república na faculdade. Ninguém sabe disso no fórum.`,
    opcoes: [
      op('declarar', 'Declarar-se suspeito', 'O processo vai para outro juiz.', c => { rep(c, 3); pilha(c, -1); return 'Você declarou suspeição por foro íntimo. O processo foi para a vara vizinha.'; }),
      op('julgar', 'Julgar mesmo assim', 'Você é imparcial — se ninguém descobrir.', c => { feito(c); if (c.r.chance(0.3)) { rep(c, -8); imp(c, 6); return 'A outra parte descobriu uma foto antiga de vocês dois. A sentença foi anulada e a corregedoria abriu um procedimento.'; } return 'Você julgou contra ele, por via das dúvidas. Ele parou de responder suas mensagens.'; })
    ] },
  { id: 'j_telefonema', quem: ['juiz'], titulo: 'O telefonema do desembargador',
    texto: () => 'Um desembargador ligou para o seu gabinete "pedindo atenção especial" a um processo de um conhecido dele.',
    opcoes: [
      op('ignorar', 'Agradecer e seguir a ordem da fila', 'Nada muda no processo.', c => { rep(c, 1); return 'O processo esperou a vez dele. O desembargador nunca mais ligou.'; }),
      op('corregedoria', 'Registrar o telefonema na corregedoria', 'O certo; o tribunal é pequeno.', c => { rep(c, -3); alma(c, 6); seguir(c, 'j_telefonema_volta', 2); return 'Você registrou. O corregedor agradeceu e arquivou. No elevador, os colegas passaram a falar baixo.'; }),
      op('atender', 'Dar a atenção pedida', 'Ninguém vai saber.', c => { rep(c, 2); alma(c, -8); return 'O processo andou em uma semana. Na promoção seguinte, o seu nome apareceu bem votado.'; })
    ] },
  { id: 'j_telefonema_volta', quem: ['juiz'], peso: 0, titulo: 'A promoção que não veio',
    texto: () => 'Abriu a vaga de promoção por merecimento. O desembargador do telefonema é da comissão.',
    opcoes: [
      op('concorrer', 'Concorrer mesmo assim', 'Os números falam.', c => { if (c.x.feitos > 1500) { rep(c, 4); return 'Os seus números eram os melhores da lista. Ele votou contra; os outros, a favor.'; } rep(c, -2); return 'Ficou em quarto. Você sabe por quê; não dá para provar.'; }),
      op('esperar', 'Esperar a vaga por antiguidade', 'Ela vem.', c => { alma(c, 2); return 'A antiguidade não depende de telefonema. Ela vem.'; })
    ] },
  { id: 'j_meta', quem: ['juiz'], desde: 2009, titulo: 'A meta do CNJ',
    texto: c => `A Meta 2 do CNJ: julgar até dezembro os processos distribuídos há mais de quatro anos. Na sua vara são ${Math.max(40, Math.round(c.x.pilha / 6))}.`,
    opcoes: [
      op('noites', 'Varar as noites até dezembro', 'A meta sai; você sai pior.', c => { pilha(c, -120); feito(c, 120); cabeca(c, 10); rep(c, 4); return 'Meta cumprida, 101%. Você descobriu uma dor nas costas nova.'; }),
      op('prioridade', 'Priorizar os presos e a saúde; os outros esperam', 'A meta não sai; o mais urgente sai.', c => { pilha(c, -40); feito(c, 40); rep(c, -2); alma(c, 3); return 'A meta ficou em 62%. Nenhum preso provisório passou de seis meses esperando.'; })
    ] },
  { id: 'j_irmaos', quem: ['juiz'], desde: 1990, titulo: 'Os quatro irmãos',
    texto: () => 'Quatro irmãos no abrigo, de 3 a 12 anos. Um casal quer adotar os dois menores; ninguém quer os quatro.',
    opcoes: [
      op('juntos', 'Manter os irmãos juntos, mesmo que demore', 'O vínculo vale mais que a pressa.', c => { alma(c, 4); if (c.r.chance(0.4)) { alma(c, 6); return 'Dois anos depois, uma família do Sul adotou os quatro. Mandam foto no Natal.'; } return 'Os anos passaram. O mais velho completou 18 no abrigo.'; }),
      op('separar', 'Autorizar a adoção dos dois menores', 'Dois saem agora; os outros ficam.', c => { alma(c, -3); feito(c); return 'Os dois pequenos foram embora com o casal, que prometeu as visitas. Cumpriram por um ano.'; })
    ] },
  { id: 'j_fabrica', quem: ['juiz'], desde: 2005, titulo: 'A fábrica da cidade',
    texto: () => 'A maior fábrica da comarca pediu recuperação judicial: 900 empregos. Os credores dizem que ela não tem salvação.',
    opcoes: [
      op('deferir', 'Deferir a recuperação', 'Seis meses de fôlego para a fábrica.', c => { imp(c, 6); feito(c); if (c.r.chance(0.5)) { alma(c, 6); return 'O plano foi aprovado na assembleia. Três anos depois, a fábrica voltou a contratar.'; } return 'Não deu: dois anos depois, a falência veio do mesmo jeito.'; }),
      op('falencia', 'Decretar a falência', 'Os credores recebem o que sobrar.', c => { feito(c); alma(c, -4); imp(c, 8); return 'Novecentas demissões numa semana. O sindicato fez um ato na porta do fórum.'; })
    ] },
  { id: 'j_ameaca', quem: ['juiz', 'promotor'], titulo: 'O bilhete no para-brisa',
    texto: c => `Depois da condenação de ${c.nome}, apareceu um bilhete ${temCarro55(c.v) ? 'no seu carro' : 'embaixo da sua porta'}: o endereço da escola dos seus filhos.`,
    opcoes: [
      op('escolta', 'Pedir escolta ao tribunal', 'Segurança; a vida muda.', c => { cabeca(c, 8); return 'Seis meses com dois policiais na porta de casa. As crianças acharam o máximo; você nunca mais dormiu direito.'; }),
      op('seguir', 'Registrar e seguir a vida', 'Coragem — ou descuido.', c => { cabeca(c, 4); if (c.r.chance(0.2)) { abalar(c.v, 'a ameaça', -10, 12); return 'Uma noite, um carro seguiu o seu até em casa. No dia seguinte, você pediu a escolta.'; } return 'Foi só um bilhete. Você troca o caminho para o fórum toda semana, desde então.'; })
    ] },
  { id: 'j_video', quem: ['juiz', 'promotor', 'defensor'], desde: 2020, ate: 2022, titulo: 'A audiência na tela',
    texto: c => `Pandemia: a audiência é por vídeo. A testemunha principal, ${c.nome}, mora na zona rural e o sinal cai a cada dois minutos.`,
    opcoes: [
      op('adiar', 'Adiar até ela conseguir ir ao fórum', 'Mais justo; a pilha cresce.', c => { pilha(c, 6); return 'Adiada para quando der. Deu em oito meses.'; }),
      op('celular', 'Ouvir pelo celular, com câmera desligada', 'Resolve hoje — e pode ser anulado.', c => { feito(c); if (c.r.chance(0.3)) { rep(c, -2); return 'A defesa recorreu: não dava para saber se alguém soprava as respostas. O tribunal anulou.'; } return 'A voz chegava picotada, mas chegava. A audiência acabou.'; })
    ] },
  { id: 'j_telefonia', quem: ['juiz'], desde: 1995, titulo: 'As quarenta ações iguais',
    texto: () => 'Quarenta ações iguais contra a mesma operadora de telefonia, pela mesma cobrança indevida.',
    opcoes: [
      op('bloco', 'Julgar em bloco, com a mesma sentença', 'Rápido; algum caso pode ser diferente.', c => { pilha(c, -40); feito(c, 40); if (c.r.chance(0.2)) { rep(c, -1); return 'Uma das quarenta era diferente: o autor nem tinha linha da operadora. O recurso pegou.'; } return 'Quarenta sentenças numa tarde. A operadora fez acordo nas próximas.'; }),
      op('uma', 'Ler uma por uma', 'Certo; lento.', c => { pilha(c, -40); feito(c, 40); cabeca(c, 4); return 'Duas semanas lendo a mesma conta de telefone, quarenta vezes.'; })
    ] },
  { id: 'j_eca', quem: ['juiz'], desde: 1990, titulo: 'O adolescente de novo',
    texto: c => `${c.nome}, 16 anos, terceira apreensão por roubo de celular. A mãe chora no fundo da sala.`,
    opcoes: [
      op('internacao', 'Internação', 'A medida mais dura do ECA.', c => { feito(c); alma(c, -3); return 'Internado por um ano. A mãe vai visitar todo domingo, de dois ônibus.'; }),
      op('semi', 'Semiliberdade, com escola obrigatória', 'Uma chance, com regra.', c => { feito(c); if (c.r.chance(0.5)) { alma(c, 6); return 'Ele terminou o fundamental na semiliberdade. Mandou uma carta ao fórum.'; } return 'Fugiu da unidade em dois meses.'; }),
      op('la', 'Liberdade assistida', 'Fica com a mãe, com acompanhamento.', c => { feito(c); if (c.r.chance(0.4)) { imp(c, 4); return 'Quarta apreensão em três meses. O promotor reclamou da sua decisão no jornal.'; } return 'O acompanhamento deu certo. Ele arrumou trabalho de ajudante numa oficina.'; })
    ] },
  { id: 'j_greve', quem: ['juiz'], desde: 1990, titulo: 'A greve dos ônibus',
    texto: () => 'Greve dos motoristas de ônibus. A empresa pede liminar para 100% da frota circular.',
    opcoes: [
      op('minimo', 'Mandar manter 70% nos horários de pico', 'Nem tudo, nem nada.', c => { feito(c); rep(c, 2); return 'Setenta por cento no pico. Os dois lados reclamaram — sinal de que estava perto do certo.'; }),
      op('total', 'Conceder 100%', 'A cidade anda; a greve acaba na prática.', c => { feito(c); imp(c, 5); return 'A greve morreu em dois dias. O sindicato chamou a decisão de "antigreve".'; })
    ] },
  { id: 'j_reformada', quem: ['juiz'], titulo: 'A sentença reformada',
    texto: () => 'O tribunal reformou uma sentença sua, com um acórdão que diz que você "desconhece a jurisprudência".',
    opcoes: [
      op('seguir', 'Seguir o entendimento do tribunal daqui em diante', 'Menos reforma, menos atrito.', c => { rep(c, 2); return 'Você ajustou. As reformas caíram pela metade.'; }),
      op('manter', 'Manter a sua convicção, fundamentando melhor', 'Juiz não é carimbo.', c => { rep(c, -1); alma(c, 3); if (c.r.chance(0.3)) { imp(c, 5); return 'Três anos depois, o STJ decidiu do seu jeito. Um colega mandou o print.'; } return 'O tribunal seguiu reformando. Você seguiu fundamentando.'; })
    ] },
  { id: 'j_acumular', quem: ['juiz', 'promotor', 'defensor'], titulo: 'A comarca vizinha sem ninguém',
    texto: () => 'A comarca vizinha está sem titular há oito meses. Pedem que você acumule, com gratificação.',
    opcoes: [
      op('aceitar', 'Acumular', 'Dois fóruns, duas pilhas, um salário e pouco.', c => { pilha(c, 300); rep(c, 4); cabeca(c, 8); return 'Toda terça e quinta, 80 km de estrada. A pilha dobrou; a corregedoria anotou o esforço.'; }),
      op('recusar', 'Recusar', 'A sua pilha já basta.', c => { rep(c, -1); return 'Recusou. Pegaram um recém-empossado, que ficou sem dormir no seu lugar.'; })
    ] },
  { id: 'j_eleitoral', quem: ['juiz'], desde: 1999, titulo: 'A compra de votos',
    texto: c => `Juiz eleitoral na eleição municipal: um vídeo mostra cabos eleitorais de ${c.nome}, candidato a vereador, entregando cestas básicas.`,
    opcoes: [
      op('cassar', 'Cassar o registro', 'A lei de 1999 permite.', c => { imp(c, 8); rep(c, 2); feito(c); return 'Registro cassado. Ele recorreu ao TRE; perdeu de novo.'; }),
      op('provas', 'Pedir mais provas', 'O vídeo pode ser montagem.', c => { pilha(c, 2); if (c.r.chance(0.5)) return 'Era montagem mesmo, feita por um adversário.'; imp(c, 4); return 'As provas chegaram depois da eleição. Ele já tinha tomado posse.'; })
    ] },
  { id: 'j_post', quem: ['juiz'], desde: 2010, titulo: 'O post que custou caro',
    texto: c => `${c.nome}, empresário da cidade, pede um milhão de indenização por um post em rede social que o chamou de "caloteiro".`,
    opcoes: [
      op('moderado', 'Condenar a uma indenização moderada', 'Nem o milhão, nem nada.', c => { feito(c); return 'Cinco mil reais. Os dois recorreram.'; }),
      op('liberdade', 'Julgar improcedente: era opinião', 'A liberdade de expressão pesa.', c => { feito(c); imp(c, 3); return 'Improcedente. O autor do post fez outro post, agradecendo.'; })
    ] },
  { id: 'j_pensao', quem: ['juiz'], titulo: 'A pensão atrasada',
    texto: c => `${c.nome} está seis meses sem pagar a pensão do filho. Diz que está desempregado; o Instagram mostra uma moto nova.`,
    opcoes: [
      op('prisao', 'Decretar a prisão civil', 'A lei permite; costuma funcionar.', c => { feito(c); return 'Ele pagou tudo em 48 horas. A moto foi vendida.'; }),
      op('reduzir', 'Reduzir o valor e parcelar o atraso', 'Dá para cumprir.', c => { feito(c); if (c.r.chance(0.5)) return 'Ele pagou a nova parcela por dois meses. Depois parou.'; return 'Pagou certinho. A mãe agradeceu por escrito.'; })
    ] }
];

const PROMOTOR: Caso54[] = [
  { id: 'p_inquerito_fraco', quem: ['promotor'], titulo: 'O inquérito fraco',
    texto: c => `O inquérito contra ${c.nome}, por um roubo em posto de gasolina, tem só um reconhecimento por foto, feito de madrugada.`,
    opcoes: [
      op('denunciar', 'Denunciar mesmo assim', 'O juiz decide.', c => { feito(c); if (c.r.chance(0.5)) { alma(c, -6); return 'Absolvido: o reconhecimento por foto não se sustentou. Ele passou sete meses preso.'; } return 'Condenado. A defesa recorreu.'; }),
      op('diligencias', 'Devolver à polícia, pedindo câmeras e testemunhas', 'Mais tempo; mais prova.', c => { pilha(c, 3); if (c.r.chance(0.4)) { alma(c, 6); return 'A câmera do posto mostrou outra pessoa. O inquérito mudou de nome.'; } return 'A polícia não achou mais nada. O caso foi arquivado.'; }),
      op('arquivar', 'Pedir o arquivamento', 'Sem prova, sem processo.', c => { feito(c); imp(c, 2); return 'Arquivado. O dono do posto foi à rádio dizer que o MP "solta bandido".'; })
    ] },
  { id: 'p_anpp', quem: ['promotor'], desde: 2020, titulo: 'O acordo de não persecução',
    texto: c => `${c.nome}, 34 anos, primário, aplicou um golpe de R$ 8 mil com cartão clonado. A defesa pede um acordo de não persecução penal.`,
    opcoes: [
      op('acordo', 'Propor o acordo: devolver o dinheiro e prestar serviços', 'Sem processo; a vítima recebe.', c => { feito(c); pilha(c, -2); alma(c, 2); return 'Ele devolveu os R$ 8 mil em dez parcelas e cuidou da horta de uma escola por um ano.'; }),
      op('denunciar', 'Denunciar', 'Crime é crime.', c => { feito(c); pilha(c, 3); return 'Processo de dois anos. Condenação a pena restritiva — a mesma coisa do acordo, com mais papel.'; })
    ] },
  { id: 'p_juri', quem: ['promotor'], juri: true, titulo: 'A tribuna da acusação',
    texto: c => `Júri de ${c.nome}, acusado de matar o sócio. A prova é boa, mas não perfeita; o advogado é o mais famoso da região.`,
    opcoes: [
      op('condenacao', 'Pedir a condenação por homicídio qualificado', 'Tudo ou nada.', c => { const j = juri(c, 0.55, 'A tribuna da acusação'); feito(c); rep(c, j.condenou ? 4 : -1); return `${placar(j)}: ${j.condenou ? 'condenado por homicídio qualificado. Na saída, a família da vítima te abraçou' : 'absolvido. O advogado famoso nem olhou para você'}.`; }),
      op('simples', 'Pedir homicídio simples, sem a qualificadora', 'Menos pena; mais chance.', c => { const j = juri(c, 0.66, 'A tribuna da acusação'); feito(c); rep(c, j.condenou ? 2 : -1); return `${placar(j)}: ${j.condenou ? 'condenado por homicídio simples' : 'absolvido, mesmo assim'}.`; }),
      op('absolvicao', 'Pedir a absolvição: você não está convencido', 'O promotor também pode pedir isso.', c => { const j = juri(c, 0.18, 'A tribuna da acusação'); feito(c); alma(c, 6); imp(c, 6); return `Você pediu a absolvição. ${placar(j)}. A família da vítima não entendeu; o juiz anotou o seu nome com respeito.`; })
    ] },
  { id: 'p_rio', quem: ['promotor'], desde: 1985, titulo: 'O rio que mudou de cor',
    texto: () => 'Pescadores trouxeram fotos: o rio da cidade amanheceu cinza, abaixo da curtidora de couro.',
    opcoes: [
      op('tac', 'Propor um termo de ajustamento de conduta', 'A empresa conserta; sem processo.', c => { feito(c); if (c.r.chance(0.6)) { alma(c, 5); return 'A curtidora instalou a estação de tratamento em um ano. Os peixes voltaram em três.'; } return 'Assinaram e não cumpriram. Você teve que entrar com a ação do mesmo jeito.'; }),
      op('acao', 'Ação civil pública, já', 'O juiz decide; leva anos.', c => { feito(c); pilha(c, 4); imp(c, 6); return 'A ação andou cinco anos. A curtidora fechou antes da sentença.'; })
    ] },
  { id: 'p_merenda', quem: ['promotor'], desde: 1992, titulo: 'A merenda das escolas',
    texto: () => 'A merenda das escolas municipais custa o triplo da cidade vizinha. A empresa é do cunhado do secretário.',
    opcoes: [
      op('acao', 'Ação de improbidade', 'O secretário cai — ou não.', c => { feito(c); imp(c, 10); rep(c, 2); return 'O secretário foi afastado em liminar. O prefeito disse na TV que é perseguição.'; }),
      op('recomendacao', 'Mandar uma recomendação para refazer a licitação', 'Rápido; sem punir ninguém.', c => { feito(c); return 'Refizeram a licitação. Outra empresa ganhou; o preço caiu pela metade.'; })
    ] },
  { id: 'p_delacao', quem: ['promotor'], desde: 2013, titulo: 'O delator',
    texto: c => `${c.nome}, operador de um esquema de desvio, quer delatar: promete nomes de vereadores em troca de pena menor.`,
    opcoes: [
      op('fechar', 'Fechar o acordo de colaboração', 'Os nomes valem a pena menor?', c => { feito(c); imp(c, 12); if (c.r.chance(0.6)) { rep(c, 4); return 'Os nomes se confirmaram com extratos. Três vereadores denunciados.'; } rep(c, -4); return 'Metade dos nomes era vingança pessoal. O acordo foi revisto.'; }),
      op('recusar', 'Recusar: as provas que você tem bastam', 'Sem atalho.', c => { feito(c); return 'Você seguiu com o que tinha. Condenou o operador; os vereadores ficaram de fora.'; })
    ] },
  { id: 'p_tortura', quem: ['promotor'], desde: 1988, titulo: 'A delegacia',
    texto: c => `No controle externo da polícia: ${c.nome}, preso, diz que apanhou na delegacia. O laudo mostra hematomas.`,
    opcoes: [
      op('investigar', 'Abrir investigação própria', 'A polícia não vai gostar.', c => { feito(c); alma(c, 5); rep(c, 1); seguir(c, 'p_tortura_volta', 1); return 'Você ouviu os presos um por um. Dois policiais foram afastados.'; }),
      op('corregedoria', 'Mandar para a corregedoria da polícia', 'O caminho normal.', c => { feito(c); return 'A corregedoria arquivou em quatro meses: "lesões compatíveis com resistência".'; })
    ] },
  { id: 'p_tortura_volta', quem: ['promotor'], peso: 0, titulo: 'Os inquéritos que não chegam',
    texto: () => 'Desde a investigação na delegacia, os inquéritos chegam incompletos, atrasados, com erros bobos.',
    opcoes: [
      op('cobrar', 'Cobrar o delegado por escrito', 'Guerra aberta.', c => { cabeca(c, 5); rep(c, 1); return 'O delegado foi transferido em seis meses. O próximo trabalha direito.'; }),
      op('conversar', 'Conversar, café no meio', 'Paz armada.', c => { pilha(c, -10); return 'Um café, duas horas. Os inquéritos voltaram a chegar inteiros.'; })
    ] },
  { id: 'p_asilo', quem: ['promotor'], desde: 2003, titulo: 'O asilo da rua de cima',
    texto: () => 'Uma denúncia anônima: 22 idosos num casarão sem licença, dormindo em colchões no chão.',
    opcoes: [
      op('interditar', 'Pedir a interdição na hora', 'E os 22 vão para onde?', c => { feito(c); alma(c, 4); return 'Interditado. Você passou dois dias ao telefone achando vaga para cada um.'; }),
      op('prazo', 'Dar 60 dias para regularizar', 'O dono conserta — ou não.', c => { feito(c); if (c.r.chance(0.5)) return 'Regularizou: camas, enfermeira, cardápio na parede.'; alma(c, -6); return 'Não regularizou. Uma idosa morreu de pneumonia no mês seguinte.'; })
    ] },
  { id: 'p_creche', quem: ['promotor'], desde: 1990, titulo: 'A fila da creche',
    texto: () => '1.200 crianças na fila da creche municipal. O prefeito diz que não tem dinheiro.',
    opcoes: [
      op('acao', 'Ação coletiva pela vaga de todas', 'O direito é de todas.', c => { feito(c); imp(c, 6); return 'A sentença mandou abrir 800 vagas em dois anos. Abriram 500.'; }),
      op('acordo', 'Negociar um cronograma com a prefeitura', 'Menos que tudo, mais que nada.', c => { feito(c); rep(c, 1); return 'Três creches novas em três anos, no papel. Duas saíram.'; })
    ] },
  { id: 'p_gaeco', quem: ['promotor'], desde: 1995, titulo: 'O convite para o grupo especial',
    texto: () => 'O procurador-geral te convidou para o grupo de combate ao crime organizado.',
    opcoes: [
      op('aceitar', 'Aceitar', 'Casos grandes; risco grande.', c => { rep(c, 5); imp(c, 6); cabeca(c, 8); return 'Grampos, mandados de madrugada, carro blindado. Você nunca trabalhou tanto.'; }),
      op('ficar', 'Ficar na promotoria da cidade', 'A cidade precisa de você.', c => { alma(c, 3); return 'Você ficou. A cidade nem soube do convite.'; })
    ] },
  { id: 'p_mae', quem: ['promotor'], titulo: 'A mãe da vítima',
    texto: c => `A mãe de ${c.nome}, morto num assalto, quer falar com você antes do júri. Traz uma pasta de fotos.`,
    opcoes: [
      op('receber', 'Receber, com tempo', 'Uma hora que pesa.', c => { alma(c, 4); cabeca(c, 4); return 'Ela mostrou o filho com 5, 10, 18 anos. Você usou uma das fotos no júri.'; }),
      op('encaminhar', 'Encaminhar ao serviço de apoio à vítima', 'Profissional; distante.', () => { return 'A assistente social a atendeu bem. Ela queria era falar com você.'; })
    ] },
  { id: 'p_fake', ela: true, quem: ['promotor'], desde: 2018, titulo: 'O vídeo falso',
    texto: c => `Promotoria eleitoral: um vídeo falso sobre ${c.nome}, candidata a prefeita, roda em todos os grupos da cidade.`,
    opcoes: [
      op('remover', 'Pedir a remoção ao juiz eleitoral', 'Tira do ar — onde der.', c => { feito(c); if (c.r.chance(0.5)) return 'Saiu das redes em 24 horas. Nos grupos de mensagem, continuou.'; return 'O juiz demorou; o vídeo já tinha sido visto 200 mil vezes.'; }),
      op('autor', 'Investigar quem fez', 'Demorado; vale mais.', c => { feito(c); imp(c, 6); return 'A perícia achou o autor: um assessor do adversário.'; })
    ] },
  { id: 'p_tarifa', quem: ['promotor'], desde: 1991, titulo: 'A tarifa escondida',
    texto: () => 'O banco da cidade cobra uma tarifa que ninguém contratou de todos os aposentados.',
    opcoes: [
      op('acao', 'Ação coletiva de consumo', 'Devolução para todos.', c => { feito(c); imp(c, 6); alma(c, 4); return 'Três anos depois: devolução em dobro para 4 mil aposentados.'; }),
      op('tac', 'Termo de ajustamento', 'Para a cobrança; a devolução é menor.', c => { feito(c); return 'O banco parou de cobrar e devolveu metade.'; })
    ] },
  { id: 'p_retratacao', ela: true, quem: ['promotor'], desde: 2006, titulo: 'Ela quer retirar a queixa',
    texto: c => `${c.nome} quer "retirar a queixa" contra o marido, que a agrediu. Diz que ele mudou.`,
    opcoes: [
      op('explicar', 'Explicar que a ação segue (lesão corporal na Lei Maria da Penha não depende dela)', 'A lei protege mesmo contra a vontade dela.', c => { feito(c); if (c.ano < 2012) return 'Antes de 2012, a dúvida sobre isso era grande no tribunal. Você seguiu com a ação; o juiz aceitou.'; return 'Desde 2012 o STF diz que a ação segue. Você explicou com calma. Ela chorou; depois agradeceu.'; }),
      op('rede', 'Encaminhar para a rede de proteção, com acompanhamento', 'Ela não fica sozinha.', c => { alma(c, 3); return 'A psicóloga da rede passou a vê-la toda semana.'; })
    ] },
  { id: 'p_vereador', quem: ['promotor'], titulo: 'O vereador amigo',
    texto: c => `O inquérito contra o vereador ${c.nome}, por funcionário fantasma, chegou à sua mesa. Ele é compadre do procurador-geral.`,
    opcoes: [
      op('denunciar', 'Denunciar', 'Igual a qualquer outro.', c => { feito(c); rep(c, -2); alma(c, 5); return 'Denunciado. O procurador-geral não te cumprimentou na festa de fim de ano.'; }),
      op('arquivar', 'Pedir o arquivamento', 'Ninguém vai olhar.', c => { feito(c); alma(c, -8); if (c.r.chance(0.3)) { rep(c, -6); imp(c, 10); return 'O jornal olhou. O seu pedido de arquivamento saiu na primeira página.'; } return 'Arquivado. Você pensa nele às vezes.'; })
    ] },
  { id: 'p_custodia_lote', quem: ['promotor', 'defensor'], desde: 2015, titulo: 'Trinta custódias numa manhã',
    texto: () => 'Segunda-feira, depois do fim de semana: 30 audiências de custódia numa manhã.',
    opcoes: [
      op('cada', 'Ler cada auto, um por um', 'Atrasa tudo; não erra.', c => { feito(c, 30); cabeca(c, 6); return 'A pauta acabou às 16h. Em dois casos, você viu o que ninguém tinha visto.'; }),
      op('padrao', 'Manifestações padrão, lendo só o principal', 'Termina ao meio-dia.', c => { feito(c, 30); if (c.r.chance(0.25)) { alma(c, -5); return 'Num dos trinta, o preso tinha marca de agressão que ninguém perguntou.'; } return 'Meio-dia, pauta vencida.'; })
    ] },
  { id: 'p_hospital', quem: ['promotor', 'defensor'], desde: 1990, titulo: 'O hospital sem remédio',
    texto: () => 'O hospital regional está sem antibiótico há duas semanas. Os médicos mandam as famílias comprarem.',
    opcoes: [
      op('acao', 'Ação urgente contra o Estado', 'Liminar em dias.', c => { feito(c); alma(c, 4); return 'Liminar em 48 horas. O antibiótico chegou na sexta.'; }),
      op('reuniao', 'Reunião com a secretaria de saúde', 'Diálogo primeiro.', c => { if (c.r.chance(0.5)) return 'A secretaria remanejou um estoque. Resolveu por um mês.'; return 'A reunião rendeu uma ata. O antibiótico, não.'; })
    ] }
];

const DEFENSOR: Caso54[] = [
  { id: 'd_fila', quem: ['defensor'], titulo: 'A fila das seis da manhã',
    texto: () => 'Seis da manhã, a fila da Defensoria já dobra o quarteirão. Você tem 40 senhas para 120 pessoas.',
    opcoes: [
      op('todos', 'Atender todo mundo, nem que seja até a noite', 'Ninguém volta para casa sem resposta.', c => { feito(c, 120); cabeca(c, 10); alma(c, 4); return 'Último atendimento às 21h. Um senhor esperou o dia inteiro para entregar um bolo.'; }),
      op('triagem', 'Triagem: urgências primeiro, o resto com data', 'Organizado; muita gente volta.', c => { feito(c, 50); rep(c, 1); return 'Urgências resolvidas; 70 pessoas saíram com papel de agendamento.'; })
    ] },
  { id: 'd_custodia', quem: ['defensor'], desde: 2015, titulo: 'Dez gramas',
    texto: c => `${c.nome}, 20 anos, preso com dez gramas de maconha. A polícia diz tráfico; ele diz que é para uso.`,
    opcoes: [
      op('uso', 'Sustentar que é porte para uso', 'A quantidade ajuda.', c => { feito(c); if (c.r.chance(0.6)) { alma(c, 4); return 'O juiz aceitou: liberdade. Ele saiu sem ficha de traficante.'; } return 'O juiz manteve a prisão. Você impetrou habeas corpus no mesmo dia.'; }),
      op('hc', 'Pedir liberdade e já preparar o habeas corpus', 'Duas frentes.', c => { feito(c, 2); cabeca(c, 3); return 'Liberdade negada na custódia, concedida no tribunal em dez dias.'; })
    ] },
  { id: 'd_juri', quem: ['defensor'], juri: true, titulo: 'A defesa no júri',
    texto: c => `${c.nome} matou o padrasto que espancava a mãe há anos. É júri, e você é a única defesa que ele tem.`,
    opcoes: [
      op('legitima', 'Legítima defesa de terceiro', 'A tese mais forte, se os jurados acreditarem.', c => { const j = juri(c, 0.4, 'A defesa no júri'); feito(c); rep(c, j.condenou ? 0 : 3); if (!j.condenou) alma(c, 8); return `${placar(j)}: ${j.condenou ? 'condenado. Você já preparou a apelação' : 'absolvido. A mãe desmaiou no plenário'}.`; }),
      op('clemencia', 'Pedir clemência: o quesito genérico deixa o jurado absolver por compaixão', 'Desde 2008, o "o jurado absolve o acusado?" abre essa porta.', c => { const j = juri(c, c.ano >= 2008 ? 0.38 : 0.6, 'A defesa no júri'); feito(c); if (!j.condenou) alma(c, 8); return `${placar(j)}: ${j.condenou ? 'condenado' : 'absolvido por clemência'}.${c.ano < 2008 ? ' Antes de 2008, sem o quesito genérico, a tese era muito mais difícil.' : ''}`; }),
      op('privilegio', 'Aceitar o crime, mas pedir o privilégio (violenta emoção)', 'Pena menor, quase certa.', c => { const j = juri(c, 0.75, 'A defesa no júri'); feito(c); return `${placar(j)}. ${j.condenou ? 'Homicídio privilegiado: três anos, regime aberto.' : 'Absolvido, mesmo sem você pedir.'}`; })
    ] },
  { id: 'd_reintegracao', quem: ['defensor'], desde: 1990, titulo: 'As 200 famílias',
    texto: () => 'Reintegração de posse marcada para segunda: 200 famílias num terreno abandonado há 15 anos.',
    opcoes: [
      op('acao', 'Pedir a suspensão até haver plano de moradia', 'Ganhar tempo para as famílias.', c => { feito(c); imp(c, 6); if (c.r.chance(0.5)) { alma(c, 8); return 'Suspensa. Dois anos depois, o terreno virou loteamento social.'; } alma(c, -4); return 'Negado. Você passou a segunda-feira inteira no terreno, com as famílias e a polícia.'; }),
      op('mediar', 'Pedir audiência de mediação com o dono', 'Talvez ele venda.', c => { feito(c); return 'O dono aceitou vender à prefeitura, em parcelas. Leva anos.'; })
    ] },
  { id: 'd_cumpriu', quem: ['defensor'], desde: 1990, titulo: 'O preso esquecido',
    texto: c => `Numa visita ao presídio, ${c.nome} te mostra as contas: a pena dele acabou há sete meses.`,
    opcoes: [
      op('pedir', 'Pedir a soltura na hora', 'Sete meses a mais.', c => { feito(c); alma(c, 6); return 'Solto em 48 horas. Saiu com um saco plástico e o seu cartão.'; }),
      op('indenizar', 'Pedir a soltura e a indenização ao Estado', 'Mais um processo na pilha.', c => { feito(c, 2); pilha(c, 2); imp(c, 4); return 'Solto, e a ação de indenização começou. Ele vai receber — daqui a uns oito anos.'; })
    ] },
  { id: 'd_confissao', quem: ['defensor'], titulo: 'A confissão reservada',
    texto: c => `Na conversa reservada, ${c.nome} te diz que fez, sim. Na audiência, vai negar.`,
    opcoes: [
      op('defender', 'Fazer a defesa técnica completa', 'Todo mundo tem direito a defesa; você não mente, cobra a prova.', c => { feito(c); alma(c, 1); return 'Você não disse uma mentira: apontou cada buraco da acusação. O juiz decidiu.'; }),
      op('conselho', 'Aconselhar a confissão em troca da atenuante', 'A pena cai.', c => { feito(c); if (c.r.chance(0.5)) return 'Ele confessou. A pena caiu um sexto.'; return 'Ele recusou e negou tudo. Você fez a defesa mesmo assim.'; })
    ] },
  { id: 'd_remedio', quem: ['defensor'], desde: 1990, titulo: 'O remédio de 30 mil',
    texto: c => `A filha de ${c.nome}, 4 anos, precisa de um remédio de R$ 30 mil por mês. O SUS negou.`,
    opcoes: [
      op('acao', 'Ação contra o Estado com pedido de liminar', 'O caminho de sempre.', c => { feito(c); if (c.r.chance(0.7)) { alma(c, 8); return 'Liminar concedida. A primeira caixa chegou em três semanas.'; } return 'Negada: o remédio não tem registro no país. Você recorreu.'; }),
      op('administrativo', 'Tentar antes pela via administrativa', 'Sem processo, se der.', c => { if (c.r.chance(0.3)) return 'A secretaria cedeu: o remédio veio pela farmácia de alto custo.'; pilha(c, 2); return 'Três meses de ofícios. Você entrou com a ação depois.'; })
    ] },
  { id: 'd_itinerante', quem: ['defensor'], titulo: 'A Defensoria itinerante',
    texto: () => 'A Defensoria vai passar uma semana atendendo nos distritos rurais. Faltam voluntários.',
    opcoes: [
      op('ir', 'Ir', 'Estrada de terra, escola como fórum.', c => { feito(c, 80); cabeca(c, 4); alma(c, 6); return 'Uma semana, 80 atendimentos: certidão, aposentadoria rural, divórcio de 20 anos esperando.'; }),
      op('ficar', 'Ficar no núcleo', 'A pilha daqui não espera.', c => { pilha(c, -20); return 'Você ficou e limpou parte da pilha.'; })
    ] },
  { id: 'd_estrutura', quem: ['defensor'], titulo: 'Dois mil processos',
    texto: () => 'Você é o único defensor da comarca: dois mil processos ativos, um estagiário.',
    opcoes: [
      op('presos', 'Priorizar os réus presos', 'Os outros esperam.', c => { pilha(c, -60); alma(c, 3); return 'Nenhum preso ficou sem defesa. As causas de família esperam meses.'; }),
      op('oficio', 'Oficiar a chefia pedindo outro defensor', 'O papel não muda nada — ou muda.', c => { rep(c, 1); if (c.r.chance(0.3)) { pilha(c, -300); return 'O concurso novo trouxe uma colega para a comarca. A pilha caiu pela metade.'; } return 'A chefia respondeu que não há orçamento.'; })
    ] },
  { id: 'd_internacao', quem: ['defensor'], desde: 1990, titulo: 'A unidade de internação',
    texto: () => 'Visita à unidade de internação de adolescentes: 90 meninos num lugar para 40.',
    opcoes: [
      op('hc', 'Habeas corpus coletivo pela lotação', 'Como no STF em 2020.', c => { feito(c); imp(c, 6); if (c.ano >= 2020 || c.r.chance(0.3)) { alma(c, 6); return 'Concedido: a unidade teve que respeitar o limite.'; } return 'Negado. Você levou o caso à corregedoria.'; }),
      op('individuais', 'Revisar caso a caso', 'Lento; seguro.', c => { feito(c, 20); return 'Vinte revisões. Doze meninos foram para meio aberto.'; })
    ] },
  { id: 'd_imigrante', quem: ['defensor'], desde: 2017, titulo: 'O documento',
    texto: c => `${c.nome}, venezuelano, chegou há três meses sem documento nenhum. Quer trabalhar.`,
    opcoes: [
      op('regularizar', 'Pedir a autorização de residência', 'A lei de migração de 2017 ajuda.', c => { feito(c); alma(c, 4); return 'Saiu a residência e a carteira de trabalho. Ele já trabalha numa padaria.'; }),
      op('refugio', 'Pedir refúgio', 'Mais proteção; mais demora.', c => { feito(c); return 'O pedido de refúgio deu um protocolo que vale como documento enquanto espera.'; })
    ] },
  { id: 'd_certidao', quem: ['defensor'], desde: 1990, titulo: 'Quem não existe no papel',
    texto: c => `${c.nome}, 52 anos, nunca teve certidão de nascimento. Não tem CPF, não tem SUS, não tem nada.`,
    opcoes: [
      op('registro', 'Pedir o registro tardio', 'A vida inteira para provar que existe.', c => { feito(c); alma(c, 8); return 'Seis meses de testemunhas e batistério. Ele chorou com a certidão na mão.'; })
    ] },
  { id: 'd_abordagem', quem: ['defensor'], titulo: 'A abordagem',
    texto: c => `${c.nome} apanhou numa abordagem policial. Tem vídeo de celular.`,
    opcoes: [
      op('representar', 'Representar à corregedoria e ao MP', 'O vídeo fala.', c => { feito(c); imp(c, 5); return 'Os policiais foram afastados. O processo disciplinar ainda corre.'; }),
      op('indenizacao', 'Ação de indenização contra o Estado', 'Dinheiro, para ele.', c => { feito(c); pilha(c, 1); return 'A ação começou. Ele ganha em uns quatro anos.'; })
    ] },
  { id: 'd_superendividado', ela: true, quem: ['defensor'], desde: 2021, titulo: 'A aposentada e os cinco bancos',
    texto: c => `${c.nome}, aposentada, deve a cinco bancos: os empréstimos comem 90% da aposentadoria.`,
    opcoes: [
      op('repactuar', 'Pedir a repactuação (lei do superendividamento)', 'Todos os credores numa mesa.', c => { feito(c); alma(c, 5); return 'Plano de cinco anos, com o mínimo para viver garantido. Ela voltou a comprar carne.'; })
    ] },
  { id: 'd_mulher', ela: true, quem: ['defensor'], desde: 2006, titulo: 'O núcleo da mulher',
    texto: c => `${c.nome} quer sair de casa com os filhos e não tem para onde ir. O marido controla o dinheiro.`,
    opcoes: [
      op('protetiva', 'Medida protetiva com afastamento dele, e alimentos', 'Ela fica na casa.', c => { feito(c); alma(c, 5); return 'Ele saiu da casa. Os alimentos começaram a cair no mês seguinte.'; }),
      op('abrigo', 'Encaminhar para a casa-abrigo', 'Segurança primeiro.', c => { feito(c); return 'Uma semana depois, ela estava num lugar que nem você sabe onde é. É assim que tem que ser.'; })
    ] },
  { id: 'd_pandemia', quem: ['defensor'], desde: 2020, ate: 2021, titulo: 'Os presos do grupo de risco',
    texto: () => 'Pandemia: o presídio tem 60 presos idosos ou doentes crônicos, numa ala com três vezes a lotação.',
    opcoes: [
      op('coletivo', 'Habeas corpus coletivo pela prisão domiciliar', 'A recomendação do CNJ ajuda.', c => { feito(c); imp(c, 6); if (c.r.chance(0.5)) { alma(c, 6); return 'Quarenta foram para casa. Nenhum morreu de covid.'; } return 'Negado. Três presos morreram na ala naquele inverno.'; })
    ] },
  { id: 'd_odiado', quem: ['defensor'], titulo: 'O réu que a cidade odeia',
    texto: c => `${c.nome} é acusado de um crime que revoltou a cidade. Ninguém quer defendê-lo; o processo caiu com você.`,
    opcoes: [
      op('defender', 'Defender com tudo', 'Ele tem direito; você tem dever.', c => { feito(c); imp(c, 10); cabeca(c, 6); return 'Picharam o muro da Defensoria. Você fez a melhor defesa da sua vida.'; }),
      op('minimo', 'Fazer o necessário, sem aparecer', 'Defesa protocolar.', c => { feito(c); alma(c, -4); return 'Defesa no prazo, sem uma linha a mais. Você sabe que podia ter feito mais.'; })
    ] },
  { id: 'd_escritorio', quem: ['defensor'], desde: 2006, titulo: 'O escritório grande',
    texto: () => 'Um escritório da capital te ofereceu o triplo do salário para fazer defesa criminal empresarial.',
    opcoes: [
      op('ficar', 'Ficar na Defensoria', 'Você sabe por que entrou.', c => { alma(c, 6); return 'Você agradeceu e ficou. No dia seguinte, a fila estava lá, como sempre.'; }),
      op('pensar', 'Pensar com calma', 'A porta fica aberta um tempo.', () => 'Você guardou o cartão do sócio na gaveta. Às vezes olha.')
    ] }
];

const TODOS: Caso54[] = [
  { id: 's_cansaco', quem: ['juiz', 'promotor', 'defensor'], quando: c => c.x.pilha > 1500, titulo: 'O corpo cobra',
    texto: () => 'Faz meses que você leva processo para casa. A dor de cabeça virou rotina.',
    opcoes: [
      op('ferias', 'Tirar as férias atrasadas, inteiras', 'A pilha cresce; você volta.', c => { pilha(c, 120); abalar(c.v, 'as férias', 10, -15); return 'Trinta dias sem abrir um processo. Você voltou e a pilha estava lá — e você também.'; }),
      op('seguir', 'Seguir', 'Depois você descansa.', c => { cabeca(c, 10); return 'Você seguiu. A dor de cabeça também.'; })
    ] },
  { id: 's_cursinho', quem: ['juiz', 'promotor', 'defensor'], desde: 1995, titulo: 'O convite do cursinho',
    texto: () => 'Um cursinho preparatório te convidou para dar aula aos sábados (o magistério é a única outra coisa que a lei permite).',
    opcoes: [
      op('aceitar', 'Aceitar', 'Um dinheiro a mais; o sábado vai.', c => { cabeca(c, 4); imp(c, 4); VERBOS_MESA42.din(c.v, VERBOS_MESA42.escala(c.v, 2400 * 12)); return 'Sábado de manhã, cem alunos. Alguns passaram e vieram te procurar anos depois.'; }),
      op('recusar', 'Recusar', 'O sábado é seu.', c => { alma(c, 2); return 'Você recusou. O sábado ficou para a feira e o futebol.'; })
    ] },
  { id: 's_assedio', quem: ['juiz', 'promotor', 'defensor'], titulo: 'O servidor do cartório',
    texto: c => `Uma estagiária te contou, chorando, que ${c.nome}, servidor antigo, a assedia há meses.`,
    opcoes: [
      op('procedimento', 'Abrir o procedimento e afastar ele já', 'O cartório vai parar uns dias.', c => { pilha(c, 30); alma(c, 6); rep(c, 2); return 'Afastado no mesmo dia. Mais três estagiárias apareceram para depor.'; }),
      op('conversar', 'Conversar com ele primeiro', 'Ouvir os dois lados.', c => { alma(c, -4); if (c.r.chance(0.5)) { rep(c, -4); return 'Ele negou e contou para o cartório quem tinha falado. A estagiária pediu para sair.'; } return 'Ele negou. Você abriu o procedimento do mesmo jeito, uma semana depois.'; })
    ] },
  { id: 's_greve', quem: ['juiz', 'promotor', 'defensor'], titulo: 'A greve dos servidores',
    texto: () => 'Os servidores da Justiça entraram em greve por reajuste. O cartório funciona com dois.',
    opcoes: [
      op('urgencias', 'Despachar só as urgências, você mesmo', 'Juiz fazendo trabalho de cartório.', c => { cabeca(c, 5); pilha(c, 80); return 'Você mesmo juntou petições e carimbou. A greve durou 40 dias.'; }),
      op('esperar', 'Esperar a greve passar', 'A pilha cresce.', c => { pilha(c, 200); return 'A greve acabou. A pilha, não.'; })
    ] },
  { id: 's_post_antigo', quem: ['juiz', 'promotor', 'defensor'], desde: 2014, titulo: 'O post antigo',
    texto: () => 'Um post seu de dez anos atrás, sobre futebol e política, voltou a circular com um processo seu de agora.',
    opcoes: [
      op('apagar', 'Apagar e não comentar', 'O silêncio às vezes basta.', c => { imp(c, 3); return 'Apagou. Já tinham feito print. Em uma semana, ninguém lembrava.'; }),
      op('nota', 'Publicar uma nota', 'Explicar; prolongar.', c => { imp(c, 6); rep(c, -1); return 'A nota rendeu mais que o post. A corregedoria pediu informações.'; })
    ] },
  { id: 's_mestrado', quem: ['juiz', 'promotor', 'defensor'], titulo: 'O mestrado',
    texto: () => 'A universidade federal abriu o mestrado em direito, com aulas às sextas.',
    opcoes: [
      op('fazer', 'Fazer', 'Dois anos de sextas; pontos na promoção por merecimento.', c => { rep(c, 6); cabeca(c, 6); return 'A dissertação foi sobre o que você vê todo dia na mesa. A banca elogiou.'; }),
      op('nao', 'Não agora', 'A pilha não deixa.', () => 'Você ficou com a pilha. O mestrado espera.')
    ] }
];

export const CASOS54: Caso54[] = [...JUIZ, ...PROMOTOR, ...DEFENSOR, ...TODOS];
const caso54 = (id: string) => CASOS54.find(c => c.id === id);

const ctxDe = (v: Vida, x: Jus54, id: string): Ctx54 => {
  const ano = anoDe(v.t);
  const ela = caso54(id)?.ela;
  return { v, x, ano, nome: nome42(v, `jus54_${id}_${ano}`, 35, ela ? 'feminino' : 'masculino'), nome2: nome42(v, `jus54_${id}_${ano}_b`, 35, ela ? 'masculino' : 'feminino'), r: rngDe(v.id, 'jus54', id, ano) };
};
const cabeNaEpoca = (c: Caso54, ano: number) => (c.desde === undefined || ano >= c.desde) && (c.ate === undefined || ano <= c.ate);
export function casoVisivel54(v: Vida, id: string): { caso: Caso54; titulo: string; texto: string } | undefined {
  const x = v.jus54; const c = caso54(id);
  if (!x || !c) return undefined;
  return { caso: c, titulo: c.titulo, texto: c.texto(ctxDe(v, x, id)) };
}

/** Sorteia os casos do ano (os que voltam primeiro; nada antes de oito anos). */
export function montarAnoJus54(v: Vida, x: Jus54): void {
  const ano = anoDe(v.t);
  if (x.ano === ano) return;
  // O caso não decidido no ano, a pilha engole.
  if (x.casos.length) { x.pilha += 60 * x.casos.length; x.rep = clamp(x.rep - 2 * x.casos.length); }
  x.ano = ano;
  x.casos = [];
  const r = rngDe(v.id, 'jus54_ano', ano);
  const voltam = (x.seguir ?? []).filter(s => s.ano <= ano).map(s => s.id);
  x.seguir = (x.seguir ?? []).filter(s => s.ano > ano);
  for (const id of voltam) if (x.casos.length < 2) x.casos.push(id);
  const n = 2 + (r.chance(0.4) ? 1 : 0);
  const ctx = (c: Caso54) => ctxDe(v, x, c.id);
  const fora = foraDoBrasil54(v), familia = perfilPenal(paisDaVida(v)).familia;
  const elegiveis = CASOS54.filter(c => c.quem.includes(x.carreira) && !!c.fora === fora && (!c.familia || c.familia === familia) && (c.peso ?? 1) > 0 && cabeNaEpoca(c, ano)
    // VIDA 56: fora do Brasil há menos casos por carreira; o mesmo caso só volta depois de cinco anos (no Brasil, oito).
    && (x.vistos[c.id] === undefined || ano - x.vistos[c.id] >= (fora ? 5 : 8)) && !x.casos.includes(c.id) && (!c.quando || c.quando(ctx(c))));
  // O júri: no máximo um por ano.
  let juriNoAno = x.casos.some(id => caso54(id)?.juri);
  while (x.casos.length < n && elegiveis.length) {
    const c = r.weighted(elegiveis, y => (y.juri && juriNoAno ? 0 : (y.peso ?? 1) * (y.quem.length === 1 ? 1.4 : 1)));
    if (!c) break;
    elegiveis.splice(elegiveis.indexOf(c), 1);
    if (c.juri) juriNoAno = true;
    x.casos.push(c.id);
  }
}

/* ------------------------------------------------------------------ as ações */

export const MERECIMENTO_MIN54 = 65;
export function dispJustica54(v: Vida, op: OpJustica54): Veredito {
  // VIDA 56: quem toma posse no meio do ano assume o gabinete na hora (a pilha de quem saiu e os casos do ano).
  if (op.acao === 'assumir') {
    if (!carreiraJus54(v)) return bloqueio('incompativel', 'Você não está na magistratura, no Ministério Público nem na Defensoria (ou ainda está no curso de formação).');
    return v.jus54?.carreira === carreiraJus54(v) && v.jus54?.ano === anoDe(v.t) ? bloqueio('incompativel', 'O gabinete já é seu: a mesa deste ano está aberta.') : PERMITIDO;
  }
  const x = jus54De(v);
  if (!x) return bloqueio('incompativel', 'Você não está na magistratura, no Ministério Público nem na Defensoria (ou ainda está no curso de formação).');
  if (op.acao === 'caso') {
    if (!op.id || !x.casos.includes(op.id)) return bloqueio('incompativel', 'Este caso não está na sua mesa.');
    const c = caso54(op.id);
    if (!c?.opcoes.some(o => o.id === op.escolha)) return bloqueio('impossivel', 'Essa saída não existe.');
    return PERMITIDO;
  }
  if (op.acao === 'mutirao') return x.mutirao === anoDe(v.t) ? bloqueio('incompativel', 'Já houve mutirão este ano.') : PERMITIDO;
  if (op.acao === 'merecimento') {
    if (x.merecimento !== undefined && anoDe(v.t) - x.merecimento < 2) return bloqueio('incompativel', 'A sua inscrição está valendo.');
    if (degrauAtual54(v, x) >= degraus54(x.carreira, v).length - 1) return bloqueio('incompativel', 'Você já está no último degrau da carreira.');
    return PERMITIDO;
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

const PORTE_PILHA56: Record<string, number> = { metropole: 1.5, capital: 1.3, grande: 1.3, media: 1.1, metropolitana: 1.1, pequena: 0.8, rural: 0.8, interior: 0.9 };
/** A pilha que o antecessor deixou: maior nas cidades maiores (estável pela vida e pelo ano). */
export function pilhaHerdada56(v: Vida): number {
  const m = municipio(v.moradia.municipioId);
  const porte = PORTE_PILHA56[m.perfil as string] ?? (m.capital ? 1.3 : 1);
  return Math.round((500 + rngDe(v.id, 'jus56_herdada', anoDe(v.t)).next() * 600) * porte / 10) * 10;
}
export function fazerJustica54(v: Vida, op: OpJustica54): string {
  if (op.acao === 'assumir') {
    const nova = !(v.jus54 && v.jus54.carreira === carreiraJus54(v));
    const y = jus54De(v)!;
    if (nova) y.pilha = pilhaHerdada56(v);
    y.comarca = municipio(v.moradia.municipioId).nome;
    montarAnoJus54(v, y);
    const t = `Você assumiu o gabinete em ${y.comarca}: ${y.pilha.toLocaleString('pt-BR')} processos esperando e ${y.casos.length} ${y.casos.length === 1 ? 'caso' : 'casos'} para decidir ainda este ano.`;
    y.livro.unshift({ ano: anoDe(v.t), texto: t });
    escrever(v, { texto: t, relevancia: 'cotidiano', tema: 'trabalho' });
    return t;
  }
  const x = jus54De(v)!;
  const ano = anoDe(v.t);
  if (op.acao === 'caso') {
    const c = caso54(op.id!)!;
    const o = c.opcoes.find(y => y.id === op.escolha)!;
    const ctx = ctxDe(v, x, c.id);
    const texto = o.fazer(ctx);
    x.casos = x.casos.filter(id => id !== c.id);
    x.vistos[c.id] = ano;
    x.livro.unshift({ ano, texto: `${c.titulo}: ${texto}` });
    if (x.livro.length > 30) x.livro.length = 30;
    const e = v.trabalho.atual; if (e) e.desempenho = clamp(e.desempenho + 1);
    escrever(v, { texto: `${c.titulo}. ${texto}`, relevancia: c.juri ? 'biografia' : 'cotidiano', tema: 'trabalho', escolha: true });
    return texto;
  }
  if (op.acao === 'mutirao') {
    x.mutirao = ano;
    const tirou = Math.round(x.pilha * 0.3);
    x.pilha -= tirou; x.feitos += tirou;
    abalar(v, 'o mutirão', -4, 10);
    const t = `Um mês de mutirão no gabinete, noites e fins de semana: ${tirou} processos a menos na pilha.`;
    x.livro.unshift({ ano, texto: t });
    escrever(v, { texto: t, relevancia: 'cotidiano', tema: 'trabalho' });
    return t;
  }
  // a inscrição na promoção por merecimento
  x.merecimento = ano;
  const t = x.rep >= MERECIMENTO_MIN54
    ? (foraDoBrasil54(v) ? 'Candidatura feita à promoção. Os seus números e o seu nome entre os colegas contam a favor.' : 'Inscrição feita na promoção por merecimento. Os seus números e o seu nome na corregedoria contam a favor.')
    : (foraDoBrasil54(v) ? 'Candidatura feita à promoção, mas o seu nome ainda não ajuda: a pilha e as reclamações pesam.' : 'Inscrição feita na promoção por merecimento — mas o seu nome na corregedoria ainda não ajuda: a pilha e as reclamações pesam.');
  x.livro.unshift({ ano, texto: t });
  return t;
}

/* ------------------------------------------------------------------ o ano */

/** O degrau seguinte por merecimento, e os anos no posto antes dele (a 56 acrescenta os cargos de fora do Brasil). */
export const PROX54: Record<string, string> = { juiz_direito: 'desembargador', promotor: 'procurador_justica', defensor: 'defensor_segunda', defensor_segunda: 'defensor_especial' };
export const ANOS_PRONTO54: Record<string, number> = {};

function anoDaJustica54(v: Vida): void {
  const x = jus54De(v);
  if (!x) return;
  const e = v.trabalho.atual!;
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'jus54_pilha', ano);
  // A pilha: o que entra e o que sai.
  const entra = Math.round((x.carreira === 'defensor' ? 1100 : 900) * (1 + 0.25 * x.entrancia) * (0.85 + r.next() * 0.3));
  const sai = Math.round(entra * (0.78 + e.desempenho / 400));
  x.pilha = Math.max(0, x.pilha + entra - sai);
  x.feitos += sai;
  if (x.pilha > 2000) { x.rep = clamp(x.rep - 3); abalar(v, 'a pilha', -3, 6); }
  else if (x.pilha < 600) x.rep = clamp(x.rep + 2);
  // A entrância (juiz de direito e promotor): por antiguidade a cada cinco anos; por merecimento, antes.
  const id = e.ocupacaoId;
  const anosNaEntrancia = (v.t - x.tEntrancia) / 12;
  const inscrito = x.merecimento !== undefined && ano - x.merecimento <= 2;
  const porMerito = inscrito && x.rep >= MERECIMENTO_MIN54 && anosNaEntrancia >= 2 && r.chance(0.3 + (x.rep - MERECIMENTO_MIN54) / 100);
  if ((id === 'juiz_direito' || id === 'promotor') && x.entrancia < 2 && (anosNaEntrancia >= 5 || porMerito)) {
    x.entrancia = (x.entrancia + 1) as 1 | 2;
    x.tEntrancia = v.t;
    if (porMerito) x.merecimento = undefined;
    const t = `${flex(ge(v), 'Promovido', 'Promovida')} à ${NOME_ENTRANCIA54[x.entrancia]}, por ${porMerito ? 'merecimento' : 'antiguidade'}: uma comarca maior, uma pilha maior.`;
    x.livro.unshift({ ano, texto: t });
    escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    return;
  }
  // Ao tribunal (ou à classe seguinte da Defensoria) por merecimento, antes do tempo da antiguidade.
  const oc = ocupacao(id);
  const prox = PROX54[id];
  const pronto = id === 'juiz_direito' || id === 'promotor' ? x.entrancia === 2 && anosNaEntrancia >= 3 && idade(v) >= 45 : (v.t - (e.tPosto ?? e.tInicio)) / 12 >= (ANOS_PRONTO54[id] ?? 2) && idade(v) >= ocupacao(prox ?? id).idadeMin;
  if (prox && pronto && inscrito && x.rep >= MERECIMENTO_MIN54 + 10 && r.chance(0.35)) {
    x.merecimento = undefined;
    subirDeCargo(v, e, oc, ocupacao(prox));
    x.livro.unshift({ ano, texto: `Promoção por merecimento: ${ocupacao(prox).nome[ge(v) === 'feminino' ? 1 : 0]}.` });
  }
}

/** O nome da carreira na tela ("juíza de direito, entrância intermediária, em Campinas"). */
export function onde54(v: Vida, x: Jus54): string {
  const id = v.trabalho.atual?.ocupacaoId ?? '';
  const oc = ocupacao(id);
  const nome = oc.nome[ge(v) === 'feminino' ? 1 : 0];
  const ent = id === 'juiz_direito' || id === 'promotor' ? `, ${NOME_ENTRANCIA54[x.entrancia]}` : '';
  return `${nome.charAt(0).toUpperCase()}${nome.slice(1)}${ent}, ${foraDoBrasil54(v) ? 'em' : 'na comarca de'} ${x.comarca}`;
}

registrarExtra38(['justica54'], dispJustica54 as never, fazerJustica54 as never);
registrarGanchoDoAno39(v => { anoDaJustica54(v); const x = jus54De(v); if (x) montarAnoJus54(v, x); });
