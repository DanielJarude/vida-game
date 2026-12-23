/**
 * VIDA 57 · fase 9: ESCOLHER O CLUBE. Antes, as propostas só vinham do mundo: o clube saía de um sorteio fixo pela vida
 * e pela data, e o jogador não apontava para onde queria ir. Agora existe a ação "Quero jogar em...": a lista de clubes
 * por país e divisão, cada um com o interesse provável e o motivo ANTES do pedido; e o clube responde:
 *   · sim, com proposta (salário, prazo, titular ou reserva) — a MESMA proposta de sempre (`esporte.transferirPara`
 *     executa exatamente o que a mesa mostrou);
 *   · agora não, com o que falta em número ("valor de mercado 52 de 68", "têm três na sua posição", "a taxa é alta");
 *   · não, com o motivo (rival, idade, janela fechada, limite de estrangeiros).
 * Pedir tem custo: o clube de hoje fica sabendo, a torcida reage, e o mesmo clube só ouve de novo um ano depois.
 * Vale para futebol, futsal, basquete e vôlei.
 */
import { CORPO57 } from '../../sistemas/ganchos57';
import type { CarreiraEsportiva, PropostaDeClube, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { cidadesDoPais, municipio, paisDaCidade } from '../../dados/lugares';
import { clubePorNome, clubesDoPais, oClube } from '../../dados/clubes';
import { MERCADOS } from '../../dados/mercadosDoFutebol';
import { divisaoDoClube } from '../../sistemas/ligas';
import { perfilDe } from '../../sistemas/perfisEsportivos';
import { nacionalidadesDaVida } from '../../mundo/vida';
import { nomeDoPais } from '../../mundo/registro';
import { OCUPACOES_DE_ATLETA, equipeDaModalidade, prazoDeContrato, propostaNaMesa, salarioDoContrato, taxaDeTransferencia, valorDeMercado } from '../../sistemas/esporte';
import { abrirDecisao, conteudoPorId, preparar } from '../../conteudo/motor';
import { registrarClubes66 } from '../../v66/esporte/tipos66';
import { registrarExtra38 } from '../../sistemas/extras38';
import type { OpAlvo57 } from '../ops57';

export type { OpAlvo57 };
type Nivel = 1 | 2 | 3 | 4;
export interface ClubeAlvo57 { clube: string; municipioId: string; pais: string; nivel: Nivel; porte: 'grande' | 'tradicional' | 'regional' }
export interface Falta57 { o: string; tem?: number | string; precisa?: number | string }
export interface Resposta57 {
  grau: 'sim' | 'agora_nao' | 'nao';
  /** A chance de a proposta sair, se nada falta (0..1). */
  chance: number;
  /** "alto", "médio", "baixo", "nenhum": o que a lista mostra antes do pedido. */
  interesse: 'alto' | 'médio' | 'baixo' | 'nenhum';
  /** Por que não (ou por que talvez): sempre pelo menos um motivo quando a resposta não é sim. */
  motivos: Falta57[];
  oferta: { espaco: 'titular' | 'reserva'; meses: number; salario: number; salarioTitular: number; taxa: number };
}
export interface Alvo57 {
  /** Quando cada clube ouviu o pedido pela última vez (só ouve de novo um ano depois). */
  pedidos: Record<string, number>;
  /** A última resposta de cada clube, para a tela lembrar. */
  respostas: Record<string, { t: number; grau: Resposta57['grau']; texto: string }>;
}
const estado = (v: Vida): Alvo57 => (v.alvo57 ??= { pedidos: {}, respostas: {} });
export const alvo57De = (v: Vida) => v.alvo57;

/** O valor de mercado que cada divisão pede (a mesma régua de `esporte.nivelQueOMercadoOferece`), mais o porte do clube. */
const PEDE_NIVEL = [0, 8, 32, 46, 56];
const PEDE_PORTE = { grande: 14, tradicional: 5, regional: 0 } as const;
const BIG5 = ['GB', 'ES', 'IT', 'DE', 'FR'];
const chave = (c: Pick<ClubeAlvo57, 'clube' | 'pais'>) => `${c.pais}:${c.clube}`;
/** (A chance nunca passa de 95%: "dez em dez" seria promessa.) */
const emDez = (p: number) => { const n = Math.min(9, Math.round(p * 10)); return n <= 0 ? 'menos de uma em dez' : n === 1 ? 'uma em dez' : `${n} em dez`; };
const nota1 = (n: number) => n.toFixed(1).replace('.', ',');

/** Quem pode usar a ação: atleta profissional de modalidade de clube, com clube. */
export function portaDoAlvo57(v: Vida): string | undefined {
  const e = v.caminhos.esporte;
  if (!e || e.fase !== 'profissional') return 'Só para atleta profissional.';
  if (perfilDe(e.modalidade).estrutura !== 'clube') return 'Nesta modalidade não há clube para escolher: a carreira é no circuito.';
  if (!v.trabalho.atual || !OCUPACOES_DE_ATLETA.includes(v.trabalho.atual.ocupacaoId)) return 'Sem clube, quem procura é o empresário (em "O que fazer agora").';
  if (e.emprestimo) return 'Durante o empréstimo, o contrato é do clube de origem: a escolha volta quando o empréstimo acabar.';
  if (e.suspensoAte !== undefined && v.t < e.suspensoAte) return 'Com a suspensão, nenhum clube negocia.';
  return undefined;
}

/** Os clubes a que dá para pedir: no futebol, os do catálogo (o país de hoje e as ligas de fora); nas quadras, as equipes das cidades. */
export function clubesAlvo57(v: Vida, e: CarreiraEsportiva): ClubeAlvo57[] {
  const aqui = paisDaCidade(e.municipioId);
  if (e.modalidade === 'futebol') {
    const paises = [aqui, ...Object.keys(MERCADOS).filter(p => p !== aqui && clubesDoPais(p).length > 0)];
    return paises.flatMap(p => clubesDoPais(p).filter(c => !(p === aqui && c.nome === e.clube)).map(c => ({ clube: c.nome, municipioId: c.cidade, pais: p, nivel: divisaoDoClube(v, c.nome, p), porte: c.porte })))
      .sort((a, b) => (a.pais === aqui ? 0 : 1) - (b.pais === aqui ? 0 : 1) || a.pais.localeCompare(b.pais) || b.nivel - a.nivel || a.clube.localeCompare(b.clube));
  }
  const NIVEL: Record<string, Nivel> = { metropole: 4, capital: 4, polo: 3, media: 2 };
  return cidadesDoPais(aqui).filter(m => m.id !== e.municipioId && NIVEL[m.perfil])
    .map(m => ({ clube: equipeDaModalidade(e.modalidade, m.id), municipioId: m.id, pais: aqui, nivel: NIVEL[m.perfil], porte: (m.perfil === 'metropole' ? 'grande' : m.perfil === 'capital' ? 'tradicional' : 'regional') as ClubeAlvo57['porte'] }))
    .sort((a, b) => b.nivel - a.nivel || a.clube.localeCompare(b.clube));
}

/** Quantos o clube tem na sua posição nesta temporada (1 = posição carente; 3 = cheia). Fixo por clube e por ano. */
export const naPosicao57 = (v: Vida, e: CarreiraEsportiva, c: ClubeAlvo57): number => 1 + Math.floor(rngDe(v.id, 'alvo57_pos', chave(c), e.posicao ?? e.modalidade, anoDe(v.t)).next() * 3);

/** O que o clube responderia hoje (sem pedir): o interesse, o que falta em número e a oferta que faria. */
export function respostaDoClube57(v: Vida, e: CarreiraEsportiva, c: ClubeAlvo57): Resposta57 {
  const x = v.alvo57;
  const fora = c.pais !== paisDaCidade(e.municipioId);
  const i = idade(v);
  const valor = Math.round(valorDeMercado(v, e));
  const cheia = naPosicao57(v, e, c);
  const pede = PEDE_NIVEL[c.nivel] + PEDE_PORTE[c.porte] + (fora && BIG5.includes(c.pais) ? 8 : 0) + (cheia === 3 ? 8 : cheia === 1 ? -4 : 0);
  const espaco: 'titular' | 'reserva' = cheia === 3 || c.nivel > e.nivel || (c.porte === 'grande' && valor < pede + 10) ? 'reserva' : 'titular';
  const meses = prazoDeContrato({ ...e, nivel: c.nivel }, c.nivel > e.nivel ? 36 : 24);
  const salarioTitular = salarioDoContrato(v, e, c.nivel, 'titular', c.clube, c.pais);
  const salario = salarioDoContrato(v, e, c.nivel, espaco, c.clube, c.pais);
  const comContrato = e.contratoAte !== undefined && e.contratoAte > v.t;
  const taxa = comContrato ? taxaDeTransferencia(v, e, { salarioTitular, nivel: c.nivel }) : 0;
  const oferta = { espaco, meses, salario, salarioTitular, taxa };
  const nao = (motivos: Falta57[]): Resposta57 => ({ grau: 'nao', chance: 0, interesse: 'nenhum', motivos, oferta });

  // NÃO, com o motivo.
  const ouviu = x?.pedidos[chave(c)];
  if (ouviu !== undefined && v.t - ouviu < 12) return nao([{ o: `Janela fechada: ${oClube(c.clube)} já ouviu o seu pedido e só volta a ouvir em ${anoDe(ouviu + 12)}` }]);
  // Fase 11: a sequela de lesão. O clube pequeno aceita o risco; o médio e o grande reprovam no exame médico.
  const sequela = c.porte !== 'regional' ? CORPO57.noEsporte?.(v) : undefined;
  if (sequela) return nao([{ o: `Exame médico: ${sequela.charAt(0).toLowerCase()}${sequela.slice(1).replace(/\.$/, '')}` }]);
  const casa = clubePorNome(e.clube, paisDaCidade(e.municipioId));
  const anosNoClube = (e.temporadas ?? []).filter(t => t.clube === e.clube).length;
  if (!fora && e.modalidade === 'futebol' && c.municipioId === e.municipioId && c.porte !== 'regional' && casa && casa.porte !== 'regional' && (e.capitao?.clube === e.clube || anosNoClube >= 3))
    return nao([{ o: `Rival: ${oClube(c.clube)} não contrata ${e.capitao?.clube === e.clube ? 'o capitão' : `quem tem ${anosNoClube} temporadas`} do clube do outro lado da cidade` }]);
  const limite = c.porte === 'grande' ? 33 : 35;
  if (i >= limite) return nao([{ o: 'Idade', tem: i, precisa: `menos de ${limite}` }]);
  if (fora && !nacionalidadesDaVida(v).includes(c.pais)) {
    if (BIG5.includes(c.pais) && (e.reputacao ?? 0) < 62) return nao([{ o: `Limite de estrangeiros: as vagas vão para quem tem nome no mercado`, tem: Math.round(e.reputacao ?? 0), precisa: 62 }]);
    if ((e.reputacao ?? 0) < 80 && rngDe(v.id, 'alvo57_estr', chave(c), anoDe(v.t)).next() < 0.3) return nao([{ o: `Limite de estrangeiros: ${oClube(c.clube)} já tem os que a liga de ${nomeDoPais(c.pais)} permite nesta temporada` }]);
  }

  // AGORA NÃO, com o que falta em número.
  const motivos: Falta57[] = [];
  if (valor < pede) motivos.push({ o: cheia === 3 ? 'Valor de mercado (têm três na sua posição: pedem mais)' : 'Valor de mercado', tem: valor, precisa: pede });
  const ts = (e.temporadas ?? []).slice(-2);
  const piso = c.porte === 'grande' ? 6.8 : c.nivel >= e.nivel ? 6.3 : 0;
  if (piso && ts.length && ts.some(t => t.nota < piso)) motivos.push({ o: 'As duas últimas temporadas', tem: ts.map(t => nota1(t.nota)).join(' e '), precisa: `${nota1(piso)} nas duas` });
  if (piso && !ts.length) motivos.push({ o: 'Temporadas jogadas como profissional', tem: 0, precisa: 1 });
  const teto = Math.round(salarioTitular * 12 * (c.porte === 'grande' ? 8 : c.porte === 'tradicional' ? 5 : 2.5) / 1000) * 1000;
  if (taxa > teto) motivos.push({ o: `A taxa que o seu clube pede é alta (o contrato vai até ${anoDe(e.contratoAte!)})`, tem: dinheiro(taxa), precisa: `até ${dinheiro(teto)}` });
  if (motivos.length) return { grau: 'agora_nao', chance: 0, interesse: motivos.length === 1 && valor >= pede - 6 ? 'baixo' : 'nenhum', motivos, oferta };

  // Quem é chamado para a seleção chega com o nome feito: o clube que podia hesitar, fecha.
  const daSelecao = e.selecao?.tUltima !== undefined && v.t - e.selecao.tUltima <= 15;
  const chance = clamp(0.6 + (valor - pede) / 25 + (cheia === 1 ? 0.1 : 0) + (daSelecao ? 0.15 : 0), 0.35, 0.95);
  return { grau: 'sim', chance, interesse: chance >= 0.75 ? 'alto' : 'médio', motivos: cheia === 1 ? [{ o: 'Posição carente: só têm um na sua posição' }] : [], oferta };
}

/** A falta em palavras ("Valor de mercado: 52 de 68"). */
export const faltaEmPalavras57 = (f: Falta57) => (f.tem !== undefined ? `${f.o}: ${f.tem} de ${f.precisa}` : f.o);
/** O que pedir custa, dito antes. */
export const CUSTO_DO_PEDIDO57 = 'Pedir tem custo: o seu clube fica sabendo (o estresse sobe 4), e, se a resposta for não, a notícia chega à torcida (1 ponto a menos de nome). O mesmo clube só ouve de novo um ano depois.';

function alvoPorChave(v: Vida, e: CarreiraEsportiva, id: string): ClubeAlvo57 | undefined { return clubesAlvo57(v, e).find(c => chave(c) === id); }
export const chaveDoAlvo57 = chave;

export function dispAlvo57(v: Vida, o: OpAlvo57): Veredito {
  const porta = portaDoAlvo57(v);
  if (porta) return bloqueio('impossivel', porta);
  const e = v.caminhos.esporte!;
  if (o.acao === 'ver') return propostaNaMesa(v) ? (v.momento ? bloqueio('incompativel', 'Resolva antes o que está aberto.') : PERMITIDO) : bloqueio('impossivel', 'Não há proposta na mesa.');
  if (propostaNaMesa(v)) return bloqueio('incompativel', 'Já há uma proposta na mesa: responda a ela antes de pedir outra.');
  const c = alvoPorChave(v, e, o.clube);
  if (!c) return bloqueio('impossivel', 'Esse clube não está na lista.');
  const r = respostaDoClube57(v, e, c);
  // A janela fechada é a única resposta que nem ouve o pedido de novo.
  if (r.grau === 'nao' && /^Janela fechada/.test(r.motivos[0].o)) return bloqueio('incompativel', `${r.motivos[0].o}.`);
  return PERMITIDO;
}

function abrirAMesa(v: Vida): void {
  v.fatos['esp_proposta_hoje'] = v.t;
  if (v.momento) return;
  const d = conteudoPorId('esp_proposta');
  if (!d || d.tipo !== 'decisao') return;
  const ctx = preparar(d, v, rngDe(v.id, 'alvo57_mesa', v.t));
  if (ctx) abrirDecisao(v, d, ctx);
}

export function fazerAlvo57(v: Vida, o: OpAlvo57): string {
  const e = v.caminhos.esporte!;
  if (o.acao === 'ver') { abrirAMesa(v); return 'A proposta está na mesa.'; }
  const c = alvoPorChave(v, e, o.clube)!;
  const x = estado(v);
  const r = respostaDoClube57(v, e, c);
  x.pedidos[chave(c)] = v.t;
  v.mente.estresse = clamp(v.mente.estresse + 4);
  const guarda = (texto: string, grau: Resposta57['grau']) => { x.respostas[chave(c)] = { t: v.t, grau, texto }; return texto; };
  const negou = (texto: string, grau: Resposta57['grau']) => {
    e.reputacao = clamp((e.reputacao ?? 30) - 1);
    escrever(v, { texto: `Pediu para jogar ${oClube(c.clube).replace(/^o /, 'no ').replace(/^a /, 'na ')}; a resposta foi não.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' });
    return guarda(`${texto} ${cap(oClube(e.clube))} ficou sabendo do pedido, e a torcida também.`, grau);
  };
  if (r.grau === 'nao') return negou(`${cap(oClube(c.clube))} respondeu que não. ${r.motivos.map(faltaEmPalavras57).join('; ')}.`, 'nao');
  if (r.grau === 'agora_nao') return negou(`${cap(oClube(c.clube))} respondeu: agora não. O que falta: ${r.motivos.map(faltaEmPalavras57).join('; ')}.`, 'agora_nao');
  if (!rngDe(v.id, 'alvo57_pedido', chave(c), v.t).chance(r.chance)) return negou(`${cap(oClube(c.clube))} respondeu: agora não. Havia interesse (a chance era de ${emDez(r.chance)}), e o clube fechou com outro nome para a posição.`, 'agora_nao');
  const fora = c.pais !== paisDaCidade(e.municipioId);
  const p: PropostaDeClube = {
    id: `pc${v.t}a57${Math.floor(rngDe(v.id, 'alvo57_id', chave(c), v.t).next() * 1e6)}`, clube: c.clube, municipioId: c.municipioId, nivel: c.nivel, meses: r.oferta.meses, espaco: r.oferta.espaco,
    salario: r.oferta.salario, salarioTitular: r.oferta.salarioTitular, t: v.t, validaAte: v.t + 11, origem: fora ? 'exterior' : c.nivel > e.nivel ? 'maior' : c.nivel < e.nivel ? 'menor' : 'mercado'
  };
  if (r.oferta.taxa > 0) { p.taxa = r.oferta.taxa; p.luvas = Math.round(p.taxa * 0.06 / 100) * 100; } else p.luvas = Math.round(p.salarioTitular * 1.5 / 100) * 100;
  e.proposta = p;
  abrirAMesa(v);
  const anos = p.meses >= 24 ? `${Math.round(p.meses / 12)} anos` : 'um ano';
  return guarda(`${cap(oClube(c.clube))} respondeu que sim: contrato de ${anos}, ${dinheiro(p.salario)} por mês${p.espaco === 'reserva' ? ` para brigar por posição (${dinheiro(p.salarioTitular)} se ganhar a vaga)` : ', como titular'}${p.taxa ? `; pagam ${dinheiro(p.taxa)} ao seu clube` : ''}. ${cap(oClube(e.clube))} ficou sabendo do pedido. A proposta está na mesa: aceitar ou recusar é com você.`, 'sim');
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** O nome da cidade e do país de um clube da lista (para a tela). */
export const ondeFica57 = (c: ClubeAlvo57, aqui: string) => `${municipio(c.municipioId).nome}${c.pais !== aqui ? `, ${nomeDoPais(c.pais)}` : ''}`;

registrarExtra38(['alvo57'], dispAlvo57 as never, fazerAlvo57 as never);
registrarClubes66(clubesAlvo57);
