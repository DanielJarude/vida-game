/**
 * VIDA 57 · fase 16 · RELIGIÃO E FÉ: a vida do fiel comum. Modelo: Grupo (a comunidade).
 *
 * O que já existia fica: as crenças (14: a crença, a prática, as celebrações, a jornada, a mudança de fé com o custo na
 * família) e a carreira religiosa (16). Aqui entra a comunidade de quem só frequenta:
 *
 *   frequentar      a comunidade tem gente com nome, e você ocupa um lugar nela (quem chega, quem é da casa, quem
 *                   serve, quem é referência), que sobe com os anos e com o que você faz.
 *   a promessa      feita num aperto, com prazo. Paga, fica na história. Vencida, é lembrada.
 *   a comunidade    ajuda na doença, no desemprego, no luto, na saída da prisão, a quem frequenta.
 *   e cobra         a presença, a contribuição, o casamento, o filho. Cada resposta diz antes o que muda.
 *   sair ou mudar   além do custo na família (14), custa o lugar no grupo e a gente dele.
 *   as palavras     cada tradição com as suas (o catálogo da 14), sem tratar uma como padrão.
 *   a época         no Brasil, até 1976, o terreiro frequentado pode sofrer batida da polícia.
 *
 * Estado: `v.fe57` (opcional).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade, parceiro, vinculosVivos } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { sortearNome } from '../../dados/nomes';
import { paisDaVida } from '../../mundo/vida';
import { CRENCAS14, type Crenca14 } from '../../dados14/crencas/crencas';
import { crencaDe, praticaDe, religiosa } from '../../v14/crencas/crencas';
import { lancar } from '../../sistemas/extrato';
import { orcamento } from '../../sistemas/dinheiro';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import type { OpFe57 } from '../ops57';

/* ------------------------------------------------------------------ as palavras de cada tradição */

export interface Palavras57 { lider: string; irmaos: string; promessa: string; contribuicao: string; servico: string }
const P = (lider: string, irmaos: string, promessa: string, contribuicao: string, servico: string): Palavras57 => ({ lider, irmaos, promessa, contribuicao, servico });
/** Como cada tradição chama quem conduz, quem frequenta, a promessa, a contribuição e o serviço. */
export const PALAVRAS57: Partial<Record<Crenca14, Palavras57>> = {
  catolica: P('o padre', 'a gente da paróquia', 'a promessa', 'o dízimo da paróquia', 'a pastoral'),
  evangelica: P('o pastor', 'os irmãos da igreja', 'o voto', 'o dízimo', 'o ministério'),
  protestante: P('o pastor', 'os irmãos da igreja', 'o voto', 'a oferta', 'o trabalho da igreja'),
  ortodoxa: P('o padre', 'a gente da paróquia', 'a promessa', 'a oferta', 'o serviço da paróquia'),
  espirita: P('o dirigente do centro', 'os companheiros do centro', 'o compromisso', 'a contribuição ao centro', 'o trabalho voluntário do centro'),
  outra_crista: P('quem conduz a congregação', 'os irmãos da congregação', 'o voto', 'a oferta', 'o trabalho da congregação'),
  islamismo: P('o imã', 'os irmãos da mesquita', 'o voto', 'o zakat', 'o trabalho da mesquita'),
  judaismo: P('o rabino', 'a gente da sinagoga', 'o voto', 'a tzedaká', 'o trabalho da comunidade'),
  hinduismo: P('o sacerdote do templo', 'a gente do templo', 'o voto', 'a oferta ao templo', 'o serviço do templo'),
  budismo: P('o monge', 'a gente do templo', 'o voto', 'a doação ao templo', 'o trabalho do templo'),
  sikhismo: P('o granthi', 'a gente do gurdwara', 'o voto', 'a contribuição ao gurdwara', 'o serviço na cozinha do langar'),
  xintoismo: P('o sacerdote do santuário', 'a gente do santuário', 'o voto', 'a oferta ao santuário', 'o trabalho do santuário'),
  tradicao_chinesa: P('o mestre do templo', 'a gente do templo', 'o voto', 'a oferta ao templo', 'o trabalho do templo'),
  candomble: P('quem zela pela casa', 'os filhos da casa', 'a obrigação prometida', 'a ajuda ao terreiro', 'o trabalho da casa'),
  umbanda: P('quem dirige o terreiro', 'os filhos da casa', 'a obrigação prometida', 'a ajuda ao terreiro', 'o trabalho do terreiro'),
  indigena: P('os mais velhos', 'os parentes da comunidade', 'o compromisso', 'a ajuda à comunidade', 'o trabalho da comunidade'),
  outra: P('quem conduz a comunidade', 'a gente da comunidade', 'o voto', 'a contribuição', 'o trabalho da comunidade')
};
export const palavrasDe57 = (c: Crenca14): Palavras57 => PALAVRAS57[c] ?? PALAVRAS57.outra!;

/* ------------------------------------------------------------------ estado */

export type Lugar57 = 'chegando' | 'da_casa' | 'serve' | 'referencia';
export const NOME_DO_LUGAR57: Record<Lugar57, string> = { chegando: 'Quem está chegando', da_casa: 'Gente da casa', serve: 'Quem serve', referencia: 'Uma referência' };
export type Motivo57 = 'doenca' | 'desemprego' | 'luto' | 'prisao' | 'divida';
export type Paga57 = 'jornada' | 'doacao' | 'servico';
export interface Promessa57 { t: number; motivo: Motivo57; paga: Paga57; prazo: number; crenca: Crenca14; cumprida?: number; vencida?: number }
export type Cobranca57 = 'presenca' | 'contribuicao' | 'casamento' | 'filho';
export interface Fe57 {
  /** A comunidade de agora: a tradição, a gente com nome, desde quando. */
  crenca?: Crenca14;
  gente?: { nome: string; papel: 'lider' | 'antigo' | 'amigo' }[];
  desde?: number;
  /** Os anos de frequência regular nesta comunidade, e os de serviço. */
  anos?: number;
  serve?: boolean;
  anosDeServico?: number;
  /** A contribuição mensal combinada (fração da renda). */
  contribui?: number;
  promessas?: Promessa57[];
  ajudas?: { ano: number; motivo: Motivo57; valor: number }[];
  caso?: { tipo: Cobranca57; t: number };
  proximaCobranca?: number;
  /** As comunidades que você deixou. */
  saidas?: { ano: number; crenca: Crenca14; anos: number }[];
  batidas?: number[];
}

const st = (v: Vida): Fe57 => (v.fe57 ??= {});
const gasto = (v: Vida, rotulo: string, valor: number) => { if (valor <= 0) return; v.financas.conta -= valor; lancar(v, rotulo, 'despesa', -valor); };

/** Frequenta de verdade: a prática regular (a rotina da igreja) ou a igreja na rotina do aposentado. */
export const frequenta57 = (v: Vida): boolean => religiosa(crencaDe(v).atual) && !!CRENCAS14[crencaDe(v).atual].pratica && (praticaDe(v) === 'regular' || !!v.velhice57?.rotina.includes('igreja'));
/** O lugar que você ocupa: pelos anos de frequência e de serviço. */
export function lugarNaComunidade57(v: Vida): Lugar57 {
  const x = v.fe57;
  const anos = x?.anos ?? 0, serv = x?.anosDeServico ?? 0;
  return serv >= 8 && anos >= 15 ? 'referencia' : x?.serve || serv >= 2 ? 'serve' : anos >= 3 ? 'da_casa' : 'chegando';
}
export interface Comunidade57 { crenca: Crenca14; lugarDeEncontro: string; palavras: Palavras57; gente: { nome: string; papel: string }[]; lugar: Lugar57; anos: number; frequenta: boolean }
export function comunidade57(v: Vida): Comunidade57 | undefined {
  const c = crencaDe(v).atual;
  const info = CRENCAS14[c];
  if (!religiosa(c) || !info.pratica) return undefined;
  const x = v.fe57;
  const w = palavrasDe57(c);
  const papel = { lider: w.lider, antigo: 'está aqui há mais tempo que todo mundo', amigo: 'senta perto de você' } as const;
  return { crenca: c, lugarDeEncontro: info.lugar ?? 'a comunidade', palavras: w, gente: x?.crenca === c ? (x.gente ?? []).map(g => ({ nome: g.nome, papel: papel[g.papel] })) : [], lugar: lugarNaComunidade57(v), anos: x?.crenca === c ? x.anos ?? 0 : 0, frequenta: frequenta57(v) };
}

/* ------------------------------------------------------------------ a promessa */

/** O aperto de agora (o que justifica uma promessa), ou nada. */
export function apertoDeAgora57(v: Vida): Motivo57 | undefined {
  if (v.justica?.prisao) return 'prisao';
  if (v.corpo.saude < 40) return 'doenca';
  if (vinculosVivos(v).length >= 0 && Object.values(v.pessoas).some(p => !p.vivo && p.tMorte !== undefined && v.t - p.tMorte < 12 && (v.vinculos[p.id]?.proximidade ?? 0) >= 50)) return 'luto';
  if (v.financas.negativado || v.financas.conta < 0) return 'divida';
  if (idade(v) >= 18 && idade(v) < 60 && !v.trabalho.atual && !v.trabalho.aposentadoria && !v.caminhos.negocio) return 'desemprego';
  return undefined;
}
const NOME_DO_MOTIVO: Record<Motivo57, string> = { doenca: 'a doença', desemprego: 'o desemprego', luto: 'o luto', prisao: 'a prisão', divida: 'a dívida' };
export const promessaAberta57 = (v: Vida): Promessa57 | undefined => v.fe57?.promessas?.find(p => p.cumprida === undefined && p.vencida === undefined);
export const promessasVencidas57 = (v: Vida): Promessa57[] => (v.fe57?.promessas ?? []).filter(p => p.vencida !== undefined);
/** O que custa pagar cada promessa. */
export function custoDaPaga57(v: Vida, paga: Paga57, crenca = crencaDe(v).atual): number {
  if (paga === 'jornada') return CRENCAS14[crenca].jornada?.custo ?? 1500;
  if (paga === 'doacao') return Math.max(600, Math.round(orcamento(v).renda * 1.5 / 100) * 100);
  return 0;
}
export function pagaEmPalavras57(v: Vida, paga: Paga57, crenca = crencaDe(v).atual): string {
  const w = palavrasDe57(crenca);
  return paga === 'jornada' ? (CRENCAS14[crenca].jornada?.texto ?? 'uma viagem de fé') : paga === 'doacao' ? `uma doação de ${dinheiro(custoDaPaga57(v, 'doacao', crenca))}` : `um ano inteiro n${w.servico.startsWith('a ') ? 'a' : 'o'} ${w.servico.replace(/^(o|a) /, '')}`;
}
export const PRAZO_DA_PROMESSA57 = 36;

/* ------------------------------------------------------------------ a cobrança */

export interface Saida57 { id: string; texto: string; efeito: string; custo?: number }
export function cobrancaAberta57(v: Vida): { tipo: Cobranca57; titulo: string; texto: string; saidas: Saida57[] } | undefined {
  const c = v.fe57?.caso;
  const com = comunidade57(v);
  if (!c || !com) return undefined;
  const w = com.palavras, L = w.lider.charAt(0).toUpperCase() + w.lider.slice(1);
  const lider = v.fe57?.gente?.find(g => g.papel === 'lider')?.nome;
  const quem = lider ? `${L}, ${lider},` : L;
  if (c.tipo === 'presenca') return { tipo: c.tipo, titulo: 'Sentiram a sua falta', texto: `${quem} perguntou por você: faz tempo que o seu lugar fica vazio.`, saidas: [
    { id: 'voltar', texto: 'Voltar a frequentar toda semana', efeito: 'A prática volta a ser regular. O seu lugar na comunidade fica.' },
    { id: 'explicar', texto: 'Explicar que a vida apertou', efeito: 'Fica como está: a prática de vez em quando. Um ano a menos na conta dos seus anos de casa.' },
    { id: 'calar', texto: 'Não responder', efeito: 'Três anos a menos na conta dos seus anos de casa. Quem senta perto de você se afasta.' }
  ] };
  if (c.tipo === 'contribuicao') { const mes = Math.max(30, Math.round(orcamento(v).renda * 0.03 / 10) * 10); return { tipo: c.tipo, titulo: `Falaram d${w.contribuicao.startsWith('a ') ? 'a' : 'o'} ${w.contribuicao.replace(/^(o|a) /, '')}`, texto: `${quem} falou, sem citar nome, de quem frequenta e não ajuda a manter a casa.`, saidas: [
    { id: 'contribuir', texto: 'Passar a contribuir todo mês', efeito: `${dinheiro(mes)} por mês (3% da sua renda), cobrados uma vez por ano. Conta como serviço.` },
    { id: 'umavez', texto: 'Dar uma vez, o que puder', custo: mes * 3, efeito: `${dinheiro(mes * 3)} saem da conta agora. Fica como está.` },
    { id: 'recusar', texto: 'Dizer que fé não se cobra', efeito: 'Não paga nada. Dois anos a menos na conta dos seus anos de casa.' }
  ] }; }
  if (c.tipo === 'casamento') { const par = parceiro(v)?.p.nome ?? 'quem vive com você'; return { tipo: c.tipo, titulo: 'Perguntaram do casamento', texto: `${quem} perguntou quando você e ${par} vão casar: moram juntos há anos.`, saidas: [
    { id: 'pensar', texto: 'Dizer que vai pensar', efeito: 'Nada muda. A pergunta volta em alguns anos.' },
    { id: 'cortar', texto: 'Dizer que isso é com vocês dois', efeito: `Um ano a menos na conta dos seus anos de casa. ${par} fica sabendo e gosta (proximidade +3).` }
  ] }; }
  return { tipo: c.tipo, titulo: 'Perguntaram do seu filho', texto: `${quem} reparou que o seu filho não aparece, e perguntou se a criança vai crescer sem a comunidade.`, saidas: [
    { id: 'levar', texto: 'Passar a levar', efeito: 'O filho passa a ir com você: proximidade +3 com ele. Conta um ano a mais nos seus anos de casa.' },
    { id: 'escolha', texto: 'Dizer que a escolha vai ser dele', efeito: 'Nada muda na comunidade. Fica dito.' },
    { id: 'cortar', texto: 'Dizer que isso não é assunto deles', efeito: 'Um ano a menos na conta dos seus anos de casa.' }
  ] };
}

/* ------------------------------------------------------------------ as ações */

export function dispFe57(v: Vida, op: OpFe57): Veredito {
  const c = crencaDe(v).atual;
  if (!religiosa(c)) return bloqueio('requisito', 'Isto é de quem tem uma fé.');
  if (op.acao === 'prometer') {
    if (promessaAberta57(v)) return bloqueio('requisito', 'Há uma promessa em aberto: pague essa primeiro.');
    if (!apertoDeAgora57(v)) return bloqueio('requisito', 'Promessa se faz no aperto: na doença, no luto, na dívida, no desemprego, na prisão.');
    if (op.paga === 'servico' && !CRENCAS14[c].pratica) return bloqueio('impossivel', 'Não há comunidade onde servir.');
    return PERMITIDO;
  }
  if (op.acao === 'pagar') {
    const p = promessaAberta57(v) ?? promessasVencidas57(v).find(q => q.cumprida === undefined);
    if (!p) return bloqueio('impossivel', 'Não há promessa para pagar.');
    if (v.justica?.prisao && p.paga !== 'doacao') return bloqueio('requisito', 'Daqui de dentro não dá para pagar essa promessa.');
    const custo = custoDaPaga57(v, p.paga, p.crenca);
    if (v.financas.conta < custo) return bloqueio('requisito', `Custa ${dinheiro(custo)}, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
    return PERMITIDO;
  }
  if (op.acao === 'servir') {
    if (!frequenta57(v)) return bloqueio('requisito', 'Serve quem frequenta toda semana.');
    if (op.liga && (v.fe57?.anos ?? 0) < 1) return bloqueio('requisito', `Pede um ano de frequência; você tem ${v.fe57?.anos ?? 0}.`);
    return PERMITIDO;
  }
  const m = cobrancaAberta57(v);
  if (!m) return bloqueio('impossivel', 'Ninguém cobrou nada.');
  const s = m.saidas.find(q => q.id === op.saida);
  if (!s) return bloqueio('impossivel', 'Essa resposta não existe.');
  if (s.custo && v.financas.conta < s.custo) return bloqueio('requisito', `São ${dinheiro(s.custo)}, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
  return PERMITIDO;
}

export function fazerFe57(v: Vida, op: OpFe57): string {
  const x = st(v);
  const c = crencaDe(v).atual;
  const w = palavrasDe57(c);
  const ano = anoDe(v.t);
  if (op.acao === 'prometer') {
    const motivo = apertoDeAgora57(v)!;
    (x.promessas ??= []).push({ t: v.t, motivo, paga: op.paga, prazo: v.t + PRAZO_DA_PROMESSA57, crenca: c });
    v.mente.estresse = clamp(v.mente.estresse - 6);
    const texto = `N${NOME_DO_MOTIVO[motivo].startsWith('a ') ? 'a' : 'o'} ${NOME_DO_MOTIVO[motivo].replace(/^(o|a) /, '')}, fez ${w.promessa.replace(/^(o|a) /, m => (m === 'a ' ? 'uma ' : 'um '))}: ${pagaEmPalavras57(v, op.paga)}.`;
    escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', escolha: true });
    return `${texto} Tem até ${anoDe(v.t + PRAZO_DA_PROMESSA57)} para pagar. Estresse −6.`;
  }
  if (op.acao === 'pagar') {
    const p = promessaAberta57(v) ?? promessasVencidas57(v).find(q => q.cumprida === undefined)!;
    const custo = custoDaPaga57(v, p.paga, p.crenca);
    gasto(v, 'Promessa paga', custo);
    p.cumprida = ano;
    const atrasada = p.vencida !== undefined;
    v.mente.felicidade = clamp(v.mente.felicidade + (atrasada ? 3 : 5));
    if (p.paga === 'servico') { x.serve = true; x.anosDeServico = (x.anosDeServico ?? 0) + 1; }
    if (p.paga === 'jornada') crencaDe(v).jornada = v.t;
    const texto = `Pagou${atrasada ? `, com ${ano - anoDe(p.prazo)} ${ano - anoDe(p.prazo) === 1 ? 'ano' : 'anos'} de atraso,` : ''} a promessa de ${anoDe(p.t)}: ${pagaEmPalavras57(v, p.paga, p.crenca)}.`;
    escrever(v, { texto, relevancia: 'biografia', tema: 'escolha', tom: 'bom', escolha: true });
    return `${texto} Humor +${atrasada ? 3 : 5}.`;
  }
  if (op.acao === 'servir') {
    x.serve = op.liga;
    if (op.liga) escrever(v, { texto: `Passou a ajudar n${w.servico.startsWith('a ') ? 'a' : 'o'} ${w.servico.replace(/^(o|a) /, '')}.`, relevancia: 'biografia', tema: 'escolha', escolha: true });
    return op.liga ? `Você entrou para ${w.servico}: uma manhã por semana. Cada ano conta para o seu lugar na comunidade; o estresse sobe 1 por ano.` : `Você deixou ${w.servico}.`;
  }
  const tipo = x.caso!.tipo;
  delete x.caso;
  const menos = (n: number) => { x.anos = Math.max(0, (x.anos ?? 0) - n); };
  if (tipo === 'presenca') {
    if (op.saida === 'voltar') { const e = crencaDe(v); e.pratica = 'regular'; if (!v.rotinas.some(r => r.id === 'igreja')) v.rotinas.push({ id: 'igreja', tInicio: v.t, nivel: 1 }); return 'Você voltou ao seu lugar de sempre.'; }
    if (op.saida === 'explicar') { menos(1); return `${w.lider.charAt(0).toUpperCase()}${w.lider.slice(1)} entendeu. O lugar segue lá.`; }
    menos(3); return 'Ninguém perguntou de novo.';
  }
  if (tipo === 'contribuicao') {
    if (op.saida === 'contribuir') { x.contribui = 0.03; return 'A contribuição fica combinada: 3% da renda, cobrados uma vez por ano.'; }
    if (op.saida === 'umavez') { gasto(v, w.contribuicao.charAt(0).toUpperCase() + w.contribuicao.slice(1), Math.max(30, Math.round(orcamento(v).renda * 0.03 / 10) * 10) * 3); return 'Você deu o que pôde.'; }
    menos(2); return 'Você disse o que pensava. Alguns concordaram em silêncio.';
  }
  if (tipo === 'casamento') {
    if (op.saida === 'cortar') { menos(1); const par = parceiro(v); if (par) par.vin.proximidade = clamp(par.vin.proximidade + 3); return 'Você disse que isso era com vocês dois.'; }
    return 'Você disse que ia pensar.';
  }
  if (op.saida === 'levar') { x.anos = (x.anos ?? 0) + 1; for (const q of vinculosVivos(v)) if (q.vin.parentesco === 'filho' && q.vin.convivio.includes('casa')) q.vin.proximidade = clamp(q.vin.proximidade + 3); return 'No domingo seguinte, vocês foram juntos.'; }
  if (op.saida === 'cortar') { menos(1); return 'Você disse que isso não era assunto deles.'; }
  return 'Você disse que a escolha vai ser dele.';
}

/* ------------------------------------------------------------------ o ano */

/** A perseguição aos terreiros no Brasil: até 1976 (o fim do registro policial na Bahia) a batida é um risco de quem frequenta. */
export const terreiroPerseguido57 = (v: Vida, c: Crenca14, ano = anoDe(v.t)): boolean => (c === 'candomble' || c === 'umbanda') && paisDaVida(v) === 'BR' && ano < 1976;

export function viradaDaFe57(v: Vida): void {
  if (v.morte) return;
  const c = crencaDe(v).atual;
  const ano = anoDe(v.t);
  const x0 = v.fe57;
  // Sair ou mudar: o lugar no grupo e a gente dele ficam para trás.
  if (x0?.crenca && x0.crenca !== c) {
    (x0.saidas ??= []).push({ ano, crenca: x0.crenca, anos: x0.anos ?? 0 });
    if ((x0.anos ?? 0) >= 3) {
      v.mente.felicidade = clamp(v.mente.felicidade - 4);
      escrever(v, { texto: `Deixar ${CRENCAS14[x0.crenca].lugar ?? 'a comunidade'} custou: ${x0.gente?.filter(g => g.papel !== 'lider').map(g => g.nome).join(' e ') || 'a gente de lá'} deixou de procurar você, depois de ${x0.anos} anos de casa.`, relevancia: 'biografia', tema: 'amizade', tom: 'ruim' });
    }
    delete x0.crenca; delete x0.gente; delete x0.desde; delete x0.caso; x0.anos = 0; x0.serve = false; x0.anosDeServico = 0; delete x0.contribui;
  }
  // A promessa vencida é lembrada (com ou sem comunidade).
  for (const p of v.fe57?.promessas ?? []) {
    if (p.cumprida !== undefined) continue;
    if (p.vencida === undefined && v.t > p.prazo) {
      p.vencida = ano;
      escrever(v, { texto: `A promessa de ${anoDe(p.t)} venceu sem ser paga: ${pagaEmPalavras57(v, p.paga, p.crenca)}.`, relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
    }
    if (p.vencida !== undefined && ano - p.vencida < 3 && religiosa(c)) v.mente.felicidade = clamp(v.mente.felicidade - 2);
  }
  if (!frequenta57(v)) {
    // Quem deixou de frequentar e tinha lugar: a comunidade sente a falta (uma vez).
    const x = v.fe57;
    if (x?.crenca === c && (x.anos ?? 0) >= 3 && !x.caso && (x.proximaCobranca ?? 0) <= ano) { x.caso = { tipo: 'presenca', t: v.t }; x.proximaCobranca = ano + 4; }
    return;
  }
  const x = st(v);
  const w = palavrasDe57(c);
  if (x.crenca !== c) {
    const r = rngDe(v.id, `fe57:gente:${c}`, v.t);
    const pais = paisDaVida(v);
    const liderMulher = c === 'candomble' || c === 'umbanda' ? r.chance(0.6) : c === 'espirita' || c === 'protestante' || c === 'evangelica' || c === 'budismo' || c === 'outra' || c === 'indigena' ? r.chance(0.25) : false;
    x.crenca = c; x.desde = ano; x.anos = 0;
    x.gente = [
      { nome: sortearNome(r, liderMulher ? 'feminino' : 'masculino', ano - 55, pais).split(' ')[0], papel: 'lider' },
      { nome: `${r.chance(0.6) ? 'dona' : 'seu'} `, papel: 'antigo' },
      { nome: sortearNome(r, r.chance(0.5) ? 'feminino' : 'masculino', ano - idade(v), pais).split(' ')[0], papel: 'amigo' }
    ];
    x.gente[1].nome += sortearNome(r, x.gente[1].nome.startsWith('dona') ? 'feminino' : 'masculino', ano - 75, pais).split(' ')[0];
    x.proximaCobranca = ano + 3;
  }
  const antes = lugarNaComunidade57(v);
  x.anos = (x.anos ?? 0) + 1;
  if (x.serve) { x.anosDeServico = (x.anosDeServico ?? 0) + 1; v.mente.estresse = clamp(v.mente.estresse + 1); }
  if (x.contribui) { const valor = Math.round(orcamento(v).renda * 12 * x.contribui / 10) * 10; if (valor > 0 && v.financas.conta >= valor) gasto(v, w.contribuicao.charAt(0).toUpperCase() + w.contribuicao.slice(1), valor); else if (valor > 0) delete x.contribui; }
  const depois = lugarNaComunidade57(v);
  if (depois !== antes) escrever(v, { texto: depois === 'referencia' ? `Depois de ${x.anos} anos, você virou referência n${(CRENCAS14[c].lugar ?? 'a comunidade').replace(/^(o|a) /, m => m)}: gente nova pergunta por você.`.replace(/ n(o|a) /, (_m, a) => ` n${a} `) : depois === 'da_casa' ? `Depois de três anos, você já é da casa n${(CRENCAS14[c].lugar ?? 'a comunidade').startsWith('a ') ? 'a' : 'o'} ${(CRENCAS14[c].lugar ?? 'a comunidade').replace(/^(o|a) /, '')}: guardam o seu lugar.` : `Você passou a servir: ${w.servico}.`, relevancia: 'biografia', tema: 'amizade', tom: 'bom', chave: `fe57:lugar:${c}:${depois}` });
  // A época: a batida no terreiro.
  if (terreiroPerseguido57(v, c) && rngDe(v.id, 'fe57:batida', v.t).chance(0.08)) {
    (x.batidas ??= []).push(ano);
    v.mente.estresse = clamp(v.mente.estresse + 8);
    escrever(v, { texto: 'A polícia deu batida no terreiro no meio da festa: levaram os atabaques e fecharam a casa por semanas. Ninguém deixou de voltar.', relevancia: 'biografia', tema: 'lugar', tom: 'ruim' });
  }
  // A comunidade ajuda quem frequenta: uma vez por motivo a cada três anos; quem é da casa recebe mais.
  const motivo = apertoDeAgora57(v) ?? (v.justica?.tSaida !== undefined && v.t - v.justica.tSaida < 24 ? 'prisao' as const : undefined);
  if (motivo && !(x.ajudas ?? []).some(a => a.motivo === motivo && ano - a.ano < 3)) {
    const daCasa = depois !== 'chegando';
    const valor = motivo === 'desemprego' || motivo === 'divida' || motivo === 'prisao' ? (daCasa ? 1800 : 600) : 0;
    if (valor) { v.financas.conta += valor; lancar(v, `Ajuda d${w.irmaos.startsWith('a ') ? 'a' : 'os'} ${w.irmaos.replace(/^(os|a) /, '')}`, 'familia', valor); }
    v.mente.estresse = clamp(v.mente.estresse - (daCasa ? 8 : 4));
    v.mente.felicidade = clamp(v.mente.felicidade + (daCasa ? 4 : 2));
    (x.ajudas ??= []).push({ ano, motivo, valor });
    const amigo = x.gente?.find(g => g.papel === 'amigo')?.nome ?? 'alguém';
    const como = motivo === 'doenca' ? `${amigo} organizou o rodízio de visitas e a comida da semana` : motivo === 'luto' ? `${amigo} e ${x.gente?.[1]?.nome ?? 'os mais antigos'} ficaram com você no velório e nos dias depois` : motivo === 'prisao' ? `${amigo} foi buscar você na saída, e fizeram uma coleta de ${dinheiro(valor)} para o recomeço` : `fizeram uma coleta de ${dinheiro(valor)}, e ${amigo} espalhou que você procura trabalho`;
    escrever(v, { texto: `N${NOME_DO_MOTIVO[motivo].startsWith('a ') ? 'a' : 'o'} ${NOME_DO_MOTIVO[motivo].replace(/^(o|a) /, '')}, ${w.irmaos} ${w.irmaos.startsWith('a gente') ? 'apareceu' : 'apareceram'}: ${como}.`, relevancia: 'biografia', tema: 'amizade', tom: 'bom' });
  }
  // A comunidade cobra: uma vez a cada quatro anos.
  if (!x.caso && (x.proximaCobranca ?? 0) <= ano) {
    const par = parceiro(v);
    const opcoes: Cobranca57[] = [];
    if (!x.contribui && orcamento(v).renda > 0) opcoes.push('contribuicao');
    if (par && par.vin.romance?.estagio === 'morando_junto' && v.t - (par.vin.tInicio ?? v.t) >= 36) opcoes.push('casamento');
    if (vinculosVivos(v).some(q => q.vin.parentesco === 'filho' && q.vin.convivio.includes('casa') && v.t - q.p.tNasc >= 6 * 12 && v.t - q.p.tNasc < 16 * 12)) opcoes.push('filho');
    if (opcoes.length) { x.caso = { tipo: rngDe(v.id, 'fe57:cobranca', v.t).pick(opcoes), t: v.t }; }
    x.proximaCobranca = ano + 4;
  }
}

registrarExtra38(['fe57'], dispFe57 as never, fazerFe57 as never);
registrarGanchoDoAno39(v => viradaDaFe57(v));
