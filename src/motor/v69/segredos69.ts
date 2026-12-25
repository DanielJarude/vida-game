/**
 * VIDA 69 · SEGREDOS. Os boatos (`sistemas/boatos29`) fazem circular o que ACONTECEU. Aqui mora o que se CONFIA: você
 * escolhe a quem contar o que ninguém sabe, e alguém escolhe contar a você.
 *
 *   o seu        contar alivia e aproxima. Quem sabe pode deixar escapar, conforme o jeito, a confiança e o atrito; a
 *                história anda pelos seus círculos e, às vezes, chega mudada. Se chega a quem não devia, pede resposta.
 *   o de alguém  guardar vale confiança; contar para quem não devia aproxima de um e pode custar o outro.
 *
 * O caso amoroso escondido, a prisão e o processo já têm descoberta própria (`sistemas/exposicao`): não entram aqui.
 * Estado: `v.segredos69` (opcional). No máximo oito guardados.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, pais, parceiro, vinculosVivos } from '../nucleo';
import { flex } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { tem } from '../sistemas/jeito';
import { patrimonio } from '../sistemas/dinheiro';

export type Tema69 = 'divida' | 'cabeca' | 'emprego' | 'relacao' | 'amor_dele' | 'largar_dele' | 'dinheiro_dele';
export interface Segredo69 {
  id: string; t: number; tema: Tema69;
  /** De quem é o segredo: seu ('eu') ou de quem contou a você. */
  de: string;
  /** Quem sabe, desde quando, por quem ('eu' quando foi você) e se chegou mudado. */
  sabem: Record<string, { t: number; via: string; torto?: boolean }>;
  /** Quem não devia saber. */
  naoDevia?: string;
  estado: 'guardado' | 'vazou' | 'encerrado';
  /** O segredo de alguém: o que você fez com ele. */
  fiz?: 'guardou' | 'espalhou';
  cobrou?: boolean;
}
export type Resposta69 = 'verdade' | 'negar' | 'depois';
export type OpSegredo69 =
  | { o: 'segredo69'; acao: 'contar'; pessoa: string; tema: Tema69 }
  | { o: 'segredo69'; acao: 'guardar' | 'espalhar' | 'cobrar'; id: string }
  | { o: 'segredo69'; acao: 'responder'; id: string; como: Resposta69 };

const humano = (v: Vida, id?: string): Pessoa | undefined => { const p = id ? v.pessoas[id] : undefined; return p?.vivo && !p.especie && v.vinculos[id!] ? p : undefined; };
const lista = (v: Vida): Segredo69[] => (v.segredos69 ??= []);
export const segredos69De = (v: Vida): Segredo69[] => v.segredos69 ?? [];

/** O segredo em palavras. `torto`: a versão que chegou mudada. */
export function textoDoSegredo69(v: Vida, s: Pick<Segredo69, 'tema' | 'de'>, torto = false): string {
  const p = v.pessoas[s.de];
  const n = p?.nome ?? 'alguém';
  switch (s.tema) {
    case 'divida': return torto ? 'que você perdeu tudo e vai pedir dinheiro a todo mundo' : 'que as suas dívidas são maiores do que você deixa ver';
    case 'cabeca': return torto ? 'que você está muito doente' : 'que você não anda bem por dentro';
    case 'emprego': return torto ? 'que você já pediu demissão' : 'que você pensa em sair do emprego';
    case 'relacao': return torto ? 'que vocês já estão se separando' : 'que você tem dúvidas sobre a relação';
    case 'amor_dele': return torto ? `que ${n} vai fugir com alguém` : `que ${n} gosta de alguém e ainda não contou`;
    case 'largar_dele': return torto ? `que ${n} foi mandad${flex(p?.genero ?? 'masculino', 'o', 'a', 'e')} embora` : `que ${n} pensa em largar o que faz`;
    case 'dinheiro_dele': return torto ? `que ${n} deve para gente perigosa` : `que ${n} está devendo dinheiro`;
  }
}

/** O que você tem para contar hoje, e quem não devia saber. Só o que é verdade agora. */
export function seusSegredos69(v: Vida): { tema: Tema69; naoDevia?: string }[] {
  if (idade(v) < 14) return [];
  const par = parceiro(v);
  const familia = par?.p.id ?? pais(v).find(p => p.vivo)?.id;
  const noTrabalho = vinculosVivos(v).find(x => !x.p.especie && x.vin.convivio.includes('trabalho') && x.p.id !== par?.p.id)?.p.id;
  const out: { tema: Tema69; naoDevia?: string }[] = [];
  if (idade(v) >= 18 && patrimonio(v) < -5000) out.push({ tema: 'divida', naoDevia: familia });
  if (v.mente.felicidade < 35 || v.mente.estresse > 75) out.push({ tema: 'cabeca', naoDevia: familia });
  if (v.trabalho.atual && (v.mente.estresse > 55 || v.mente.felicidade < 45) && noTrabalho) out.push({ tema: 'emprego', naoDevia: noTrabalho });
  if (par && (par.vin.tensao > 40 || (par.vin.romance?.envolvimento ?? 60) < 40)) out.push({ tema: 'relacao', naoDevia: par.p.id });
  const abertos = new Set(segredos69De(v).filter(s => s.de === 'eu' && s.estado !== 'encerrado').map(s => s.tema));
  return out.filter(x => !abertos.has(x.tema));
}

/** A quem dá para contar: gente próxima, que não seja quem não devia saber. */
export const confidentes69 = (v: Vida, naoDevia?: string): Pessoa[] => vinculosVivos(v)
  .filter(x => !x.p.especie && x.p.id !== naoDevia && x.vin.proximidade >= 45 && !x.vin.ruptura && idadePessoa(v, x.p) >= 12)
  .sort((a, b) => b.vin.confianca - a.vin.confianca).slice(0, 6).map(x => x.p);

/** O risco, num ano, de esta pessoa deixar escapar. */
export function risco69(v: Vida, id: string): number {
  const p = v.pessoas[id], vin = v.vinculos[id];
  if (!p || !vin) return 0;
  const t = p.temperamento;
  return clamp(0.14 + t.extroversao * 0.1 - t.responsabilidade * 0.1 - t.afabilidade * 0.05 + vin.tensao / 300 - (vin.confianca - 50) / 400 + (tem(p, 'impulsivo') ? 0.08 : 0) - (tem(p, 'leal') ? 0.1 : 0), 0.02, 0.5);
}
export const riscoEmPalavras69 = (x: number): string => (x < 0.08 ? 'guarda bem' : x < 0.2 ? 'costuma guardar' : x < 0.32 ? 'às vezes fala demais' : 'fala demais');

const achar = (v: Vida, id: string) => segredos69De(v).find(s => s.id === id);

export function dispSegredo69(v: Vida, op: OpSegredo69): Veredito {
  if (op.acao === 'contar') {
    const s = seusSegredos69(v).find(x => x.tema === op.tema);
    if (!s) return bloqueio('impossivel', 'Não há esse segredo para contar.');
    return confidentes69(v, s.naoDevia).some(p => p.id === op.pessoa) ? PERMITIDO : bloqueio('requisito', 'Vocês ainda não têm essa confiança.');
  }
  const s = achar(v, 'id' in op ? op.id : '');
  if (!s) return bloqueio('impossivel', 'Esse segredo já não existe.');
  if (op.acao === 'responder') return s.de === 'eu' && s.estado === 'vazou' && humano(v, s.naoDevia) ? PERMITIDO : bloqueio('incompativel', 'Não há o que responder.');
  if (op.acao === 'cobrar') {
    if (s.de !== 'eu' || !s.naoDevia || !s.sabem[s.naoDevia] || s.cobrou) return bloqueio('incompativel', 'Não há quem cobrar.');
    return humano(v, quemVazou69(s)) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não está mais por perto.');
  }
  if (s.de === 'eu' || s.fiz) return bloqueio('incompativel', 'Isso já foi decidido.');
  if (!humano(v, s.de)) return bloqueio('impossivel', 'Essa pessoa não está mais por perto.');
  if (op.acao === 'espalhar' && !humano(v, s.naoDevia)) return bloqueio('impossivel', 'Não há a quem contar.');
  return PERMITIDO;
}

/** Quem, entre as pessoas a quem VOCÊ contou, está na origem do vazamento. */
export function quemVazou69(s: Segredo69): string | undefined {
  let id = s.naoDevia;
  for (let k = 0; k < 12 && id; k++) { const x: { via: string } | undefined = s.sabem[id]; if (!x) return undefined; if (x.via === 'eu') return id; id = x.via; }
  return undefined;
}

export function fazerSegredo69(v: Vida, op: OpSegredo69): string {
  if (op.acao === 'contar') {
    const def = seusSegredos69(v).find(x => x.tema === op.tema)!;
    const p = v.pessoas[op.pessoa], vin = v.vinculos[op.pessoa];
    lista(v).push({ id: `s69_${v.t}_${op.tema}`, t: v.t, tema: op.tema, de: 'eu', sabem: { [p.id]: { t: v.t, via: 'eu' } }, ...(def.naoDevia ? { naoDevia: def.naoDevia } : {}), estado: 'guardado' });
    aparar(v);
    vin.confianca = clamp(vin.confianca + 5); vin.proximidade = clamp(vin.proximidade + 5); vin.tUltimoContato = v.t;
    v.mente.estresse = clamp(v.mente.estresse - 8); v.mente.felicidade = clamp(v.mente.felicidade + 3);
    lembrarCom(v, p.id, 'Você contou um segredo.', 'apoio', 2, v.t, 'ela');
    return `Você contou a ${p.nome} ${textoDoSegredo69(v, { tema: op.tema, de: 'eu' })}. Falar em voz alta já tirou um peso.`;
  }
  const s = achar(v, op.id)!;
  if (op.acao === 'responder') {
    const p = v.pessoas[s.naoDevia!], vin = v.vinculos[s.naoDevia!];
    if (op.como === 'depois') { s.estado = 'encerrado'; vin.tensao = clamp(vin.tensao + 6); vin.confianca = clamp(vin.confianca - 5); return `Você deixou para depois. ${p.nome} entendeu o silêncio como resposta.`; }
    s.estado = 'encerrado';
    if (op.como === 'verdade') {
      vin.confianca = clamp(vin.confianca + 10); vin.tensao = clamp(vin.tensao - 6);
      lembrarCom(v, p.id, 'Você contou a verdade quando a história chegou por outra pessoa.', 'reconciliacao', 2);
      return `Você contou como era de verdade${s.sabem[p.id]?.torto ? ', e bem menos do que tinham dito' : ''}. ${p.nome} ficou com pena de não ter ouvido antes de você.`;
    }
    if (rngDe(v.id, 'negar69', s.id).chance(0.45)) { vin.tensao = clamp(vin.tensao - 4); return `Você negou. ${p.nome} acreditou, ou preferiu acreditar.`; }
    vin.confianca = clamp(vin.confianca - 14); vin.tensao = clamp(vin.tensao + 10);
    lembrarCom(v, p.id, 'Você negou uma coisa que já se sabia.', 'conflito', 2);
    return `Você negou. ${p.nome} já sabia, e agora sabe também que você mente.`;
  }
  if (op.acao === 'cobrar') {
    const p = v.pessoas[quemVazou69(s)!], vin = v.vinculos[p.id];
    s.cobrou = true;
    vin.confianca = clamp(vin.confianca - 8); vin.tensao = clamp(vin.tensao + (p.temperamento.afabilidade > 0.1 ? 3 : 10));
    lembrarCom(v, p.id, 'Você cobrou por um segredo que vazou.', 'conflito', 2);
    return p.temperamento.afabilidade > 0.1 ? `${p.nome} ficou sem graça: “Eu só contei para uma pessoa.” Pediu desculpas.` : `${p.nome} se ofendeu: “Todo mundo já desconfiava.”`;
  }
  const dono = v.pessoas[s.de], vd = v.vinculos[s.de];
  if (op.acao === 'guardar') {
    s.fiz = 'guardou'; s.estado = 'encerrado';
    vd.confianca = clamp(vd.confianca + 8); vd.proximidade = clamp(vd.proximidade + 3);
    lembrarCom(v, dono.id, 'Você guardou um segredo.', 'apoio', 2, v.t, 'eu');
    return `Você prometeu que não sai daqui. ${dono.nome} respirou.`;
  }
  const para = v.pessoas[s.naoDevia!], vp = v.vinculos[s.naoDevia!];
  s.fiz = 'espalhou'; s.sabem[para.id] = { t: v.t, via: 'eu' };
  vp.proximidade = clamp(vp.proximidade + 5);
  return `Você contou a ${para.nome} ${textoDoSegredo69(v, s)}. ${para.nome} agradeceu por saber. ${dono.nome} ainda não sabe que você falou.`;
}

const aparar = (v: Vida) => { const l = lista(v); while (l.length > 8) { const k = l.findIndex(s => s.estado === 'encerrado'); l.splice(k < 0 ? 0 : k, 1); } };

function circulo(v: Vida, id: string): string {
  const x = v.vinculos[id];
  if (x.romance && !['ex', 'interesse'].includes(x.romance.estagio)) return 'casa';
  if (x.parentesco) return 'casa';
  return x.convivio.includes('trabalho') ? 'trabalho' : x.convivio.includes('escola') || x.convivio.includes('faculdade') ? 'escola' : 'amigos';
}

/** O ano: quem sabe pode deixar escapar; o que você espalhou pode voltar; alguém pode confiar em você. */
export function anoDosSegredos69(v: Vida): void {
  if (v.morte) return;
  const r = rngDe(v.id, 'segredos69', v.t);
  for (const s of segredos69De(v)) {
    if (s.estado === 'vazou') { // sem resposta por um ano: vira silêncio
      s.estado = 'encerrado';
      const vin = s.naoDevia ? v.vinculos[s.naoDevia] : undefined;
      if (vin) { vin.confianca = clamp(vin.confianca - 5); vin.tensao = clamp(vin.tensao + 6); }
      continue;
    }
    if (s.estado !== 'guardado') continue;
    if (s.de !== 'eu') {
      const dono = humano(v, s.de);
      if (!dono) { s.estado = 'encerrado'; continue; }
      if (s.fiz === 'espalhou') {
        s.estado = 'encerrado';
        if (!r.chance(0.6)) continue;
        const vin = v.vinculos[dono.id];
        vin.confianca = clamp(vin.confianca - 25); vin.tensao = clamp(vin.tensao + 20);
        lembrarCom(v, dono.id, 'Você espalhou um segredo que não era seu.', 'traicao', 3);
        escrever(v, { texto: `${dono.nome} descobriu que você contou o segredo que ${flex(dono.genero, 'ele', 'ela', 'elu')} tinha confiado só a você.`, relevancia: 'biografia', tema: 'amizade', tom: 'ruim', pessoas: [dono.id] });
      } else if (v.t - s.t >= 24) s.estado = 'encerrado';
      continue;
    }
    if (v.t - s.t > 96) { s.estado = 'encerrado'; continue; }
    for (const id of Object.keys(s.sabem)) {
      if (!humano(v, id) || (s.naoDevia && s.sabem[s.naoDevia]) || !r.chance(risco69(v, id))) continue;
      const c = circulo(v, id);
      const alvos = vinculosVivos(v).filter(x => !x.p.especie && !s.sabem[x.p.id] && idadePessoa(v, x.p) >= 12 && (circulo(v, x.p.id) === c || x.p.id === s.naoDevia)).map(x => x.p.id);
      if (!alvos.length) continue;
      const para = r.pick(alvos);
      const torto = !!s.sabem[id].torto || r.chance(0.4);
      s.sabem[para] = { t: v.t, via: id, ...(torto ? { torto } : {}) };
      if (para !== s.naoDevia) continue;
      s.estado = 'vazou';
      const p = v.pessoas[para], vin = v.vinculos[para];
      vin.confianca = clamp(vin.confianca - (torto ? 14 : 9)); vin.tensao = clamp(vin.tensao + (torto ? 14 : 8));
      escrever(v, { texto: `${p.nome} ouviu de outra pessoa ${textoDoSegredo69(v, s, torto)}.`, relevancia: 'biografia', tema: vin.parentesco || vin.romance ? 'familia' : 'amizade', tom: 'ruim', pessoas: [p.id] });
    }
  }
  // Alguém confia em você.
  const ultimo = v.fatos['confiou69'];
  if (idade(v) >= 14 && (ultimo === undefined || v.t - ultimo >= 48) && r.chance(0.3)) {
    const cand = vinculosVivos(v).filter(x => !x.p.especie && x.vin.proximidade >= 60 && x.vin.confianca >= 55 && idadePessoa(v, x.p) >= 14 && !x.vin.ruptura);
    if (cand.length) {
      const { p } = r.pick(cand);
      const adulta = idadePessoa(v, p) >= 18;
      const preso = !!p.parceiroId || !!v.vinculos[p.id].romance;
      const temas: Tema69[] = [...(!preso ? ['amor_dele' as const] : []), ...(adulta && p.renda > 0 ? ['largar_dele' as const] : []), ...(adulta ? ['dinheiro_dele' as const] : [])];
      const outros = vinculosVivos(v).filter(x => !x.p.especie && x.p.id !== p.id && idadePessoa(v, x.p) >= 14 && circulo(v, x.p.id) === circulo(v, p.id));
      if (temas.length && outros.length) {
        v.fatos['confiou69'] = v.t;
        lista(v).push({ id: `s69_${v.t}_${p.id}`, t: v.t, tema: r.pick(temas), de: p.id, sabem: {}, naoDevia: r.pick(outros).p.id, estado: 'guardado' });
        aparar(v);
        lembrarCom(v, p.id, 'Confiou um segredo a você.', 'amizade', 2);
      }
    }
  }
}

/** O que pede a sua resposta agora. */
export const vazados69 = (v: Vida): Segredo69[] => segredos69De(v).filter(s => s.de === 'eu' && s.estado === 'vazou' && humano(v, s.naoDevia));
export const confiados69 = (v: Vida): Segredo69[] => segredos69De(v).filter(s => s.de !== 'eu' && s.estado === 'guardado' && !s.fiz && humano(v, s.de));

registrarExtra38(['segredo69'], dispSegredo69 as never, fazerSegredo69 as never);
registrarGanchoDoAno39(anoDosSegredos69);
ESPERAS58.push(v => { const s = vazados69(v)[0]; return s ? { id: `segredo69:${s.id}`, titulo: `${v.pessoas[s.naoDevia!].nome} soube do seu segredo`, onde: 'Pessoas › Segredos' } : undefined; });
