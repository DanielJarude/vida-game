/**
 * VIDA 40 · ARMAS NA VIDA LEGAL — comprar numa loja autorizada (com a lei do lugar e da época), o clube de tiro (treino,
 * provas, o CR de colecionador/atirador/caçador no Brasil), a caça legal (e a ilegal, que é crime ambiental), o porte e
 * as consequências (a arma em casa com criança e sem cofre; os antecedentes cassam o registro). O mercado ilegal continua
 * só no Submundo (`equipamentos40`). As regras e as fontes: `dados/armas40`.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever, idade, moraCom, idadePessoa } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt, flex, ge } from '../texto';
import { economiaLocal, municipio, paisDaCidade } from '../dados/lugares';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { pagar, vereditoDePagar } from '../sistemas/dinheiro';
import { abrirProcesso } from '../sistemas/justica';
import { machucarNaBriga } from '../sistemas/lesoes';
import {
  ACABAMENTOS40, ARMAS40, cacaDoLugar40, leiDoLugar40, NOMES_MODALIDADE40, proibidoAqui40, PROVAS_DE_TIRO40, type AcabId40, type ArmaId40, type Caca40, type Lei40, type Modalidade40, type NivelProva40
} from '../dados/armas40';
import { temEquip40 } from './equipamentos40';

export type Cr40 = 'atirador' | 'cacador' | 'colecionador';
export interface ArmaNaVida40 { uid: string; arma: ArmaId40; ano: number; lei: string; /** VIDA 40.3: o acabamento (as cores). */ acab?: AcabId40 }
export interface Armas40 {
  armas: ArmaNaVida40[];
  clube?: { desde: number; nome: string };
  /** A mira (0..100): sobe com treino e prova, cai devagar sem treino. */
  mira: number;
  treinos: number;
  provas: number;
  medalhas: { ano: number; nivel: NivelProva40; lugar: 1 | 2 | 3; modalidade: string }[];
  cr?: Cr40[];
  /** O ano da licença de caça (vale o ano). */
  licencaCaca?: number;
  /** O ano em que tirou o porte (civil). */
  porte?: number;
  cacadas: number;
  /** VIDA 40.3: o que fazer se entrarem em casa (decidido antes, com calma). */
  postura?: 'nao_reagir' | 'reagir';
  /** VIDA 40.3: as invasões de casa e como acabaram. */
  invasoes?: number;
  feito?: { ano: number; treinos: number; provas: number; cacas: number };
  historico: { ano: number; texto: string }[];
}

export type OpArmas40 =
  | { o: 'armas40'; acao: 'comprar'; arma: ArmaId40; acab?: AcabId40 }
  | { o: 'armas40'; acao: 'postura'; postura: 'nao_reagir' | 'reagir' }
  | { o: 'armas40'; acao: 'vender' | 'entregar'; uid: string }
  | { o: 'armas40'; acao: 'porte' | 'associar' | 'sair' | 'licenca_caca' }
  | { o: 'armas40'; acao: 'treinar'; modalidade?: Modalidade40 }
  | { o: 'armas40'; acao: 'competir'; nivel: NivelProva40; modalidade?: Modalidade40 }
  | { o: 'armas40'; acao: 'cr'; tipo: Cr40 }
  | { o: 'armas40'; acao: 'cacar'; ilegal?: boolean };

const ano = (v: Vida) => anoDe(v.t);
const pais = (v: Vida) => paisDaCidade(v.moradia.municipioId).toUpperCase();
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const arred = (n: number) => Math.round(n / 10) * 10;
export const leiAqui40 = (v: Vida): Lei40 => leiDoLugar40(pais(v), ano(v));
export const cacaAqui40 = (v: Vida): Caca40 => cacaDoLugar40(pais(v), v.moradia.municipioId, ano(v));
/** VIDA 40.3: o que impede comprar este modelo aqui e agora (a lei por modelo e calibre). */
export const proibido40 = (v: Vida, id: ArmaId40) => proibidoAqui40(id, pais(v), ano(v), v.armas40?.cr ?? []);
/** Os acabamentos que existem no ano para o modelo. */
export const acabamentosDe40 = (v: Vida, id: ArmaId40): AcabId40[] => ARMAS40[id].acabamentos.filter(a => !ACABAMENTOS40[a].desde || ano(v) >= ACABAMENTOS40[a].desde!);
/** A arma da pessoa que rende na modalidade, ou nada (usa a do clube). */
export function armaParaModalidade40(v: Vida, m: Modalidade40): ArmaNaVida40 | undefined {
  return (v.armas40?.armas ?? []).find(x => ARMAS40[x.arma].modalidades.includes(m));
}
/** O valor de revenda: a peça de coleção valoriza (3% ao ano); a arma comum, 45% do preço. */
export function valorDeRevenda40(v: Vida, a: ArmaNaVida40): number {
  const x = ARMAS40[a.arma];
  const mult = ACABAMENTOS40[a.acab ?? x.acabamentos[0]]?.mult ?? 1;
  const base = x.preco * mult * custo(v);
  return arred(x.colecao ? base * Math.pow(1.03, Math.max(0, ano(v) - a.ano)) * 0.9 : base * 0.45);
}

/** O estado (e a migração da "arma registrada" antiga dos equipamentos para o arsenal). */
function garantir(v: Vida): Armas40 {
  const a = (v.armas40 ??= { armas: [], mira: 5, treinos: 0, provas: 0, medalhas: [], cacadas: 0, historico: [] });
  if (v.equip40?.arma_registrada) {
    a.armas.push({ uid: `a${v.equip40.arma_registrada}`, arma: 'revolver', ano: anoDe(v.equip40.arma_registrada), lei: 'registro anterior' });
    delete v.equip40.arma_registrada;
  }
  return a;
}
const feitoDoAno = (a: Armas40, an: number) => (a.feito && a.feito.ano === an ? a.feito : (a.feito = { ano: an, treinos: 0, provas: 0, cacas: 0 }));
const nota = (a: Armas40, an: number, texto: string) => { a.historico.unshift({ ano: an, texto }); a.historico.length = Math.min(a.historico.length, 30); };

export const armasDeFogo40 = (v: Vida) => (v.armas40?.armas ?? []).filter(x => ARMAS40[x.arma].classe !== 'pressao');
export const temArmaLegal40 = (v: Vida) => armasDeFogo40(v).length > 0 || temEquip40(v, 'arma_registrada');
const temLonga = (v: Vida) => (v.armas40?.armas ?? []).some(x => ARMAS40[x.arma].caca);
const temCacaGrande = (v: Vida) => (v.armas40?.armas ?? []).some(x => ARMAS40[x.arma].caca === 'grande');
const temLunetaNaLonga = (v: Vida) => temEquip40(v, 'luneta') || (v.armas40?.armas ?? []).some(x => ARMAS40[x.arma].luneta);
const antecedentes = (v: Vida) => !!(v.justica?.antecedentes?.some(a => a.desfecho !== 'absolvicao') || v.justica?.processo);
const anosDeClube = (v: Vida) => (v.armas40?.clube ? ano(v) - v.armas40.clube.desde : -1);
const ESPIAO = new Set(['oficial_inteligencia', 'agente_campo', 'chefe_estacao']);
/** O porte que vem da profissão (polícia, forças armadas, guarda, agente de inteligência). */
export function porteFuncional40(v: Vida): string | undefined {
  const id = v.trabalho.atual?.ocupacaoId;
  if (!id) return undefined;
  if (ESPIAO.has(id)) return 'O porte vem com o cargo (inteligência).';
  const o = ocupacaoOuNula(id);
  if (o?.setor === 'seguranca' && id !== 'vigilante') return `O porte vem com o cargo (${o.nome[0]}).`;
  if (id === 'vigilante') return 'Armado só em serviço, com a arma da empresa.';
  return undefined;
}
/** Quantas armas de fogo cabem: o limite de defesa do lugar e, com CR de atirador ou colecionador, mais (abstração). */
export function limiteDeArmas40(v: Vida): number {
  const l = leiAqui40(v);
  const cr = v.armas40?.cr ?? [];
  return l.limite + (cr.includes('atirador') ? (l.regime === 'br_estatuto_2019' ? 10 : 4) : 0) + (cr.includes('colecionador') ? 5 : 0) + (cr.includes('cacador') ? 2 : 0);
}
export const precoArma40 = (v: Vida, id: ArmaId40, acab?: AcabId40) => {
  const papel = ARMAS40[id].classe === 'pressao' ? 0 : leiAqui40(v).custoPapelada * (armasDeFogo40(v).length ? 0.4 : 1);
  const mult = ACABAMENTOS40[acab ?? ARMAS40[id].acabamentos[0]]?.mult ?? 1;
  return arred((ARMAS40[id].preco * mult + papel) * custo(v));
};
export const anuidadeDoClube40 = (v: Vida) => arred(1800 * custo(v));
const precoTreino = (v: Vida) => arred(260 * custo(v));
const precoCr = (v: Vida) => arred(1200 * custo(v));
const precoPorte = (v: Vida) => arred((pais(v) === 'US' ? 250 : 1500) * custo(v));
export const precoLicencaCaca40 = (v: Vida) => arred(cacaAqui40(v).licenca * custo(v));
export const precoProva40 = (v: Vida, n: NivelProva40) => arred(PROVAS_DE_TIRO40[n].inscricao * custo(v));
export const precosArmas40 = { treino: precoTreino, cr: precoCr, porte: precoPorte };

export function disponibilidadeArmas40(v: Vida, op: OpArmas40): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const i = idade(v);
  const a = v.armas40;
  const l = leiAqui40(v);
  const f = a?.feito?.ano === ano(v) ? a.feito : undefined;
  switch (op.acao) {
    case 'comprar': {
      const x = ARMAS40[op.arma];
      if (!x) return bloqueio('impossivel', 'Isso não existe.');
      if (op.acab && !acabamentosDe40(v, op.arma).includes(op.acab)) return bloqueio('impossivel', 'Esse acabamento não existe para esse modelo (ou ainda não existe).');
      const proib = proibido40(v, op.arma);
      if (proib) return bloqueio(ano(v) < x.desde ? 'impossivel' : 'requisito', proib);
      if (x.classe === 'pressao') return i < 18 ? bloqueio('requisito', 'A arma de pressão é vendida a maiores de 18.') : vereditoDePagar(v, precoArma40(v, op.arma, op.acab), 'Custa');
      const min = x.classe === 'curta' ? l.idadeCurta : l.idadeLonga;
      if (i < min) return bloqueio('requisito', `Aqui, ${x.classe === 'curta' ? 'arma curta' : 'arma longa'} só a partir dos ${min} anos (${l.nome}).`);
      if (antecedentes(v)) return bloqueio('requisito', 'Com antecedentes ou processo aberto, o registro é negado.');
      if (l.licencaPrevia && anosDeClube(v) < 1 && v.armas40?.licencaCaca !== ano(v)) return bloqueio('requisito', 'Aqui a arma de fogo pede licença antes: um ano de sócio num clube de tiro ou a licença de caça.');
      if (armasDeFogo40(v).length >= limiteDeArmas40(v)) return bloqueio('requisito', `Já tem o máximo que a lei deixa (${limiteDeArmas40(v)})${l.cr ? ' — o CR de atirador ou colecionador amplia' : ''}.`);
      return vereditoDePagar(v, precoArma40(v, op.arma, op.acab), 'Custa');
    }
    case 'postura':
      if (!armasDeFogo40(v).length) return bloqueio('requisito', 'Só faz sentido com arma em casa.');
      return v.armas40?.postura === op.postura ? bloqueio('incompativel', 'Já é o combinado.') : PERMITIDO;
    case 'vender': case 'entregar':
      if (!a?.armas.some(x => x.uid === op.uid)) return bloqueio('impossivel', 'Essa arma não é sua.');
      if (op.acao === 'entregar' && !l.entrega) return bloqueio('impossivel', 'Aqui não há campanha de entrega.');
      return PERMITIDO;
    case 'porte':
      if (porteFuncional40(v)) return bloqueio('incompativel', 'O porte já vem com o seu cargo.');
      if (!l.porteCivil) return bloqueio('requisito', l.porteSobre);
      if (a?.porte) return bloqueio('incompativel', 'Você já tem porte.');
      if (i < l.idadeCurta) return bloqueio('requisito', `A partir dos ${l.idadeCurta} anos.`);
      if (!armasDeFogo40(v).some(x => ARMAS40[x.arma].classe === 'curta')) return bloqueio('requisito', 'Primeiro, uma arma curta registrada.');
      if (antecedentes(v)) return bloqueio('requisito', 'Com antecedentes, o porte é negado.');
      return vereditoDePagar(v, precoPorte(v), 'Custa');
    case 'associar':
      if (a?.clube) return bloqueio('incompativel', 'Você já é sócio.');
      if (i < 14) return bloqueio('requisito', 'Clube de tiro, só a partir dos 14 (com os pais junto até os 18).');
      return vereditoDePagar(v, anuidadeDoClube40(v), 'A anuidade');
    case 'sair':
      return a?.clube ? PERMITIDO : bloqueio('incompativel', 'Você não é sócio.');
    case 'treinar':
      if (!a?.clube) return bloqueio('requisito', 'Primeiro, associar-se a um clube de tiro.');
      if ((f?.treinos ?? 0) >= 6) return bloqueio('incompativel', 'Seis temporadas de treino no ano já é o calendário inteiro.');
      return vereditoDePagar(v, precoTreino(v), 'Munição e pista');
    case 'competir': {
      const pr = PROVAS_DE_TIRO40[op.nivel];
      if (!pr) return bloqueio('impossivel', 'Essa prova não existe.');
      if (!a?.clube) return bloqueio('requisito', 'Provas, só sendo sócio de um clube.');
      if (a.mira < pr.mira) return bloqueio('requisito', `${pr.nome}: pede mais treino (mira ${pr.mira}; você está em ${Math.round(a.mira)}).`);
      if (op.modalidade === 'pratico' && pais(v) === 'GB' && ano(v) >= 1997 && !armaParaModalidade40(v, 'pratico')) return bloqueio('requisito', 'Tiro prático com arma curta não existe no Reino Unido desde 1997.');
      if ((f?.provas ?? 0) >= 3) return bloqueio('incompativel', 'Três provas por ano já é o calendário inteiro.');
      return vereditoDePagar(v, precoProva40(v, op.nivel), 'A inscrição');
    }
    case 'cr': {
      if (!l.cr) return bloqueio('requisito', 'Aqui não existe esse registro.');
      if (a?.cr?.includes(op.tipo)) return bloqueio('incompativel', 'Você já tem esse registro.');
      if (i < l.idadeCr) return bloqueio('requisito', `O CR é a partir dos ${l.idadeCr} anos.`);
      if (antecedentes(v)) return bloqueio('requisito', 'Com antecedentes, o Exército nega o registro.');
      if (op.tipo !== 'colecionador' && anosDeClube(v) < 1) return bloqueio('requisito', 'Pede um ano de clube de tiro (a habitualidade).');
      return vereditoDePagar(v, precoCr(v), 'Custa');
    }
    case 'licenca_caca': {
      const c = cacaAqui40(v);
      if (!c.pode) return bloqueio('requisito', c.sobre);
      if (i < 18) return bloqueio('requisito', 'A licença é para maiores de 18.');
      if (a?.licencaCaca === ano(v)) return bloqueio('incompativel', 'A licença deste ano já está no bolso.');
      if (c.crCacador && !a?.cr?.includes('cacador')) return bloqueio('requisito', 'O controle do javali pede o CR de caçador e o cadastro no Ibama.');
      if (antecedentes(v)) return bloqueio('requisito', 'Com antecedentes, a licença é negada.');
      return vereditoDePagar(v, precoLicencaCaca40(v), 'Custa');
    }
    case 'cacar': {
      if (i < 18) return bloqueio('requisito', 'Coisa de adulto.');
      if ((f?.cacas ?? 0) >= 2) return bloqueio('incompativel', 'Duas saídas de caça no ano já é a temporada.');
      if (op.ilegal) return temLonga(v) || temEquip40(v, 'arma_ilegal') ? PERMITIDO : bloqueio('requisito', 'Sem arma, não há caça.');
      if (!cacaAqui40(v).pode) return bloqueio('requisito', cacaAqui40(v).sobre);
      if (!temLonga(v)) return bloqueio('requisito', 'Pede uma espingarda ou carabina registrada.');
      if (a?.licencaCaca !== ano(v)) return bloqueio('requisito', 'Primeiro, a licença deste ano.');
      return PERMITIDO;
    }
  }
}

export function fazerArmas40(v: Vida, op: OpArmas40): string {
  const a = garantir(v);
  const an = ano(v);
  const f = feitoDoAno(a, an);
  const l = leiAqui40(v);
  const r = rngDe(v.id, 'armas40', op.acao, an, f.treinos + f.provas + f.cacas, a.armas.length, a.historico.length);
  switch (op.acao) {
    case 'comprar': {
      const x = ARMAS40[op.arma];
      const acab = op.acab ?? x.acabamentos[0];
      const valor = precoArma40(v, op.arma, acab);
      const primeira = !armasDeFogo40(v).length && x.classe !== 'pressao';
      pagar(v, valor);
      a.armas.push({ uid: `a${v.t}-${a.armas.length}-${op.arma}`, arma: op.arma, ano: an, lei: x.classe === 'pressao' ? 'sem registro (pressão)' : x.colecao ? `acervo de coleção (${l.nome})` : l.nome, acab });
      nota(a, an, `Comprou: ${x.nome.toLowerCase()}, ${ACABAMENTOS40[acab].nome}.`);
      if (primeira) {
        const casa = moraCom(v);
        const filhos = casa.some(p => idadePessoa(v, p) < 14);
        escrever(v, { texto: `Comprou ${x.nome.toLowerCase()} numa loja autorizada, com a papelada da época (${l.nome}).${casa.length ? ` Em casa, a conversa foi longa${filhos ? ' — tem criança em casa, e a pergunta foi onde a arma vai ficar' : ''}.` : ''}`, relevancia: 'cotidiano', tema: 'casa', escolha: true });
      }
      return `${x.nome} (${x.calibre}), ${ACABAMENTOS40[acab].nome}: ${fmt(valor)}${x.classe === 'pressao' ? '' : `, com a papelada (${l.papelada.replace(/^./, c => c.toLowerCase())})`}. ${x.sobre}`;
    }
    case 'postura': {
      a.postura = op.postura;
      return op.postura === 'reagir'
        ? 'Combinado em casa: se entrarem, você reage. A polícia e as estatísticas dizem que reagir aumenta o risco — a decisão é sua.'
        : 'Combinado em casa: se entrarem, ninguém reage. A arma fica no cofre; o que se leva, se repõe.';
    }
    case 'vender': case 'entregar': {
      const k = a.armas.findIndex(x => x.uid === op.uid);
      const tida = a.armas[k];
      const x = ARMAS40[tida.arma];
      a.armas.splice(k, 1);
      if (op.acao === 'entregar') {
        const ind = arred(300 * custo(v));
        v.financas.conta += ind;
        nota(a, an, `Entregou ${x.nome.toLowerCase()} na campanha do desarmamento.`);
        escrever(v, { texto: `Entregou ${x.nome.toLowerCase()} na campanha do desarmamento. Uma indenização pequena e uma gaveta vazia.`, relevancia: 'cotidiano', tema: 'casa', escolha: true });
        return `${x.nome}: entregue à Polícia Federal. Indenização de ${fmt(ind)}.`;
      }
      const valor = valorDeRevenda40(v, tida);
      v.financas.conta += valor;
      nota(a, an, `Vendeu ${x.nome.toLowerCase()}.`);
      return x.colecao ? `${x.nome}: vendida a outro colecionador — ${fmt(valor)}. Peça antiga, preço de peça antiga.` : `${x.nome}: vendida a outro dono com registro, pela loja — ${fmt(valor)}.`;
    }
    case 'porte':
      pagar(v, precoPorte(v));
      a.porte = an;
      nota(a, an, 'Tirou o porte.');
      escrever(v, { texto: 'Tirou o porte: a arma deixa a gaveta e vai junto. Pesa mais do que parece.', relevancia: 'cotidiano', tema: 'escolha', escolha: true });
      return `Porte: ${fmt(precoPorte(v))}. ${l.porteSobre}`;
    case 'associar': {
      pagar(v, anuidadeDoClube40(v));
      const cidade = municipio(v.moradia.municipioId)?.nome ?? 'da cidade';
      a.clube = { desde: an, nome: `Clube de Tiro ${cidade}` };
      nota(a, an, `Sócio do ${a.clube.nome}.`);
      return `${a.clube.nome}: anuidade de ${fmt(anuidadeDoClube40(v))}.${idade(v) < 18 ? ' Até os 18, só com um responsável junto e com a arma do clube.' : ''} Estande, instrutor, regras de segurança na parede — e o barulho, que ninguém esquece no primeiro dia.`;
    }
    case 'sair':
      nota(a, an, `Saiu do ${a.clube!.nome}.`);
      a.clube = undefined;
      return 'Saiu do clube de tiro.';
    case 'treinar': {
      pagar(v, precoTreino(v));
      f.treinos++; a.treinos++;
      // VIDA 40.3: a modalidade é a da arma (a sua, se rende nela; senão, a do clube).
      const m: Modalidade40 = op.modalidade ?? 'precisao';
      const propria = armaParaModalidade40(v, m);
      const ganho = Math.max(1, Math.round((100 - a.mira) / 11 + r.int(0, 2) + (propria ? 1 : 0)));
      a.mira = clamp(a.mira + ganho);
      v.mente.estresse = clamp(v.mente.estresse - 1 + (temEquip40(v, 'epi') ? 0 : 2));
      const extras: string[] = [];
      if (!temEquip40(v, 'epi')) extras.push('Sem protetor de ouvido, o zumbido foi junto para casa.');
      // A arma própria vai ao clube: sem a maleta trancada, a blitz no caminho vira multa.
      if (propria && ARMAS40[propria.arma].classe !== 'pressao' && !temEquip40(v, 'maleta') && r.chance(0.04)) {
        const multa = arred(1500 * custo(v));
        v.financas.conta -= multa;
        v.mente.estresse = clamp(v.mente.estresse + 6);
        extras.push(`Na volta, uma blitz: a arma fora do estojo trancado deu multa de ${fmt(multa)} e uma tarde na delegacia.`);
        nota(a, an, 'Multado numa blitz: arma fora da maleta.');
      }
      return `Treino de ${NOMES_MODALIDADE40[m]} ${propria ? `com ${ARMAS40[propria.arma].nome.toLowerCase()}` : 'com a arma do clube'}: ${fmt(precoTreino(v))} de munição e pista. Mira ${Math.round(a.mira)} (+${ganho}).${extras.length ? ' ' + extras.join(' ') : ''}`;
    }
    case 'competir': {
      const pr = PROVAS_DE_TIRO40[op.nivel];
      pagar(v, precoProva40(v, op.nivel));
      f.provas++; a.provas++;
      a.mira = clamp(a.mira + 1);
      // VIDA 40.3: a modalidade e a arma pesam — a sua, na modalidade certa, com o acessório certo, rende mais.
      const m: Modalidade40 = op.modalidade ?? 'precisao';
      const mod = NOMES_MODALIDADE40[m];
      const propria = armaParaModalidade40(v, m);
      const bonus = (propria ? 6 : -6)
        + (m === 'precisao' && (temEquip40(v, 'luneta') || (propria && ARMAS40[propria.arma].luneta)) ? 4 : 0)
        + (m === 'pratico' && temEquip40(v, 'red_dot') ? 4 : 0) + (m === 'pratico' && temEquip40(v, 'coldre') ? 2 : 0);
      if (propria && ARMAS40[propria.arma].classe !== 'pressao' && !temEquip40(v, 'kit_limpeza') && r.chance(0.08)) {
        nota(a, an, `${pr.nome} (${mod}): a arma engasgou.`);
        return `${pr.nome}, ${mod}: a arma engasgou na segunda série — sujeira acumulada. Fora do pódio; o kit de limpeza teria resolvido.`;
      }
      const nota0 = a.mira - pr.mira + bonus + r.normal() * 14;
      const lugar: 1 | 2 | 3 | 0 = nota0 > 28 ? 1 : nota0 > 18 ? 2 : nota0 > 10 ? 3 : 0;
      if (!lugar) { nota(a, an, `${pr.nome} (${mod}): fora do pódio.`); return `${pr.nome}, ${mod}: fora do pódio. ${propria ? 'Um tiro puxado na última série.' : 'Com a arma emprestada do clube, cada série é uma adaptação.'}`; }
      const premio = arred(pr.premio * (lugar === 1 ? 1 : lugar === 2 ? 0.5 : 0.25) * custo(v));
      v.financas.conta += premio;
      a.medalhas.push({ ano: an, nivel: op.nivel, lugar, modalidade: mod });
      const med = lugar === 1 ? 'ouro' : lugar === 2 ? 'prata' : 'bronze';
      nota(a, an, `${pr.nome} (${mod}): ${med}.`);
      if (op.nivel === 'nacional' || op.nivel === 'internacional') escrever(v, { texto: `${med === 'ouro' ? flex(ge(v), 'Campeão', 'Campeã', 'Campeão') : `Medalha de ${med}`} no ${pr.nome.toLowerCase()} de ${mod}.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' });
      return `${pr.nome}, ${mod}: ${med}!${premio ? ` Prêmio de ${fmt(premio)}.` : ''}`;
    }
    case 'cr': {
      pagar(v, precoCr(v));
      (a.cr ??= []).push(op.tipo);
      const nome = op.tipo === 'atirador' ? 'atirador desportivo' : op.tipo === 'cacador' ? 'caçador' : 'colecionador';
      nota(a, an, `CR de ${nome} no Exército.`);
      return `Certificado de Registro de ${nome}, no Exército: ${fmt(precoCr(v))}. ${op.tipo === 'atirador' ? 'Mais armas permitidas para o esporte, com a habitualidade em dia.' : op.tipo === 'cacador' ? 'Abre o controle do javali (com cadastro no Ibama).' : 'Armas de coleção, com acervo registrado.'}`;
    }
    case 'licenca_caca':
      pagar(v, precoLicencaCaca40(v));
      a.licencaCaca = an;
      return `${cacaAqui40(v).nome}: ${fmt(precoLicencaCaca40(v))}. ${cacaAqui40(v).sobre}`;
    case 'cacar': return cacar(v, a, f, r, !!op.ilegal);
  }
}

function cacar(v: Vida, a: Armas40, f: NonNullable<Armas40['feito']>, r: ReturnType<typeof rngDe>, ilegal: boolean): string {
  const an = ano(v);
  f.cacas++; a.cacadas++;
  const c = cacaAqui40(v);
  const apoio = (temEquip40(v, 'binoculo') ? 0.08 : 0) + (temEquip40(v, 'gps') ? 0.05 : 0) + (temEquip40(v, 'camping') ? 0.05 : 0)
    // VIDA 40.3: a arma certa para o bicho, a luneta, a roupa, a ceva.
    + (temCacaGrande(v) ? 0.06 : 0) + (temLunetaNaLonga(v) ? 0.05 : 0) + (temEquip40(v, 'roupa_caca') ? 0.04 : 0) + (c.crCacador && temEquip40(v, 'cevador') ? 0.1 : 0);
  if (!ilegal && !temEquip40(v, 'gps') && r.chance(0.06)) {
    a.mira = clamp(a.mira + 1);
    return 'Perdeu a trilha no escuro e passou a noite no mato até clarear. Voltou sem nada — e com respeito pelo GPS dos outros.';
  }
  if (r.chance(temEquip40(v, 'roupa_caca') ? 0.02 : 0.04)) {
    const lesao = machucarNaBriga(v, r, 1);
    nota(a, an, 'Caiu na mata durante a caça.');
    return `Uma queda na mata, numa ribanceira molhada.${lesao ? ' Machucou de verdade.' : ' Voltou mancando, inteiro.'}`;
  }
  const acerto = clamp(0.3 + a.mira / 220 + apoio, 0.25, 0.85);
  const pegou = r.chance(acerto);
  v.mente.estresse = clamp(v.mente.estresse - 2);
  a.mira = clamp(a.mira + 1);
  if (ilegal) {
    nota(a, an, 'Caçou sem licença.');
    if (r.chance(0.25)) {
      abrirProcesso(v, r, 'pequenos');
      const ilegalArma = temEquip40(v, 'arma_ilegal');
      if (ilegalArma) delete v.equip40!.arma_ilegal;
      else { const k = a.armas.findIndex(x => ARMAS40[x.arma].caca); if (k >= 0) a.armas.splice(k, 1); }
      escrever(v, { texto: 'Pego caçando sem licença pela fiscalização ambiental: arma apreendida e processo por crime contra a fauna.', relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
      return 'A fiscalização ambiental estava na estrada de terra. Arma apreendida, auto de infração e processo: caçar sem licença é crime contra a fauna.';
    }
    return pegou ? 'Caçou sem licença, de madrugada, e voltou com o bicho no porta-malas e o coração na boca. Ninguém viu — dessa vez.' : 'Caçou sem licença e voltou sem nada. Ninguém viu.';
  }
  const br = pais(v) === 'BR';
  nota(a, an, `${c.nome}: ${pegou ? 'voltou com caça' : 'voltou sem nada'}.`);
  if (br && c.crCacador) return pegou ? 'Controle do javali: a noite inteira de espera na beira do milho e o bando apareceu às três. Relatório no SIMAF, e a lavoura do vizinho agradece.' : 'Controle do javali: a noite inteira de espera, mosquito e silêncio. O bando passou longe.';
  return pegou ? `${c.nome}: madrugada fria, licença no bolso, e a volta com a caça e com histórias.` : `${c.nome}: o dia inteiro de mato e nenhum tiro. Faz parte.`;
}

/** O ano: a anuidade do clube, a mira que cai sem treino, a arma em casa com criança e sem cofre, os antecedentes. */
export function anoDasArmas40(v: Vida): void {
  const a = v.armas40;
  if (!a && !v.equip40?.arma_registrada) return;
  const x = garantir(v);
  const an = ano(v);
  const r = rngDe(v.id, 'armas40-ano', an);
  if (x.clube) {
    const valor = anuidadeDoClube40(v);
    if (v.financas.conta >= valor) v.financas.conta -= valor;
    else { nota(x, an, `Saiu do ${x.clube.nome}: a anuidade não coube.`); x.clube = undefined; }
  }
  if (!(x.feito?.ano === an && x.feito.treinos > 0)) x.mira = clamp(x.mira - 2, 5, 100);
  const deFogo = armasDeFogo40(v).length > 0 || temEquip40(v, 'arma_ilegal');
  if (armasDeFogo40(v).length && v.justica?.antecedentes?.some(z => z.desfecho !== 'absolvicao')) {
    x.armas = x.armas.filter(z => ARMAS40[z.arma].classe === 'pressao');
    x.porte = undefined; x.cr = undefined;
    nota(x, an, 'Registro cassado: as armas foram recolhidas.');
    escrever(v, { texto: 'Com a condenação, o registro foi cassado: as armas foram recolhidas pela polícia.', relevancia: 'biografia', tema: 'escolha', tom: 'ruim' });
  }
  // VIDA 40.3: a arma em casa no dia em que entram — o combinado (reagir ou não), o cofre, as câmeras, a mira.
  if (armasDeFogo40(v).length && idade(v) >= 18) invasaoDeCasa(v, x, r);
  if (deFogo && !temEquip40(v, 'cofre')) {
    const crianca = moraCom(v).find(p => { const i = idadePessoa(v, p); return i >= 3 && i <= 13; });
    if (crianca && r.chance(0.03)) {
      v.mente.estresse = clamp(v.mente.estresse + 10);
      nota(x, an, `${crianca.nome} achou a arma em casa.`);
      escrever(v, { texto: `${crianca.nome} achou a arma guardada em casa. Ninguém se feriu — foi por pouco, e o susto não passou. Um cofre resolveria.`, relevancia: 'biografia', tema: 'casa', tom: 'ruim' });
    }
  }
}

/** Entraram em casa. Antes, a pessoa decidiu (com calma) o que fazer: não reagir ou reagir. */
function invasaoDeCasa(v: Vida, a: Armas40, r: ReturnType<typeof rngDe>): void {
  const perfil = municipio(v.moradia.municipioId)?.perfil;
  const base = perfil === 'metropole' ? 0.05 : perfil === 'capital' || perfil === 'metropolitana' ? 0.04 : 0.025;
  if (!r.chance(base * (temEquip40(v, 'cameras') ? 0.5 : 1))) return;
  const an = ano(v);
  a.invasoes = (a.invasoes ?? 0) + 1;
  const prejuizo = arred((1500 + r.int(0, 6) * 700) * custo(v));
  v.mente.estresse = clamp(v.mente.estresse + 10);
  if (a.postura === 'reagir') {
    // O cofre trava a arma (segurança para as crianças) e atrasa a reação.
    const chance = clamp(0.3 + a.mira / 250 + (temEquip40(v, 'lanterna') ? 0.05 : 0) - (temEquip40(v, 'cofre') ? 0.08 : 0), 0.15, 0.75);
    if (r.chance(chance)) {
      nota(a, an, 'Entraram em casa; você reagiu e eles fugiram.');
      const inquerito = r.chance(0.5);
      escrever(v, { texto: `Entraram em casa de madrugada. Você reagiu, com a arma registrada, e os invasores fugiram sem levar nada.${inquerito ? ' Houve inquérito por legítima defesa — arquivado meses depois.' : ''} O coração demorou dias para voltar ao lugar.`, relevancia: 'biografia', tema: 'casa', tom: 'ruim' });
      return;
    }
    const lesao = machucarNaBriga(v, r, 2);
    v.financas.conta -= prejuizo;
    const k = !temEquip40(v, 'cofre') && r.chance(0.5) ? a.armas.findIndex(z => ARMAS40[z.arma].classe !== 'pressao') : -1;
    const levou = k >= 0 ? a.armas.splice(k, 1)[0] : undefined;
    if (r.chance(0.12)) abrirProcesso(v, r, 'violencia');
    nota(a, an, 'Entraram em casa; a reação deu errado.');
    escrever(v, { texto: `Entraram em casa de madrugada e você reagiu. Deu errado: ${lesao ? `você saiu ${flex(v.eu.genero, 'ferido', 'ferida', 'feride')}, ` : ''}levaram ${fmt(prejuizo)} em coisas${levou ? ` — e a ${ARMAS40[levou.arma].nome.toLowerCase()}, que agora está na mão de quem não devia` : ''}.`, relevancia: 'biografia', tema: 'casa', tom: 'ruim' });
    return;
  }
  v.financas.conta -= prejuizo;
  const levou = !temEquip40(v, 'cofre') && r.chance(0.35) ? a.armas.findIndex(z => ARMAS40[z.arma].classe !== 'pressao') : -1;
  const arma = levou >= 0 ? a.armas.splice(levou, 1)[0] : undefined;
  nota(a, an, `Entraram em casa${arma ? ' e levaram uma arma' : ''}.`);
  escrever(v, { texto: `Entraram em casa enquanto a família dormia. Como combinado, ninguém reagiu: levaram ${fmt(prejuizo)} em coisas${arma ? ` e a ${ARMAS40[arma.arma].nome.toLowerCase()}, que estava fora do cofre. Boletim de ocorrência, registro de furto da arma — e a certeza de que ela vai aparecer num crime` : '. A arma ficou no cofre'}.`, relevancia: 'biografia', tema: 'casa', tom: 'ruim' });
}

import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
registrarExtra38(['armas40'], disponibilidadeArmas40 as never, fazerArmas40 as never);
registrarGanchoDoAno39(v => anoDasArmas40(v));
