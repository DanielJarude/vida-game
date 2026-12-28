/**
 * Quando as obrigações atrasam: consequências GRADUAIS, nunca saldo negativo
 * infinito e silencioso.
 *
 *   1–2 meses  — cobrança, estresse; ainda dá para pôr em dia.
 *   3+ meses   — é hora de decidir (renegociar, vender, apertar, pedir ajuda):
 *                a decisão `mat_atraso` abre sozinha.
 *   aluguel 4+ — ação de despejo: volta para a família, ou vai de favor.
 *   carro 5+   — busca e apreensão: o banco leva o veículo.
 *   casa 12+   — o banco retoma o imóvel e leiloa; o que sobrar volta.
 *
 * Financiamento não é "dívida ruim": é uma obrigação presa a um bem. Em dia,
 * é só a parcela da casa.
 */

import type { Divida, Vida } from '../tipos';
import { escrever, idade, lembrarCom, tirarBem, vinculosVivos } from '../nucleo';
import { dinheiro as fmt } from '../texto';
import { abalar } from './abalo';
import { acertarAluguelAtrasado, voltarParaCasaDosPais } from './moradia';
import { balanco, mesesRestantes, orcamento, parcelaPrice, rendaPropriaMensal } from './dinheiro';
import { textoVeiculo, valorDeVenda } from './veiculos';
import { valorDeVendaImovel } from './imoveis';
import { modeloMoradia } from '../dados/bens';
import { aluguelDe, ofertasDeImoveis } from './mercado';

export const dividaDoBem = (v: Vida, bemId: string) => v.financas.dividas.find(d => d.bemId === bemId);

export function processarObrigacoes(v: Vida): void {
  const f = v.financas;
  // Aluguel
  const ha = (desde: number | undefined, meses: number) => desde !== undefined && v.t - desde >= meses;
  if ((v.moradia.tipo === 'aluguel' || v.moradia.tipo === 'republica') && (v.moradia.atraso ?? 0) >= 4 && ha(v.moradia.atrasoDesde, 12)) despejo(v);
  // A casa da família sem a família: quem ficou passa a sustentar a própria casa.
  // REWORK 12.05: o acolhimento acaba na maioridade (mesmo que um irmão acolhido junto já seja adulto).
  if (v.moradia.acolhimento && idade(v) >= 18) casaSemFamilia(v);
  else if ((v.moradia.tipo === 'pais' || v.moradia.tipo === 'parente') && idade(v) >= 18 && !vinculosVivos(v).some(x => x.vin.convivio.includes('casa') && !x.p.especie && ['mae', 'pai', 'avo', 'tio', 'madrasta', 'padrasto', ...(v.moradia.tipo === 'parente' ? ['irmao', 'meio_irmao'] : [])].includes(x.vin.parentesco ?? ''))) casaSemFamilia(v);
  // Morar de favor tem prazo: depois de uns anos, é preciso ir — para a família ou para o aluguel mais barato.
  if (v.justica?.prisao) return;
  if (v.moradia.tipo === 'cedida' && !v.moradia.funcional && !v.moradia.alojamento74 && v.t - v.moradia.tInicio >= 36) fimDoFavor(v);
  // Imóvel funcional acaba com o vínculo: quem saiu da Força devolve a casa.
  if (v.moradia.funcional && v.fatos['sair_funcional'] !== undefined) {
    delete v.fatos['sair_funcional'];
    v.moradia.funcional = undefined;
    fimDoFavor(v, 'Devolveu o imóvel funcional — a vila é de quem está na ativa — e voltou a pagar aluguel');
  }
  for (const d of [...f.dividas]) {
    const atraso = d.atraso ?? 0;
    if (d.tipo === 'financiamento_veiculo' && atraso >= 5 && ha(d.atrasoDesde, 12)) buscaEApreensao(v, d);
    else if (d.tipo === 'financiamento_imovel' && atraso >= 12 && ha(d.atrasoDesde, 24)) retomada(v, d);
    // VIDA 66: o acordo escolhido se quebra com três parcelas (era dito antes de assinar).
    else if (d.tipo === 'acordo' && d.acordo66 && atraso >= 3) acordoQuebrado66(v, d);
    else if ((d.tipo === 'emprestimo' || d.tipo === 'acordo' || d.tipo === 'fies') && atraso >= 6 && ha(d.atrasoDesde, 12)) emCobranca(v, d);
  }
}

/**
 * Empréstimo que atrasou seis meses vai para a cobrança: nome sujo, parcela
 * suspensa, juros de mora — e, como toda dívida em cobrança, caduca em cinco
 * anos se não for acertada. Nunca cresce sem limite.
 */
function emCobranca(v: Vida, d: Divida): void {
  d.tipo = 'cartao';
  d.parcela = 0;
  d.atraso = 0;
  d.atrasoDesde = undefined;
  d.jurosMes = 0.01;
  d.descricao = `Em cobrança: ${d.descricao.toLowerCase()}`;
  if (!v.financas.negativado) {
    v.financas.negativado = true;
    v.fatos['negativado_desde'] = v.t;
    v.fatos['ja_foi_negativado'] ??= v.t;
    escrever(v, { texto: 'As parcelas do empréstimo pararam de ser pagas e a dívida foi para a cobrança. O nome ficou sujo.', relevancia: 'biografia', tema: 'dinheiro', tom: 'ruim' });
  }
}

/** VIDA 66: três parcelas sem pagar e o acordo acaba: a parte do desconto que faltava honrar volta, e o nome suja de novo. */
function acordoQuebrado66(v: Vida, d: Divida): void {
  const a = d.acordo66!;
  const volta = Math.round(a.perdoado * Math.min(1, Math.max(0, d.saldo / Math.max(1, d.parcela * (d.prazo ?? 12)))));
  d.saldo = Math.round(d.saldo + volta);
  d.principal = d.saldo;
  d.tipo = 'cartao'; d.parcela = 0; d.atraso = 0; d.atrasoDesde = undefined; d.jurosMes = 0.01; d.acordo66 = undefined;
  d.descricao = 'Em cobrança: o acordo que não se pagou';
  v.financas.negativado = true;
  v.fatos['negativado_desde'] = v.t;
  v.fatos['ja_foi_negativado'] ??= v.t;
  v.fatos['negativacoes'] = (v.fatos['negativacoes'] ?? 0) + 1;
  const n = (v.fatos['acordo66_quebrado'] = (v.fatos['acordo66_quebrado'] ?? 0) + 1);
  escrever(v, { texto: `${n === 1 ? 'O acordo da dívida se quebrou: três parcelas ficaram sem pagar' : 'Mais um acordo quebrado por falta de parcela'}. ${volta > 0 ? `O desconto caiu (${fmt(volta)} voltaram para a conta) e o` : 'O'} nome está sujo de novo.`, relevancia: n === 1 ? 'biografia' : 'cotidiano', tema: 'dinheiro', tom: 'ruim' });
}

/**
 * VIDA 66: o veículo financiado se foi (roubado, vendido por menos): a dívida continua como empréstimo comum. Se ficasse
 * como financiamento, com atraso o banco iria "buscar" um veículo que não existe.
 */
export function dividaSemVeiculo(v: Vida, bemId: string, nota: string): void {
  for (const d of v.financas.dividas) if (d.bemId === bemId) { d.bemId = undefined; d.tipo = 'emprestimo'; d.descricao = `${d.descricao} (${nota})`; }
}

function despejo(v: Vida): void {
  const m = v.moradia;
  // A dívida do aluguel não some: vira cobrança.
  acertarAluguelAtrasado(v);
  if (voltarParaCasaDosPais(v)) {
    const n = (v.fatos['despejos'] ?? 0) + 1;
    v.fatos['despejos'] = n;
    escrever(v, { texto: ['O aluguel atrasado virou ação de despejo. As coisas couberam num carro emprestado.', 'Outro despejo. Desta vez, as caixas já estavam meio prontas.', 'O oficial de justiça bateu na porta de novo. Voltou para a família com o que coube nas mãos.'][(n - 1) % 3], relevancia: n <= 2 ? 'biografia' : 'cotidiano', tema: 'casa', tom: 'ruim' });
  } else {
    // VIDA 55: quem já abriu a casa uma vez não é o endereço de todo despejo, e quem foi par não vira sofá.
    const amigo = vinculosVivos(v).find(x => !x.vin.parentesco && x.vin.romance?.estagio !== 'ex' && v.fatos[`sofa55_${x.p.id}`] === undefined && (x.vin.estagio === 'amigo_proximo' || x.vin.estagio === 'amigo') && x.p.municipioId === m.municipioId);
    v.moradia = { tipo: 'cedida', municipioId: m.municipioId, aluguel: 0, padrao: 1, tInicio: v.t };
    const n = (v.fatos['despejos'] ?? 0) + 1;
    v.fatos['despejos'] = n;
    escrever(v, {
      texto: amigo ? `Despejo. ${amigo.p.nome} ofereceu o sofá da sala "por uns dias", que viraram meses.` : n === 1 ? 'Despejo. Sem ter para onde ir, foi dormir de favor num quartinho nos fundos da casa de um conhecido.' : 'De novo o oficial de justiça na porta. Desta vez, quem abriu um quarto foi gente da igreja do bairro.',
      relevancia: n === 1 ? 'marco' : 'biografia', tema: 'casa', tom: 'ruim', pessoas: amigo ? [amigo.p.id] : []
    });
    if (amigo) v.fatos[`sofa55_${amigo.p.id}`] = v.t;
    if (amigo) lembrarCom(v, amigo.p.id, 'Abriu a casa quando você foi despejado.', 'apoio', 3);
  }
  abalar(v, 'o despejo', -8, 15);
}

function casaSemFamilia(v: Vida): void {
  if (v.moradia.acolhimento) escrever(v, { texto: 'Fez 18 anos e o acolhimento terminou: a guarda da Justiça acaba na maioridade.', relevancia: 'biografia', tema: 'casa' });
  const herdada = v.financas.bens.find(b => b.tipo === 'imovel' && b.herdado && b.municipioId === v.moradia.municipioId && !b.alugadoPor);
  if (herdada && herdada.tipo === 'imovel') {
    const m = modeloMoradia(herdada.modeloId);
    v.moradia = { tipo: 'propria', municipioId: herdada.municipioId, imovelId: herdada.id, modeloId: m.id, aluguel: 0, padrao: m.padrao, tInicio: v.t, aceitaPet: true };
    escrever(v, { texto: 'A casa onde você cresceu passou a ser a sua casa: as contas, agora, são suas.', relevancia: 'cotidiano', tema: 'casa' });
    return;
  }
  // Sem renda, um irmão próximo às vezes abre a casa.
  const irmao = rendaPropriaMensal(v) <= 0 ? vinculosVivos(v).filter(x => (x.vin.parentesco === 'irmao' || x.vin.parentesco === 'meio_irmao') && x.p.municipioId === v.moradia.municipioId && x.vin.proximidade >= 40 && x.p.renda > 0).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0] : undefined;
  if (irmao) {
    if (!irmao.vin.convivio.includes('casa')) irmao.vin.convivio.push('casa');
    v.moradia = { tipo: 'parente', municipioId: v.moradia.municipioId, aluguel: 0, padrao: v.moradia.padrao, tInicio: v.t, aceitaPet: true, anfitriaoId: irmao.p.id };
    escrever(v, { texto: `Sem os pais, foi morar com ${irmao.p.nome}.`, relevancia: 'biografia', tema: 'casa', pessoas: [irmao.p.id] });
    lembrarCom(v, irmao.p.id, 'Abriu a casa depois que os pais se foram.', 'apoio', 2);
    return;
  }
  const m = modeloMoradia('casa_simples');
  v.moradia = { tipo: 'aluguel', municipioId: v.moradia.municipioId, modeloId: m.id, aluguel: aluguelDe(v, m, v.moradia.municipioId), padrao: m.padrao, tInicio: v.t, aceitaPet: true };
  escrever(v, { texto: 'Sem os pais, a casa da família não se sustentava sozinha. Você ficou num lugar simples, pagando aluguel.', relevancia: 'cotidiano', tema: 'casa' });
}

function fimDoFavor(v: Vida, motivo?: string): void {
  if (voltarParaCasaDosPais(v)) return;
  const barata = ofertasDeImoveis(v, 'aluguel').filter(o => o.modeloId !== 'republica' || idade(v) < 35).sort((a, b) => a.aluguel - b.aluguel)[0];
  const m = modeloMoradia(barata?.modeloId ?? 'casa_simples');
  // VIDA 66: o favor só vira aluguel quando há com que pagar. Antes, quem não tinha renda ia para um aluguel impossível e
  // era despejado de novo, de três em três anos, até o fim da vida.
  const aluguelNovo = barata?.aluguel ?? aluguelDe(v, m, v.moradia.municipioId);
  if (!motivo && aluguelNovo > orcamento(v).renda * 0.6 && balanco(v).conta + balanco(v).aplicacoes < aluguelNovo * 24) {
    if (v.fatos['favor_ficou66'] === undefined) escrever(v, { texto: 'O favor tinha prazo, mas o aluguel mais barato da cidade não cabia no que entra. Quem abriu a casa deixou ficar.', relevancia: 'cotidiano', tema: 'casa' });
    v.fatos['favor_ficou66'] = v.t;
    v.moradia.tInicio = v.t;
    return;
  }
  v.moradia = { tipo: m.id === 'republica' ? 'republica' : 'aluguel', municipioId: v.moradia.municipioId, modeloId: m.id, aluguel: aluguelNovo, padrao: m.padrao, tInicio: v.t, aceitaPet: barata?.aceitaPet ?? true, bairro: barata?.bairro };
  escrever(v, { texto: `${motivo ?? 'O favor tinha prazo. Depois de três anos de favor, voltou a pagar aluguel'}: ${m.id === 'republica' ? 'um quarto numa república' : `${m.nome.startsWith('casa') || m.nome.startsWith('kitnet') ? 'uma' : 'um'} ${m.nome}`}${barata?.bairro ? ` ${barata.bairro}` : ''}.`, relevancia: 'cotidiano', tema: 'casa' });
}

function buscaEApreensao(v: Vida, d: Divida): void {
  const f = v.financas;
  const b = f.bens.find(x => x.id === d.bemId);
  tirarBem(f, d.bemId);
  const leilao = b && b.tipo === 'veiculo' ? Math.round(valorDeVenda(b) * 0.7) : 0;
  const resto = Math.max(0, d.saldo - leilao);
  f.dividas = f.dividas.filter(x => x.id !== d.id);
  if (resto > 0) f.dividas.push({ id: `d${v.seq++}`, tipo: 'emprestimo', saldo: resto, jurosMes: 0.015, parcela: Math.max(200, Math.round(resto / 36)), descricao: 'O que sobrou do financiamento do veículo', tInicio: v.t, prazo: 36 });
  escrever(v, { texto: `Com as parcelas atrasadas, o banco foi buscar ${b && b.tipo === 'veiculo' ? textoVeiculo(b) : 'o veículo'}.${resto > 0 ? ` O leilão não cobriu tudo: ficaram ${fmt(resto)} de dívida.` : ''}`, relevancia: 'biografia', tema: 'dinheiro', tom: 'ruim' });
  abalar(v, 'a perda do carro', -6, 10);
}

function retomada(v: Vida, d: Divida): void {
  const f = v.financas;
  const b = f.bens.find(x => x.id === d.bemId);
  const leilao = b && b.tipo === 'imovel' ? Math.round(valorDeVendaImovel(b) * 0.78) : 0;
  const sobra = leilao - d.saldo;
  tirarBem(f, d.bemId);
  f.dividas = f.dividas.filter(x => x.id !== d.id);
  if (sobra > 0) f.conta += sobra;
  else if (sobra < 0) f.dividas.push({ id: `d${v.seq++}`, tipo: 'emprestimo', saldo: -sobra, jurosMes: 0.012, parcela: Math.max(250, Math.round(-sobra / 48)), descricao: 'O que o leilão da casa não cobriu', tInicio: v.t, prazo: 48 });
  const morava = v.moradia.imovelId === d.bemId;
  if (morava) {
    if (!voltarParaCasaDosPais(v)) {
      const m = modeloMoradia('kitnet');
      v.moradia = { tipo: 'aluguel', municipioId: v.moradia.municipioId, modeloId: m.id, aluguel: aluguelDe(v, m, v.moradia.municipioId), padrao: m.padrao, tInicio: v.t, aceitaPet: true };
    }
  }
  escrever(v, { texto: `Um ano sem conseguir pagar as parcelas, e o banco retomou ${morava ? 'a casa' : 'o imóvel'}. Foi a leilão${sobra > 0 ? `; o que sobrou depois de pagar o banco, ${fmt(sobra)}, voltou para você` : ''}.`, relevancia: 'marco', tema: 'casa', tom: 'ruim' });
  abalar(v, 'a perda da casa', -14, 18);
}

/**
 * Renegociar um financiamento: o atraso entra no saldo, o prazo estica e a
 * parcela cai. Custa mais no total — e ajuda a atravessar.
 */
export function podeRenegociarFinanciamento(v: Vida, d: Divida | undefined): { ok: boolean; motivo?: string } {
  if (!d || (d.tipo !== 'financiamento_imovel' && d.tipo !== 'financiamento_veiculo')) return { ok: false, motivo: 'Não é um financiamento.' };
  if (idade(v) >= 75) return { ok: false, motivo: 'Nenhum banco estica o prazo nessa idade.' };
  if (v.fatos[`renegociou_${d.id}`] !== undefined && v.t - v.fatos[`renegociou_${d.id}`] < 60) return { ok: false, motivo: 'Já foi renegociado há pouco tempo.' };
  if (rendaPropriaMensal(v) <= 0) return { ok: false, motivo: 'Sem renda nenhuma, o banco não renegocia.' };
  return { ok: true };
}

export function renegociarFinanciamento(v: Vida, d: Divida): string {
  const antes = d.parcela;
  const restante = mesesRestantes(v, d);
  const novoPrazo = Math.min(d.tipo === 'financiamento_imovel' ? 420 : 72, restante + (d.tipo === 'financiamento_imovel' ? 72 : 24));
  d.saldo = Math.round(d.saldo * 1.02);
  d.parcela = Math.round(parcelaPrice(d.saldo, d.jurosMes, novoPrazo));
  d.prazo = novoPrazo;
  d.tInicio = v.t;
  d.atraso = 0;
  d.atrasoDesde = undefined;
  v.fatos[`renegociou_${d.id}`] = v.t;
  escrever(v, { texto: `Renegociou o ${d.tipo === 'financiamento_imovel' ? 'financiamento da casa' : 'financiamento do veículo'}: parcela de ${fmt(antes)} para ${fmt(d.parcela)}, mais anos pagando.`, relevancia: 'cotidiano', tema: 'dinheiro', escolha: true });
  return `Acordo fechado: a parcela caiu para ${fmt(d.parcela)} e o prazo ficou mais longo. No fim, vai custar mais — mas cabe agora.`;
}
