/** VIDA 71 · mandar notícia para vários amigos de uma vez, e o contato de todo ano (as regras: `sistemas/amigos71`). */
import type { Vida } from '../tipos';
import { idade, idadePessoa } from '../nucleo';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import { municipio } from '../dados/lugares';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { descricaoOrigem } from '../sistemas/social';
import { amigosAoAlcance71, semNoticia71, via71, type Par71 } from '../sistemas/amigos71';
import { NOTICIAS71, type CN71 } from './dados/noticias71';
import { sortear71 } from './retrato71';

export type OpAmigos71 = { o: 'amigos71'; acao: 'noticia'; ids: string[] } | { o: 'amigos71'; acao: 'sempre'; liga: boolean } | { o: 'amigos71'; acao: 'fora'; id: string };

const feita = (id: string) => `pessoa:ligar:${id}`;
const alvos = (v: Vida, ids: string[]): Par71[] => semNoticia71(v).filter(x => ids.includes(x.p.id) && !v.anoAtual.acoes.includes(feita(x.p.id)));

export function dispAmigos71(v: Vida, op: OpAmigos71): Veredito {
  if (op.acao === 'noticia') return alvos(v, op.ids).length ? PERMITIDO : bloqueio('incompativel', 'Escolha pelo menos uma pessoa.');
  if (op.acao === 'fora') return v.amigos71?.sempre && v.pessoas[op.id] ? PERMITIDO : bloqueio('impossivel', 'O contato de todo ano está desligado.');
  return !op.liga || amigosAoAlcance71(v).length ? PERMITIDO : bloqueio('impossivel', 'Não há amigos com quem manter contato agora.');
}

export function fazerAmigos71(v: Vida, op: OpAmigos71): string {
  if (op.acao === 'sempre') {
    v.amigos71 = op.liga ? { ...v.amigos71, sempre: true } : undefined;
    return op.liga ? 'Uma vez por ano, você manda notícia para os amigos. Isso segura a amizade; para aproximar, só com tempo junto.' : 'De agora em diante, você procura cada amigo quando quiser.';
  }
  if (op.acao === 'fora') {
    const a = v.amigos71!, sai = !a.fora?.includes(op.id);
    a.fora = sai ? [...(a.fora ?? []), op.id] : a.fora!.filter(x => x !== op.id);
    return sai ? `${v.pessoas[op.id].nome} fica de fora do contato de todo ano.` : `${v.pessoas[op.id].nome} volta para o contato de todo ano.`;
  }
  const quem = alvos(v, op.ids), via = via71(v), r = rngDe(v.id, 'noticia71', v.t, v.anoAtual.acoes.length);
  const ditos: { t: string; peso: number }[] = [];
  for (const x of quem) {
    const { p, vin } = x, longe = p.municipioId !== v.moradia.municipioId;
    const c: CN71 = { v, p, vin, ano: anoDe(v.t), ip: idadePessoa(v, p), eu: idade(v), longe, via, anos: Math.floor((v.t - vin.tUltimoContato) / 12), onde: vin.parentesco ? '' : descricaoOrigem(v, vin), cidade: municipio(p.municipioId)?.nome ?? '' };
    // Três respostas contadas por vez: as de quem vive alguma coisa agora, primeiro.
    if (ditos.length < 3 || p.aperto || p.gestacao) { const n = sortear71(v, 'noticia', NOTICIAS71, c, r); if (n) ditos.push({ t: n.t(c), peso: n.peso ?? 1 }); }
    v.anoAtual.acoes.push(feita(p.id));
    (vin.digital ??= {}).mensagem = v.t; vin.tUltimoContato = v.t;
    vin.proximidade = Math.min(100, vin.proximidade + 2); vin.tensao = Math.max(0, vin.tensao - 4);
  }
  const abre = quem.length === 1 ? '' : via === 'mensagem' ? `Você escreveu para ${quem.length} pessoas, uma por uma, sem copiar e colar. ` : via === 'telefone' ? `Você passou uns domingos ao telefone, com ${quem.length} pessoas. ` : `Você escreveu ${quem.length} cartas. `;
  const conta = ditos.sort((a, b) => b.peso - a.peso).slice(0, 3).map(d => d.t).join(' ');
  return (abre + conta).trim() || `${quem[0].p.nome} gostou de saber de você.`;
}

registrarExtra38(['amigos71'], dispAmigos71, fazerAmigos71);
