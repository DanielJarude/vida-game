/**
 * VIDA 69 · TRADIÇÕES DE FAMÍLIA. O almoço de domingo, a receita da avó, a foto de fim de ano, a noite de jogos. Uma
 * tradição vive de quem aparece: todo ano a força dela sobe com gente à mesa e cai com a mesa vazia. Quem participa desde
 * criança, ou aprendeu com você, pode levar para a própria casa. O que ninguém leva termina.
 *
 *   dos mais velhos  um dos pais ou avós cuida; você participa e pode aprender. Se quem cuida morre sem ensinar, acaba.
 *   sua              começou com você ou ficou com você: chamar todos, ensinar, parar.
 *
 * Estado: `v.tradicoes69` (opcional).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, vinculosVivos } from '../nucleo';
import { flex } from '../texto';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';

export type TipoTradicao69 = 'domingo' | 'receita' | 'foto' | 'jogos';
export interface Tradicao69 {
  id: TipoTradicao69; desde: number;
  /** Quem cuida: você ('eu') ou a pessoa mais velha. */
  dona: string;
  /** Quem começou, quando não foi você (o nome fica). */
  de?: string;
  forca: number;
  /** Quem já aprendeu (ids; 'eu' quando foi você). */
  sabem: string[];
  /** Quantos anos cada pessoa participou. */
  vezes: Record<string, number>;
  /** Quem já faz na própria casa. */
  levaram: string[];
  /** Por quantas pessoas da família já passou, contando a primeira. */
  geracoes: number;
  fim?: number; motivo?: string;
}
export type OpTradicao69 = { o: 'tradicao69'; acao: 'comecar' | 'chamar' | 'parar' | 'aprender'; id: TipoTradicao69 } | { o: 'tradicao69'; acao: 'ensinar'; id: TipoTradicao69; pessoa: string };

export const TRADICOES69: Record<TipoTradicao69, { nome: string; artigo: 'o' | 'a'; sobre: string; aprender: string }> = {
  domingo: { nome: 'almoço de domingo', artigo: 'o', sobre: 'Um domingo por mês, todo mundo na mesma mesa.', aprender: 'a juntar a família no domingo' },
  receita: { nome: 'receita da família', artigo: 'a', sobre: 'Um prato que só se faz em casa, sem medida escrita.', aprender: 'a receita' },
  foto: { nome: 'foto de fim de ano', artigo: 'a', sobre: 'A mesma foto, no mesmo lugar, com quem estiver.', aprender: 'a juntar todos para a foto' },
  jogos: { nome: 'noite de jogos', artigo: 'a', sobre: 'Baralho, tabuleiro e a mesma discussão sobre as regras.', aprender: 'as regras da casa' }
};
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
export const nomeDaTradicao69 = (t: Tradicao69): string => t.id === 'receita' && t.de ? `receita de ${t.de}` : TRADICOES69[t.id].nome;
const comArtigo = (t: Tradicao69) => `${TRADICOES69[t.id].artigo} ${nomeDaTradicao69(t)}`;

const lista = (v: Vida) => (v.tradicoes69 ??= []);
export const tradicoesVivas69 = (v: Vida): Tradicao69[] => (v.tradicoes69 ?? []).filter(t => t.fim === undefined);
export const tradicoesFindas69 = (v: Vida): Tradicao69[] => (v.tradicoes69 ?? []).filter(t => t.fim !== undefined);
const viva = (v: Vida, id: TipoTradicao69) => tradicoesVivas69(v).find(t => t.id === id);

/** A família que pode estar à mesa este ano: perto, sem briga aberta. */
export function aMesa69(v: Vida): Pessoa[] {
  return vinculosVivos(v).filter(x => !x.p.especie && (x.vin.parentesco || (x.vin.romance && !x.vin.romance.secreto && x.vin.romance.fim === undefined)) && !x.vin.ruptura && idadePessoa(v, x.p) >= 3
    && (x.vin.convivio.includes('casa') || (x.p.municipioId === v.moradia.municipioId && x.vin.proximidade >= 40 && x.vin.tensao < 60))).map(x => x.p);
}
/** Quem pode aprender com você. */
export const aprendizes69 = (v: Vida, t: Tradicao69): Pessoa[] => filhos(v).filter(p => p.vivo && idadePessoa(v, p) >= 7 && !t.sabem.includes(p.id) && !v.vinculos[p.id]?.ruptura);
export const forcaEmPalavras69 = (f: number): string => (f >= 75 ? 'Ninguém falta' : f >= 50 ? 'Firme' : f >= 25 ? 'Vem quem pode' : 'Quase acabando');

function acabar(v: Vida, t: Tradicao69, motivo: string): void {
  t.fim = v.t; t.motivo = motivo;
  escrever(v, { texto: `${cap(comArtigo(t))} acabou. ${motivo}`, relevancia: 'biografia', tema: 'familia', tom: 'ruim' });
}

export function dispTradicao69(v: Vida, op: OpTradicao69): Veredito {
  const t = viva(v, op.id);
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  if (op.acao === 'comecar') {
    if (idade(v) < 18) return bloqueio('impossivel', 'A partir dos 18.');
    if (t) return bloqueio('incompativel', 'A família já tem essa.');
    if (tradicoesVivas69(v).filter(x => x.dona === 'eu').length >= 2) return bloqueio('incompativel', 'Você já cuida de duas. Mais que isso ninguém mantém.');
    return aMesa69(v).length >= 1 ? PERMITIDO : bloqueio('incompativel', 'Falta gente da família por perto.');
  }
  if (!t) return bloqueio('impossivel', 'Essa tradição não existe mais.');
  if (op.acao === 'aprender') return t.dona === 'eu' || t.sabem.includes('eu') ? bloqueio('incompativel', 'Você já sabe.') : idade(v) < 8 ? bloqueio('impossivel', 'A partir dos 8 anos.') : v.vinculos[t.dona]?.ruptura ? bloqueio('incompativel', 'Vocês não estão se falando.') : PERMITIDO;
  if (t.dona !== 'eu') return bloqueio('impossivel', `Quem cuida disso é ${v.pessoas[t.dona]?.nome ?? 'outra pessoa'}.`);
  if (op.acao === 'ensinar') return !aprendizes69(v, t).some(p => p.id === op.pessoa) ? bloqueio('impossivel', 'Não dá para ensinar a essa pessoa agora.') : v.fatos[`ensinou69:${t.id}`] === v.t ? bloqueio('incompativel', 'Uma pessoa por ano.') : PERMITIDO;
  if (op.acao === 'chamar') return v.fatos[`chamou69:${t.id}`] === v.t ? bloqueio('incompativel', 'Você já chamou todos este ano.') : PERMITIDO;
  return PERMITIDO;
}

export function fazerTradicao69(v: Vida, op: OpTradicao69): string {
  const d = TRADICOES69[op.id];
  if (op.acao === 'comecar') {
    v.tradicoes69 = lista(v).filter(t => t.id !== op.id); // recomeçar: a que acabou dá lugar à nova
    v.tradicoes69.push({ id: op.id, desde: v.t, dona: 'eu', forca: 45, sabem: ['eu'], vezes: {}, levaram: [], geracoes: 1 });
    escrever(v, { texto: `Começou uma tradição: ${d.artigo} ${d.nome}.`, relevancia: 'biografia', tema: 'familia', tom: 'bom' });
    return `${cap(d.artigo)} ${d.nome} começou. Agora depende de quem aparece.`;
  }
  const t = viva(v, op.id)!;
  switch (op.acao) {
    case 'aprender': {
      const p = v.pessoas[t.dona], vin = v.vinculos[t.dona];
      t.sabem.push('eu');
      if (vin) { vin.proximidade = clamp(vin.proximidade + 5); lembrarCom(v, t.dona, `Ensinou a você ${d.aprender}.`, 'apoio', 2); }
      escrever(v, { texto: `Aprendeu ${d.aprender} com ${p.nome}.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [p.id] });
      return `${p.nome} ensinou do jeito de sempre: fazendo, sem explicar muito.`;
    }
    case 'chamar': {
      v.fatos[`chamou69:${t.id}`] = v.t;
      const gente = aMesa69(v);
      t.forca = clamp(t.forca + 4 + Math.min(8, gente.length * 2));
      for (const p of gente) v.vinculos[p.id].proximidade = clamp(v.vinculos[p.id].proximidade + 2);
      v.mente.felicidade = clamp(v.mente.felicidade + (gente.length ? 3 : -2));
      return gente.length ? `${cap(gente.slice(0, 3).map(p => p.nome).join(', '))}${gente.length > 3 ? ` e mais ${gente.length - 3}` : ''}: todo mundo veio.` : 'Você chamou. Ninguém pôde vir.';
    }
    case 'ensinar': {
      const p = v.pessoas[op.pessoa];
      v.fatos[`ensinou69:${t.id}`] = v.t;
      t.sabem.push(p.id);
      v.vinculos[p.id].proximidade = clamp(v.vinculos[p.id].proximidade + 4);
      lembrarCom(v, p.id, `Aprendeu ${d.aprender} com você.`, 'apoio', 2);
      return `${p.nome} aprendeu ${d.aprender}. Um dia pode ser ${flex(p.genero, 'ele', 'ela', 'elu')} a cuidar disso.`;
    }
    default:
      acabar(v, t, 'Você decidiu parar.');
      for (const p of aMesa69(v)) if ((t.vezes[p.id] ?? 0) >= 5) v.vinculos[p.id].tensao = clamp(v.vinculos[p.id].tensao + 4);
      return `${cap(comArtigo(t))} parou por aqui.`;
  }
}

export function anoDasTradicoes69(v: Vida, _r?: Rng): void {
  const r = rngDe(v.id, 'tradicoes69', v.t);
  // A que já existia em casa quando você nasceu aparece quando você tem idade para lembrar.
  if (idade(v) >= 6 && idade(v) <= 16 && v.fatos['tradicao69'] === undefined) {
    v.fatos['tradicao69'] = v.t;
    const velhos = vinculosVivos(v).filter(x => (x.vin.parentesco === 'avo' || x.vin.parentesco === 'mae' || x.vin.parentesco === 'pai') && x.vin.proximidade >= 35 && !x.vin.ruptura);
    if (velhos.length && r.chance(0.7)) {
      const avos = velhos.filter(x => x.vin.parentesco === 'avo'), { p } = r.pick(avos.length ? avos : velhos), id = r.pick(['domingo', 'receita', 'receita', 'foto', 'jogos'] as TipoTradicao69[]);
      if (!viva(v, id)) {
        const t: Tradicao69 = { id, desde: v.t, dona: p.id, de: p.nome, forca: 65, sabem: [p.id], vezes: {}, levaram: [], geracoes: 1 };
        lista(v).push(t);
        escrever(v, { texto: `Na família tem ${comArtigo(t)}${id === 'receita' ? '' : `, e quem cuida é ${p.nome}`}.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [p.id] });
      }
    }
  }
  for (const t of tradicoesVivas69(v)) {
    const gente = aMesa69(v);
    for (const p of gente) t.vezes[p.id] = (t.vezes[p.id] ?? 0) + 1;
    if (t.dona !== 'eu') {
      const p = v.pessoas[t.dona];
      if (p?.vivo) continue;
      if (t.sabem.includes('eu') && idade(v) >= 16) {
        t.dona = 'eu'; t.geracoes++; t.forca = clamp(t.forca - 15);
        escrever(v, { texto: `Sem ${p?.nome ?? t.de}, ${comArtigo(t)} ficou com você.`, relevancia: 'biografia', tema: 'familia', tom: 'neutro' });
      } else if (!t.sabem.includes('eu')) acabar(v, t, `${p?.nome ?? t.de} era quem sabia, e ninguém aprendeu a tempo.`);
      continue;
    }
    const n = gente.length;
    t.forca = clamp(t.forca + (n >= 3 ? 5 : n === 2 ? 3 : n === 1 ? -2 : -14));
    if (n) v.mente.felicidade = clamp(v.mente.felicidade + 1);
    if (t.forca <= 0) { acabar(v, t, 'A mesa foi ficando vazia.'); continue; }
    // Quem cresceu e saiu de casa decide se leva.
    for (const f of filhos(v)) {
      if (!f.vivo || idadePessoa(v, f) < 24 || t.levaram.includes(f.id) || v.vinculos[f.id]?.convivio.includes('casa') || v.fatos[`levou69:${t.id}:${f.id}`] !== undefined) continue;
      if (!t.sabem.includes(f.id) && (t.vezes[f.id] ?? 0) < 6) continue;
      v.fatos[`levou69:${t.id}:${f.id}`] = v.t;
      const leva = r.chance(clamp((t.sabem.includes(f.id) ? 0.55 : 0.2) + (v.vinculos[f.id].proximidade - 50) / 150, 0.05, 0.95));
      if (leva) t.levaram.push(f.id);
      escrever(v, { texto: leva ? `${f.nome} já faz ${comArtigo(t)} na própria casa.` : `${f.nome} saiu de casa e não levou ${comArtigo(t)}.`, relevancia: 'biografia', tema: 'familia', tom: leva ? 'bom' : 'neutro', pessoas: [f.id] });
    }
  }
}

export const anoDaTradicao69 = (t: Tradicao69): number => anoDe(t.desde);

registrarExtra38(['tradicao69'], dispTradicao69 as never, fazerTradicao69 as never);
registrarGanchoDoAno39(anoDasTradicoes69);
