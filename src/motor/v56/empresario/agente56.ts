/**
 * VIDA 56 · O AGENTE DE JOGADORES, aprofundado. O módulo da 54 (`v54/empresario/empresario54`) segue sendo a base: a
 * carteira, as negociações, a licença de cada época. Este módulo acrescenta o que faltava no padrão do manual:
 *
 *   a agência      uma ESCADA: a sala com um telefone, o escritório, a agência com andar próprio, a agência
 *                  internacional. A sede decide quantos atletas dá para cuidar (6, 10, 15, 22) e custa todo ano;
 *   a equipe       o olheiro, o advogado, a assessoria de imprensa, o parceiro no exterior. Cada um muda uma conta do
 *                  jogo (dita na tela antes) e custa um salário por ano;
 *   o plano        uma ação por atleta por ano: a vitrine, a renovação antecipada, o material esportivo, o preparador
 *                  particular, a escola e o idioma do garoto. O plano escolhido aparece no cartão durante o ano;
 *   a conta        o que entrou (comissões de salário, vendas, outros) e o que saiu (a sede, a equipe, os gastos dos
 *                  casos), ano a ano;
 *   o diagnóstico  o que a carteira pede agora: o contrato que acaba, o atleta que quase vai embora, a renda que depende
 *                  de um nome só, a carteira que envelheceu;
 *   as histórias   casos que voltam anos depois com o mesmo atleta (o garoto levado para fora, o joelho, o fundo, o
 *                  presidente, o menino da várzea) e casos novos com data (o passaporte comunitário, o menor de 18, o
 *                  mecanismo de solidariedade, a janela, o direito de imagem, o clube que virou empresa);
 *   o feminino     no Brasil, a partir de 1983 (a proibição é de 1941, cai em 1979 e a regulamentação é de 1983), a
 *                  agência pode cuidar de atletas do futebol feminino, que paga uma fração do masculino.
 *
 * Os valores e as chances são regra de jogo. Fontes em `docs/VIDA56-FONTES.md`.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { daVidaParaClube } from '../../mundo/moeda';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { AO_MONTAR_ELENCO43 } from '../../v43/tecnico/tecnico43';
import {
  AJUDA54, CASOS_EXTRA54, DEPOIS_DO_ANO54, ativos54, empresario54De, idadeAtleta54, licenciado54, limiteDaCarteira54, marcarAtleta56, novoAtleta, parte56, passe54,
  salarioDeMercado54, seguir56, temNaEquipe54, valor54, type Atleta54, type CasoEmp54, type CtxEmp54, type Emp54
} from '../../v54/empresario/empresario54';
import type { OpAgente56 } from '../ops56';

const { conf, rep, din, forca, base, clubeDe } = AJUDA54;
const ano = (v: Vida) => anoDe(v.t);
const nota = (x: Emp54, a: number, texto: string) => { x.livro.unshift({ ano: a, texto }); if (x.livro.length > 40) x.livro.length = 40; return texto; };

/* ------------------------------------------------------------------ a sede e a equipe */

export const SEDES56: { nome: string; sobre: string; rep: number; abrir: number; anual: number; desde?: number; pede?: string }[] = [
  { nome: 'uma sala e um telefone', sobre: 'Cuida de até 6 atletas.', rep: 0, abrir: 0, anual: 6000 },
  { nome: 'um escritório', sobre: 'Cuida de até 10 atletas: uma secretária atende o telefone enquanto você viaja.', rep: 40, abrir: 30000, anual: 30000 },
  { nome: 'uma agência com andar próprio', sobre: 'Cuida de até 15 atletas, e os clubes passam a vir até você.', rep: 60, abrir: 90000, anual: 90000, pede: 'duas pessoas na equipe' },
  { nome: 'uma agência internacional', sobre: 'Cuida de até 22 atletas, com escritório fora do país.', rep: 78, abrir: 300000, anual: 260000, desde: 1996, pede: 'um parceiro no exterior' }
];
export interface Membro56 { id: string; nome: string; sobre: string; anual: number; desde?: number; sede: number }
export const EQUIPE56: Membro56[] = [
  { id: 'olheiro', nome: 'Um olheiro', sobre: 'Os garotos que você capta chegam melhores (força e potencial maiores).', anual: 36000, sede: 0 },
  { id: 'advogado', nome: 'Um advogado', sobre: 'Pedir mais dá certo 12 pontos mais vezes; sem a licença, você perde um quinto da venda em vez de metade.', anual: 60000, sede: 1 },
  { id: 'assessoria', nome: 'Uma assessoria de imprensa', sobre: 'O nome da agência sobe dois pontos por ano, e a confiança dos atletas não esfria por falta de visita.', anual: 42000, desde: 1985, sede: 1 },
  { id: 'parceiro', nome: 'Um parceiro no exterior', sobre: 'Quem joga bem recebe proposta de fora quase duas vezes mais.', anual: 80000, desde: 1996, sede: 1 }
];
const membro = (id?: string) => EQUIPE56.find(m => m.id === id);
/** A sede e a equipe (a agência antiga, de antes da 56, ganha a sede que o tamanho da carteira pede). */
export function estrutura56(x: Emp54): NonNullable<Emp54['estrutura']> {
  if (!x.estrutura) { const n = ativos54(x).length; x.estrutura = { sede: n <= 6 ? 0 : n <= 10 ? 1 : 2, equipe: {} }; }
  return x.estrutura;
}
/** O que a sede e a equipe custam por ano. */
export function custoAnual56(v: Vida, x: Emp54): number {
  const e = x.estrutura;
  if (!e) return 0;
  return base(v, SEDES56[e.sede].anual + EQUIPE56.filter(m => e.equipe[m.id] !== undefined).reduce((s, m) => s + m.anual, 0));
}
/** O que falta para subir a sede (vazio: pode). */
export function faltaParaSede56(v: Vida, x: Emp54): string[] {
  const e = estrutura56(x);
  const s = SEDES56[e.sede + 1];
  if (!s) return ['não há sede maior'];
  const falta: string[] = [];
  if (s.desde !== undefined && ano(v) < s.desde) falta.push(`chegar ${s.desde} (antes, o mercado de fora é fechado)`);
  if (x.rep < s.rep) falta.push('um nome maior no mercado');
  if (e.sede + 1 === 2 && Object.keys(e.equipe).length < 2) falta.push('duas pessoas na equipe');
  if (e.sede + 1 === 3 && e.equipe.parceiro === undefined) falta.push('um parceiro no exterior');
  if (ativos54(x).length < limiteDaCarteira54(x) - 2) falta.push('a carteira de agora quase cheia');
  return falta;
}

/* ------------------------------------------------------------------ o plano de carreira */

export interface Plano56 { id: string; nome: string; sobre: string; custo: number; desde?: number; falta?: (v: Vida, x: Emp54, a: Atleta54) => string | undefined; fazer: (v: Vida, x: Emp54, a: Atleta54) => string }
export const PLANOS56: Plano56[] = [
  { id: 'vitrine', nome: 'Pôr na vitrine', sobre: 'Vídeos, jogos com olheiro na arquibancada, telefonemas: no ano que vem, a proposta de compra é quase certa.', custo: 8000,
    falta: (v, _x, a) => (!a.clube ? 'precisa de um clube para ser visto jogando' : a.ate <= ano(v) ? 'o contrato acaba este ano: a conversa é a renovação' : undefined),
    fazer: (v, _x, a) => { marcarAtleta56(a, 'vitrine', ano(v)); a.confianca = clamp(a.confianca + 3); return `${a.nome} entrou na vitrine: os clubes de cima receberam os vídeos e mandaram gente ver.`; } },
  { id: 'preparo', nome: 'Pagar um preparador particular', sobre: 'Sobe a força em 1 a 3 pontos neste ano (até o potencial).', custo: 14000,
    fazer: (v, x, a) => { const g = 1 + rngDe(v.id, 'ag56_preparo', a.id, ano(v)).int(0, 2); a.forca = Math.min(a.pot, a.forca + g); a.confianca = clamp(a.confianca + 4); void x; return `Um ano de trabalho à parte, antes do treino do clube: ${a.nome} ganhou ${g} ${g === 1 ? 'ponto' : 'pontos'} de força.`; } },
  { id: 'material', nome: 'Fechar um contrato de material esportivo', sobre: 'A marca paga ao atleta; a sua parte entra todo ano enquanto ele estiver na agência. Pede um nome conhecido.', custo: 2000, desde: 1980,
    falta: (_v, _x, a) => (a.patrocinio ? 'já tem contrato de material' : a.forca < 66 ? 'ainda não é conhecido o bastante (força 66)' : undefined),
    fazer: (v, _x, a) => { a.patrocinio = Math.round(salarioDeMercado54(v, a) * 0.9 / 10) * 10; a.confianca = clamp(a.confianca + 6); return `${a.nome} assinou com uma marca de material esportivo. A sua parte: ${fmt(a.patrocinio)} por ano.`; } },
  { id: 'escola', nome: 'Pagar a escola e o curso de idioma', sobre: 'Para quem tem até 20 anos: a família confia mais, e o potencial sobe um ponto.', custo: 6000,
    falta: (v, _x, a) => (idadeAtleta54(v, a) > 20 ? 'isto é para quem tem até 20 anos' : undefined),
    fazer: (_v, _x, a) => { a.confianca = clamp(a.confianca + 12); a.pot = Math.min(99, a.pot + 1); return `${a.nome} voltou a estudar de manhã e faz inglês duas vezes por semana. A mãe ligou para agradecer.`; } },
  { id: 'poupanca', nome: 'Organizar o dinheiro do atleta', sobre: 'Um contador, um plano, um teto de gastos: a confiança sobe nove pontos.', custo: 4000, desde: 1990,
    falta: (_v, _x, a) => (!a.clube ? 'está sem salário' : undefined),
    fazer: (_v, _x, a) => { a.confianca = clamp(a.confianca + 9); return `${a.nome} agora tem contador, previdência e um apartamento no próprio nome, e não no do cunhado.`; } }
];
const plano = (id?: string) => PLANOS56.find(p => p.id === id);
export const NOME_ESTADO56: Record<NonNullable<Atleta54['estado']>['tipo'], string> = { lesao: 'machucado', suspenso: 'suspenso', emprestado: 'emprestado', selecao: 'na seleção', encostado: 'sem jogar', vitrine: 'na vitrine' };

/* ------------------------------------------------------------------ o futebol feminino */

/** Desde quando a agência pode cuidar de atletas do futebol feminino. */
export const femininoDesde56 = (pais: string): number => (pais === 'BR' ? 1983 : 1971);

/* ------------------------------------------------------------------ o diagnóstico e a conta */

export interface Alerta56 { grave: boolean; texto: string }
/** O que a carteira pede agora. */
export function diagnostico56(v: Vida, x: Emp54): Alerta56[] {
  const an = ano(v);
  const atl = ativos54(x);
  const l: Alerta56[] = [];
  if (!atl.length) return [{ grave: true, texto: 'A agência está sem atletas: é hora de rodar a base e a várzea.' }];
  if (!licenciado54(v, x)) l.push({ grave: true, texto: `Sem a licença de agora, a sua parte nas vendas e nos salários cai ${temNaEquipe54(x, 'advogado') ? 'um quinto' : 'pela metade'}.` });
  const indo = atl.filter(a => a.confianca < 35);
  if (indo.length) l.push({ grave: true, texto: `${indo.map(a => a.nome).join(', ')}: quase indo embora. Uma visita ou um plano segura.` });
  const sem = atl.filter(a => !a.clube);
  if (sem.length) l.push({ grave: true, texto: `${sem.map(a => a.nome).join(', ')}: sem clube (sem salário, não há comissão).` });
  const acabando = atl.filter(a => a.clube && a.ate <= an + 1 && !x.negs.some(n => n.atleta === a.id));
  if (acabando.length) l.push({ grave: false, texto: `${acabando.map(a => a.nome).join(', ')}: contrato acabando em ${Math.min(...acabando.map(a => a.ate))}${passe54(v) ? ' (antes da Lei Pelé, o passe segue com o clube)' : ''}.` });
  const renda = atl.map(a => ({ a, r: a.clube ? a.salario * 12 * a.comissao : 0 })).sort((p, q) => q.r - p.r);
  const total = renda.reduce((s, y) => s + y.r, 0);
  if (total > 0 && atl.length >= 3 && renda[0].r / total >= 0.6) l.push({ grave: false, texto: `${Math.round(renda[0].r / total * 100)}% do que a agência ganha vem de ${renda[0].a.nome}. Se sair, a conta não fecha.` });
  const media = atl.reduce((s, a) => s + idadeAtleta54(v, a), 0) / atl.length;
  if (media >= 29) l.push({ grave: false, texto: `A carteira envelheceu (média de ${Math.round(media)} anos): faltam garotos chegando.` });
  const custo = custoAnual56(v, x);
  if (custo > 0 && total > 0 && custo > total) l.push({ grave: true, texto: `A sede e a equipe custam ${fmt(custo)} por ano; as comissões de salário rendem ${fmt(Math.round(total))}. Sem uma venda, o ano fecha no vermelho.` });
  const cabe = limiteDaCarteira54(x) - atl.length;
  if (cabe <= 0) l.push({ grave: false, texto: `A carteira está cheia (${atl.length}). Uma sede maior cuida de mais gente.` });
  if (!l.length) l.push({ grave: false, texto: 'A carteira está em ordem: contratos em dia e atletas confiando.' });
  return l;
}
export const contaDoAno56 = (x: Emp54, a: number) => x.conta56?.find(c => c.ano === a) ?? { ano: a, salarios: 0, vendas: 0, outros: 0, custos: 0 };

/* ------------------------------------------------------------------ os casos novos */

const op = (id: string, nome: string, sobre: string, fazer: (c: CtxEmp54) => string) => ({ id, nome, sobre, fazer });
const idadeDe = (c: CtxEmp54) => idadeAtleta54(c.v, c.a);
const brasil = (c: CtxEmp54) => paisDaVida(c.v) === 'BR';
const ela = (c: CtxEmp54) => c.a.genero === 'feminino';
const dele = (c: CtxEmp54) => (ela(c) ? 'dela' : 'dele');
const Ele = (c: CtxEmp54) => (ela(c) ? 'Ela' : 'Ele');

export const CASOS_EMP56: CasoEmp54[] = [
  /* --- as histórias que voltam --- */
  { id: 'e56_promessa_volta', soSeguir: true, titulo: 'O garoto, dois anos depois',
    texto: c => `Faz dois anos que ${c.a.nome} foi para a base de um clube europeu. O clube avisa que não vai oferecer contrato profissional: "bom jogador, não o bastante para nós". ${Ele(c)} tem ${idadeDe(c)} anos e não quer voltar "como quem fracassou".`,
    opcoes: [
      op('voltar', 'Trazer de volta e recomeçar num clube daqui', 'Ele volta menor do que saiu. E volta a jogar.', c => { c.a.nivel = 2; c.a.pais = undefined; c.a.clube = clubeDe(c.v, 2, c.r.next()); c.a.salario = salarioDeMercado54(c.v, c.a); c.a.ate = c.ano + 2; conf(c, c.r.chance(0.6) ? 8 : -6); forca(c, 2); return `${c.a.nome} voltou para ${c.a.clube}. Nos primeiros meses, não olhava ninguém no olho. Depois, voltou a rir no treino.`; }),
      op('segunda', 'Achar um clube menor na Europa', 'Fica por lá, numa segunda divisão. Longe e sozinho.', c => { c.a.nivel = 5; c.a.salario = Math.round(salarioDeMercado54(c.v, { forca: c.a.forca, nivel: 3 }) / 10) * 10; c.a.ate = c.ano + 2; if (c.r.chance(0.45)) { forca(c, 6); conf(c, 6); return 'Um clube de segunda divisão ficou com ele. Jogou quarenta partidas no primeiro ano.'; } forca(c, -3); conf(c, -8); return 'Um clube de segunda divisão ficou com ele. Ele mora num quarto em cima de um bar e liga para a mãe todo dia.'; })
    ] },
  { id: 'e56_recaida', soSeguir: true, titulo: 'O joelho, de novo',
    texto: c => `${c.a.nome} sentiu o mesmo joelho num treino. O médico do clube fala em "sobrecarga". Um especialista de fora, que você consultou, fala em refazer a cirurgia.`,
    opcoes: [
      op('operar', 'Bancar a segunda cirurgia, com o especialista', 'Mais oito meses parado. O joelho fica bom.', c => { din(c, -base(c.v, 30000)); marcarAtleta56(c.a, 'lesao', c.ano); conf(c, 14); forca(c, -2); return 'A segunda cirurgia corrigiu a primeira. Ele voltou sem dor, e disse numa entrevista quem pagou.'; }),
      op('clube', 'Seguir o médico do clube', 'Ele volta a jogar em três semanas.', c => { if (c.r.chance(0.5)) { forca(c, -10); marcarAtleta56(c.a, 'lesao', c.ano + 1); conf(c, -10); return 'O joelho cedeu num jogo, sozinho, sem ninguém por perto. O ano acabou ali.'; } return 'Era sobrecarga. Ele jogou o resto do ano com uma joelheira.'; })
    ] },
  { id: 'e56_fundo_cobra', soSeguir: true, titulo: 'O fundo quer o dinheiro de volta',
    texto: c => `O fundo que comprou 40% dos direitos de ${c.a.nome} quer vendê-lo já, para qualquer clube que pague. ${Ele(c)} quer ficar onde está.`,
    opcoes: [
      op('comprar', 'Comprar a parte do fundo de volta', 'Caro. A carreira volta a ser dele.', c => { din(c, -base(c.v, 70000)); c.a.fundo = undefined; conf(c, 16); rep(c, 3); return 'Você pagou mais do que o fundo tinha pago. O atleta soube, e não esqueceu.'; }),
      op('vender', 'Ajudar o fundo a vender', 'Você recebe a sua parte. Ele vai para onde não queria.', c => { const t = Math.round(valor54(c.v, c.a) * 0.6 / 1000) * 1000; din(c, Math.round(t * 0.06)); c.a.clube = clubeDe(c.v, c.a.nivel, c.r.next(), c.a.clube); c.a.ate = c.ano + 3; c.a.fundo = undefined; conf(c, -22); return `Vendido para ${c.a.clube}, sem ter sido consultado. Na apresentação, não sorriu para a foto.`; })
    ] },
  { id: 'e56_investigacao', soSeguir: true, titulo: 'A federação chama',
    texto: () => 'A federação abriu investigação sobre o clube em que você indicava todos os reforços. Querem os seus contratos, os seus extratos e uma explicação.',
    opcoes: [
      op('colaborar', 'Entregar tudo e contar como era', 'O presidente cai. O seu nome sai arranhado, e de pé.', c => { rep(c, -6); if (c.x.licenca !== 'nenhuma' && c.r.chance(0.35)) { c.x.licenca = 'nenhuma'; return 'O presidente foi afastado. A sua licença foi suspensa: é fazer a prova, ou o registro, de novo.'; } return 'O presidente foi afastado. Você levou uma advertência, publicada no boletim da federação.'; }),
      op('negar', 'Negar e mandar o advogado', 'Pode não dar em nada. Se der, dá em tudo.', c => { din(c, -base(c.v, 25000)); if (c.r.chance(0.5)) { rep(c, -2); return 'Arquivado por falta de provas. Os clubes continuaram sabendo.'; } rep(c, -18); c.x.licenca = 'nenhuma'; return 'Acharam os depósitos. Licença cassada, multa, e o seu nome num telejornal de domingo.'; })
    ] },
  { id: 'e56_primeiro_contrato', soSeguir: true, titulo: 'O primeiro contrato do menino',
    texto: c => `${c.a.nome}, o menino da várzea, fez 16 anos${brasil(c) ? ': a idade em que a lei permite o primeiro contrato profissional' : ''}. Um clube grande quer assinar por cinco anos, e o diretor avisa ao pai que "empresário só atrapalha nessa idade".`,
    opcoes: [
      op('junto', 'Sentar à mesa com o pai e o clube', 'Você briga por salário e por multa. O clube pode fechar a cara.', c => { c.a.nivel = 3; c.a.clube = clubeDe(c.v, 3, c.r.next()); c.a.salario = Math.round(salarioDeMercado54(c.v, c.a) * 0.4 / 10) * 10; c.a.ate = c.ano + (brasil(c) && c.ano >= 2011 ? 5 : 3); conf(c, 12); rep(c, 2); return `Assinou com ${c.a.clube}, com escola no contrato e multa que protege o garoto. O pai fez questão de que você saísse na foto.`; }),
      op('fora', 'Sair da frente: deixar o pai assinar sozinho', 'O clube gosta. O contrato sai do jeito do clube.', c => { c.a.nivel = 3; c.a.clube = clubeDe(c.v, 3, c.r.next()); c.a.salario = Math.round(salarioDeMercado54(c.v, c.a) * 0.2 / 10) * 10; c.a.ate = c.ano + 5; conf(c, -8); return `O pai assinou o que puseram na frente dele: cinco anos em ${c.a.clube}, pelo mínimo. Você soube pelo jornal.`; })
    ] },
  /* --- os casos novos, com data --- */
  { id: 'e56_passaporte', desde: 1996, ate: 2006, quando: c => !ela(c) && c.a.forca >= 62 && c.a.nivel <= 4, titulo: 'O passaporte comunitário',
    texto: c => `Desde a decisão da Justiça europeia de dezembro de 1995, quem tem passaporte de um país da União Europeia não ocupa vaga de estrangeiro. Um clube italiano quer ${c.a.nome}, "se ele tiver um avô italiano". Um despachante garante o avô em trinta dias.`,
    opcoes: [
      op('certo', 'Procurar a certidão de verdade, se existir', 'Meses de cartório. Pode não haver avô nenhum.', c => { if (c.r.chance(0.3)) { rep(c, 3); conf(c, 8); c.a.plano = { id: 'vitrine', ano: c.ano }; marcarAtleta56(c.a, 'vitrine', c.ano); return 'Havia um bisavô, de Treviso, com certidão de batismo. Demorou onze meses. O passaporte é verdadeiro.'; } conf(c, -3); return 'Não havia avô nenhum. O clube italiano contratou outro.'; }),
      op('despachante', 'Pagar o despachante', 'Rápido. Em 2000 e 2001, vários desses passaportes foram descobertos.', c => { din(c, -base(c.v, 12000)); c.a.plano = { id: 'vitrine', ano: c.ano }; marcarAtleta56(c.a, 'vitrine', c.ano); if (c.r.chance(c.ano >= 2000 ? 0.6 : 0.25)) { marcarAtleta56(c.a, 'suspenso', c.ano + 1); rep(c, -12); conf(c, -14); return 'O passaporte era falso. Ele foi suspenso por um ano, e o seu nome apareceu no inquérito.'; } return 'O avô apareceu, com carimbo e tudo. Ninguém conferiu.'; }),
      op('nao', 'Recusar: ele vai como estrangeiro, ou não vai', 'Menos clubes interessados.', c => { rep(c, 2); return 'Você disse não ao despachante. O clube italiano desistiu; um português, que tinha vaga, ligou depois.'; })
    ] },
  { id: 'e56_menor', desde: 2002, quando: c => idadeDe(c) <= 17 && c.a.pot >= 74, titulo: 'O menino que não pode ir',
    texto: c => `Um clube europeu quer ${c.a.nome}, ${idadeDe(c)} anos, agora. A regra da FIFA proíbe a transferência internacional de menores de 18. O clube sugere o atalho de sempre: um emprego para o pai lá, "e a família se muda por outro motivo".`,
    opcoes: [
      op('esperar', 'Esperar os 18', 'O interesse pode esfriar. Ninguém é punido.', c => { conf(c, 4); rep(c, 3); return 'Você segurou. O clube europeu deixou um olheiro acompanhando, e uma promessa por escrito.'; }),
      op('atalho', 'Aceitar o atalho', 'Ele vai agora. Se a FIFA descobrir, o clube é punido e ele fica sem jogar.', c => { din(c, base(c.v, 30000)); c.a.nivel = 5; c.a.clube = 'um clube europeu'; c.a.pais = 'Europa'; c.a.ate = c.ano + 3; seguir56(c, 'e56_promessa_volta', 2); if (c.r.chance(0.35)) { marcarAtleta56(c.a, 'suspenso', c.ano + 1); rep(c, -8); return 'A FIFA investigou as contratações de menores do clube. Ele passou um ano treinando sem poder jogar.'; } return 'O pai virou jardineiro do centro de treinamento. O menino foi registrado sem pergunta.'; })
    ] },
  { id: 'e56_solidariedade', paraElas: true, desde: 2001, quando: c => c.a.nivel >= 4, titulo: 'O clube que formou',
    texto: c => `O presidente do clube do bairro onde ${c.a.nome} começou te procura: pela regra da FIFA de 2001, uma parte de cada venda internacional vai para quem formou o atleta. O clube ${dele(c)} nunca recebeu um centavo, e está para perder o campo.`,
    opcoes: [
      op('ajudar', 'Juntar os registros e cobrar por eles', 'Trabalho de graça. O bairro inteiro fica sabendo.', c => { conf(c, 10); rep(c, 5); return 'Você achou a ficha de inscrição aos doze anos, amarelada. O dinheiro chegou em oito meses e pagou o campo.'; }),
      op('nao', 'Dizer que isso é com a federação', 'Não é problema seu.', c => { conf(c, -5); return `O clube do bairro fechou. ${Ele(c)} soube, e soube que tinham te procurado.`; })
    ] },
  { id: 'e56_imagem', desde: 1998, quando: c => brasil(c) && !!c.a.clube && c.a.nivel >= 3 && c.a.nivel <= 4, titulo: 'Metade por fora',
    texto: c => `${c.a.clube} propõe pagar ${c.ano >= 2015 ? 'quarenta por cento (o teto da lei desde 2015)' : 'metade'} do salário de ${c.a.nome} como "direito de imagem", por uma empresa no nome ${dele(c)}: menos imposto para os dois lados, e menos fundo de garantia, férias e décimo terceiro.`,
    opcoes: [
      op('aceitar', 'Aceitar', 'Mais dinheiro na mão agora. Se o clube atrasar, a imagem é a primeira a não ser paga.', c => { c.a.salario = Math.round(c.a.salario * 1.12 / 10) * 10; conf(c, 4); if (c.r.chance(0.35)) { conf(c, -12); return 'O clube atrasou a imagem por sete meses, e pagou o salário da carteira em dia. A Justiça do Trabalho levou três anos.'; } return 'O líquido subiu. A empresa tem sede no apartamento da mãe dele.'; }),
      op('carteira', 'Exigir tudo na carteira', 'O clube paga menos. O que paga é direito.', c => { conf(c, 2); rep(c, 2); return 'Tudo na carteira. O diretor reclamou; o atleta só entendeu a diferença quando se machucou.'; })
    ] },
  { id: 'e56_janela', desde: 2003, quando: c => !!c.a.clube && c.a.forca >= 60, titulo: 'O último dia da janela',
    texto: c => `Último dia da janela de transferências, 21h. Um clube de cima quer ${c.a.nome}, e manda um contrato com uma cláusula que ninguém teve tempo de ler direito: redução de salário se o time cair de divisão.`,
    opcoes: [
      op('assinar', 'Assinar antes da meia-noite', 'O salto acontece. A cláusula fica.', c => { c.a.nivel = Math.min(4, c.a.nivel + 1); c.a.clube = clubeDe(c.v, c.a.nivel, c.r.next(), c.a.clube); c.a.salario = salarioDeMercado54(c.v, c.a); c.a.ate = c.ano + 3; din(c, Math.round(c.a.salario * 2)); if (c.r.chance(0.3)) { c.a.salario = Math.round(c.a.salario * 0.6 / 10) * 10; conf(c, -14); return `Assinou com ${c.a.clube} às 23h52. O time caiu no fim do ano, e a cláusula valeu.`; } conf(c, 8); return `Assinou com ${c.a.clube} às 23h52. O registro entrou faltando quatro minutos.`; }),
      op('esperar', 'Esperar a próxima janela e ler com calma', 'O clube pode achar outro até lá.', c => { if (c.r.chance(0.5)) { conf(c, 3); c.a.plano = { id: 'vitrine', ano: c.ano }; return 'A janela fechou. O clube avisou que volta na próxima, com o contrato sem a cláusula.'; } conf(c, -6); return 'A janela fechou. O clube contratou outro na manhã seguinte, e ele soube pelo rádio.'; })
    ] },
  { id: 'e56_saf', desde: 2022, quando: c => brasil(c) && !!c.a.clube && c.a.nivel >= 3 && c.a.nivel <= 4, titulo: 'O clube virou empresa',
    texto: c => `${c.a.clube} foi vendido a um investidor (a lei de 2021 permite o clube-empresa). O dono novo paga em dia, e quer renegociar o contrato de ${c.a.nome}: mais tempo, com o salário de agora congelado.`,
    opcoes: [
      op('renovar', 'Aceitar: mais três anos, recebendo em dia', 'Segurança. Se ele crescer, ficou barato.', c => { c.a.ate = c.ano + 3; conf(c, 5); return 'Três anos a mais. Pela primeira vez, o salário caiu no dia cinco todos os meses.'; }),
      op('nao', 'Recusar e esperar o fim do contrato', 'Ele chega livre ao mercado. O dono novo pode encostá-lo.', c => { if (c.r.chance(0.4)) { marcarAtleta56(c.a, 'encostado', c.ano); forca(c, -2); conf(c, -5); return 'O dono novo mandou treinar em separado. Jogador que não renova, não joga.'; } rep(c, 2); return 'Ele seguiu jogando, e o preço subiu.'; })
    ] },
  { id: 'e56_liga_rica', desde: 2011, quando: c => !ela(c) && c.a.forca >= 72 && idadeDe(c) <= 27 && c.a.nivel <= 4, titulo: 'Seis vezes o salário',
    texto: c => `Uma liga rica e distante oferece a ${c.a.nome}, ${idadeDe(c)} anos, seis vezes o que ganha. Lá, ele some do radar da seleção e dos grandes clubes. A comissão seria a maior da história da agência.`,
    opcoes: [
      op('ir', 'Fechar', 'O dinheiro de uma vida, para os dois.', c => { din(c, Math.round(c.a.salario * 12 * 0.6)); c.a.nivel = 5; c.a.clube = 'um clube de uma liga rica'; c.a.pais = 'exterior'; c.a.salario = Math.round(c.a.salario * 6 / 10) * 10; c.a.ate = c.ano + 3; forca(c, -3); conf(c, 6); return 'Ele comprou uma casa para a mãe e outra para a sogra. Nunca mais foi convocado.'; }),
      op('carreira', 'Aconselhar a ficar e mirar a Europa', 'Menos dinheiro agora. O auge ainda está por vir.', c => { conf(c, c.r.chance(0.6) ? 8 : -10); rep(c, 3); return 'Ele ficou. Durante um ano, olhou o extrato pensando no outro.'; })
    ] },
  { id: 'e56_cabeca', paraElas: true, quando: c => idadeDe(c) >= 19, titulo: 'Não quer treinar',
    texto: c => `${c.a.nome} faltou a três treinos. Não é festa: ${ela(c) ? 'ela' : 'ele'} não sai do quarto. O clube fala em multa. A mãe liga chorando.`,
    opcoes: [
      op('cuidar', 'Pagar um psicólogo e pedir tempo ao clube', 'O clube pode não esperar. É do que precisa.', c => { din(c, -base(c.v, 6000)); conf(c, 16); marcarAtleta56(c.a, 'encostado', c.ano); if (c.r.chance(0.7)) { forca(c, 2); return 'Três meses afastado, com acompanhamento. Voltou devagar. Disse numa entrevista que quase tinha largado tudo.'; } return 'Três meses de afastamento. O clube deu a vaga a outra pessoa, e a volta ainda não aconteceu de verdade.'; }),
      op('cobrar', 'Dizer que profissional treina', 'Volta amanhã. Por fora.', c => { conf(c, -14); forca(c, -4); return `${Ele(c)} voltou a treinar no dia seguinte. Jogou o resto do ano como quem cumpre pena.`; })
    ] },
  { id: 'e56_adiantamento', quando: c => idadeDe(c) >= 25 && c.a.nivel >= 3, titulo: 'O adiantamento',
    texto: c => `${c.a.nome} ganha bem e deve muito: um restaurante que fechou, três carros, um sócio que sumiu. Pede a você um adiantamento "só até a próxima luva".`,
    opcoes: [
      op('emprestar', 'Emprestar', 'Você pode não ver esse dinheiro de volta.', c => { const q = base(c.v, 40000); din(c, -q); conf(c, 10); if (c.r.chance(0.55)) { c.v.financas.conta += q; parte56(c.x, c.ano, 'outros', q); return 'Ele pagou em um ano, sem você cobrar.'; } return 'Ele não pagou. E passou a atender menos o telefone.'; }),
      op('plano', 'Não emprestar: sentar com um contador e renegociar tudo', 'Ele queria dinheiro, não conselho.', c => { if (c.r.chance(0.6)) { conf(c, 8); return 'Vendeu dois carros e o ponto do restaurante. Em dois anos, não devia nada.'; } conf(c, -10); return 'Ele achou quem emprestasse, a juro de agiota.'; })
    ] },
  { id: 'e56_naturalizar', desde: 1990, quando: c => c.a.forca >= 68 && c.a.forca < 82 && c.a.nivel === 5, titulo: 'Outra camisa',
    texto: c => `A federação do país onde ${c.a.nome} joga oferece a naturalização: titular numa seleção pequena, numa Copa, em vez de nunca ser chamado pela de cá.`,
    opcoes: [
      op('aceitar', 'Aconselhar a aceitar', 'Uma Copa do Mundo. Com outro hino.', c => { marcarAtleta56(c.a, 'selecao', c.ano + 1); forca(c, 2); conf(c, 6); rep(c, 4); return 'Ele cantou o hino novo meio sem jeito e jogou os três jogos da primeira fase.'; }),
      op('esperar', 'Aconselhar a esperar a convocação daqui', 'Pode nunca vir.', c => { conf(c, c.r.chance(0.2) ? 10 : -6); return 'Ele esperou. O telefone não tocou.'; })
    ] },
  { id: 'e56_ajuda_de_custo', paraElas: true, desde: 1983, ate: 2018, quando: c => ela(c), titulo: 'Sem carteira',
    texto: c => `${c.a.nome} joga há dois anos no mesmo clube, por uma "ajuda de custo" paga em dinheiro: sem carteira, sem plano de saúde. Machucou o tornozelo, e o clube avisou que não paga a cirurgia.`,
    opcoes: [
      op('justica', 'Levar o clube à Justiça do Trabalho', 'Ela pode ganhar. E pode não achar outro clube.', c => { conf(c, 12); rep(c, 3); marcarAtleta56(c.a, 'lesao', c.ano); if (c.r.chance(0.6)) return 'A Justiça reconheceu o vínculo: o clube pagou a cirurgia e dois anos de direitos. Foi notícia de pé de página.'; c.a.clube = undefined; return 'Ela ganhou. Nenhum outro clube da região quis contratá-la depois.'; }),
      op('pagar', 'Pagar a cirurgia você', 'Ela volta a jogar. O clube continua igual.', c => { din(c, -base(c.v, 9000)); conf(c, 16); marcarAtleta56(c.a, 'lesao', c.ano); return 'Você pagou. Ela voltou em quatro meses e te deu a camisa do primeiro jogo.'; })
    ] },
  { id: 'e56_gravidez', paraElas: true, desde: 2021, quando: c => ela(c) && idadeDe(c) >= 22, titulo: 'A notícia',
    texto: c => `${c.a.nome} está grávida. Desde 2021, a regra da FIFA garante licença de catorze semanas e proíbe a rescisão por isso. O clube sugere, "com carinho", que ela peça para sair.`,
    opcoes: [
      op('regra', 'Mandar a regra por escrito ao clube', 'Ela fica, com salário. O clube fica contrariado.', c => { conf(c, 16); rep(c, 4); marcarAtleta56(c.a, 'encostado', c.ano); return 'O clube recuou em dois dias. Ela voltou a jogar dez meses depois, com a filha na arquibancada.'; }),
      op('acordo', 'Negociar uma saída com indenização', 'Dinheiro agora. Sem clube quando quiser voltar.', c => { din(c, Math.round(c.a.salario * 0.6)); c.a.clube = undefined; conf(c, -4); return 'Ela saiu com seis meses de salário. Quando quis voltar, teve que fazer teste.'; })
    ] },
  { id: 'e56_dupla_jornada', paraElas: true, desde: 1983, ate: 2018, quando: c => ela(c), titulo: 'O turno da manhã',
    texto: c => `${c.a.nome} trabalha das seis às duas numa fábrica e treina às sete da noite. O time viaja para um torneio de dez dias, e o chefe avisou que quem falta perde o emprego.`,
    opcoes: [
      op('bancar', 'Bancar os dez dias de salário e falar com o chefe', 'Ela joga o torneio. Você paga do bolso.', c => { din(c, -base(c.v, 2500)); conf(c, 14); forca(c, 2); return 'Você foi à fábrica de terno. O chefe deu as férias adiantadas. Ela fez quatro gols no torneio.'; }),
      op('escolher', 'Dizer que a escolha é dela', 'É a vida dela. E a conta dela.', c => { if (c.r.chance(0.5)) { conf(c, -6); forca(c, -2); return 'Ela ficou na fábrica. O time perdeu na primeira fase.'; } c.a.salario = Math.max(c.a.salario, base(c.v, 600)); conf(c, 2); return 'Ela foi, e perdeu o emprego. Passou o ano vivendo da ajuda de custo do clube.'; })
    ] },
  { id: 'e56_premio_igual', paraElas: true, desde: 1996, quando: c => ela(c) && c.a.forca >= 70, titulo: 'A diária da seleção',
    texto: c => `${c.a.nome} foi convocada. A diária das jogadoras é uma fração da dos homens, e elas discutem não se apresentar. Ela pergunta o que você acha.`,
    opcoes: [
      op('apoiar', 'Apoiar o grupo, com o seu nome na nota', 'A federação anota quem é o empresário.', c => { conf(c, 14); rep(c, c.ano >= 2019 ? 5 : -3); marcarAtleta56(c.a, 'selecao', c.ano); return c.ano >= 2020 ? 'A federação igualou as diárias. O seu nome estava na nota que pediu.' : 'A federação cedeu um pouco, e demorou a convocá-la de novo.'; }),
      op('jogar', 'Aconselhar a se apresentar e brigar depois', 'A vitrine é agora.', c => { conf(c, -4); forca(c, 1); marcarAtleta56(c.a, 'selecao', c.ano); return 'Ela se apresentou. As outras não esqueceram quem foi primeiro.'; })
    ] },
  { id: 'e56_copinha', quando: c => idadeDe(c) <= 19 && !ela(c), titulo: 'O torneio de base',
    texto: c => `${c.a.nome} foi o melhor do torneio nacional de base. Em uma semana, o telefone tocou quarenta vezes: clubes, marcas, dois empresários maiores do que você.`,
    opcoes: [
      op('proteger', 'Fechar a porta: nada de entrevista, nada de proposta este ano', 'Ele cresce em paz. A onda passa.', c => { conf(c, 6); forca(c, 3); return 'Você trocou o número dele. Ele terminou o ano jogando no profissional, sem manchete.'; }),
      op('aproveitar', 'Aproveitar a onda', 'A vitrine nunca mais vai ser de graça. A cabeça dele tem dezessete anos.', c => { c.a.plano = { id: 'vitrine', ano: c.ano }; marcarAtleta56(c.a, 'vitrine', c.ano); rep(c, 4); if (c.r.chance(0.4)) { forca(c, -3); conf(c, -4); return 'Três comerciais e uma capa de revista. No profissional, ainda não fez um gol.'; } return 'Três comerciais e uma capa de revista. E ele continuou jogando igual.'; })
    ] }
];

/* ------------------------------------------------------------------ as ações */

export function dispAgente56(v: Vida, o: OpAgente56): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const x = empresario54De(v);
  if (!x) return bloqueio('incompativel', 'Você não tem uma agência de atletas.');
  const an = ano(v);
  const e = estrutura56(x);
  if (o.acao === 'sede') {
    if (e.sede >= SEDES56.length - 1) return bloqueio('incompativel', 'A agência já é do maior tamanho.');
    const falta = faltaParaSede56(v, x);
    if (falta.length) return bloqueio('requisito', `Falta: ${falta.join('; ')}.`);
    return vereditoDePagar(v, base(v, SEDES56[e.sede + 1].abrir), 'A mudança custa');
  }
  if (o.acao === 'contratar') {
    const m = membro(o.id);
    if (!m) return bloqueio('impossivel', 'Isso não existe.');
    if (m.desde !== undefined && an < m.desde) return bloqueio('impossivel', `Isso só existe a partir de ${m.desde}.`);
    if (e.equipe[m.id] !== undefined) return bloqueio('incompativel', 'Já trabalha com você.');
    if (e.sede < m.sede) return bloqueio('requisito', 'Falta um escritório: numa sala só, não cabe.');
    return vereditoDePagar(v, base(v, Math.round(m.anual / 4)), 'Os três primeiros meses custam');
  }
  if (o.acao === 'dispensar') return membro(o.id) && e.equipe[o.id!] !== undefined ? PERMITIDO : bloqueio('incompativel', 'Não trabalha com você.');
  if (o.acao === 'plano') {
    const a = ativos54(x).find(y => y.id === o.id);
    const p = plano(o.escolha);
    if (!a) return bloqueio('impossivel', 'Este atleta não está na sua carteira.');
    if (!p) return bloqueio('impossivel', 'Esse plano não existe.');
    if (p.desde !== undefined && an < p.desde) return bloqueio('impossivel', `Isso só existe a partir de ${p.desde}.`);
    if (a.plano?.ano === an) return bloqueio('incompativel', 'Ele já tem um plano para este ano.');
    const f = p.falta?.(v, x, a);
    if (f) return bloqueio('requisito', `Falta: ${f}.`);
    return vereditoDePagar(v, base(v, p.custo), 'O plano custa');
  }
  if (o.acao === 'captarF') {
    const d = femininoDesde56(paisDaVida(v));
    if (an < d) return bloqueio('impossivel', paisDaVida(v) === 'BR' ? 'O futebol feminino foi proibido no Brasil de 1941 a 1979 e só foi regulamentado em 1983.' : `O futebol feminino só é reconhecido a partir de ${d}.`);
    if (x.captou === an) return bloqueio('incompativel', 'Uma rodada de observação por ano.');
    if (ativos54(x).length >= limiteDaCarteira54(x)) return bloqueio('incompativel', `A carteira está cheia (${limiteDaCarteira54(x)} atletas).`);
    return vereditoDePagar(v, base(v, 3000), 'Viagens e jogos custam');
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

export function fazerAgente56(v: Vida, o: OpAgente56): string {
  const x = empresario54De(v)!;
  const an = ano(v);
  const e = estrutura56(x);
  const gasto = (n: number) => { pagar(v, n); parte56(x, an, 'custos', n); };
  if (o.acao === 'sede') {
    gasto(base(v, SEDES56[e.sede + 1].abrir));
    e.sede += 1;
    const t = `A ${x.agencia} mudou de endereço: agora é ${SEDES56[e.sede].nome}. ${SEDES56[e.sede].sobre}`;
    escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    return nota(x, an, t);
  }
  if (o.acao === 'contratar') {
    const m = membro(o.id)!;
    gasto(base(v, Math.round(m.anual / 4)));
    e.equipe[m.id] = an;
    return nota(x, an, `${m.nome} passou a trabalhar na agência. ${m.sobre}`);
  }
  if (o.acao === 'dispensar') {
    const m = membro(o.id)!;
    delete e.equipe[m.id];
    return nota(x, an, `${m.nome} deixou a agência.`);
  }
  if (o.acao === 'plano') {
    const a = ativos54(x).find(y => y.id === o.id)!;
    const p = plano(o.escolha)!;
    gasto(base(v, p.custo));
    a.plano = { id: p.id, ano: an };
    a.cuidado = an;
    return nota(x, an, p.fazer(v, x, a));
  }
  // captar no futebol feminino
  gasto(base(v, 3000));
  x.captou = an;
  const r = rngDe(v.id, 'ag56_captarF', an);
  const bom = x.rep / 100 + (temNaEquipe54(x, 'olheiro') ? 0.3 : 0);
  const n = novoAtleta(v, x, r, { idade: [16, 22], forca: [36, 54 + Math.round(bom * 12)], pot: [58, 74 + Math.round(bom * 20)], genero: 'feminino' });
  x.carteira.push(n);
  return nota(x, an, `Um ano de jogos do futebol feminino, em campos emprestados: ${n.nome}, ${idadeAtleta54(v, n)} anos, ${n.pos}, assinou com a agência.`);
}

/* ------------------------------------------------------------------ o ano */

function anoDaAgencia56(v: Vida, x: Emp54): void {
  const an = ano(v);
  const e = estrutura56(x);
  // A sede e a equipe custam todo ano.
  const custo = custoAnual56(v, x);
  if (custo > 0) { pagar(v, custo); parte56(x, an, 'custos', custo); }
  // O material esportivo paga a sua parte enquanto o atleta está com você.
  let marcas = 0;
  for (const a of ativos54(x)) if (a.patrocinio) marcas += a.patrocinio;
  if (marcas > 0) { v.financas.conta += marcas; parte56(x, an, 'outros', marcas); const r = x.renda.find(y => y.ano === an); if (r) r.valor += marcas; else x.renda.push({ ano: an, valor: marcas }); }
  if (e.equipe.assessoria !== undefined) {
    x.rep = clamp(x.rep + 2);
    // A assessoria mantém o contato: quem perdeu confiança só por falta de visita recupera o que esfriou.
    for (const a of ativos54(x)) if (a.cuidado === undefined || an - a.cuidado >= 2) a.confianca = clamp(a.confianca + 6);
  }
  // Quem não paga a conta perde a equipe.
  if (v.financas.conta < 0 && Object.keys(e.equipe).length) {
    const id = Object.keys(e.equipe)[0];
    delete e.equipe[id];
    nota(x, an, `Sem dinheiro para a folha, ${membro(id)!.nome.toLowerCase()} deixou a agência.`);
  }
}

CASOS_EXTRA54.push(...CASOS_EMP56);
DEPOIS_DO_ANO54.push((v, x) => anoDaAgencia56(v, x));
registrarExtra38(['agente56'], dispAgente56 as never, fazerAgente56 as never);

/* ------------------------------------------------------------------ os agenciados no elenco do seu clube (pendência da 54) */

/**
 * Os atletas da sua carteira que jogam num clube: enquanto você é agente, todos os que estão lá; depois de largar a
 * agência, só enquanto durar o contrato que você fechou (a carteira para de andar quando você sai da profissão).
 */
export function agenciadosNoClube56(v: Vida, clube: string): Atleta54[] {
  const x = v.emp54;
  if (!x) return [];
  const a = anoDe(v.t), ativo = v.trabalho.atual?.ocupacaoId === 'empresario_atletas';
  return x.carteira.filter(j => !j.saiu && !j.genero && j.clube === clube && a - j.nasc <= 38 && (ativo || j.ate >= a));
}
const SETOR43 = { goleiro: 'goleiro', zagueiro: 'defesa', lateral: 'defesa', volante: 'meio', meia: 'meio', atacante: 'ataque' } as const;
const SETOR20 = { goleiro: 'GOL', zagueiro: 'DEF', lateral: 'DEF', volante: 'MEI', meia: 'MEI', atacante: 'ATA' } as const;
export const ehAgenciado56 = (id: string) => id.startsWith('ag54_');

// O técnico: o agenciado entra no elenco que você treina (e sai quando deixa o clube).
AO_MONTAR_ELENCO43.push((v, x) => {
  const a = anoDe(v.t);
  const la = agenciadosNoClube56(v, x.clube);
  for (const j of la) {
    const id = `ag54_${j.id}`;
    const ja = x.elenco.find(e => e.id === id);
    if (ja) { ja.forca = j.forca; ja.idade = a - j.nasc; ja.saiu = undefined; continue; }
    x.elenco.push({ id, nome: j.nome, papel: j.forca >= 70 ? 'titular' : 'reserva', relacao: clamp(j.confianca), traco: 'foi você quem o trouxe: é seu agenciado', desde: v.t, posicao: SETOR43[j.pos], forca: j.forca, idade: a - j.nasc });
    x.livro.push({ ano: a, linhas: [], resumo: `${j.nome}, que você agenciou, está no elenco.` });
  }
  for (const e of x.elenco) if (ehAgenciado56(e.id) && e.saiu === undefined && !la.some(j => `ag54_${j.id}` === e.id)) e.saiu = v.t;
});

/** O dono: o agenciado entra no elenco do clube que é seu; se o clube o dispensa ou vende, ele fica sem clube na sua carteira. */
export function sincronizarAgenciadosNoClube56(v: Vida): string[] {
  const c = v.clube20, x = v.emp54;
  if (!c || !x) return [];
  const a = anoDe(v.t), novos: string[] = [];
  const dentro = (x.noClube56 ??= []);
  for (const id of [...dentro]) {
    const j = x.carteira.find(y => y.id === id);
    const noElenco = c.elenco.some(e => e.id === `ag54_${id}`);
    if (j && !j.saiu && j.clube === c.nome && !noElenco) {
      // O dono (você, na outra cadeira) vendeu ou dispensou.
      j.clube = undefined; j.ate = a;
      x.livro.unshift({ ano: a, texto: `${j.nome} saiu do ${c.nome}, o seu próprio clube, e está sem contrato: o agente dele é você.` });
    }
    if (!j || j.saiu || j.clube !== c.nome) { dentro.splice(dentro.indexOf(id), 1); const k = c.elenco.findIndex(e => e.id === `ag54_${id}`); if (k >= 0) c.elenco.splice(k, 1); }
  }
  for (const j of agenciadosNoClube56(v, c.nome)) {
    const id = `ag54_${j.id}`;
    // O contrato do agenciado está no dinheiro da vida; a folha do clube, no de tabela.
    const ja = c.elenco.find(e => e.id === id), salario = Math.round(daVidaParaClube(j.salario * 12, paisDaVida(v)));
    if (ja) { ja.forca = j.forca; ja.potencial = Math.max(j.forca, j.pot); ja.salario = salario; ja.contratoAte = j.ate; continue; }
    if (dentro.includes(j.id)) continue;
    c.elenco.push({ id, nome: j.nome, tNasc: j.nasc * 12, pos: SETOR20[j.pos], forca: j.forca, potencial: Math.max(j.forca, j.pot), salario, contratoAte: j.ate });
    dentro.push(j.id);
    novos.push(j.nome);
  }
  if (novos.length) escrever(v, { texto: `${novos.join(', ')}: ${novos.length === 1 ? 'o seu agenciado joga' : 'os seus agenciados jogam'} no ${c.nome}, que é seu. Você está dos dois lados da mesa.`, relevancia: 'cotidiano', tema: 'trabalho' });
  return novos;
}
registrarGanchoDoAno39(v => { sincronizarAgenciadosNoClube56(v); });
