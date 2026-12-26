/**
 * VIDA 71 · O ANDAMENTO DAS OITO VIDAS DESAFIO NOVAS. Só lê: cada objetivo sai do estado real da frente (o carro da obra,
 * a cozinha, a expedição, a temporada do parque). Folha leve: a conferência roda a cada passo, antes de as frentes carregarem.
 */
import type { Vida } from '../tipos';
import type { DesafioId70 } from '../dados/desafios70';
import { mae, pai, temFato } from '../nucleo';
import { linguasDaPessoa } from '../mundo/vida';

export interface Lido71 { feito: boolean; perdido: boolean; quanto: number; onde: string; prazo?: string; /** A idade limite, quando o prazo é a idade. */ ate?: number }
type Estado = NonNullable<Vida['desafio70']>;
const anos = (n: number) => `${n} ${n === 1 ? 'ano' : 'anos'}`;
const faltam = (n: number) => (n > 0 ? `Falta${n === 1 ? '' : 'm'} ${anos(n)}` : 'O prazo acabou');

/* ------------------------------------------------------------------ Dois endereços */
export const TOM_CERTO71 = 62;
/** O quanto o pai e a mãe se falam (0 a 100): as conversas dos passos, o que a turma ensinou e o laço de cada um com você. */
export function tomDosPais71(v: Vida, e: Estado): number {
  const l = [mae(v), pai(v)].map(p => (p ? v.vinculos[p.id]?.proximidade ?? 0 : 0));
  return Math.max(0, Math.min(100, (e.tom ?? 0) + (Math.min(...l) >= 70 ? 8 : Math.min(...l) < 30 ? -8 : 0) + (v.jovem71?.marcas?.some(m => m.id === 'junta') ? 8 : 0)));
}
const falaDoTom = (t: number) => (t < 30 ? 'Seu pai e sua mãe só se falam por você' : t < 48 ? 'Eles já ficam na mesma sala, em cantos opostos' : t < TOM_CERTO71 ? 'Eles conversam, se o assunto for você' : 'Eles combinam as coisas sem passar por você');

/* ------------------------------------------------------------------ Volta em junho */
export const PAIS_DE_LA71 = 'GB';
/** Falar de verdade, com a gíria da casa. Quem voltou antes disso ainda tem o que estudar. */
export const FALA71 = 72;
export const falaInglesDeLa71 = (v: Vida): boolean => { const fs = v.intercambio71?.feitos ?? []; return fs.some(f => f.L >= FALA71) || (!fs.length && linguasDaPessoa(v).includes('inglês')); };
export const reviuALa71 = (v: Vida): boolean => { const f = v.intercambio71?.feitos?.[0]; return !!f && (v.viagens14?.registro ?? []).some(x => x.t > f.t && x.paises.includes(PAIS_DE_LA71)); };

/* ------------------------------------------------------------------ as oito */
export function lerDesafio71(v: Vida, e: Estado, id: DesafioId70, i: number, passou: number): Lido71 {
  switch (id) {
    case 'enderecos': {
      const m = mae(v), p = pai(v), t = tomDosPais71(v, e), formou = temFato(v, 'concluiu_medio'), vivos = !!m?.vivo && !!p?.vivo;
      const fora = !formou && !v.educacao.basica && !v.intercambio71?.atual;
      return { feito: formou && vivos && t >= TOM_CERTO71, perdido: !vivos || formou || fora || i >= 21, quanto: (t / TOM_CERTO71) * 0.75 + (Math.min(3, passou) / 3) * 0.25,
        onde: !vivos ? 'Um dos dois não vai estar na formatura' : fora ? 'Você largou a escola' : formou ? 'Um veio às sete, o outro às oito. São duas fotos de beca' : falaDoTom(t), prazo: formou ? 'A formatura passou' : 'Até a formatura' };
    }
    case 'junho': {
      const x = v.intercambio71, L = Math.round(x?.atual?.L ?? x?.feitos?.[0]?.L ?? 0), fala = falaInglesDeLa71(v), viu = reviuALa71(v);
      const onde = x?.atual ? (L >= FALA71 ? 'Você já fala com eles' : 'A língua ainda está vindo') : `${fala ? 'A língua você trouxe' : 'O inglês ficou pela metade'}; ${viu ? 'a família você já reviu' : 'a família está esperando a visita'}`;
      return { feito: !x?.atual && fala && viu, perdido: i >= 25, quanto: (fala ? 0.5 : (Math.min(FALA71, L) / FALA71) * 0.45) + (viu ? 0.5 : 0), onde, ate: 25 };
    }
    case 'galpao': {
      const b = v.financas.bens.find(y => y.id === e.alvo), r = b?.tipo === 'veiculo' ? b.restauro71 : undefined, o = v.restauro71?.obra?.bemId === e.alvo ? v.restauro71?.obra : undefined;
      const lugar = r?.lugar ?? o?.lugar, ok = lugar === 1, prontas = o ? Object.values(o.partes).filter(q => q!.q !== undefined).length : 0;
      const quanto = lugar !== undefined ? 0.85 : !o ? 0.1 : o.fase === 'desmonte' ? 0.08 : o.fase === 'obra' ? 0.15 + prontas * 0.13 : o.fase === 'pintura' ? 0.68 : 0.8;
      const onde = !b ? 'O carro foi embora' : lugar !== undefined ? `Ficou em ${lugar}º no encontro. No ano que vem tem outro` : !o ? 'O carro está parado' : o.fase === 'desmonte' ? 'O carro está em pedaços, no chão do galpão' : o.fase === 'obra' ? (prontas ? `${prontas} de ${Object.keys(o.partes).length} partes prontas` : 'Nenhuma parte pronta ainda') : o.fase === 'pintura' ? 'Falta a pintura' : 'Falta pegar e ir ao encontro';
      return { feito: ok, perdido: !b || passou >= 5, quanto, onde, prazo: faltam(5 - passou) };
    }
    case 'estrela': {
      const h = v.chef71, rep = h?.rep ?? 0;
      return { feito: h?.estrela !== undefined, perdido: i >= 40, quanto: h ? Math.min(0.9, rep / 95 + Math.min(3, h.noites.length) * 0.04) : 0.05, ate: 40,
        onde: !h ? 'Você está sem cozinha para comandar' : h.tGuia !== undefined ? 'O guia já veio uma vez, sem estrela' : rep < 48 ? 'Ninguém fala da casa ainda' : rep < 65 ? 'A casa tem fila às sextas' : 'A cidade fala da sua cozinha' };
    }
    case 'agua': {
      const fs = Object.values(v.vinculos).filter(x => x.parentesco === 'filho' && v.pessoas[x.pessoaId]?.vivo && v.pessoas[x.pessoaId].tNasc < e.desde), junto = fs.filter(x => x.convivio.includes('casa')).length;
      const im = v.moradia.tipo === 'propria' ? v.moradia.imovelId : undefined, banco = im !== undefined && v.financas.dividas.some(d => d.bemId === im && d.saldo > 0), casa = im !== undefined && !banco, q = v.moradia.tipo;
      return { feito: casa && fs.length >= 2 && junto === fs.length, perdido: fs.length < 2 || passou >= 6, quanto: (casa ? 0.65 : banco ? 0.4 : e.obra !== undefined ? 0.45 : q === 'aluguel' ? 0.3 : 0.08) + (fs.length ? junto / fs.length : 0) * 0.3,
        onde: `${casa ? 'A casa é sua' : banco ? 'A casa ainda é do banco' : e.obra !== undefined ? 'A casa está subindo' : q === 'cedida' ? 'Ainda no ginásio' : 'Teto, só alugado'}; ${junto === fs.length ? 'os dois estão com você' : junto ? 'um dos filhos está longe' : 'os filhos estão longe'}`, prazo: faltam(6 - passou) };
    }
    case 'patente': {
      const x = v.inventor71, f = (x?.feitos ?? []).filter(y => y.t > e.desde - 1 && (y.dir === 'patente' || y.dir === 'modelo') && y.como !== 'gaveta'), p = x?.proj, n = Math.min(2, e.anos ?? 0);
      const papel = !!f.length || p?.dir === 'patente' || p?.dir === 'modelo';
      return { feito: papel && n >= 2, perdido: i >= 52, ate: 52, quanto: (papel ? 0.45 : p ? (p.et === 2 ? 0.3 : p.testes ? 0.2 : 0.1) : 0.05) + n * 0.25,
        onde: n ? `${anos(n)} vivendo dela${v.trabalho.atual ? '; com emprego, o ano não conta' : ''}` : f.length ? (v.trabalho.atual ? 'A patente saiu, mas o salário vem de um emprego' : 'A patente saiu; falta ela pagar as contas') : papel ? 'A patente saiu; falta pôr à venda' : p ? 'O protótipo ainda está na bancada' : 'Não há invenção na bancada' };
    }
    case 'verba': {
      const a = v.arqueologia71, x = a?.exp, novas = (a?.feitas ?? []).filter(f => f.t > e.desde - 1), foi = novas.some(f => f.bem && f.dest !== undefined && f.dest !== 'rico');
      return { feito: foi, perdido: i >= 60, ate: 60, quanto: x ? [0.15, 0.4, 0.65, 0.85][x.et] : novas.length ? 0.3 : 0.05,
        onde: x ? ['Falta fechar a papelada da viagem', 'O chão está aberto', 'Falta entender o que saiu do chão', 'Falta decidir para onde vai a peça'][x.et] : novas.length ? 'A última escavação não encheu a sala do museu' : 'Não há escavação aberta' };
    }
    case 'parque': {
      const m = v.financas.empresas?.find(x => x.id === e.alvo), p = m?.setor?.parque71, h = p?.hist ?? []; let n = 0;
      for (let k = h.length - 1; k >= 0 && !h[k].acid; k--) n++;
      const roda = p?.itens.find(y => y.t === 'roda'), aberta = !!roda && !roda.lacrado, agora = p?.temp && !p.temp.paga ? p.temp.acid ?? 0 : 0;
      const fim = !p || m!.estado === 'encerrada';
      return { feito: n >= 3 && aberta && !agora, perdido: fim || i >= 66, ate: 66, quanto: (Math.min(3, n) / 3) * 0.85 + (aberta ? 0.1 : 0),
        onde: fim ? 'O parque fechou de vez' : `${agora ? 'Um brinquedo parou com gente nele: a conta recomeça' : n ? `${n} ${n === 1 ? 'temporada' : 'temporadas'} sem acidente` : h.length ? 'A última temporada teve acidente' : 'O portão ainda não abriu'}${aberta ? '' : '; a roda-gigante está parada'}` };
    }
    default: return { feito: false, perdido: false, quanto: 0, onde: '' };
  }
}
