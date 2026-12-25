/**
 * VIDA 70 · GÊMEOS. Dois lados da mesma história:
 *
 *   os seus filhos  cada criança se sente mais ou menos vista por você (`va`, `vb`) e os dois têm uma cumplicidade só deles
 *                   (`laco`). Uma situação por ano, no máximo, conforme a idade. Aos 18, isso vira o jeito de cada adulto.
 *   você            o seu irmão gêmeo: a cumplicidade (`laco`) e o quanto você é você, e não "um dos dois" (`proprio`).
 *
 * O que não foi decidido no ano se resolve sozinho. A mesma situação não volta. Estado: `v.gemeos70` (opcional).
 */
import type { Genero, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, parceiro } from '../nucleo';
import { flex, ge } from '../texto';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { pagar, vereditoDePagar } from '../sistemas/dinheiro';
import { lancar } from '../sistemas/extrato';
import { garantirVida } from '../sistemas/filhos';
import { emOrdem70, gemeoDe70, generoDaDupla70 } from '../sistemas/gemeos70base';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';

export interface Caso70 { id: string; t: number }
export interface ParGemeos70 {
  a: string; b: string; va: number; vb: number; laco: number;
  /** Situação → a opção escolhida ('sozinho': o ano passou sem resposta). */
  feitos: Record<string, string>;
  caso?: Caso70;
  /** Quando os dois fizeram 18 e o que viveram virou jeito. */
  adultos?: number;
}
export interface EuGemeo70 { laco: number; proprio: number; feitos: Record<string, string>; caso?: Caso70; /** O instante da última situação. */ ano?: number }
export interface Gemeos70 { pares: ParGemeos70[]; eu?: EuGemeo70 }
export type OpGemeos70 = { o: 'gemeos70'; acao: 'decidir'; /** O id do mais velho da dupla, ou 'eu'. */ par: string; caso: string; opcao: string };

/** O que uma situação enxerga. No lado dos filhos, `a` nasceu primeiro; no seu lado, `a` é o seu irmão gêmeo. */
interface Ctx70 { v: Vida; a: Pessoa; b: Pessoa; g: Genero; par?: ParGemeos70; eu?: EuGemeo70; r: Rng; igual: boolean }
interface Opcao70 { id: string; rotulo: (c: Ctx70) => string; efeito: string | ((c: Ctx70) => string); disp?: (c: Ctx70) => Veredito; faz: (c: Ctx70) => string }
interface Situacao70 { id: string; de: number; ate: number; quando?: (c: Ctx70) => boolean; titulo: string | ((c: Ctx70) => string); sobre: string | ((c: Ctx70) => string); texto: (c: Ctx70) => string; ops: Opcao70[]; /** O que acontece quando ninguém decide. */ sozinho: (c: Ctx70) => string }

const t = (x: string | ((c: Ctx70) => string)) => (c: Ctx70) => (typeof x === 'string' ? x : x(c));
const os = (c: Ctx70) => flex(c.g, 'os dois', 'as duas');
const Os = (c: Ctx70) => flex(c.g, 'Os dois', 'As duas');
const o = (p: Pessoa) => flex(p.genero, 'o', 'a', 'e');
/** Os textos falam da dupla no masculino; quando são duas, a concordância acompanha. */
const daDupla = (c: Ctx70, x: string): string => (c.g !== 'feminino' ? x : x.replace(/\b([Uu])m do outro\b/g, '$1ma da outra').replace(/\b([Uu])m pelo outro\b/g, '$1ma pela outra').replace(/\b([Uu])m (dos|de cada|de vocês|soube)\b/g, (_m, u: string, d: string) => `${u}ma ${d === 'dos' ? 'das' : d}`).replace(/\b([Cc])ada um\b(?! dos)/g, '$1ada uma').replace(/das dois\b/g, 'das duas').replace(/\bvocês dois\b/g, 'vocês duas').replace(/^Dois de uma\b/, 'Duas de uma').replace(/\bfala por dois\b/i, 'Fala por duas').replace(/\bpelo outro\b/g, 'pela outra').replace(/\bNenhum dos dois\b/g, 'Nenhuma das duas'));
const irmaoDe = (p: Pessoa) => flex(p.genero, 'o irmão', 'a irmã', 'e irmane');
/** Mexe no quanto cada um se sente visto e na cumplicidade. */
const muda = (c: Ctx70, a: number, b: number, l: number) => { const p = c.par!; p.va = clamp(p.va + a); p.vb = clamp(p.vb + b); p.laco = clamp(p.laco + l); };
const perto = (c: Ctx70, p: Pessoa, n: number, tensao = 0) => { const x = c.v.vinculos[p.id]; if (x) { x.proximidade = clamp(x.proximidade + n); x.tensao = clamp(x.tensao + tensao); } };
const sente = (c: Ctx70, humor: number, cabeca: number) => { c.v.mente.felicidade = clamp(c.v.mente.felicidade + humor); c.v.mente.estresse = clamp(c.v.mente.estresse + cabeca); };
const mudaEu = (c: Ctx70, l: number, p: number) => { const e = c.eu!; e.laco = clamp(e.laco + l); e.proprio = clamp(e.proprio + p); };
/** Quem é mais expansivo e quem é mais quieto: o jeito é de cada um, mesmo com o mesmo rosto. */
const falante = (c: Ctx70): [Pessoa, Pessoa] => (c.a.temperamento.extroversao >= c.b.temperamento.extroversao ? [c.a, c.b] : [c.b, c.a]);
const mudaQuem = (c: Ctx70, p: Pessoa, dele: number, outro: number, l: number) => (p.id === c.a.id ? muda(c, dele, outro, l) : muda(c, outro, dele, l));
const preco = (v: Vida, x: number) => Math.round(x * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
const cobrar = (c: Ctx70, x: number, rotulo: string) => { const n = preco(c.v, x); pagar(c.v, n); lancar(c.v, rotulo, 'escolha', -n); };

export const AJUDA_DOS_GEMEOS70 = 6000;
export const precoDaAjuda70 = (v: Vida) => preco(v, AJUDA_DOS_GEMEOS70);

/* ------------------------------------------------------------------ Os seus filhos */
const FILHOS70: Situacao70[] = [
  { id: 'noites', de: 0, ate: 0, titulo: 'Dois de uma vez', sobre: 'As primeiras semanas em casa',
    texto: c => `Quando ${c.a.nome} dorme, ${c.b.nome} acorda.${parceiro(c.v) ? ` ${parceiro(c.v)!.p.nome} está há três noites no sofá.` : ' Você já não sabe que dia é hoje.'}`,
    ops: [
      { id: 'familia', rotulo: c => { const x = avo(c.v); return x ? `Chamar ${x.nome}` : 'Chamar alguém da família'; }, efeito: 'Descanso; e palpite em tudo', disp: c => (avo(c.v) ? PERMITIDO : bloqueio('incompativel', 'Ninguém da família pode vir agora.')),
        faz: c => { const x = avo(c.v)!; sente(c, 2, -7); perto(c, x, 4, 3); lembrarCom(c.v, x.id, `Veio ajudar com ${c.a.nome} e ${c.b.nome}.`, 'apoio', 2); return `${x.nome} chegou com uma mala para dez dias. Ficou quarenta.`; } },
      { id: 'revezar', rotulo: () => 'Revezar as noites', efeito: 'Cansa; aproxima vocês dos bebês', disp: c => (parceiro(c.v)?.vin.convivio.includes('casa') ? PERMITIDO : bloqueio('incompativel', 'Não há com quem revezar em casa.')),
        faz: c => { sente(c, 2, 4); muda(c, 5, 5, 0); perto(c, parceiro(c.v)!.p, 5); return 'Vocês passaram a se encontrar no corredor, às quatro, cada um com um bebê no colo.'; } },
      { id: 'ajuda', rotulo: () => 'Pagar ajuda por uns meses', efeito: 'Dorme melhor; pesa no bolso', disp: c => vereditoDePagar(c.v, precoDaAjuda70(c.v)),
        faz: c => { cobrar(c, AJUDA_DOS_GEMEOS70, 'Ajuda com os gêmeos'); sente(c, 3, -9); return 'A ajuda começou na segunda. Na terça, a casa dormiu.'; } },
      { id: 'sozinho', rotulo: () => 'Dar conta sem ajuda', efeito: 'Você conhece cada choro; o cansaço fica', faz: c => { sente(c, 0, 8); muda(c, 7, 7, 0); return `Em um mês você distingue os dois pelo choro, no escuro.`; } }
    ], sozinho: c => { sente(c, 0, 5); return `As noites com ${c.a.nome} e ${c.b.nome} foram passando, uma de cada vez.`; } },
  { id: 'lingua', de: 2, ate: 3, titulo: 'Uma língua inventada', sobre: 'Ninguém mais entende',
    texto: c => `${c.a.nome} e ${c.b.nome} conversam no berço com palavras que não existem. Entre si, ${os(c)} se entendem. Com o resto do mundo, quase não falam.`,
    ops: [
      { id: 'separado', rotulo: () => 'Conversar com um de cada vez', efeito: 'Cada criança mais vista; dá mais trabalho', faz: c => { muda(c, 7, 7, -3); sente(c, 0, 2); return `Dez minutos por dia com cada um. ${falante(c)[1].nome} começou a pedir água pelo nome.`; } },
      { id: 'anotar', rotulo: () => 'Anotar as palavras', efeito: 'Aproxima a dupla; a fala demora mais', faz: c => { muda(c, 0, 0, 9); sente(c, 3, 0); return 'O caderno ficou com vinte e duas palavras. "Bu" era água, lua e cachorro.'; } }
    ], sozinho: c => { muda(c, -2, -2, 4); return `A língua inventada de ${c.a.nome} e ${c.b.nome} sumiu sozinha, e ninguém anotou.`; } },
  { id: 'roupa', de: 3, ate: 6, quando: c => c.a.genero === c.b.genero, titulo: 'Roupa igual ou diferente?', sobre: c => (c.igual ? 'Todo mundo troca um pelo outro' : 'A família só dá presente em par'),
    texto: c => `Chegou mais um pacote com duas peças iguais. ${c.b.nome} já olhou a etiqueta para saber qual é a sua.`,
    ops: [
      { id: 'igual', rotulo: () => 'Vestir igual', efeito: 'Diverte; mais comparação depois', faz: c => { muda(c, -6, -8, 9); sente(c, 2, 0); return `Na festa, ninguém acertou os nomes. ${Os(c)} adoraram. ${c.b.nome}, um pouco menos.`; } },
      { id: 'escolhe', rotulo: () => 'Cada criança escolhe a sua', efeito: 'Mais segurança para cada um', faz: c => { muda(c, 8, 10, 0); return `${c.a.nome} foi de capa. ${c.b.nome} foi de galocha, num dia de sol.`; } }
    ], sozinho: c => { muda(c, -3, -4, 3); return `${c.a.nome} e ${c.b.nome} passaram o ano com a roupa que chegava, quase sempre em par.`; } },
  { id: 'bolo', de: 4, ate: 8, titulo: 'Um bolo ou dois?', sobre: 'O aniversário é no mesmo dia',
    texto: c => `${c.a.nome} quer dinossauro. ${c.b.nome} quer fundo do mar. A festa é uma só.`,
    ops: [
      { id: 'dois', rotulo: () => 'Dois bolos, dois parabéns', efeito: 'Cada um tem a sua vez', faz: c => { muda(c, 8, 8, -1); return 'Cantaram duas vezes. Na segunda, todo mundo já sabia bater palma no lugar certo.'; } },
      { id: 'metade', rotulo: () => 'Um bolo, metade de cada', efeito: 'Aprendem a dividir', faz: c => { muda(c, 1, 1, 7); return 'O tubarão ficou frente a frente com o tiranossauro. Foi a foto do ano.'; } },
      { id: 'sorteio', rotulo: () => 'Tirar no par ou ímpar', efeito: 'Rápido; alguém perde', faz: c => { const g = c.r.chance(0.5) ? c.a : c.b; mudaQuem(c, g, 4, -9, -3); return `Deu ${g.nome}. ${g.id === c.a.id ? c.b.nome : c.a.nome} comeu o bolo sem dizer nada.`; } }
    ], sozinho: c => { muda(c, -3, -3, 1); return `O bolo do aniversário de ${c.a.nome} e ${c.b.nome} foi de chocolate, sem tema.`; } },
  { id: 'turma', de: 6, ate: 9, titulo: 'A mesma turma na escola?', sobre: c => `A escola quer separar ${os(c)}`,
    texto: c => { const [f, q] = falante(c); return `A diretora explicou: ${f.nome} responde por ${os(c)}, e a professora quase não ouve a voz de ${q.nome}.`; },
    ops: [
      { id: 'juntos', rotulo: () => 'Pedir a mesma turma', efeito: 'Mais cumplicidade; quem é quieto some um pouco', faz: c => { const [f, q] = falante(c); mudaQuem(c, f, 3, -10, 8); return `${f.nome} continuou falando pelos dois lados da carteira. ${q.nome} só levanta a mão em casa.`; } },
      { id: 'separar', rotulo: () => 'Separar', efeito: 'Uma semana de choro; cada um com a sua turma', faz: c => { const [f, q] = falante(c); mudaQuem(c, f, 3, 13, -6); return `${q.nome} fez uma amizade que ${f.nome} não conhece. Isso nunca tinha acontecido.`; } },
      { id: 'perguntar', rotulo: () => 'Perguntar às crianças', efeito: 'A resposta pode não ser a mesma', faz: c => { const [f, q] = falante(c); mudaQuem(c, f, 1, 8, -2); return `${f.nome} disse "na mesma". ${q.nome} esperou ${irmaoDe(f)} sair e disse "separado".`; } }
    ], sozinho: c => { const [f, q] = falante(c); mudaQuem(c, f, 1, 5, -5); return `A escola decidiu sem você: ${f.nome} e ${q.nome} ficaram em turmas diferentes.`; } },
  { id: 'trocaram', de: 8, ate: 13, quando: c => c.igual, titulo: 'Trocaram de lugar na prova', sobre: 'E o professor descobriu',
    texto: c => `${c.a.nome} fez a prova de matemática com o nome de ${c.b.nome}. O professor só percebeu porque a letra melhorou.`,
    ops: [
      { id: 'castigo', rotulo: c => `Pôr ${os(c)} de castigo`, efeito: 'Justo; a dupla se une contra você', faz: c => { muda(c, -2, -2, 6); perto(c, c.a, -2, 3); perto(c, c.b, -2, 3); return 'Do quarto, só se ouvia risada.'; } },
      { id: 'rir', rotulo: () => 'Rir primeiro, conversar depois', efeito: 'Passam a contar mais coisas a você', faz: c => { muda(c, 4, 4, 4); perto(c, c.a, 3); perto(c, c.b, 3); return `A matemática continua sendo problema de uma pessoa só. Agora você sabe de quem.`; } },
      { id: 'refazer', rotulo: c => `Pedir outra prova para ${c.b.nome}`, efeito: 'Sem disfarce; a nota é a de verdade', faz: c => { muda(c, -2, 8, -3); return `${c.b.nome} tirou cinco. Foi com o nome certo na folha.`; } }
    ], sozinho: c => { muda(c, -1, -4, 4); return `A escola resolveu a troca da prova com um bilhete. ${c.a.nome} e ${c.b.nome} juraram que foi a última vez.`; } },
  { id: 'comparar', de: 9, ate: 13, titulo: 'Os dois boletins na mesma mesa', sobre: 'Chegaram juntos',
    texto: c => { const [m, p] = melhor(c); return `O de ${m.nome} é quase todo dez. O de ${p.nome}, não. A família inteira está na sala.`; },
    ops: [
      { id: 'separado', rotulo: () => 'Ver um de cada vez, em particular', efeito: 'Cada boletim é de uma pessoa', faz: c => { muda(c, 6, 9, 2); return `${melhor(c)[1].nome} explicou a nota vermelha antes de você perguntar.`; } },
      { id: 'exemplo', rotulo: () => 'Usar o melhor como exemplo', efeito: 'A nota pode subir; a mágoa também', faz: c => { const [m, p] = melhor(c); mudaQuem(c, m, 4, -13, -9); const x = garantirVida(p); x.aptidao = Math.min(1, x.aptidao + 0.03); perto(c, p, -3, 5); return `${p.nome} estudou o mês inteiro. Também parou de sentar perto d${o(m)} irm${flex(m.genero, 'ão', 'ã', 'ane')}.`; } },
      { id: 'forte', rotulo: c => `Perguntar a ${melhor(c)[1].nome} do que gosta`, efeito: 'Descobre outra coisa; as notas ficam', faz: c => { const [m, p] = melhor(c); mudaQuem(c, m, 0, 12, 1); perto(c, p, 4); return `${p.nome} mostrou um caderno que ninguém tinha visto.`; } }
    ], sozinho: c => { const [m, p] = melhor(c); mudaQuem(c, m, 1, -6, -2); return `Uma tia leu os dois boletins em voz alta. ${p.nome} saiu da sala no meio.`; } },
  { id: 'cabelo', de: 12, ate: 16, quando: c => c.igual, titulo: c => `${c.b.nome} cortou o cabelo`, sobre: 'Curto, sem avisar ninguém',
    texto: c => `${c.b.nome} cansou de ouvir "qual dos dois é você?". ${c.a.nome} viu o cabelo no chão do banheiro e levou para o lado pessoal.`,
    ops: [
      { id: 'elogiar', rotulo: () => 'Elogiar o corte', efeito: c => `${c.b.nome} se sente gente; ${c.a.nome} fica de fora`, faz: c => { muda(c, -4, 12, -5); return `${c.b.nome} passou a semana passando a mão na nuca. Ninguém mais trocou os nomes.`; } },
      { id: 'dupla', rotulo: c => `Conversar com ${c.a.nome} primeiro`, efeito: 'Segura a mágoa; o corte fica sem comentário', faz: c => { muda(c, 8, 2, 4); return `${c.a.nome} disse: "Parece que cortou de mim". No dia seguinte, ajudou a acertar a franja.`; } }
    ], sozinho: c => { muda(c, -3, 6, -4); return `${c.b.nome} cortou o cabelo para não ser mais confundid${o(c.b)}. ${c.a.nome} demorou meses para comentar.`; } },
  { id: 'passou', de: 15, ate: 17, titulo: 'Só um dos dois passou', sobre: 'A mesma escola, a mesma prova',
    texto: c => { const [m, p] = melhor(c); return `O nome de ${m.nome} está na lista. O de ${p.nome}, não. ${Os(c)} leram ao mesmo tempo.`; },
    ops: [
      { id: 'festa', rotulo: c => `Comemorar com ${melhor(c)[0].nome}`, efeito: 'Quem ficou de fora vai lembrar', faz: c => { const [m, p] = melhor(c); mudaQuem(c, m, 10, -14, -10); return `Teve bolo. ${p.nome} comeu em pé, na cozinha.`; } },
      { id: 'sair', rotulo: c => `Sair com ${melhor(c)[1].nome}`, efeito: 'A comemoração fica para depois', faz: c => { const [m, p] = melhor(c); mudaQuem(c, m, -6, 12, 2); perto(c, p, 4); return `Vocês andaram sem destino. Na volta, ${p.nome} já falava do ano que vem.`; } },
      { id: 'falar', rotulo: () => 'Juntar a dupla e falar claro', efeito: c => (c.par!.laco >= 55 ? 'Difícil; a cumplicidade ajuda' : 'Difícil; a dupla anda distante'), faz: c => { const [m] = melhor(c); if (c.par!.laco >= 55) { muda(c, 4, 4, 9); return `${m.nome} foi quem disse primeiro: "Eu não sei ir sem você".`; } muda(c, 1, -3, -5); return 'Ninguém gritou. Cada um foi para um lado da casa.'; } }
    ], sozinho: c => { const [m, p] = melhor(c); mudaQuem(c, m, 2, -7, -5); return `${m.nome} passou na prova e ${p.nome} não. Em casa, ninguém soube o que dizer.`; } },
  { id: 'mesma', de: 14, ate: 17, titulo: 'Gostam da mesma pessoa', sobre: 'Um soube pelo outro', quando: c => c.a.genero === c.b.genero,
    texto: c => `${c.a.nome} contou primeiro. ${c.b.nome} ficou em silêncio, e foi assim que ${o(c.a)} outr${o(c.b)} soube.`,
    ops: [
      { id: 'fora', rotulo: () => 'Não se meter', efeito: 'A cumplicidade decide', faz: c => { if (c.par!.laco >= 60) { muda(c, 2, 2, 5); return `Fizeram um pacto: ninguém. A pessoa nunca soube de nada.`; } muda(c, -2, -4, -11); return 'Ficaram três meses sem se falar no café da manhã.'; } },
      { id: 'ouvir', rotulo: () => 'Ouvir cada lado', efeito: 'Aproxima você; a disputa segue', faz: c => { muda(c, 5, 5, -3); perto(c, c.a, 3); perto(c, c.b, 3); return 'Você ouviu a mesma história duas vezes, com finais diferentes.'; } }
    ], sozinho: c => { muda(c, -1, -2, -5); return `${c.a.nome} e ${c.b.nome} gostaram da mesma pessoa. Nenhum dos lados saiu ganhando.`; } },
  { id: 'longe', de: 19, ate: 26, titulo: c => `${c.b.nome} quer morar longe`, sobre: c => `${c.a.nome} ainda não sabe`,
    texto: c => `Pela primeira vez, um plano que não inclui ${irmaoDe(c.a)}. ${c.b.nome} pediu que você guardasse segredo até o fim do mês.`,
    ops: [
      { id: 'guardar', rotulo: () => 'Guardar o segredo', efeito: c => `${c.b.nome} confia mais; ${c.a.nome} pode se magoar`, faz: c => { muda(c, -5, 7, -4); perto(c, c.b, 4); perto(c, c.a, -1, 4); return `${c.a.nome} soube por último e perguntou desde quando você sabia.`; } },
      { id: 'contar', rotulo: () => 'Pedir que conte hoje', efeito: 'Dói agora; poupa a dupla depois', faz: c => { muda(c, 3, 1, 5); return `Conversaram até de madrugada. ${c.a.nome} ajudou a fazer a lista do que levar.`; } }
    ], sozinho: c => { muda(c, -3, 1, -5); return `${c.b.nome} contou que ia morar longe no meio de um almoço. ${c.a.nome} se levantou da mesa.`; } },
  { id: 'briga', de: 22, ate: 45, titulo: 'Pararam de se falar', sobre: 'Cada um conta de um jeito', quando: c => c.par!.laco < 55,
    texto: c => `Começou com uma dívida pequena ou com uma frase no aniversário, depende de quem conta. ${c.a.nome} e ${c.b.nome} não se falam há meses.`,
    ops: [
      { id: 'mesa', rotulo: c => `Chamar ${os(c)} para a mesma mesa`, efeito: 'Pode acabar ali; pode piorar', faz: c => { if (c.r.chance(0.35 + c.par!.laco / 140)) { muda(c, 3, 3, 18); return 'Discutiram até a sobremesa. Depois lavaram a louça lado a lado.'; } muda(c, -2, -2, -6); perto(c, c.a, 0, 4); perto(c, c.b, 0, 4); return 'Foram embora em carros separados, antes do café.'; } },
      { id: 'cada', rotulo: () => 'Visitar cada um na sua casa', efeito: 'Ninguém escolhe lado; a briga segue', faz: c => { muda(c, 5, 5, 3); perto(c, c.a, 2); perto(c, c.b, 2); return `Na casa de ${c.a.nome}, a foto da dupla continua na estante. Na de ${c.b.nome}, também.`; } }
    ], sozinho: c => { muda(c, 0, 0, c.r.chance(0.4) ? 10 : -4); return `${c.a.nome} e ${c.b.nome} passaram o ano sem se falar direito.`; } },
  { id: 'festa40', de: 30, ate: 60, titulo: 'O aniversário da dupla', sobre: 'Pela primeira vez, festas separadas',
    texto: c => `${c.a.nome} e ${c.b.nome} marcaram para a mesma noite, em casas diferentes. ${Os(c)} contam com você.`,
    ops: [
      { id: 'duas', rotulo: () => 'Passar nas duas', efeito: 'Meia festa em cada; cansa', faz: c => { muda(c, 4, 4, 0); sente(c, 1, 2); perto(c, c.a, 2); perto(c, c.b, 2); return 'Você cantou parabéns duas vezes e não jantou em nenhuma.'; } },
      { id: 'juntar', rotulo: () => 'Propor uma festa só', efeito: c => (c.par!.laco >= 45 ? 'A dupla costuma topar' : 'A dupla anda distante'), faz: c => { if (c.par!.laco >= 45) { muda(c, 2, 2, 10); sente(c, 4, 0); return 'Um bolo, metade de cada. Alguém achou a foto dos cinco anos para comparar.'; } muda(c, -2, -2, -2); return 'Os dois lados disseram que iam pensar. Ninguém respondeu.'; } }
    ], sozinho: () => 'As duas festas foram na mesma noite. Você acabou ficando em casa.' }
];
const melhor = (c: Ctx70): [Pessoa, Pessoa] => (garantirVida(c.a).aptidao >= garantirVida(c.b).aptidao ? [c.a, c.b] : [c.b, c.a]);
/** Um avô ou avó das crianças que possa vir. */
function avo(v: Vida): Pessoa | undefined {
  const x = Object.values(v.vinculos).filter(y => (y.parentesco === 'mae' || y.parentesco === 'pai' || y.parentesco === 'sogro') && !y.ruptura && y.proximidade >= 35 && v.pessoas[y.pessoaId]?.vivo && v.pessoas[y.pessoaId].saude >= 30).sort((a, b) => b.proximidade - a.proximidade)[0];
  return x && v.pessoas[x.pessoaId];
}

/* ------------------------------------------------------------------ Você e o seu gêmeo (`a` é ele ou ela) */
const longe = (c: Ctx70) => c.a.municipioId !== c.v.moradia.municipioId;
const EU70: Situacao70[] = [
  { id: 'nome', de: 4, ate: 8, titulo: c => `Chamaram você de ${c.a.nome}`, sobre: 'De novo', quando: c => c.igual,
    texto: c => `A professora olhou para você e disse "${c.a.nome}". A turma inteira esperou a resposta.`,
    ops: [
      { id: 'corrigir', rotulo: () => 'Dizer o seu nome', efeito: 'Você é você; todo mundo olha', faz: c => { mudaEu(c, 0, 9); sente(c, 1, 1); return 'Ela pediu desculpa e errou de novo na sexta.'; } },
      { id: 'responder', rotulo: c => `Responder como ${c.a.nome}`, efeito: 'Vira brincadeira da dupla', faz: c => { mudaEu(c, 7, -4); sente(c, 3, 0); return `${c.a.nome} quase engasgou de rir na outra fileira.`; } }
    ], sozinho: c => { mudaEu(c, 1, -3); return `Você passou o ano respondendo pelos dois nomes, o seu e o de ${c.a.nome}.`; } },
  { id: 'comparam', de: 6, ate: 12, titulo: 'Comparam vocês dois', sobre: 'No almoço de família',
    texto: c => `"${c.a.nome} já lê sem ajuda. E você?" Alguém riu. ${c.a.nome} olhou para o prato.`,
    ops: [
      { id: 'mostrar', rotulo: () => 'Mostrar uma coisa que é só sua', efeito: 'Mais você; pode sair torto', faz: c => { mudaEu(c, 0, 9); sente(c, 2, 0); return 'Você mostrou o desenho da sua coleção de insetos. Dois tios saíram da mesa.'; } },
      { id: 'defender', rotulo: c => `Dizer que ${c.a.nome} ajuda você`, efeito: 'Aproxima vocês; a conta fica com você', faz: c => { mudaEu(c, 9, -4); perto(c, c.a, 4); return `De noite, ${c.a.nome} empurrou metade da sobremesa para o seu lado.`; } },
      { id: 'sair', rotulo: () => 'Sair da mesa', efeito: 'Alivia; ninguém pergunta por quê', faz: c => { mudaEu(c, -4, 2); sente(c, -2, -2); return 'O quintal estava mais fresco. Demoraram a sentir a sua falta.'; } }
    ], sozinho: c => { mudaEu(c, -2, -5); sente(c, -2, 1); return `Passaram o ano comparando você com ${c.a.nome}.`; } },
  { id: 'lugar', de: 9, ate: 16, titulo: 'Trocar de lugar?', sobre: c => `A ideia foi de ${c.a.nome}`, quando: c => c.igual && c.a.vivo,
    texto: c => `${c.a.nome} tem prova oral amanhã e está com medo. Você sabe a matéria. O rosto é o mesmo.`,
    ops: [
      { id: 'trocar', rotulo: () => 'Trocar por um dia', efeito: 'Aproxima vocês; dá problema se descobrirem', faz: c => { if (c.r.chance(0.55)) { mudaEu(c, 11, -3); sente(c, 5, 0); perto(c, c.a, 5); return `Ninguém percebeu. ${c.a.nome} tirou nove, e a nota foi sua.`; } mudaEu(c, 6, -2); sente(c, -3, 6); perto(c, c.a, 3); return `Você respondeu quando chamaram o seu próprio nome. ${Os(c)} foram parar na direção.`; } },
      { id: 'estudar', rotulo: c => `Estudar com ${c.a.nome} a noite toda`, efeito: 'Cansa; a nota é de quem fez', faz: c => { mudaEu(c, 6, 3); sente(c, 1, 3); return `${c.a.nome} passou raspando e mostrou a prova para todo mundo.`; } },
      { id: 'nao', rotulo: () => 'Dizer que não', efeito: 'Você fica fora disso; vira uma mágoa', faz: c => { mudaEu(c, -7, 6); perto(c, c.a, -3, 5); return `${c.a.nome} foi mal e não contou a nota. Você soube pela lista.`; } }
    ], sozinho: c => { mudaEu(c, -1, 1); return `${c.a.nome} pediu para trocar de lugar com você na prova. Você enrolou até passar o dia.`; } },
  { id: 'passou', de: 15, ate: 19, titulo: 'Só um de vocês passou', sobre: 'A mesma prova, no mesmo dia', quando: c => c.a.vivo,
    texto: c => (euPassei(c) ? `O seu nome está na lista. O de ${c.a.nome}, não.` : `O nome de ${c.a.nome} está na lista. O seu, não.`),
    ops: [
      { id: 'abraco', rotulo: c => (euPassei(c) ? `Procurar ${c.a.nome} antes de comemorar` : `Dar parabéns a ${c.a.nome} na hora`), efeito: 'Aproxima vocês; o que você sente fica para depois', faz: c => { mudaEu(c, 10, 2); perto(c, c.a, 5); sente(c, -1, 1); return euPassei(c) ? `${c.a.nome} disse "vai lá" e fechou a porta devagar. No sábado, foi com você comprar o caderno.` : `${c.a.nome} segurou o abraço mais tempo do que precisava.`; } },
      { id: 'seu', rotulo: c => (euPassei(c) ? 'Comemorar do seu jeito' : 'Pedir um tempo só seu'), efeito: 'É a sua vida; a dupla sente', faz: c => { mudaEu(c, -7, 10); sente(c, euPassei(c) ? 5 : 1, -2); return euPassei(c) ? `Você comemorou. ${c.a.nome} apareceu no fim, com um sorriso ensaiado.` : 'Você passou uma semana sem falar da prova. Depois montou o seu próprio plano.'; } }
    ], sozinho: c => { mudaEu(c, -4, 0); return `Só ${euPassei(c) ? 'você' : c.a.nome} passou na prova. Em casa, o assunto virou silêncio.`; } },
  { id: 'distancia', de: 20, ate: 45, titulo: c => `Faz tempo que você não vê ${c.a.nome}`, sobre: 'Só se falam em data', quando: c => c.a.vivo && !c.v.vinculos[c.a.id]?.convivio.includes('casa'),
    texto: c => `Vocês dividiram a barriga, o quarto e a bicicleta. Agora ${longe(c) ? 'é preciso marcar com mês de antecedência' : 'moram na mesma cidade e não se veem'}.`,
    ops: [
      { id: 'ir', rotulo: () => 'Aparecer sem avisar', efeito: 'Aproxima vocês', disp: c => (c.v.justica?.prisao ? bloqueio('incompativel', 'Na prisão, não.') : PERMITIDO), faz: c => { mudaEu(c, 11, 0); perto(c, c.a, 7); sente(c, 4, -2); return `${c.a.nome} abriu a porta com a mesma camisa que você. Nenhum dos dois comentou.`; } },
      { id: 'escrever', rotulo: () => 'Escrever uma carta comprida', efeito: 'Aproxima um pouco; dá para fazer de qualquer lugar', faz: c => { mudaEu(c, 6, 3); perto(c, c.a, 4); return `A resposta veio numa folha só: "Eu ia te escrever a mesma coisa".`; } },
      { id: 'deixar', rotulo: () => 'Deixar assim', efeito: 'Mais espaço para você; a distância cresce', faz: c => { mudaEu(c, -10, 6); perto(c, c.a, -4); return 'Os meses passaram. No espelho, às vezes, parece que alguém está esperando.'; } }
    ], sozinho: c => { mudaEu(c, -6, 1); perto(c, c.a, -2); return `Você e ${c.a.nome} se falaram duas vezes no ano, as duas por causa dos outros.`; } },
  { id: 'dinheiro', de: 28, ate: 60, titulo: c => `${c.a.nome} pediu dinheiro`, sobre: 'Nunca tinha pedido', quando: c => c.a.vivo,
    texto: c => `É para fechar um buraco que ${c.a.nome} não quis explicar. Disse só: "Você ia entender se fosse você".`,
    ops: [
      { id: 'dar', rotulo: () => 'Emprestar sem perguntar', efeito: c => `Pode não voltar; ${c.a.nome} não esquece`, disp: c => vereditoDePagar(c.v, preco(c.v, 3000)), faz: c => { cobrar(c, 3000, `Empréstimo a ${c.a.nome}`); mudaEu(c, 9, 0); perto(c, c.a, 6); lembrarCom(c.v, c.a.id, 'Você emprestou dinheiro sem perguntar para quê.', 'apoio', 2); return `${c.a.nome} ligou para agradecer e ficou um tempo sem falar nada. Você também.`; } },
      { id: 'saber', rotulo: () => 'Perguntar o que houve', efeito: 'Sem dinheiro; aproxima se houver confiança', faz: c => { if (c.eu!.laco >= 50) { mudaEu(c, 7, 2); perto(c, c.a, 3); return `Era uma dívida antiga. Vocês fizeram as contas na mesa da cozinha.`; } mudaEu(c, -5, 2); perto(c, c.a, -2, 4); return `${c.a.nome} disse "deixa" e mudou de assunto.`; } },
      { id: 'nao', rotulo: () => 'Dizer que não dá', efeito: 'Seu dinheiro fica; vira uma mágoa', faz: c => { mudaEu(c, -9, 4); perto(c, c.a, -4, 6); return `${c.a.nome} disse que tudo bem, com a voz que você usa quando não está tudo bem.`; } }
    ], sozinho: c => { mudaEu(c, -5, 0); perto(c, c.a, -2, 3); return `${c.a.nome} pediu dinheiro, e você demorou tanto a responder que virou uma resposta.`; } },
  { id: 'aniversario', de: 35, ate: 90, titulo: 'O dia de vocês dois', sobre: 'O mesmo dia, desde sempre', quando: c => c.a.vivo && !c.v.justica?.prisao,
    texto: c => `Apareceu uma foto antiga: duas crianças, um bolo. Nem ${c.a.nome} soube dizer quem era quem.`,
    ops: [
      { id: 'juntos', rotulo: c => `Passar o dia com ${c.a.nome}`, efeito: 'Aproxima vocês; as outras pessoas esperam', faz: c => { mudaEu(c, 9, 0); perto(c, c.a, 6); sente(c, 5, -2); return 'Foram ao lugar da foto. Virou um estacionamento. Tiraram outra, no mesmo ângulo.'; } },
      { id: 'proprio', rotulo: () => 'Fazer uma festa só sua', efeito: 'Pela primeira vez, um parabéns só para você', faz: c => { mudaEu(c, -4, 10); sente(c, 4, 0); return `O bolo tinha um nome só. ${c.a.nome} ligou à meia-noite, como sempre.`; } }
    ], sozinho: c => { mudaEu(c, -1, 0); return `No aniversário, você e ${c.a.nome} trocaram a mesma mensagem no mesmo minuto.`; } },
  { id: 'perda', de: 5, ate: 120, titulo: c => `Sem ${c.a.nome}`, sobre: 'O primeiro aniversário sozinho', quando: c => !c.a.vivo,
    texto: c => `${c.igual ? `Todo espelho mostra ${c.a.nome} um pouco mais velh${o(c.a)}.` : `A data do bolo continua sendo de vocês dois.`} As pessoas olham para você e baixam a voz.`,
    ops: [
      { id: 'data', rotulo: () => 'Manter o costume do aniversário', efeito: 'Dói; a lembrança fica por perto', faz: c => { sente(c, 2, 2); mudaEu(c, 6, 0); return `Você pôs duas velas. Soprou uma e deixou a outra acabar sozinha.`; } },
      { id: 'contar', rotulo: c => `Contar histórias de ${c.a.nome}`, efeito: 'Alivia; a família passa a falar também', faz: c => { sente(c, 5, -5); mudaEu(c, 3, 4); return `Todo mundo tinha uma história em que trocava vocês dois. Você não conhecia metade.`; } },
      { id: 'silencio', rotulo: () => 'Passar o dia sem ninguém', efeito: 'É o que você aguenta agora', faz: c => { sente(c, -2, -3); mudaEu(c, 0, 6); return 'Você desligou o telefone e andou até ficar tarde.'; } }
    ], sozinho: c => { sente(c, -3, 2); return `O aniversário passou sem ${c.a.nome}. Ninguém soube se devia dar parabéns.`; } }
];
/** Quem passou na prova: fixado pela vida, não pela resposta. */
const euPassei = (c: Ctx70) => c.v.mente.cognicao / 50 - 1 + rngDe(c.v.id, 'gemeos70', 'prova', c.a.id).normal() * 0.4 >= garantirVida(c.a).aptidao;

/* ------------------------------------------------------------------ Leituras */
export interface Lido70 { id: string; titulo: string; sobre: string; texto: string; ops: { id: string; rotulo: string; efeito: string }[] }
const ctxPar = (v: Vida, p: ParGemeos70): Ctx70 | undefined => {
  const a = v.pessoas[p.a], b = v.pessoas[p.b];
  return a && b ? { v, a, b, g: generoDaDupla70(a, b), par: p, r: rngDe(v.id, 'gemeos70', p.a, p.caso?.id ?? '', p.caso?.t ?? 0), igual: !!a.identico70 } : undefined;
};
/** O seu irmão gêmeo (vivo ou não), se ainda está no registro da vida. */
export const meuGemeo70 = (v: Vida): Pessoa | undefined => (v.eu.gemeoDe ? v.pessoas[v.eu.gemeoDe] : undefined);
const ctxEu = (v: Vida): Ctx70 | undefined => {
  const a = meuGemeo70(v), e = v.gemeos70?.eu;
  return a && e ? { v, a, b: a, g: ge(v) === 'feminino' && a.genero === 'feminino' ? 'feminino' : 'masculino', eu: e, r: rngDe(v.id, 'gemeos70', 'eu', e.caso?.id ?? '', e.caso?.t ?? 0), igual: !!v.eu.identico70 } : undefined;
};
const ctxDe = (v: Vida, par: string): Ctx70 | undefined => { if (par === 'eu') return ctxEu(v); const p = v.gemeos70?.pares.find(x => x.a === par); return p && ctxPar(v, p); };
const acharSituacao = (par: string, id: string | undefined) => (par === 'eu' ? EU70 : FILHOS70).find(x => x.id === id);
export const paresDeFilhos70 = (v: Vida): ParGemeos70[] => (v.gemeos70?.pares ?? []).filter(p => v.pessoas[p.a] && v.pessoas[p.b]);

/** A situação aberta desta dupla, em palavras. */
export function situacaoAberta70(v: Vida, par: string): Lido70 | undefined {
  const c = ctxDe(v, par), s = acharSituacao(par, (par === 'eu' ? c?.eu?.caso : c?.par?.caso)?.id);
  if (!c || !s) return undefined;
  const d = (x: string) => daDupla(c, x);
  return { id: s.id, titulo: d(t(s.titulo)(c)), sobre: d(t(s.sobre)(c)), texto: d(s.texto(c)), ops: s.ops.map(x => ({ id: x.id, rotulo: d(x.rotulo(c)), efeito: d(t(x.efeito)(c)) })) };
}
/** Uma frase para o jeito de cada um, do temperamento e da idade: dois rostos iguais, dois jeitos. */
export function jeitoDoGemeo70(v: Vida, p: Pessoa, outro: Pessoa): string {
  const i = idadePessoa(v, p), k = (['extroversao', 'responsabilidade', 'abertura', 'estabilidade', 'afabilidade'] as const).map(x => ({ x, d: p.temperamento[x] - outro.temperamento[x] })).sort((a, b) => Math.abs(b.d) - Math.abs(a.d))[0];
  const alto = k.d >= 0;
  if (i < 2) return { extroversao: alto ? 'Ri para qualquer um' : 'Estranha colo novo', responsabilidade: alto ? 'Come na hora certa' : 'Troca o dia pela noite', abertura: alto ? 'Quer pegar tudo' : 'Só dorme com a mesma manta', estabilidade: alto ? 'Dorme a noite toda' : 'Acorda a casa inteira', afabilidade: alto ? 'Só quer colo' : 'Reclama de tudo' }[k.x];
  if (i < 12) return { extroversao: alto ? 'Fala por dois' : 'Observa antes de entrar', responsabilidade: alto ? 'Arruma a mochila de véspera' : 'Perde um casaco por mês', abertura: alto ? 'Desenha em tudo' : 'Pede sempre o mesmo prato', estabilidade: alto ? 'Cai e levanta sem chorar' : 'Sente tudo em dobro', afabilidade: alto ? 'Divide o lanche' : 'Quer ganhar sempre' }[k.x];
  if (i < 18) return { extroversao: alto ? 'Vive na rua com a turma' : 'Escreve e não mostra', responsabilidade: alto ? 'Estuda sem ninguém mandar' : 'Deixa tudo para domingo', abertura: alto ? 'Muda de ideia toda semana' : 'Já sabe o que quer', estabilidade: alto ? 'Nada tira do sério' : 'Bate a porta', afabilidade: alto ? 'Resolve a briga dos outros' : 'Discute até a sobremesa' }[k.x];
  return { extroversao: alto ? 'Conhece todo mundo' : 'Prefere pouca gente', responsabilidade: alto ? 'Chega antes da hora' : 'Vive de improviso', abertura: alto ? 'Sempre num plano novo' : 'Gosta do que já conhece', estabilidade: alto ? 'A calma da dupla' : 'Leva tudo a peito', afabilidade: alto ? 'Liga para saber de todos' : 'Diz o que pensa' }[k.x];
}
export const lacoEmPalavras70 = (n: number): string => (n >= 75 ? 'Inseparáveis' : n >= 55 ? 'Cúmplices' : n >= 35 ? 'Cada um no seu canto' : 'Distantes');
export const vistoEmPalavras70 = (n: number): string => (n >= 70 ? 'Muito' : n >= 45 ? 'Quase sempre' : n >= 28 ? 'Às vezes' : 'Quase nunca');

/* ------------------------------------------------------------------ Decidir */
export function dispGemeos70(v: Vida, op: OpGemeos70): Veredito {
  const c = ctxDe(v, op.par), aberto = op.par === 'eu' ? c?.eu?.caso : c?.par?.caso, s = acharSituacao(op.par, op.caso);
  const x = s?.ops.find(y => y.id === op.opcao);
  if (!c || !aberto || aberto.id !== op.caso || !x) return bloqueio('impossivel', 'Isso já passou.');
  return x.disp ? x.disp(c) : PERMITIDO;
}
export function fazerGemeos70(v: Vida, op: OpGemeos70): string {
  const c = ctxDe(v, op.par)!, s = acharSituacao(op.par, op.caso)!, dono = op.par === 'eu' ? c.eu! : c.par!;
  const texto = daDupla(c, s.ops.find(x => x.id === op.opcao)!.faz(c));
  dono.feitos[s.id] = op.opcao;
  dono.caso = undefined;
  escrever(v, { texto, relevancia: 'cotidiano', tema: op.par === 'eu' ? 'familia' : 'filhos', escolha: true, pessoas: op.par === 'eu' ? [c.a.id] : [c.a.id, c.b.id] });
  return texto;
}

/* ------------------------------------------------------------------ O ano */
function abrir(c: Ctx70, dono: { feitos: Record<string, string>; caso?: Caso70 }, lista: Situacao70[], i: number, chance: number, chave: string): void {
  const r = rngDe(c.v.id, 'gemeos70', 'abre', chave, c.v.t);
  const xs = lista.filter(s => i >= s.de && i <= s.ate && dono.feitos[s.id] === undefined && (!s.quando || s.quando(c)));
  // A última chance de uma situação de criança pesa mais: a idade dela passa.
  if (!xs.length || !r.chance(chance)) return;
  dono.caso = { id: r.weighted(xs, s => 1 + 2 / (1 + s.ate - i))!.id, t: c.v.t };
}
function resolverSozinho(c: Ctx70, dono: { feitos: Record<string, string>; caso?: Caso70 }, lista: Situacao70[], tema: 'familia' | 'filhos'): void {
  const s = lista.find(x => x.id === dono.caso!.id);
  if (s) { dono.feitos[s.id] = 'sozinho'; escrever(c.v, { texto: daDupla(c, s.sozinho(c)), relevancia: 'cotidiano', tema, pessoas: c.eu ? [c.a.id] : [c.a.id, c.b.id] }); }
  dono.caso = undefined;
}
/** Aos 18, o que cada um viveu vira jeito: a segurança e a facilidade para aprender (pouco), e a relação com você. */
function virarAdultos(c: Ctx70): void {
  const p = c.par!;
  p.adultos = c.v.t;
  for (const [x, n] of [[c.a, p.va], [c.b, p.vb]] as [Pessoa, number][]) {
    const k = (n - 50) / 50, vida = garantirVida(x);
    x.temperamento.estabilidade = Math.max(-1, Math.min(1, Math.round((x.temperamento.estabilidade + k * 0.22) * 100) / 100));
    vida.aptidao = Math.max(-1, Math.min(1, Math.round((vida.aptidao + k * 0.08) * 100) / 100));
    perto(c, x, Math.round(k * 8), k < -0.4 ? 6 : 0);
    if (n >= 68) lembrarCom(c.v, x.id, 'Cresceu sabendo que você enxergava uma pessoa, e não metade de uma dupla.', 'apoio', 2);
    else if (n <= 32) lembrarCom(c.v, x.id, 'Cresceu sentindo que era só metade de uma dupla.', 'distancia', 2);
  }
  escrever(c.v, { texto: daDupla(c, `${c.a.nome} e ${c.b.nome} fizeram 18. ${p.laco >= 65 ? 'Continuam terminando as frases um do outro.' : p.laco >= 40 ? 'Cada vida vai para um lado, com o telefone no meio.' : 'Mal combinaram a foto.'}`), relevancia: 'biografia', tema: 'filhos', tom: p.laco >= 40 ? 'bom' : 'neutro', pessoas: [c.a.id, c.b.id] });
}

export function anoDosGemeos70(v: Vida, _r?: Rng): void {
  if (v.morte) return;
  // Os seus filhos: a dupla entra no registro quando os dois já têm nome.
  for (const f of filhos(v)) {
    const q = gemeoDe70(v, f);
    if (!q || !f.nome || !q.nome || !v.vinculos[q.id]) continue;
    const [a, b] = emOrdem70(f, q), g = (v.gemeos70 ??= { pares: [] });
    if (g.pares.some(p => p.a === a.id || p.b === a.id)) continue;
    const r = rngDe(v.id, 'gemeos70', 'par', a.id);
    g.pares.push({ a: a.id, b: b.id, va: r.int(46, 56), vb: r.int(46, 56), laco: r.int(60, 74) + (a.identico70 ? 6 : 0), feitos: {} });
  }
  for (const p of v.gemeos70?.pares ?? []) {
    const c = ctxPar(v, p);
    if (!c || !c.a.vivo || !c.b.vivo) { p.caso = undefined; continue; }
    if (p.caso && p.caso.t < v.t) resolverSozinho(c, p, FILHOS70, 'filhos');
    const i = idadePessoa(v, c.a);
    if (i >= 18 && p.adultos === undefined) { if (i <= 20) virarAdultos(c); else p.adultos = v.t; }
    if (p.caso || v.vinculos[p.a]?.ruptura || v.vinculos[p.b]?.ruptura) continue;
    // Criança que mora longe de você (ou você preso): a vida dela acontece sem a sua decisão.
    if (i < 18 && (v.justica?.prisao || !v.vinculos[p.a]?.convivio.includes('casa') || !v.vinculos[p.b]?.convivio.includes('casa'))) continue;
    abrir(c, p, FILHOS70, i, i < 1 ? 1 : i < 18 ? 0.55 : 0.16, p.a);
  }
  // Você e o seu gêmeo.
  if (!meuGemeo70(v)) return;
  const e = ((v.gemeos70 ??= { pares: [] }).eu ??= { laco: 68 + (v.eu.identico70 ? 6 : 0), proprio: 50, feitos: {} });
  const c = ctxEu(v)!;
  // Quem se foi muda a pergunta: a que estava aberta some.
  if (e.caso && !c.a.vivo && e.caso.id !== 'perda') e.caso = undefined;
  if (e.caso && e.caso.t < v.t) resolverSozinho(c, e, EU70, 'familia');
  if (e.caso || (v.vinculos[c.a.id]?.ruptura && c.a.vivo)) return;
  const i = idade(v);
  if (!c.a.vivo) { if (i >= 5 && e.feitos.perda === undefined && v.t - (c.a.tMorte ?? v.t) <= 36) e.caso = { id: 'perda', t: v.t }; return; }
  abrir(c, e, EU70, i, i < 18 ? 0.42 : 0.12, 'eu');
  if (e.caso) e.ano = v.t;
}

/** Quais opções dá para escolher agora (o teste e o modo rápido usam). */
export const opcoesAbertas70 = (v: Vida, par: string): string[] => { const s = situacaoAberta70(v, par); return s ? s.ops.filter(x => podeTentar(dispGemeos70(v, { o: 'gemeos70', acao: 'decidir', par, caso: s.id, opcao: x.id }))).map(x => x.id) : []; };

registrarExtra38(['gemeos70'], dispGemeos70 as never, fazerGemeos70 as never);
registrarGanchoDoAno39(anoDosGemeos70);
ESPERAS58.push(v => {
  for (const par of ['eu', ...(v.gemeos70?.pares ?? []).map(p => p.a)]) {
    const s = situacaoAberta70(v, par), quando = par === 'eu' ? v.gemeos70?.eu?.caso?.t : v.gemeos70?.pares.find(p => p.a === par)?.caso?.t;
    if (s) return { id: `gemeos70:${par}:${s.id}:${quando}`, titulo: s.titulo, onde: 'Pessoas' };
  }
  return undefined;
});
