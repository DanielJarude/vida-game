/**
 * VIDA 57 · fase 7: VIAJAR. Mais lugares (`dados57/destinos57`), a viagem com motivo (férias, trabalho, evento, visita à
 * família que mora longe, romaria), o meio que a época permite (navio e trem, depois ônibus e carro, depois o avião caro,
 * depois o avião barato), o destino fechado com o motivo e a data em que reabre, e a marca que a viagem deixa (a foto na
 * fita, alguém conhecido lá, a vontade de voltar).
 *
 * Os destinos de antes (`sistemas/experiencias`, `v14/viagens`) continuam onde estavam, com as regras deles. O passaporte
 * é o mesmo (`sistemas/passaporte`): toda viagem daqui carimba lá.
 */
import { FICHA57 } from '../../sistemas/ganchos57';
import type { Pessoa, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade, lembrarCom } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt, listaNatural } from '../../texto';
import { bloqueio, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { precosDoPais } from '../../mundo/moeda';
import { municipio, paisDaCidade } from '../../dados/lugares';
import { pagar, patrimonio, vereditoDePagar } from '../../sistemas/dinheiro';
import { apresentarAlguem } from '../../sistemas/social';
import { companhiasDeViagem } from '../../sistemas/experiencias';
import { registrarViagem } from '../../sistemas/passaporte';
import { categoriaDoVeiculo, veiculoUtil, veiculos } from '../../sistemas/veiculos';
import { registrarExtra38 } from '../../sistemas/extras38';
import { lancar } from '../../sistemas/extrato';
import { DESTINOS57, EM_CASA57, FECHADOS57, VISTO57, type Destino57 } from '../../dados57/destinos57';
import { diesel57, modeloPesado57 } from '../../dados57/pesados57';
import { pesados57, temCat57 } from '../estrada/estrada57';
import type { Meio57, Motivo57, OpViagem57 } from '../ops57';

export type { Meio57, Motivo57, OpViagem57 };
export interface Viagem57 {
  /** O mês da última viagem de cada motivo. */
  ultima: Partial<Record<Motivo57, number>>;
  /** Os lugares para onde ficou a vontade de voltar. */
  voltar: Record<string, true>;
  /** Os vistos: o mês até quando valem. */
  vistos: Record<string, number>;
  feitas: number;
}
const estado = (v: Vida): Viagem57 => (v.viagem57 ??= { ultima: {}, voltar: {}, vistos: {}, feitas: 0 });

export const NOME_MOTIVO57: Record<Motivo57, string> = { ferias: 'Férias', trabalho: 'A trabalho', evento: 'Festa ou evento', familia: 'Visitar a família', romaria: 'Romaria' };
export const NOME_MEIO57: Record<Meio57, string> = { aviao: 'de avião', navio: 'de navio', trem: 'de trem', onibus: 'de ônibus', carro: 'no seu carro', moto: 'na sua moto', seu_onibus: 'no seu veículo de trabalho' };
/** Meses entre duas viagens do mesmo motivo. */
const INTERVALO: Record<Motivo57, number> = { ferias: 6, trabalho: 4, evento: 10, familia: 6, romaria: 10 };
const AMERICA_DO_SUL = ['BR', 'AR', 'UY', 'PY', 'CL', 'BO', 'PE', 'CO', 'EC', 'VE'];
const PARENTES = ['mae', 'pai', 'irmao', 'filho', 'avo', 'neto', 'tio', 'primo'];
// VIDA 58: o arredondamento acompanha o tamanho do valor. Antes era sempre para a centena, e uma passagem de ônibus de
// R$ 32 virava R$ 0. Um custo que existe nunca arredonda para zero.
const R100 = (x: number) => (x <= 0 ? 0 : x >= 1000 ? Math.round(x / 100) * 100 : x >= 100 ? Math.round(x / 10) * 10 : Math.max(1, Math.round(x)));

/* ------------------------------------------------------------------ os destinos desta vida */

/** Os parentes vivos que moram em outra cidade (o motivo "visitar a família"). */
export function parentesLonge57(v: Vida): Pessoa[] {
  return Object.values(v.pessoas).filter(p => p.vivo && !p.especie && p.municipioId && p.municipioId !== v.moradia.municipioId && PARENTES.includes(v.vinculos[p.id]?.parentesco ?? ''));
}
/** Todos os lugares para onde esta vida pode pensar em ir agora (os fechados também: a tela diz por quê). */
export function destinosDaVida57(v: Vida): Destino57[] {
  const casa = paisDaVida(v), ano = anoDe(v.t);
  const cat = DESTINOS57.filter(d => (d.desde ?? 0) <= ano && (casa === 'BR' || d.pais !== casa));
  const emCasa: Destino57[] = casa === 'BR' ? [] : EM_CASA57.map(e => ({ ...e, pais: casa, regiao: 'em_casa' as const, km: 400, ...(e.id === 'casa_santuario' ? { fe: 'do país' } : {}) }));
  const familia: Destino57[] = parentesLonge57(v).slice(0, 6).map(p => {
    const pais = paisDaCidade(p.municipioId), la = municipio(p.municipioId);
    return { id: `fam:${p.id}`, nome: `a casa de ${p.nome}, em ${la.nome}`, pais, regiao: 'familia' as const, passagem: pais === casa ? 700 : 5200, diaria: 160, dias: [3, 7, 14], descricao: `${p.nome} mora longe. Hospeda-se na casa, come-se na cozinha, põe-se a conversa em dia.`, ...(pais === casa ? { km: 800 } : {}) };
  });
  return [...emCasa, ...cat, ...familia];
}
export const destinoDaVida57 = (v: Vida, id: string) => destinosDaVida57(v).find(d => d.id === id);

/** O destino está fechado neste ano? Com o motivo e o ano em que reabre (quando há data). */
export function fechado57(v: Vida, d: Destino57): { motivo: string; reabre?: number } | undefined {
  const casa = paisDaVida(v), ano = anoDe(v.t);
  if (d.pais === casa) return undefined;
  const f = FECHADOS57.find(x => x.de <= ano && (x.ate ?? 9999) >= ano && (x.paises === 'fora' || x.paises.includes(d.pais)));
  return f ? { motivo: f.motivo, ...(f.ate ? { reabre: f.ate + 1 } : {}) } : undefined;
}

/** Os motivos que cabem neste destino, para esta pessoa. */
export function motivosDoDestino57(v: Vida, d: Destino57): Motivo57[] {
  if (d.regiao === 'familia') return ['familia'];
  const out: Motivo57[] = ['ferias'];
  if (d.evento) out.push('evento');
  if (d.fe) out.push('romaria');
  if ((d.regiao === 'br_capitais' || (d.pais !== paisDaVida(v) && !d.fe)) && (v.trabalho.atual || v.caminhos.negocio)) out.push('trabalho');
  return out;
}

/* ------------------------------------------------------------------ o meio e o preço */

export interface OpcaoDeMeio57 { meio: Meio57; /** Dias de caminho, somando ida e volta. */ caminho: number; /** O transporte, para todos os que vão. */ transporte: number; nota?: string }
const gente = (n: number) => 1 + n * 0.8;
const quem = (v: Vida, com?: string): Pessoa[] => companhiasDeViagem(v).find(c => c.id === (com ?? 'so'))?.pessoas ?? [];

/** Os meios que a época e a estrada permitem, cada um com os dias de caminho e o que custa (para quem vai). */
export function meios57(v: Vida, d: Destino57, com?: string): OpcaoDeMeio57[] {
  const casa = paisDaVida(v), ano = anoDe(v.t), n = quem(v, com).length;
  const f = 1 / precosDoPais(casa);
  const domestico = d.pais === casa;
  const porTerra = d.km !== undefined && (domestico || (AMERICA_DO_SUL.includes(casa) && AMERICA_DO_SUL.includes(d.pais)));
  const km = d.km ?? 0;
  const longe = ['europa', 'africa', 'asia', 'oceania', 'am_norte'].includes(d.regiao) || (!domestico && !porTerra);
  const passagem = (d.passagem + (casa !== 'BR' && d.regiao.startsWith('br_') ? 4500 : 0)) * f * gente(n);
  const out: OpcaoDeMeio57[] = [];
  // O avião: raro e caríssimo no começo, caro até a abertura do mercado, comum depois.
  if (ano >= (longe ? 1946 : 1936)) {
    const fator = ano < 1960 ? 4 : ano < 1978 ? 2.6 : ano < 1995 ? 1.8 : ano < 2005 ? 1.3 : 1;
    out.push({ meio: 'aviao', caminho: longe && ano < 1960 ? 4 : 0, transporte: R100(passagem * fator), ...(fator > 1 ? { nota: ano < 1978 ? 'voar ainda é para poucos' : 'a passagem ainda pesa' } : {}) });
  }
  // O navio: o único jeito de cruzar o mar até o avião chegar; some depois de 1975.
  if (ano <= 1975 && (longe || !porTerra)) {
    const dias = d.regiao === 'asia' || d.regiao === 'oceania' ? 40 : d.regiao === 'europa' || d.regiao === 'africa' ? 24 : d.regiao === 'am_norte' ? 20 : 8;
    out.push({ meio: 'navio', caminho: dias, transporte: R100(passagem * 1.4), nota: 'a viagem começa no cais' });
  }
  if (porTerra) {
    if (ano <= 1975) out.push({ meio: 'trem', caminho: 2 * Math.ceil(km / 500), transporte: R100(km * 2 * 0.1 * f * gente(n)) });
    if (ano >= 1950) out.push({ meio: 'onibus', caminho: 2 * Math.ceil(km / 800), transporte: R100(km * 2 * 0.16 * f * gente(n)) });
    const meus = veiculos(v).filter(b => veiculoUtil(b));
    if (ano >= 1950 && meus.some(b => categoriaDoVeiculo(b) === 'carro')) out.push({ meio: 'carro', caminho: 2 * Math.ceil(km / 700), transporte: R100(km * 2 * 0.55 * f), nota: 'combustível e pedágio, para o carro todo' });
    if (ano >= 1950 && n <= 1 && meus.some(b => categoriaDoVeiculo(b) === 'moto')) out.push({ meio: 'moto', caminho: 2 * Math.ceil(km / 600), transporte: R100(km * 2 * 0.25 * f) });
    const p = pesados57(v).find(q => !q.quebrado && modeloPesado57(q.modelo).uso === 'gente');
    if (p && temCat57(v, 'D')) out.push({ meio: 'seu_onibus', caminho: 2 * Math.ceil(km / 700), transporte: R100(km * 2 / modeloPesado57(p.modelo).kmLitro * diesel57(ano) * f), nota: `o diesel d${modeloPesado57(p.modelo).artigo} ${modeloPesado57(p.modelo).nome}` });
  }
  // Nenhum meio (um lugar sem estrada, antes do avião e depois do navio): não acontece nas datas do catálogo, mas a tela não pode ficar sem saída.
  if (!out.length) out.push({ meio: 'onibus', caminho: 2 * Math.ceil(Math.max(km, 400) / 600), transporte: R100(Math.max(km, 400) * 2 * 0.16 * f * gente(n)) });
  return out;
}

/** A conta da viagem: o transporte, a hospedagem e os dias fora (com o caminho). */
export function contaDaViagem57(v: Vida, d: Destino57, dias: number, motivo: Motivo57, meio: Meio57, com?: string): { transporte: number; hospedagem: number; total: number; diasFora: number } | undefined {
  const m = meios57(v, d, motivo === 'trabalho' ? 'so' : com).find(x => x.meio === meio);
  if (!m) return undefined;
  const f = 1 / precosDoPais(paisDaVida(v)), n = motivo === 'trabalho' ? 0 : quem(v, com).length;
  const fatorDiaria = motivo === 'evento' ? 1.3 : motivo === 'romaria' ? 0.7 : 1;
  let transporte = m.transporte, hospedagem = R100(d.diaria * f * dias * fatorDiaria * gente(n));
  // A trabalho, a firma paga a passagem e mais da metade da hospedagem.
  if (motivo === 'trabalho') { transporte = 0; hospedagem = R100(hospedagem * 0.4); }
  return { transporte, hospedagem, total: transporte + hospedagem, diasFora: dias + m.caminho };
}

/* ------------------------------------------------------------------ o visto */

export const pedeVisto57 = (v: Vida, d: Destino57) => !!VISTO57[d.pais] && d.pais !== paisDaVida(v) && anoDe(v.t) >= 1950 && anoDe(v.t) <= (VISTO57[d.pais].ate ?? Infinity) && !(v.eu.nacionalidades ?? []).includes(d.pais);
export const temVisto57 = (v: Vida, pais: string) => (v.viagem57?.vistos[pais] ?? -1) >= v.t;
/** De cada dez pedidos como o seu, quantos são aceitos: emprego, patrimônio e viagens anteriores contam. */
export function chanceDoVisto57(v: Vida): number {
  return clamp(0.4 + (v.trabalho.atual || v.caminhos.negocio ? 0.2 : 0) + (patrimonio(v) > 60000 ? 0.15 : 0) + (Object.keys(v.viagens14?.paises ?? {}).length ? 0.15 : 0) - (FICHA57.ativa?.(v) ? 0.25 : 0), FICHA57.ativa?.(v) ? 0.1 : 0.3, 0.95);
}

/* ------------------------------------------------------------------ pode? */

/** Por que a aba inteira está fechada para esta pessoa agora (a tela nunca fica vazia: ou há destinos, ou há este motivo). */
export function portaDaViagem57(v: Vida): string | undefined {
  if (idade(v) < 18) return `Viajar por conta própria é a partir dos 18 anos: ${18 - idade(v) === 1 ? 'falta 1 ano' : `faltam ${18 - idade(v)} anos`}. Antes disso, viaja-se com a família.`;
  if (v.justica?.prisao) return 'Não se viaja enquanto se cumpre pena.';
  const ate57 = FICHA57.semViajarAte?.(v);
  if (ate57 !== undefined) return `Na condicional não se sai da comarca: viagem só a partir de ${String((ate57 % 12) + 1).padStart(2, '0')}/${anoDe(ate57)}.`;
  return undefined;
}

export function dispViagem57(v: Vida, o: OpViagem57): Veredito {
  const porta = portaDaViagem57(v);
  if (porta) return bloqueio(idade(v) < 18 ? 'requisito' : 'impossivel', porta);
  if (o.acao === 'visto') {
    const k = VISTO57[o.pais];
    if (!k) return bloqueio('impossivel', 'Esse país não pede visto.');
    if (temVisto57(v, o.pais)) return bloqueio('incompativel', 'O seu visto ainda vale.');
    const negado = v.fatos[`visto57_negado_${o.pais}`];
    if (negado !== undefined && v.t - negado < 6) return bloqueio('requisito', `O pedido foi negado há pouco: dá para pedir de novo em ${6 - (v.t - negado)} meses.`);
    return vereditoDePagar(v, k.custo, 'A taxa do visto custa');
  }
  const d = destinoDaVida57(v, o.destino);
  if (!d) return bloqueio('impossivel', 'Esse destino não existe agora.');
  if (!d.dias.includes(o.dias)) return bloqueio('impossivel', 'Essa duração não existe para esse destino.');
  if (!motivosDoDestino57(v, d).includes(o.motivo)) return bloqueio('impossivel', 'Esse motivo não cabe nesse destino.');
  const f = fechado57(v, d);
  if (f) return bloqueio('impossivel', `Fechado: ${f.motivo}. ${f.reabre ? `Reabre em ${f.reabre}.` : 'Sem data para reabrir.'}`);
  if (v.justica?.foragido && d.pais !== paisDaVida(v)) return bloqueio('impossivel', 'Quem é procurado não passa por uma fronteira.');
  if (pedeVisto57(v, d) && !temVisto57(v, d.pais)) return bloqueio('requisito', 'Esse país pede visto: primeiro, o visto.');
  if (o.motivo !== 'trabalho' && o.com && !companhiasDeViagem(v).some(c => c.id === o.com)) return bloqueio('impossivel', 'Essa companhia não pode ir agora.');
  const ultima = v.viagem57?.ultima[o.motivo];
  if (ultima !== undefined && v.t - ultima < INTERVALO[o.motivo]) return bloqueio('incompativel', `A última viagem assim foi há pouco: a próxima, em ${INTERVALO[o.motivo] - (v.t - ultima)} meses.`);
  const c = contaDaViagem57(v, d, o.dias, o.motivo, o.meio, o.com);
  if (!c) return bloqueio('impossivel', 'Esse meio de viagem não existe para esse destino, nesta época.');
  return vereditoDePagar(v, c.total, 'Custa uns');
}

/* ------------------------------------------------------------------ ir */

export function fazerViagem57(v: Vida, o: OpViagem57): string {
  const x = estado(v);
  if (o.acao === 'visto') {
    const k = VISTO57[o.pais];
    pagar(v, k.custo); lancar(v, 'Taxa de visto', 'despesa', -Math.round(k.custo));
    if (!rngDe(v.id, 'visto57', o.pais, v.t).chance(chanceDoVisto57(v))) { v.fatos[`visto57_negado_${o.pais}`] = v.t; return 'O visto foi negado, sem explicação, como sempre. A taxa não volta. Dá para pedir de novo em seis meses.'; }
    x.vistos[o.pais] = v.t + k.anos * 12;
    return `Visto concedido: vale por ${k.anos} ${k.anos === 1 ? 'ano' : 'anos'}.`;
  }
  const d = destinoDaVida57(v, o.destino)!;
  const com = o.motivo === 'trabalho' ? [] : quem(v, o.com);
  const c = contaDaViagem57(v, d, o.dias, o.motivo, o.meio, o.com)!;
  const r = rngDe(v.id, 'viagem57', d.id, v.t, x.feitas);
  // VIDA 58 · fase 3: a viagem tem linha própria no extrato do ano.
  pagar(v, c.total); lancar(v, `Viagem: ${d.nome}`, 'despesa', -Math.round(c.total));
  const novos = registrarViagem(v, { destino: d.nome, paises: [d.pais], via: 'viagens', dias: c.diasFora });
  x.ultima[o.motivo] = v.t; x.feitas++;
  // VIDA 59: quem já voou não tem depois "a primeira viagem de avião" (`conteudo/mundo`, `jov_aviao`).
  if (o.meio === 'aviao' && v.fatos['voou59'] === undefined) v.fatos['voou59'] = v.t;
  const voltou = !!x.voltar[d.id];
  const efeitos: string[] = [];
  const fator = Math.min(1.5, 0.5 + o.dias / 10);
  const desc = o.motivo === 'trabalho' ? 0.3 : o.motivo === 'evento' ? 1.3 : 1;
  v.mente.felicidade = clamp(v.mente.felicidade + 6 * fator * desc + (voltou ? 3 : 0));
  v.mente.estresse = clamp(v.mente.estresse - 8 * fator * desc - (o.motivo === 'romaria' ? 4 : 0) + (c.diasFora - o.dias > 10 ? 2 : 0));
  for (const p of com) { const vin = v.vinculos[p.id]; if (vin) { vin.proximidade = clamp(vin.proximidade + Math.round(5 * fator)); lembrarCom(v, p.id, `A viagem para ${d.nome}.`, 'ritual', 2); } }
  if (o.motivo === 'trabalho') {
    if (v.trabalho.atual) v.trabalho.atual.desempenho = clamp(v.trabalho.atual.desempenho + 3);
    efeitos.push('o trabalho andou: quem viaja pela firma é lembrado');
  }
  if (o.motivo === 'familia') {
    const id = d.id.slice(4), vin = v.vinculos[id];
    if (vin) { vin.proximidade = clamp(vin.proximidade + Math.round(8 * fator)); vin.tensao = clamp(vin.tensao - 4); lembrarCom(v, id, `A visita de ${o.dias} dias.`, 'ritual', 3); }
    efeitos.push('a distância ficou menor por um tempo');
  }
  if (o.motivo === 'romaria') { v.fatos['romaria57_n'] = (v.fatos['romaria57_n'] ?? 0) + 1; v.fatos['romaria57_t'] = v.t; efeitos.push('voltou mais leve do que foi'); }
  if (o.meio === 'seu_onibus') { const p = pesados57(v).find(q => !q.quebrado && modeloPesado57(q.modelo).uso === 'gente'); if (p) p.km += (d.km ?? 0) * 2; }
  if (voltou) efeitos.push('voltou ao lugar para onde tinha prometido voltar');
  if (novos.length) efeitos.push('um carimbo novo no passaporte');
  // A marca: alguém conhecido lá (que continua existindo) e a vontade de voltar.
  if (o.motivo !== 'familia' && r.chance(0.25)) {
    const p = apresentarAlguem(v, r, { idade: [Math.max(20, idade(v) - 12), idade(v) + 12], origem: 'apresentado' });
    lembrarCom(v, p.id, `Vocês se conheceram em ${d.nome}.`, 'inicio', 2);
    efeitos.push(`conheceu ${p.nome} lá, e continuam se falando`);
  }
  if (!voltou && o.motivo !== 'trabalho' && r.chance(0.3)) { x.voltar[d.id] = true; efeitos.push('ficou a vontade de voltar'); }
  if (d.pais !== paisDaVida(v) && r.chance(0.1)) efeitos.push('ficou a pergunta de como seria morar lá (em Mudar de país dá para ver o que pede)');
  const companhia = com.length ? `, com ${listaNatural(com.map(p => p.nome))}` : '';
  const verbo = o.motivo === 'trabalho' ? 'Viajou a trabalho para' : o.motivo === 'romaria' ? 'Foi em romaria a' : o.motivo === 'familia' ? 'Foi visitar' : o.motivo === 'evento' ? `Foi a ${d.nome} para a festa (` : 'Viajou para';
  const texto = o.motivo === 'evento' ? `${verbo}${d.evento})${companhia}, ${NOME_MEIO57[o.meio]}.` : `${verbo} ${d.nome}${companhia}, ${NOME_MEIO57[o.meio]} (${c.diasFora} dias fora).`;
  escrever(v, { texto, relevancia: novos.length || o.motivo === 'romaria' || c.diasFora >= 20 ? 'biografia' : 'cotidiano', tema: o.motivo === 'trabalho' ? 'trabalho' : 'lazer', tom: 'bom', escolha: true, pessoas: com.map(p => p.id), fato: { tipo: 'm_viagem', dados: { destino: d.nome, tipo14: o.motivo } } });
  return `${fmt(c.total)} ao todo (${fmt(c.transporte)} de transporte, ${fmt(c.hospedagem)} de hospedagem e do dia a dia). ${d.descricao}${efeitos.length ? ` ${efeitos.join('; ').replace(/^./, s => s.toUpperCase())}.` : ''}`;
}

registrarExtra38(['viagem57'], dispViagem57 as never, fazerViagem57 as never);
