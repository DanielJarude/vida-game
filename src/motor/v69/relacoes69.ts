/**
 * VIDA 69 · A RELAÇÃO A TRÊS E A RELAÇÃO ABERTA.
 *
 *   trisal   três vínculos do mesmo tamanho: você e cada pessoa, e as duas entre si. Dá para fazer coisas os três, dar
 *            tempo a cada par, e combinar a casa e o dinheiro.
 *   aberta   um casal e o que ele combinou: contar, trazer para casa, amigos em comum, o casal primeiro.
 *
 * Uma ação de cada por ano. A harmonia entre as duas pessoas e os ciúmes são os de sempre (`v.trisal`).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, lembrarCom, parceiro, vinculosVivos } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { afinidadeDoTrio, desfazerTrio, trioDe } from '../sistemas/afetosAdultos';
import { combinadosDe69, type Combinados69 } from '../sistemas/combinados69';
import { tem } from '../sistemas/jeito';

export type Casa69 = 'tres' | 'revezar' | 'cada';
export type Dinheiro69 = 'conjuntas' | 'igual' | 'separadas';
export type AcaoTrisal69 = 'sair' | 'conversar' | 'tempo_deles' | 'aproximar' | 'cerimonia' | 'desfazer';
export type Regra69 = keyof Omit<Combinados69, 'mudou'>;
export type OpRelacao69 =
  | { o: 'relacao69'; acao: AcaoTrisal69 } | { o: 'relacao69'; acao: 'tempo_com'; pessoa: string }
  | { o: 'relacao69'; acao: 'casa'; casa: Casa69 } | { o: 'relacao69'; acao: 'dinheiro'; dinheiro: Dinheiro69 }
  | { o: 'relacao69'; acao: 'regra'; regra: Regra69; vale: boolean } | { o: 'relacao69'; acao: 'apresentar'; pessoa: string };

export const casaDoTrisal69 = (v: Vida): Casa69 => { const t = trioDe(v); return t?.moram ? 'tres' : t?.casa69 ?? 'cada'; };
/** Os três vínculos, de 0 a 100, cada um com os dois nomes. */
export function vinculosDoTrisal69(v: Vida): { id: 'eu-a' | 'eu-b' | 'a-b'; nomes: [string, string]; forca: number }[] {
  const t = trioDe(v);
  if (!t) return [];
  const f = (id: string) => { const x = v.vinculos[id]; return clamp(Math.round((x.romance?.envolvimento ?? 50) * 0.5 + x.confianca * 0.5 - x.tensao * 0.3)); };
  const a = v.pessoas[t.a].nome, b = v.pessoas[t.b].nome;
  return [{ id: 'eu-a', nomes: ['Você', a], forca: f(t.a) }, { id: 'eu-b', nomes: ['Você', b], forca: f(t.b) }, { id: 'a-b', nomes: [a, b], forca: clamp(Math.round(t.harmonia - t.ciumes * 0.3)) }];
}
export const forcaEmPalavras69 = (x: number): string => (x >= 70 ? 'forte' : x >= 45 ? 'bem' : 'pede cuidado');
/** As pessoas com quem você sai dentro do combinado (nunca quem é do trisal). */
export const saindoDentro69 = (v: Vida): Pessoa[] => vinculosVivos(v).filter(x => x.vin.romance?.paralelo && !x.vin.romance.trisal && x.vin.romance.estagio !== 'ex').map(x => x.p);

const fato = (op: OpRelacao69) => `rel69_${op.acao}${'pessoa' in op ? `_${op.pessoa}` : ''}`;
const DE_UMA_POR_ANO = new Set(['sair', 'tempo_deles', 'aproximar', 'tempo_com']);

export function dispRelacao69(v: Vida, op: OpRelacao69): Veredito {
  if (op.acao === 'regra' || op.acao === 'apresentar') {
    const par = parceiro(v);
    if (!par?.vin.romance?.acordo || trioDe(v)) return bloqueio('incompativel', 'Só numa relação aberta.');
    if (op.acao === 'apresentar') {
      if (!saindoDentro69(v).some(p => p.id === op.pessoa)) return bloqueio('impossivel', 'Vocês não estão saindo.');
      return v.fatos[fato(op)] === undefined ? PERMITIDO : bloqueio('incompativel', 'Já se conhecem.');
    }
    const c = combinadosDe69(v);
    if (c[op.regra] === op.vale) return bloqueio('incompativel', 'Já é assim.');
    if (par.vin.tensao >= 60) return bloqueio('incompativel', 'Com a tensão desse tamanho, essa conversa viraria briga.');
    return c.mudou !== undefined && v.t - c.mudou < 12 ? bloqueio('incompativel', 'Vocês já mudaram um combinado neste ano.') : PERMITIDO;
  }
  const t = trioDe(v);
  if (!t) return bloqueio('incompativel', 'Só num trisal.');
  if (op.acao === 'casa') {
    if (op.casa === casaDoTrisal69(v)) return bloqueio('incompativel', 'Já é assim.');
    if (op.casa === 'tres' && [t.a, t.b].some(id => v.pessoas[id].municipioId !== v.moradia.municipioId)) return bloqueio('requisito', 'Os três precisam estar na mesma cidade.');
    if (op.casa === 'tres' && (v.moradia.tipo === 'pais' || v.moradia.tipo === 'parente')) return bloqueio('requisito', 'Primeiro, uma casa sua.');
    if (op.casa !== 'tres' && v.vinculos[t.a].romance!.estagio !== 'namoro') return bloqueio('incompativel', `Você e ${v.pessoas[t.a].nome} já dividem a casa e os papéis dela.`);
    return PERMITIDO;
  }
  if (op.acao === 'dinheiro') {
    if (op.dinheiro === t.financas) return bloqueio('incompativel', 'Já é assim.');
    return t.moram || op.dinheiro === 'separadas' ? PERMITIDO : bloqueio('requisito', 'Só morando os três juntos.');
  }
  if (op.acao === 'tempo_com' && op.pessoa !== t.a && op.pessoa !== t.b) return bloqueio('impossivel', 'Essa pessoa não é do trisal.');
  if (op.acao === 'conversar') return t.conversa === v.t ? bloqueio('incompativel', 'A conversa dos três já aconteceu neste ano.') : PERMITIDO;
  if (op.acao === 'cerimonia') {
    if (t.cerimonia69 !== undefined) return bloqueio('incompativel', 'Vocês já fizeram a cerimônia.');
    if (v.t - t.desde < 24) return bloqueio('requisito', 'Depois de dois anos juntos.');
    return vinculosDoTrisal69(v).some(x => x.forca < 45) ? bloqueio('requisito', 'Um dos três vínculos pede cuidado primeiro.') : PERMITIDO;
  }
  if (DE_UMA_POR_ANO.has(op.acao) && v.fatos[fato(op)] === v.t) return bloqueio('incompativel', 'Já neste ano.');
  return PERMITIDO;
}

export function fazerRelacao69(v: Vida, op: OpRelacao69): string {
  if (op.acao === 'regra' || op.acao === 'apresentar') {
    const par = parceiro(v)!, vin = par.vin, n = par.p.nome;
    if (op.acao === 'apresentar') {
      const p = v.pessoas[op.pessoa];
      v.fatos[fato(op)] = v.t;
      const bem = rngDe(v.id, 'apresentar69', p.id).chance(0.35 + afinidadeDoTrio(par.p, p) * 0.5);
      vin.confianca = clamp(vin.confianca + (bem ? 6 : 2)); vin.tensao = clamp(vin.tensao + (bem ? -5 : 7));
      return bem ? `${n} e ${p.nome} se deram bem. ${n} disse que imaginar era pior do que conhecer.` : `${n} foi gentil com ${p.nome}, e ficou em silêncio na volta para casa.`;
    }
    vin.romance!.combinados69 = { ...combinadosDe69(v), [op.regra]: op.vale, mudou: v.t };
    const custa = (op.regra === 'casa' && op.vale) || (op.regra === 'conhecidos' && op.vale) || (op.regra === 'contar' && !op.vale) || (op.regra === 'prioridade' && !op.vale);
    if (!custa) { vin.confianca = clamp(vin.confianca + 3); return `Ficou combinado. ${n} pareceu mais tranquil${par.p.genero === 'feminino' ? 'a' : par.p.genero === 'masculino' ? 'o' : 'e'}.`; }
    vin.tensao = clamp(vin.tensao + (tem(par.p, 'ciumento') ? 14 : 6));
    return tem(par.p, 'ciumento') ? `${n} aceitou, mas pediu para voltarem ao assunto. Não foi fácil ouvir.` : `${n} pensou e topou. Ficou combinado assim.`;
  }
  const t = trioDe(v)!, A = v.pessoas[t.a], B = v.pessoas[t.b], va = v.vinculos[t.a], vb = v.vinculos[t.b];
  if (DE_UMA_POR_ANO.has(op.acao)) v.fatos[fato(op)] = v.t;
  const perto = (vin: typeof va, x: number) => { vin.proximidade = clamp(vin.proximidade + x); if (vin.romance) vin.romance.envolvimento = clamp(vin.romance.envolvimento + x); vin.tUltimoContato = v.t; };
  switch (op.acao) {
    case 'sair': perto(va, 3); perto(vb, 3); t.harmonia = clamp(t.harmonia + 5); return `Os três saíram sem hora para voltar. ${A.nome} e ${B.nome} riram de uma história que só os dois conheciam, e contaram para você.`;
    case 'conversar': t.conversa = v.t; t.ciumes = clamp(t.ciumes - 15); t.harmonia = clamp(t.harmonia + 5); return `${A.nome} falou do que incomodava; ${B.nome}, do que faltava. Saíram com um combinado novo.`;
    case 'tempo_deles': t.harmonia = clamp(t.harmonia + 10); t.ciumes = clamp(t.ciumes - 4); return `${A.nome} e ${B.nome} passaram o fim de semana só os dois. Voltaram falando ao mesmo tempo.`;
    case 'aproximar': {
      const bem = rngDe(v.id, 'aproximar69', v.t).chance(0.35 + afinidadeDoTrio(A, B) * 0.5);
      t.harmonia = clamp(t.harmonia + (bem ? 12 : -3)); t.ciumes = clamp(t.ciumes - (bem ? 10 : 0));
      return bem ? `Você ouviu um, ouviu outro, e saiu da sala na hora certa. ${A.nome} e ${B.nome} se acertaram.` : `Você tentou ajudar, e os dois acharam que você tinha tomado partido.`;
    }
    case 'tempo_com': {
      const eA = op.pessoa === t.a, vin = eA ? va : vb, outro = eA ? vb : va;
      perto(vin, 6); vin.confianca = clamp(vin.confianca + 3);
      if ((outro.romance?.envolvimento ?? 50) < (vin.romance?.envolvimento ?? 50) - 12) t.ciumes = clamp(t.ciumes + 5);
      return `Um dia só seu e de ${v.pessoas[op.pessoa].nome}.${t.ciumes >= 30 ? ` ${eA ? B.nome : A.nome} perguntou como foi, e mudou de assunto.` : ''}`;
    }
    case 'casa': {
      if (op.casa === 'tres') {
        t.moram = true; delete t.casa69;
        for (const x of [va, vb]) if (!x.convivio.includes('casa')) x.convivio.push('casa');
        t.harmonia = clamp(t.harmonia + (afinidadeDoTrio(A, B) >= 0.5 ? 6 : -6));
        escrever(v, { texto: `Você, ${A.nome} e ${B.nome} foram morar juntos.`, relevancia: 'marco', tema: 'amor', tom: 'bom', escolha: true, pessoas: [A.id, B.id] });
        return 'Uma casa, três chaves, e uma escala de louça discutida por uma hora inteira.';
      }
      t.moram = false; t.casa69 = op.casa;
      if (t.financas !== 'separadas') t.financas = 'separadas';
      for (const x of [va, vb]) x.convivio = x.convivio.filter(c => c !== 'casa');
      return op.casa === 'revezar' ? 'A semana ficou dividida entre as casas. Cada um deixou uma escova de dentes em cada lugar.' : 'Cada um na sua casa, com saudade marcada na agenda.';
    }
    case 'dinheiro':
      t.financas = op.dinheiro;
      return op.dinheiro === 'conjuntas' ? 'Cada um põe na casa uma parte do que ganha. Quem ganha mais, põe mais.' : op.dinheiro === 'igual' ? 'A conta da casa virou três partes iguais.' : 'Cada um cuida do próprio dinheiro.';
    case 'cerimonia':
      t.cerimonia69 = v.t; t.harmonia = clamp(t.harmonia + 10); perto(va, 5); perto(vb, 5);
      for (const p of [A, B]) lembrarCom(v, p.id, 'A cerimônia dos três.', 'casamento', 3);
      escrever(v, { texto: `Você, ${A.nome} e ${B.nome} fizeram uma cerimônia dos três. Sem papel no cartório, com todo mundo que importa.`, relevancia: 'marco', tema: 'amor', tom: 'bom', escolha: true, pessoas: [A.id, B.id] });
      return 'Três alianças, um discurso longo demais e uma festa que ninguém queria que acabasse.';
    default:
      desfazerTrio(v, 'vocês decidiram que funcionava melhor de outro jeito');
      return `O trisal acabou. Você continua com ${A.nome} e com ${B.nome}, cada relação por si.`;
  }
}

/** O ano: o dinheiro e a casa do trisal, e o que os combinados fazem com o casal. */
export function anoDasRelacoes69(v: Vida): void {
  if (v.morte) return;
  const t = trioDe(v);
  if (t) {
    const [ra, rb] = [v.pessoas[t.a].renda ?? 0, v.pessoas[t.b].renda ?? 0];
    if (t.moram && t.financas === 'igual') {
      // Partes iguais: a mesma quantia de cada um. Para quem ganha bem menos, pesa.
      const parte = Math.min(ra, rb) * 12 * 0.15;
      v.financas.conta += Math.round((parte * 2) / 10) * 10;
      if (Math.max(ra, rb) > Math.min(ra, rb) * 2.5) t.ciumes = clamp(t.ciumes + 4);
    }
    if (!t.moram && t.casa69 === 'revezar') t.ciumes = clamp(t.ciumes - 3);
    return;
  }
  const par = parceiro(v), rom = par?.vin.romance;
  const fora = saindoDentro69(v);
  if (!par || !rom?.acordo || !fora.length) return;
  const c = combinadosDe69(v), vin = par.vin;
  if (c.contar) vin.confianca = clamp(vin.confianca + 2); else { vin.confianca = clamp(vin.confianca - 3); vin.tensao = clamp(vin.tensao + 3); }
  if (c.casa && tem(par.p, 'ciumento')) vin.tensao = clamp(vin.tensao + 5);
  if (c.prioridade) {
    const vezes = (id: string) => v.anoAtual.acoes.filter(a => a.endsWith(`:${id}`)).length;
    const deFora = Math.max(...fora.map(p => vezes(p.id)));
    if (deFora >= 2 && deFora > vezes(par.p.id)) {
      vin.confianca = clamp(vin.confianca - 10); vin.tensao = clamp(vin.tensao + 14);
      lembrarCom(v, par.p.id, 'Vocês combinaram que o casal vinha primeiro, e naquele ano não veio.', 'promessa_quebrada', 2);
      escrever(v, { texto: `${par.p.nome} cobrou o combinado: o casal vinha primeiro, e neste ano você esteve mais com outra pessoa.`, relevancia: 'biografia', tema: 'amor', tom: 'ruim', pessoas: [par.p.id] });
    }
  }
}
registrarExtra38(['relacao69'], dispRelacao69 as never, fazerRelacao69 as never);
registrarGanchoDoAno39(anoDasRelacoes69);
