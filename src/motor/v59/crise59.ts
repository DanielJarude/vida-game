/**
 * VIDA 59 · A CRISE DO NEGÓCIO, COM SAÍDAS (modelo Campo). Até a 58, o prejuízo que passava do que o dono cobria fechava
 * a firma na hora ("fornecedores e banco fecharam a porta"), sem pergunta. A caminhoneira que abriu a transportadora
 * perdeu R$ 112 mil no primeiro ano e ficou sem a empresa e sem escolha.
 *
 * Agora, na primeira vez, o negócio entra em CRISE e espera a resposta do dono até a virada seguinte:
 *
 *   crédito     um empréstimo em seu nome, em 36 parcelas, cobre o rombo. A dívida fica, mesmo se o negócio fechar.
 *   enxugar     vende parte do equipamento a preço de ocasião: entra dinheiro, o negócio fica menor e perde freguesia.
 *   sócio       alguém da família (ou de fora) entra com dinheiro e fica com 40% do negócio e do lucro, para sempre.
 *   fechar      fecha agora, vendendo o que há.
 *
 * Sem resposta até a virada, ou numa segunda crise em menos de cinco anos, fecha como fechava. Os percentuais (60% do
 * capital pelo equipamento, 40% da firma ao sócio) são abstração do jogo: `docs/VIDA59-FONTES.md`.
 */
import type { Negocio, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { sociosDaFamilia59 } from '../sistemas/familiaDaCasa59';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { lancar } from '../sistemas/extrato';
import { emprestimoDoAperto, fecharNegocio, negocioAberto } from '../sistemas/negocio';
import { encerrarEmprego } from '../sistemas/trabalho';
import { apresentarAlguem } from '../sistemas/social';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { CRISE59 } from '../sistemas/ganchos59';

export type SaidaDaCrise59 = 'credito' | 'enxugar' | 'socio' | 'fechar';
export type OpCrise59 = { o: 'crise59'; saida: SaidaDaCrise59; socio?: string };
type NegocioEmCrise = Negocio & { crise59?: { t: number; falta: number }; criseVista59?: number };

const R100 = (x: number) => Math.round(x / 100) * 100;
export const criseAberta59 = (v: Vida): { n: Negocio; t: number; falta: number } | undefined => {
  const n = negocioAberto(v) as NegocioEmCrise | undefined;
  return n?.crise59 ? { n, ...n.crise59 } : undefined;
};
/** O rombo a cobrir: o que a conta está devendo hoje (no mínimo, o que faltou no ano). */
export const romboDaCrise59 = (v: Vida): number => { const c = criseAberta59(v); return c ? R100(Math.max(c.falta * 0.5, -v.financas.conta)) : 0; };
export const valorDoEquipamento59 = (n: Negocio): number => R100(n.capital * 0.3 * 0.6);
export const valorDoSocio59 = (n: Negocio): number => R100(n.capital * 0.4 * 0.7);

export { sociosDaFamilia59 } from '../sistemas/familiaDaCasa59';

export interface SaidaAberta59 { id: SaidaDaCrise59; rotulo: string; efeito: string; veredito: Veredito }
export function saidasDaCrise59(v: Vida): SaidaAberta59[] {
  const c = criseAberta59(v);
  if (!c) return [];
  const rombo = romboDaCrise59(v), n = c.n;
  return [
    { id: 'credito', rotulo: 'Pedir crédito no banco', efeito: `${fmt(rombo)} entram na sua conta agora; a dívida é sua, em 36 parcelas, e fica mesmo se o negócio fechar.`, veredito: PERMITIDO },
    { id: 'enxugar', rotulo: 'Vender parte do equipamento', efeito: `${fmt(valorDoEquipamento59(n))} na conta. O negócio fica 30% menor e perde 8 pontos de movimento.`, veredito: n.capital < 4000 ? bloqueio('requisito', 'Não há o que vender: o negócio já é o mínimo.') : PERMITIDO },
    { id: 'socio', rotulo: 'Pôr um sócio', efeito: `${fmt(valorDoSocio59(n))} na conta. O sócio fica com 40% do negócio e do lucro de todo ano.`, veredito: n.socioId ? bloqueio('incompativel', 'O negócio já tem sócio.') : PERMITIDO },
    { id: 'fechar', rotulo: 'Fechar agora', efeito: 'Vende o que há a preço de ocasião e encerra. O que você já deve continua devido.', veredito: PERMITIDO }
  ];
}

export function dispCrise59(v: Vida, o: OpCrise59): Veredito {
  const s = saidasDaCrise59(v).find(x => x.id === o.saida);
  if (!s) return bloqueio('impossivel', 'Não há crise à espera de resposta.');
  if (o.saida === 'socio' && o.socio && !sociosDaFamilia59(v).some(p => p.id === o.socio)) return bloqueio('impossivel', 'Essa pessoa não pode entrar de sócia agora.');
  return s.veredito;
}

export function fazerCrise59(v: Vida, o: OpCrise59): string {
  const c = criseAberta59(v)!, n = c.n as NegocioEmCrise;
  const rombo = romboDaCrise59(v);
  delete n.crise59;
  if (o.saida === 'fechar') {
    fecharNegocio(v, 'você decidiu fechar antes que a dívida crescesse');
    if (v.trabalho.atual?.ocupacaoId === n.ocupacaoId) encerrarEmprego(v, 'fechou o negócio');
    return `${n.nome} fechou por decisão sua.`;
  }
  if (o.saida === 'credito') {
    emprestimoDoAperto(v, rombo);
    // O empréstimo do aperto cai no caixa do negócio; aqui o rombo já tinha saído do seu bolso, então volta para ele.
    n.caixa = (n.caixa ?? 0) - rombo;
    v.financas.conta += rombo;
    lancar(v, `Crédito para segurar ${n.nome}`, 'escolha', rombo);
    escrever(v, { texto: `Pegou ${fmt(rombo)} no banco para ${n.nome} atravessar a crise.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
    return `O banco liberou ${fmt(rombo)}. A dívida é sua, em 36 parcelas.`;
  }
  if (o.saida === 'enxugar') {
    const valor = valorDoEquipamento59(n);
    n.capital = Math.round(n.capital * 0.7);
    n.clientela = clamp(n.clientela - 8);
    if (v.trabalho.atual?.ocupacaoId === n.ocupacaoId && v.trabalho.atual.clientela !== undefined) v.trabalho.atual.clientela = n.clientela;
    v.financas.conta += valor;
    lancar(v, `Equipamento vendido (${n.nome})`, 'escolha', valor);
    escrever(v, { texto: `Vendeu parte do equipamento de ${n.nome} para pagar as contas: o negócio ficou menor, e aberto.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
    return `Entraram ${fmt(valor)}. ${n.nome} segue, menor.`;
  }
  const daFamilia = o.socio ? v.pessoas[o.socio] : undefined;
  const p = daFamilia ?? apresentarAlguem(v, rngDe(v.id, 'crise59:socio', v.t), { idade: [30, 60], origem: 'trabalho' });
  const valor = valorDoSocio59(n);
  n.socioId = p.id; n.parteSocio = 0.4;
  v.financas.conta += valor;
  lancar(v, `Entrada de ${p.nome} na sociedade (${n.nome})`, 'escolha', valor);
  const vin = v.vinculos[p.id];
  if (vin && !vin.convivio.includes('trabalho')) vin.convivio.push('trabalho');
  escrever(v, { texto: `${p.nome} entrou de ${p.genero === 'feminino' ? 'sócia' : 'sócio'} em ${n.nome}, com 40%, para o negócio não fechar.`, relevancia: 'marco', tema: 'trabalho', escolha: true, pessoas: [p.id] });
  return `${p.nome} pôs ${fmt(valor)} e ficou com 40% de ${n.nome}. Daqui em diante, o lucro é dividido.`;
}

CRISE59.abrir = (v, n0, falta) => {
  const n = n0 as NegocioEmCrise;
  if (n.criseVista59 !== undefined && v.t - n.criseVista59 < 60) return false;
  n.crise59 = { t: v.t, falta: Math.round(falta) };
  n.criseVista59 = v.t;
  escrever(v, { texto: `${n.nome} entrou em crise: o prejuízo do ano passou do que você tinha para cobrir. Antes de fechar, há saídas: crédito, vender equipamento, um sócio.`, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
  return true;
};

registrarExtra38(['crise59'], dispCrise59 as never, fazerCrise59 as never);
// A crise que ficou um ano sem resposta fecha o negócio, como fechava antes.
registrarGanchoDoAno39(v => {
  const c = criseAberta59(v);
  if (!c || v.t - c.t < 12) return;
  delete (c.n as NegocioEmCrise).crise59;
  fecharNegocio(v, 'a crise ficou um ano sem resposta: fornecedores e banco fecharam a porta');
  if (v.trabalho.atual?.ocupacaoId === c.n.ocupacaoId) encerrarEmprego(v, 'fechou o negócio');
});
ESPERAS58.push(v => { const c = criseAberta59(v); return c ? { id: `crise59:${c.n.tInicio}:${c.t}`, titulo: `${c.n.nome} em crise`, onde: 'Carreira › Trabalho › o seu negócio' } : undefined; });
