/**
 * Família: a de origem, que segue vivendo, e a que o jogador forma.
 *
 * Os pais trabalham, perdem emprego, se aposentam, às vezes se separam, às
 * vezes têm outro filho. Avós envelhecem e morrem. Irmãos crescem e saem de
 * casa. Ninguém fica congelado esperando o jogador.
 *
 * Filhos não aparecem por botão: há concepção (planejada ou não), descoberta,
 * nove meses de gestação e parto. A fertilidade cai com a idade de quem
 * gesta. Adoção é um processo de anos.
 */

import { emAnos } from '../texto';
import { ocupacaoExisteAgora } from '../eras/base/profissoes';
import { oficioNoLugar59 } from './oficioNoLugar59';
import { paisCorrente } from '../mundo/moeda';
import { sobrenomeDeQuemNasce } from '../dados/nomes';
import { anosNoPais, nacionalidadesDaPessoa, nacionalidadesDaVida, nacionalidadesDoBebe } from '../mundo/vida';
import type { Rng } from '../rng';
import { economiaLocal, paisDaCidade } from '../dados/lugares';
import { clamp, rngDe } from '../rng';
import type { Imovel, Pessoa, Processo, Vida } from '../tipos';
import {
  emRecessao, escrever, seusFilhos71, idade, idadePessoa, irmaos, lembrarCom, marcarFato, novoId, pais, parceiro, temFato, vinculosVivos, foraDaParceria } from '../nucleo';
import { ancestralidadeDe, misturar, tradicaoDoFilho } from './identidade';
import { criarPessoa, vincular, visualHerdado } from '../pessoas';
import { generoDaDupla70, minutos70, quaisSao70, sabeQueSaoDois70, segundoGemeo70, sortearGemeos70 } from './gemeos70base';
import { geneticaDe } from './identidade';
import { processarCorpoDePessoa } from './corpo';
import { flex, ge } from '../texto';
import { idadeEm, MESES, mesDe } from '../tempo';
import { OCUPACOES, ocupacoesDaClasse, ocupacao } from '../dados/ocupacoes';
import { liquido, salarioLocal } from './renda';
import { modeloMoradia } from '../dados/bens';
import { precoDeImovel } from './mercado';
import { dinheiro as fmt } from '../texto';
import { moraComFamiliaDeOrigem } from './domicilio';
import { sortearNome } from '../dados/nomes';
import { registrarMortes } from './luto';
import { empregarAdulto, garantirVida } from './filhos';
import { anoDosParentes72, escolaridadeDaCasa72 } from './parentes72';
import { abalar } from './abalo';
import { lancar } from './extrato';
import { presentesDeVolta711 } from './presentesDeVolta711';

/* ----------------------------------------------------------------- Mortes */

/** Quem morre neste ano: o corpo de cada pessoa decide; o luto conta. */
export function processarMortes(v: Vida, r: Rng): void {
  const mortes: { p: Pessoa; vin: Vida['vinculos'][string]; causa: string }[] = [];
  for (const { p, vin } of vinculosVivos(v)) {
    const causa = processarCorpoDePessoa(v, r, p, !!vin.parentesco || !!vin.romance);
    if (causa) mortes.push({ p, vin, causa });
  }
  registrarMortes(v, r, mortes, falecido => heranca(v, r, falecido));
  for (const m of mortes) if (m.p.posses && m.vin.parentesco !== 'mae' && m.vin.parentesco !== 'pai') transmitirPosses(v, m.p);
}

const rotuloDeFamilia = (v: Vida, p: Pessoa) => ({ mae: 'mãe', pai: 'pai', avo: flex(p.genero, 'avô', 'avó') } as Record<string, string>)[v.vinculos[p.id]?.parentesco ?? ''] ?? 'parente';

function seuSua(p: Pessoa, rotulo: string): string {
  return `${flex(p.genero, 'seu', 'sua', 'sue')} ${rotulo}`;
}

/**
 * Herança dos pais (simplificada, sem inventário jurídico): o que a família
 * tinha — algum dinheiro guardado e, muitas vezes, a casa — divide-se entre
 * os filhos. Filho único herda a casa; com irmãos, a casa é vendida e o
 * dinheiro, repartido. O cônjuge vivo fica com tudo enquanto viver.
 */
function heranca(v: Vida, r: Rng, falecido: Pessoa): void {
  const conjugeVivo = falecido.parceiroId && v.pessoas[falecido.parceiroId]?.vivo;
  // Sucessão: quem tem patrimônio de verdade (o que recebeu de uma geração anterior) deixa ESTE patrimônio — não um sorteio.
  // VIDA 71.1: quem só tem os seus presentes deixa os presentes, e a herança da família segue a de sempre.
  if (falecido.posses?.so711) { presentesDeVolta711(v, falecido, conjugeVivo ? v.pessoas[falecido.parceiroId!] : undefined); falecido.posses = undefined; }
  if (falecido.posses || v.origem.reservaDe === falecido.id) { herancaReal(v, falecido, conjugeVivo ? v.pessoas[falecido.parceiroId!] : undefined); return; }
  if (conjugeVivo) return; // o cônjuge fica com a casa; a herança vem depois
  const classe = v.origem.classe;
  // REWORK 10.6 · P8: a tabela é de referência; o patrimônio deixado acompanha o custo de vida de onde a família vivia.
  const tabela = { vulneravel: 0, trabalhadora: 6000, media_baixa: 25000, media: 110000, alta: 900000 }[classe] * (0.4 + r.next()) * economiaLocal(v.moradia.municipioId).custo;
  // REWORK 9.7 · ECO-01: quando a casa de origem tem uma reserva acompanhada (`origem.reserva`, que cresceu e encolheu
  // com a vida da família, e que os pedidos de ajuda gastaram), é ELA que se herda. Antes, a reserva sumia quando não
  // restava ninguém e uma quantia da tabela da classe aparecia no lugar (dinheiro destruído e criado).
  const reservaReal = Math.max(0, v.origem.reserva ?? 0);
  const guardado = reservaReal > 0 ? reservaReal : tabela;
  if (reservaReal > 0) v.origem.reserva = 0;
  const temCasa = r.chance({ vulneravel: 0.3, trabalhadora: 0.55, media_baixa: 0.7, media: 0.8, alta: 0.95 }[classe]);
  const modelo = modeloMoradia({ vulneravel: 'casa_simples', trabalhadora: 'casa_simples', media_baixa: 'casa_2q', media: 'casa_3q', alta: 'casa_grande' }[classe]);
  const valorCasa = temCasa ? Math.round(precoDeImovel(v, modelo, falecido.municipioId) * 0.85 / 1000) * 1000 : 0;
  const irmaosVivos = irmaos(v).filter(i => i.vivo).length;
  const herdeiros = 1 + irmaosVivos;
  const dinheiroParte = Math.round(guardado / herdeiros / 1000) * 1000;
  const unico = herdeiros === 1 && valorCasa > 0;
  const parte = unico ? dinheiroParte : dinheiroParte + Math.round(valorCasa * 0.92 / herdeiros / 1000) * 1000;
  if (parte <= 0 && !unico) return;
  v.financas.conta += parte;
  lancar(v, `Herança de ${falecido.nome}`, 'familia', parte);
  let total = parte;
  if (unico) {
    v.financas.bens.push({ id: `i${v.seq++}`, tipo: 'imovel', modeloId: modelo.id, nome: 'casa da família', valor: valorCasa, tCompra: v.t, municipioId: falecido.municipioId, estado: 55, herdado: true, dono: 'eu', historia: [{ t: v.t, texto: `Herdada de ${falecido.nome}.` }] });
    total += valorCasa;
  }
  v.fatos['herdado_total'] = (v.fatos['herdado_total'] ?? 0) + total;
  const texto = unico
    ? `O inventário de ${falecido.nome} terminou meses depois. A casa onde você cresceu ficou para você${parte > 0 ? `, com ${fmt(parte)} que estavam guardados` : ''}.`
    : `O inventário de ${falecido.nome} terminou meses depois: ${fmt(parte)} de herança${herdeiros > 1 ? `, a mesma parte que coube a cada irmão${valorCasa > 0 ? ' depois de vender a casa' : ''}` : ''}.`;
  escrever(v, { texto, relevancia: 'biografia', tema: 'dinheiro' });
}

/**
 * A herança de quem tinha patrimônio acompanhado (as posses, a reserva da
 * casa de origem que ficou com ela). Divide-se entre os filhos vivos dela
 * (você e seus irmãos) e o cônjuge vivo, por cabeça — a mesma regra
 * simplificada da partilha. Nada se perde: o que é dos irmãos vai para as
 * posses deles.
 */
export function herancaReal(v: Vida, falecido: Pessoa, conjuge?: Pessoa): void {
  const pos = falecido.posses ?? { dinheiro: 0, bens: [], historia: [] };
  let dinheiro = pos.dinheiro;
  if (v.origem.reservaDe === falecido.id) { dinheiro += v.origem.reserva ?? 0; v.origem.reserva = 0; v.origem.reservaDe = undefined; }
  const bens = pos.bens;
  falecido.posses = undefined;
  const irmaosVivos = irmaos(v).filter(i => i.vivo && i.genitores?.includes(falecido.id));
  const cabecas = 1 + irmaosVivos.length + (conjuge ? 1 : 0);
  const valorBens = bens.reduce((s, b) => s + b.valor, 0);
  const total = dinheiro + valorBens;
  if (total <= 0) return;
  // VIDA 66: com cônjuge, os bens ficam com quem já mora neles e os outros recebem em dinheiro: no máximo, o que há. Antes,
  // a conta do cônjuge ficava negativa quando a casa valia mais que a parte dele (e os filhos recebiam um dinheiro que não existia).
  const parte = conjuge ? Math.min(Math.round(total / cabecas), Math.floor(Math.max(0, dinheiro) / (cabecas - 1))) : Math.round(total / cabecas);
  // A casa fica com quem já mora nela (o cônjuge); sem cônjuge e com um herdeiro só, com você; senão, é vendida e o dinheiro repartido.
  let minha = parte;
  if (conjuge) {
    const pc = conjuge.posses ?? (conjuge.posses = { dinheiro: 0, bens: [], historia: [] });
    pc.bens.push(...bens);
    pc.dinheiro += dinheiro - parte * (cabecas - 1);
    pc.historia.push({ t: v.t, texto: `Herança de ${falecido.nome}`, valor: total - parte * (cabecas - 1) });
  } else if (cabecas === 1) {
    for (const b of bens) v.financas.bens.push({ ...b, id: `${b.tipo === 'imovel' ? 'i' : 'b'}${v.seq++}`, dono: 'eu', ...(b.tipo === 'imovel' ? { herdado: true } : {}), historia: [...(b.historia ?? []), { t: v.t, texto: `Herdado de ${falecido.nome}.` }] });
    v.financas.conta += dinheiro;
    lancar(v, `Herança de ${falecido.nome}`, 'familia', dinheiro);
    minha = total;
  }
  // VIDA 18: a terra da família com irmãos e sem cônjuge. Quem vive dela (ou mora na cidade dela) fica com a terra e
  // acerta a diferença com os irmãos (a "torna"): a parte de cada um é a mesma, nada se cria nem some. Sem como pagar, vende-se.
  const terra = !conjuge && cabecas > 1 ? bens.find((b): b is Imovel => b.tipo === 'imovel' && !!b.rural) : undefined;
  if (terra && (v.trabalho.atual?.ocupacaoId === 'produtor_rural' || terra.municipioId === v.moradia.municipioId) && v.financas.conta + parte - terra.valor >= 0) {
    v.financas.bens.push({ ...terra, id: `i${v.seq++}`, dono: 'eu', herdado: true, historia: [...(terra.historia ?? []), { t: v.t, texto: `Herdada de ${falecido.nome}; a parte dos irmãos foi paga em dinheiro.` }] });
    const acerto = parte - terra.valor;
    v.financas.conta += acerto;
    lancar(v, `Herança de ${falecido.nome} (a terra, acertada com os irmãos)`, 'familia', acerto);
    for (const ir of irmaosVivos) {
      const pi = ir.posses ?? (ir.posses = { dinheiro: 0, bens: [], historia: [] });
      pi.dinheiro += parte;
      pi.historia.push({ t: v.t, texto: `Herança de ${falecido.nome}`, valor: parte });
    }
    v.fatos['herdado_total'] = (v.fatos['herdado_total'] ?? 0) + parte;
    escrever(v, { texto: `O inventário de ${falecido.nome} terminou: ${terra.nome} ficou com você — a terra continua na família. A parte de cada irmão (${fmt(parte)}) foi acertada em dinheiro.`, relevancia: 'marco', tema: 'familia', pessoas: [falecido.id] });
    return;
  }
  if (!(cabecas === 1 && !conjuge)) {
    v.financas.conta += parte;
    lancar(v, `Herança de ${falecido.nome}`, 'familia', parte);
    for (const ir of irmaosVivos) {
      const pi = ir.posses ?? (ir.posses = { dinheiro: 0, bens: [], historia: [] });
      pi.dinheiro += parte;
      pi.historia.push({ t: v.t, texto: `Herança de ${falecido.nome}`, valor: parte });
    }
  }
  // O arredondamento por cabeça: o que sobra fica com quem já recebeu a casa (ou na sua conta).
  v.fatos['herdado_total'] = (v.fatos['herdado_total'] ?? 0) + minha;
  const semDinheiro = conjuge && parte < Math.round(total / cabecas);
  if (semDinheiro) escrever(v, { texto: `O inventário de ${falecido.nome} terminou meses depois: ${parte > 0 ? `${fmt(parte)} de herança para você; ` : ''}a casa e o que havia nela ficaram com ${conjuge.nome}.`, relevancia: 'biografia', tema: 'dinheiro', pessoas: [falecido.id] });
  else escrever(v, { texto: `O inventário de ${falecido.nome} terminou meses depois: ${cabecas === 1 && !conjuge && bens.length ? `${bens.map(b => b.nome).join(' e ')} e ${fmt(dinheiro)} ficaram para você` : `${fmt(parte)} de herança${cabecas > 1 ? `, a mesma parte que coube a cada ${conjuge && !irmaosVivos.length ? 'herdeiro' : 'irmão'}` : ''}`}.`, relevancia: 'biografia', tema: 'dinheiro', pessoas: [falecido.id] });
}

/** Quem tinha patrimônio e não é da sua casa de origem (um irmão, um filho seu) deixa o que tinha para os herdeiros dele. */
export function transmitirPosses(v: Vida, falecido: Pessoa): void {
  const pos = falecido.posses;
  if (!pos || (pos.dinheiro <= 0 && !pos.bens.length && !pos.negocio && !pos.colecao?.length)) return;
  const filhosDele = Object.values(v.pessoas).filter(x => x.vivo && !x.especie && x.genitores?.includes(falecido.id));
  const par = falecido.parceiroId ? v.pessoas[falecido.parceiroId] : Object.values(v.pessoas).find(x => x.vivo && x.parceiroId === falecido.id);
  const herdeiros = [...filhosDele, ...(par?.vivo ? [par] : [])];
  if (!herdeiros.length) presentesDeVolta711(v, falecido);
  falecido.posses = undefined;
  if (!herdeiros.length) return;
  const parte = Math.round(pos.dinheiro / herdeiros.length);
  herdeiros.forEach((h, k) => {
    const ph = h.posses ?? (h.posses = { dinheiro: 0, bens: [], historia: [] });
    ph.dinheiro += parte;
    if (k === 0) { ph.bens.push(...pos.bens); if (pos.negocio) ph.negocio = pos.negocio; if (pos.colecao?.length) (ph.colecao ??= []).push(...pos.colecao); }
    ph.historia.push({ t: v.t, texto: `Herança de ${falecido.nome}`, valor: parte + (k === 0 ? pos.bens.reduce((s, b) => s + b.valor, 0) : 0) });
  });
}

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------ Família de origem */

export function processarFamiliaDeOrigem(v: Vida, r: Rng): void {
  const i = idade(v);
  const [p1, p2] = [pais(v).find(p => p.genero === 'feminino'), pais(v).find(p => p.genero === 'masculino')];

  for (const p of [...pais(v), ...vinculosVivos(v).filter(x => x.vin.parentesco === 'avo').map(x => x.p)]) {
    const ip = idadePessoa(v, p);
    // A saúde de quem envelhece piora — e isso vira um momento difícil em que dá para estar junto.
    if (ip >= 65 && p.saude < 42 && (!p.aperto || v.t - p.aperto.t > 36) && r.chance(0.35)) {
      p.aperto = { tipo: 'doenca', t: v.t };
      if (v.vinculos[p.id].proximidade >= 40) escrever(v, { texto: `${capital(seuSua(p, rotuloDeFamilia(v, p)))} ${p.nome} ficou internad${flex(p.genero, 'o', 'a', 'e')} por uns dias. Voltou para casa mais devagar.`, relevancia: 'cotidiano', tema: 'familia', tom: 'ruim', pessoas: [p.id] });
    }
    if (v.vinculos[p.id].parentesco === 'avo') {
      // REWORK 9.7 · NPC-02: os avós também se aposentam (antes, o `continue` vinha antes: avó de 84 bancária).
      if (p.ocupacao && p.renda > 0 && !p.ocupacao.startsWith('aposentad') && ip >= (p.genero === 'feminino' ? 62 : 65)) { p.ocupacao = flex(p.genero, 'aposentado', 'aposentada'); p.ocupacaoId = undefined; p.renda = Math.max(1620, Math.round(p.renda * 0.7)); }
      continue;
    }
    // Aposentadoria dos pais
    if (p.ocupacao && !p.ocupacao.startsWith('aposentad') && ip >= (p.genero === 'feminino' ? 62 : 65) && r.chance(0.6)) {
      p.ocupacao = flex(p.genero, 'aposentado', 'aposentada');
      p.ocupacaoId = undefined; // VIDA 12.5: o aposentado não "indica onde trabalha"
      p.renda = Math.max(1620, Math.round(p.renda * 0.7));
      // Em qualquer idade do jogador: a aposentadoria dos pais é um marco da vida deles (e o começo da velhice que vem).
      escrever(v, { texto: `${capital(seuSua(p, v.vinculos[p.id].parentesco === 'mae' ? 'mãe' : 'pai'))} se aposentou.`, relevancia: v.vinculos[p.id].proximidade >= 55 && i >= 30 ? 'biografia' : 'cotidiano', tema: 'familia', pessoas: [p.id] });
      continue;
    }
    if (p.ocupacao?.startsWith('aposentad') || ip < 18) continue;
    // Emprego dos pais oscila: é daqui que vêm os anos apertados da infância.
    // Servidor quase nunca perde o cargo; informal e autônomo, com mais frequência.
    // VIDA 56: quem é dono do negócio da família com fortuna não é demitido (a renda dele é a do que é dele).
    if (v.origem.fortuna && !p.ocupacaoId && p.renda > 0 && (v.vinculos[p.id].parentesco === 'mae' || v.vinculos[p.id].parentesco === 'pai')) continue;
    const ocAtual = p.ocupacaoId ? ocupacao(p.ocupacaoId) : undefined;
    const riscoPerda = (!ocAtual ? 0.05 : ocAtual.contrato === 'servidor' || (ocAtual.contrato === 'militar' && !ocAtual.duracao && ocAtual.nivel > 0) ? 0.003 : ocAtual.contrato === 'clt' ? 0.045 : 0.06) * (emRecessao(v) ? 2 : 1);
    if (p.renda > 0 && r.chance(riscoPerda)) {
      p.renda = 0;
      const antes = p.ocupacao;
      p.ocupacao = flex(p.genero, 'desempregado', 'desempregada');
      p.aperto = { tipo: 'desemprego', t: v.t };
      if (antes) p.ocupacaoAntes55 = antes;
      if (i < 25 && moraComFamiliaDeOrigem(v)) {
        escrever(v, { texto: `${capital(seuSua(p, v.vinculos[p.id].parentesco === 'mae' ? 'mãe' : 'pai'))} perdeu o emprego${antes ? ` de ${antes}` : ''}. O dinheiro em casa encurtou.`, relevancia: 'biografia', tema: 'familia', tom: 'ruim', pessoas: [p.id] });
        v.mente.estresse = clamp(v.mente.estresse + 6);
      }
    } else if (p.renda === 0 && p.ocupacao?.startsWith('desempregad') && r.chance(0.55)) {
      // Recoloca-se na mesma área, quase sempre; às vezes num degrau abaixo.
      const mesmaArea = ocAtual ? OCUPACOES.filter(o => o.trilha === ocAtual.trilha && Math.abs(o.nivel - ocAtual.nivel) <= 1 && !o.concurso && o.contrato !== 'estagio' && o.contrato !== 'aprendiz' && o.contrato !== 'militar') : [];
      const oc = mesmaArea.length && r.chance(0.8) ? (r.chance(0.6) && !ocAtual!.concurso && ocAtual!.contrato !== 'militar' && ocAtual!.contrato !== 'servidor' ? ocAtual! : r.pick(mesmaArea)) : oficioNoLugar59(ocupacao(r.pick(ocupacoesDaClasse(v.origem.classe, paisDaCidade(p.municipioId)))), p.municipioId);
      if (oc.idadeMin <= ip && ocupacaoExisteAgora(oc.id)) {
        p.ocupacaoId = oc.id;
        p.ocupacao = p.genero === 'feminino' ? oc.nome[1] : oc.nome[0];
        p.renda = liquido(salarioLocal(oc, p.municipioId, 0.85 + r.next() * 0.3), oc.contrato, paisDaCidade(p.municipioId));
        // Resolvido não é esquecido: a relação ainda lembra, um ano depois, quem esteve por perto.
        if (p.aperto?.tipo === 'desemprego') { if (v.t - p.aperto!.t < 24) p.aperto!.resolvido ??= v.t; else p.aperto = undefined; }
        if (i < 25 && moraComFamiliaDeOrigem(v)) escrever(v, { texto: `${capital(seuSua(p, v.vinculos[p.id].parentesco === 'mae' ? 'mãe' : 'pai'))} arrumou trabalho de novo, como ${p.ocupacao}.`, relevancia: 'cotidiano', tema: 'familia', pessoas: [p.id] });
        // VIDA 55 · item 20: depois que você sai de casa, a troca também se conta (gerente → ambulante sem linha nenhuma no meio).
        else if (p.ocupacaoAntes55 && p.ocupacaoAntes55 !== p.ocupacao && (v.vinculos[p.id]?.proximidade ?? 0) >= 30) escrever(v, { texto: `${capital(seuSua(p, v.vinculos[p.id].parentesco === 'mae' ? 'mãe' : 'pai'))} trocou de trabalho: era ${p.ocupacaoAntes55}, agora é ${p.ocupacao}.`, relevancia: 'cotidiano', tema: 'familia', pessoas: [p.id] });
        delete p.ocupacaoAntes55;
      }
    }
  }

  // REWORK 9.7 · NPC-02: os outros parentes adultos também envelhecem no trabalho — se aposentam, e o primo adulto
  // trabalha (antes: tia de 88 pescando, primos de 40 sem trabalho nem renda). Sorteio derivado (não mexe na vida).
  for (const { p, vin } of vinculosVivos(v)) {
    if (p.especie || !['irmao', 'meio_irmao', 'tio', 'primo'].includes(vin.parentesco ?? '')) continue;
    const ip = idadePessoa(v, p);
    const rp = rngDe(v.id, 'parente', p.id, v.t);
    if (ip >= (p.genero === 'feminino' ? 62 : 65) && p.renda > 0 && !p.ocupacao?.startsWith('aposentad') && rp.chance(0.5)) { p.ocupacao = flex(p.genero, 'aposentado', 'aposentada'); p.ocupacaoId = undefined; p.renda = Math.max(1620, Math.round(p.renda * 0.7)); }
    else if (vin.parentesco === 'primo' && ip >= 20 && ip < 62 && p.renda === 0 && (!p.ocupacao || p.ocupacao === 'estudante') && rp.chance(0.4)) empregarAdulto(v, p, ip);
  }

  // Separação dos pais
  if (p1 && p2 && p1.parceiroId === p2.id && r.chance(i < 18 ? 0.018 : 0.008)) {
    p1.parceiroId = undefined;
    p2.parceiroId = undefined;
    p1.aperto = { tipo: 'separacao', t: v.t };
    p2.aperto = { tipo: 'separacao', t: v.t };
    const saiDeCasa = r.chance(0.8) ? p2 : p1;
    const vinSai = v.vinculos[saiDeCasa.id];
    if (moraComFamiliaDeOrigem(v) && vinSai) {
      vinSai.convivio = vinSai.convivio.filter(c => c !== 'casa');
      marcarFato(v, `saiu_de_casa_${saiDeCasa.id}`);
    }
    escrever(v, {
      texto: i < 18
        ? `Seus pais se separaram. ${saiDeCasa.nome} saiu de casa${i < 10 ? ' e a rotina passou a ser de fins de semana alternados' : ''}.`
        : `Seus pais se separaram depois de décadas juntos.`,
      relevancia: 'marco', tema: 'familia', tom: 'ruim', pessoas: [p1.id, p2.id], evento: { tipo: 'ruptura', peso: i < 18 ? 55 : 30 }
    });
    lembrarCom(v, p1.id, i < 18 ? `Seus pais se separaram quando você tinha ${i < 1 ? 'meses de vida' : emAnos(i)}.` : 'Seus pais se separaram.', 'conflito', 2);
    lembrarCom(v, p2.id, i < 18 ? `Seus pais se separaram quando você tinha ${i < 1 ? 'meses de vida' : emAnos(i)}.` : 'Seus pais se separaram.', 'conflito', 2);
    if (i < 18) abalar(v, 'a separação dos pais', -10, 12);
  }

  // Irmão mais novo
  const maeCasa = p1 && v.vinculos[p1.id]?.convivio.includes('casa') ? p1 : undefined;
  if (maeCasa && i < 16 && idadePessoa(v, maeCasa) <= 40 && maeCasa.parceiroId) {
    const irmaosAgora = irmaos(v).length;
    const chance = { vulneravel: 0.12, trabalhadora: 0.1, media_baixa: 0.08, media: 0.06, alta: 0.05 }[v.origem.classe] / (1 + irmaosAgora * 0.8);
    if (r.chance(chance)) {
      const g = r.chance(0.5) ? 'masculino' : 'feminino';
      const outro = v.pessoas[maeCasa.parceiroId];
      const ancIrmao = misturar(ancestralidadeDe(maeCasa), outro ? ancestralidadeDe(outro) : undefined);
      const bebe = criarPessoa(v, r, { genero: g, idade: 0, municipioId: maeCasa.municipioId, sobrenome: v.eu.sobrenome, visual: visualHerdado(r, g, geneticaDe(maeCasa), geneticaDe(outro), ancIrmao), familia: { ancestralidade: ancIrmao, tradicao: outro?.tradicao ?? maeCasa.tradicao } });
      vincular(v, bebe, { parentesco: outro && v.vinculos[outro.id]?.parentesco === 'pai' ? 'irmao' : 'meio_irmao', origem: 'familia', proximidade: 60, convivio: ['casa'] });
      bebe.genitores = [maeCasa.id, ...(outro ? [outro.id] : [])];
      bebe.municipioNatal = maeCasa.municipioId;
      const nac = nacionalidadesDoBebe(maeCasa.municipioId, [nacionalidadesDaPessoa(maeCasa), ...(outro ? [nacionalidadesDaPessoa(outro)] : [])], anosNoPais(v));
      if (nac) bebe.nacionalidades = nac;
      lembrarCom(v, bebe.id, `Nasceu quando você tinha ${i < 1 ? 'meses de vida' : emAnos(i)}.`, 'inicio', 2);
      escrever(v, { texto: `Nasceu ${flex(g, 'seu irmão', 'sua irmã')}, ${bebe.nome}.`, relevancia: 'marco', tema: 'familia', tom: 'bom', pessoas: [bebe.id] });
      // VIDA 70: às vezes vêm dois.
      const dois = sortearGemeos70(v, maeCasa.id, v.t);
      if (dois.bebes) {
        const b = segundoGemeo70(v, bebe, !!dois.identicos, [geneticaDe(maeCasa), geneticaDe(outro)]);
        vincular(v, b, { parentesco: v.vinculos[bebe.id].parentesco, origem: 'familia', proximidade: 60, convivio: ['casa'] });
        lembrarCom(v, b.id, `Nasceu quando você tinha ${i < 1 ? 'meses de vida' : emAnos(i)}, junto com ${bebe.nome}.`, 'inicio', 2);
        escrever(v, { texto: `E, ${minutos70(b.minutos70!)} depois, ${b.nome}: são gêmeos${dois.identicos ? ' idênticos' : ''}.`, relevancia: 'marco', tema: 'familia', tom: 'bom', pessoas: [b.id, bebe.id] });
      }
    }
  }

  anoDosParentes72(v);
  // Irmãos crescem e saem de casa
  for (const irmao of irmaos(v)) {
    const ii = idadePessoa(v, irmao);
    if (ii < 18) { irmao.ocupacao = ii >= 6 ? 'estudante' : ii >= 4 ? 'na pré-escola' : undefined; continue; }
    if (irmao.ocupacao === 'estudante' && ii >= 18) {
      // REWORK 9.7 · NPC-02: o cargo pelo que estudou (`empregarAdulto`); antes, um da lista da classe sem olhar a escola.
      escolaridadeDaCasa72(v, irmao); // VIDA 72: quem cresceu na mesma casa estudou o que ela permitia.
      if (!empregarAdulto(v, irmao, ii)) {
        const oc = oficioNoLugar59(ocupacao(r.pick(ocupacoesDaClasse(v.origem.classe, paisDaCidade(irmao.municipioId)))), irmao.municipioId);
        if (oc.idadeMin <= ii && !oc.escolaridade && !oc.concurso) { irmao.ocupacaoId = oc.id; irmao.ocupacao = irmao.genero === 'feminino' ? oc.nome[1] : oc.nome[0]; irmao.renda = liquido(salarioLocal(oc, irmao.municipioId), oc.contrato, paisDaCidade(irmao.municipioId)); }
      }
    }
    const vin = v.vinculos[irmao.id];
    vidaDoIrmao(v, r, irmao, ii);
    // Morando de favor na casa de um irmão, a casa é dele: não é ele quem "sai de casa" (achado da leitura de biografias: um laço anual).
    if (vin.convivio.includes('casa') && ii >= 19 && v.moradia.tipo !== 'parente' && r.chance(0.12 + (ii - 19) * 0.03)) {
      marcarFato(v, `saiu_de_casa_${irmao.id}`);
      vin.convivio = vin.convivio.filter(c => c !== 'casa');
      if (moraComFamiliaDeOrigem(v)) {
        escrever(v, { texto: `${irmao.nome} saiu de casa. O quarto ficou vazio.`, relevancia: 'cotidiano', tema: 'familia', pessoas: [irmao.id] });
        lembrarCom(v, irmao.id, `Dividiram a casa da infância até ${Math.floor(v.t / 12)}, quando ${flex(irmao.genero, 'ele', 'ela', 'elu')} saiu.`, 'casa', 2);
      }
    }
  }
}

/**
 * Irmãos também têm vida: namoram, casam, se separam, perdem emprego. O
 * jogador não decide nada disso — fica sabendo, e pode estar junto.
 */
function vidaDoIrmao(v: Vida, r: Rng, irmao: Pessoa, ii: number): void {
  if (ii < 20 || ii > 70) return;
  const vin = v.vinculos[irmao.id];
  const par = irmao.parceiroId ? v.pessoas[irmao.parceiroId] : undefined;
  if (!par) {
    if (ii < 50 && r.chance(ii < 35 ? 0.12 : 0.05)) {
      const p = criarPessoa(v, r, { genero: irmao.genero === 'feminino' ? 'masculino' : 'feminino', idade: ii + r.int(-3, 3), municipioId: irmao.municipioId });
      p.parceiroId = irmao.id;
      irmao.parceiroId = p.id;
      v.fatos[`irmao_uniao_${irmao.id}`] = v.t;
      if (vin.proximidade >= 45) escrever(v, { texto: `${irmao.nome} ${r.chance(0.5) ? 'casou' : 'foi morar'} com ${p.nome}.`, relevancia: 'cotidiano', tema: 'familia', tom: 'bom', pessoas: [irmao.id] });
      lembrarCom(v, irmao.id, `Casou com ${p.nome}.`, 'romance', 1);
    }
    return;
  }
  if (!par.vivo) { irmao.parceiroId = undefined; return; }
  if (r.chance(0.02)) {
    irmao.parceiroId = undefined;
    par.parceiroId = undefined;
    irmao.aperto = { tipo: 'separacao', t: v.t };
    escrever(v, { texto: `${irmao.nome} e ${par.nome} se separaram. ${flex(irmao.genero, 'Ele', 'Ela', 'Elu')} passou uns tempos mal.`, relevancia: vin.proximidade >= 50 ? 'biografia' : 'cotidiano', tema: 'familia', tom: 'ruim', pessoas: [irmao.id] });
    lembrarCom(v, irmao.id, `Separou-se de ${par.nome}.`, 'conflito', 1);
  }
}

/* ------------------------------------------------------------- Gestação */

export function fertilidadeAnual(idadeGestante: number): number {
  if (idadeGestante < 15) return 0;
  if (idadeGestante < 30) return 0.85;
  if (idadeGestante < 35) return 0.75;
  if (idadeGestante < 38) return 0.6;
  if (idadeGestante < 41) return 0.4;
  if (idadeGestante < 44) return 0.15;
  if (idadeGestante < 48) return 0.03;
  return 0;
}

export const gestacaoEmCurso = (v: Vida) => v.processos.find(p => p.tipo === 'gestacao') as Extract<Processo, { tipo: 'gestacao' }> | undefined;

/**
 * Quem do casal gesta: o jogador ou a outra pessoa. REWORK 11 · REL-11.2: só quando é biologicamente possível — um dos
 * dois gesta e o outro não (antes, um casal de duas pessoas que gestam "engravidava" sozinho). A pessoa do jogo não
 * guarda o corpo: quem é do gênero feminino gesta; do masculino, não; não binário, o jogo não presume.
 */
function gestanteDoCasal(v: Vida, p: Pessoa): 'eu' | 'parceiro' | null {
  const ela = p.genero === 'feminino' ? true : p.genero === 'masculino' ? false : undefined;
  if (ela === undefined) return null;
  if (v.corpo.podeGestar && !ela) return 'eu';
  if (!v.corpo.podeGestar && ela) return 'parceiro';
  return null;
}

/** REWORK 11 · REL-11.2: este par pode, biologicamente, conceber (quem gesta + quem não gesta, nas idades férteis)? */
export function podemConceber(v: Vida, p: Pessoa): boolean {
  const quem = gestanteDoCasal(v, p);
  if (!quem) return false;
  return fertilidadeAnual(quem === 'eu' ? idade(v) : idadePessoa(v, p)) > 0;
}

/** A chance de uma noite (adultos): sem proteção ~5% na idade mais fértil; com preservativo, uma falha rara (~0,4%). */
export const chanceDoEncontro = (fert: number, protegido: boolean) => (fert / 0.85) * (protegido ? 0.004 : 0.05);

/**
 * REWORK 11 · REL-11.2: a gravidez que pode vir de UM encontro (a intimidade escolhida pelo jogador, com ou sem
 * proteção) — nunca automática: a chance é a de uma noite, pela fertilidade de quem gesta. As mesmas guardas da
 * concepção do ano (sem gestação em curso, regime fechado, os dois adultos). Vale também para um caso escondido (antes,
 * um caso "nunca engravidava"): o modelo é o mesmo — e uma gravidez assim é difícil de esconder.
 */
export function conceberPorEncontro(v: Vida, r: Rng, p: Pessoa, protegido: boolean): boolean {
  if (gestacaoEmCurso(v) || v.justica?.prisao?.regime === 'fechado') return false;
  if (idade(v) < 18 || idadePessoa(v, p) < 18) return false;
  const quem = gestanteDoCasal(v, p);
  if (!quem) return false;
  const fert = fertilidadeAnual(quem === 'eu' ? idade(v) : idadePessoa(v, p));
  if (fert === 0 || !r.chance(chanceDoEncontro(fert, protegido))) return false;
  const tConcepcao = v.t - 2;
  v.processos.push({
    tipo: 'gestacao', id: novoId(v, 'g'), tConcepcao, tParto: tConcepcao + 9,
    gestanteId: quem === 'eu' ? 'eu' : p.id, outroId: quem === 'eu' ? p.id : 'eu', descoberta: false, planejada: false,
    ...sortearGemeos70(v, quem === 'eu' ? 'eu' : p.id, tConcepcao)
  });
  const rom = v.vinculos[p.id]?.romance;
  if (rom?.secreto && !Object.keys(v.fatos).some(k => k.startsWith('caso_descoberto:')) && r.chance(0.6)) v.fatos[`caso_descoberto:${p.id}`] = v.t;
  return true;
}

export function processarConcepcao(v: Vida, r: Rng): void {
  if (gestacaoEmCurso(v)) return;
  // REWORK 5: o regime fechado separa o casal (a vida não segue "normal" dentro da cela).
  if (v.justica?.prisao?.regime === 'fechado') return;
  const par = parceiro(v) ?? vinculosVivos(v).find(x => x.vin.romance?.estagio === 'saindo' && !foraDaParceria(x.vin.romance));
  if (!par || !par.vin.romance) return;
  // Sem gravidez entre adolescente e adulto, nem antes dos 16.
  const [a, b] = [idade(v), idadePessoa(v, par.p)];
  if (Math.min(a, b) < 16 || (Math.min(a, b) < 18 && Math.max(a, b) >= 18)) return;
  const quem = gestanteDoCasal(v, par.p);
  if (!quem) return;
  const idadeG = quem === 'eu' ? idade(v) : idadePessoa(v, par.p);
  const fert = fertilidadeAnual(idadeG);
  if (fert === 0) return;
  const plano = par.vin.romance.planoFilhos ?? 'evitando';
  const saindo = par.vin.romance.estagio === 'saindo';
  const impulsivo = v.personalidade.tracos.impulsividade > 25 ? 2 : 1;
  const chance = plano === 'tentando' ? fert : plano === 'sem_planejar' ? fert * 0.45 : (saindo ? 0.01 : 0.025) * impulsivo * (idadeG < 20 ? 1.6 : 1);
  if (!r.chance(chance)) return;
  // A concepção cai entre dois e cinco meses antes do aniversário: a gravidez é DESCOBERTA neste ano e o bebê
  // nasce no próximo. (FIX pós-REWORK 2: com qualquer mês do ano, um terço das gestações era descoberta e dada à
  // luz no mesmo passo — o bebê surgia "do nada", sem a gravidez ter existido na vida.)
  const tConcepcao = v.t - r.int(2, 5);
  v.processos.push({
    tipo: 'gestacao', id: novoId(v, 'g'), tConcepcao, tParto: tConcepcao + 9,
    gestanteId: quem === 'eu' ? 'eu' : par.p.id, outroId: quem === 'eu' ? par.p.id : 'eu',
    descoberta: false, planejada: plano === 'tentando',
    ...sortearGemeos70(v, quem === 'eu' ? 'eu' : par.p.id, tConcepcao)
  });
}

/**
 * Anda a gestação: descoberta (dois meses depois), parto (nove meses).
 * Devolve o bebê que nasceu, para o conteúdo perguntar o nome.
 */
export function processarGestacoes(v: Vida, r: Rng): Pessoa | null {
  const g = gestacaoEmCurso(v);
  if (!g) return null;
  const outro = g.gestanteId === 'eu' ? v.pessoas[g.outroId!] : v.pessoas[g.gestanteId];
  if (!g.descoberta && g.tConcepcao + 2 <= v.t) {
    g.descoberta = true;
    const quemGesta = g.gestanteId === 'eu' ? 'Você está grávid' + flex(ge(v), 'o', 'a', 'e') : `${outro?.nome ?? 'Sua parceira'} está grávida`;
    // "De novo" é de gravidez: filho que chegou por adoção não conta.
    const jaTem = seusFilhos71(v).some(f => !temFato(v, `adotado_${f.id}`));
    const ultrassom = sabeQueSaoDois70(v, g) ? ` No ultrassom, o médico passou o aparelho de novo para ter certeza: são dois${g.identicos ? ', idênticos' : ''}.` : '';
    escrever(v, {
      t: g.tConcepcao + 2,
      texto: g.planejada
        ? jaTem ? `${quemGesta} de novo. Desta vez, a notícia veio sem susto.${ultrassom}` : `${quemGesta}. Depois de meses tentando, o teste deu positivo.${ultrassom}`
        : jaTem ? `${quemGesta} outra vez — sem planejar.${ultrassom}` : `${quemGesta}. Não estava nos planos.${ultrassom}`,
      relevancia: 'marco', tema: 'filhos', tom: g.planejada ? 'bom' : 'neutro', pessoas: outro ? [outro.id] : [],
      evento: { tipo: 'gravidez', pessoaId: outro?.id, peso: 50 }
    });
    marcarFato(v, `gravidez_descoberta_${g.id}`);
    // REWORK 11.5 · REL-21: a gravidez de um caso, de quem tem parceria e ainda não foi descoberto — para a parceria, o
    // filho é DELA (ninguém conta a verdade por ela). A verdade biológica fica em `genitores`; quem sabe, em `origemSabida`.
    const par = parceiro(v);
    const doCaso = !!outro && !!v.vinculos[outro.id]?.romance?.secreto;
    if (g.gestanteId === 'eu' && doCaso && par && par.p.id !== outro!.id && v.fatos[`caso_descoberto:${outro!.id}`] === undefined) g.reconhecidoId = par.p.id;
    if (outro && v.vinculos[outro.id]) {
      lembrarCom(v, outro.id, g.planejada ? 'O teste deu positivo, depois de tentarem.' : 'Uma gravidez que não estava nos planos.', 'filho', 2, g.tConcepcao + 2);
      if (v.vinculos[outro.id].romance) v.vinculos[outro.id].romance!.planoFilhos = 'evitando';
    }
  }
  if (g.tParto > v.t) return null;
  // Parto
  v.processos = v.processos.filter(p => p.id !== g.id);
  if (r.chance(0.12)) {
    escrever(v, { t: g.tConcepcao + 3, texto: 'A gravidez foi interrompida por um aborto espontâneo no terceiro mês.', relevancia: 'marco', tema: 'filhos', tom: 'ruim' });
    abalar(v, 'a gravidez que não seguiu', -12, 4);
    return null;
  }
  const genero = r.chance(0.5) ? 'masculino' : 'feminino';
  // O sobrenome segue o costume do lugar onde nasce (no mundo hispânico, o primeiro do pai e o primeiro da mãe).
  const paisNatalBebe = paisDaCidade(v.moradia.municipioId);
  const souPai = v.eu.genero !== 'feminino';
  // REWORK 4: e no costume luso (Brasil, Portugal), muitos casais dão os dois: o da mãe e o do pai.
  const sobrenome = outro
    ? sobrenomeDeQuemNasce(paisNatalBebe, souPai ? v.eu.sobrenome : outro.sobrenome, souPai ? outro.sobrenome : v.eu.sobrenome, `${v.id}:${outro.id}`) ?? v.eu.sobrenome
    : v.eu.sobrenome;
  // REWORK 4: o bebê é dos pais — a ancestralidade é a média deles, os traços vêm deles (a cor natural do cabelo,
  // não a tinta), a tradição de nomes da família segue. Onde mora a família não muda nada disso.
  const ancBebe = misturar(ancestralidadeDe(v.eu), outro ? ancestralidadeDe(outro) : undefined);
  const bebe = criarPessoa(v, r, {
    genero, idade: 0, municipioId: v.moradia.municipioId, sobrenome,
    // FIX pós-playtest humano: a herança lê os GENES (a cirurgia e a tinta ficam com quem fez).
    visual: visualHerdado(r, genero, geneticaDe(v.eu), geneticaDe(outro), ancBebe),
    familia: { ancestralidade: ancBebe, tradicao: tradicaoDoFilho(souPai ? v.eu.tradicao : outro?.tradicao, souPai ? outro?.tradicao : v.eu.tradicao) }
  });
  const nac = nacionalidadesDoBebe(v.moradia.municipioId, [nacionalidadesDaVida(v), ...(outro ? [nacionalidadesDaPessoa(outro)] : [])], anosNoPais(v));
  if (nac) bebe.nacionalidades = nac;
  bebe.tNasc = g.tParto;
  bebe.nome = '';
  const moraComigo = g.gestanteId === 'eu' || (!!outro && v.vinculos[outro.id]?.convivio.includes('casa')) || moraComFamiliaDeOrigem(v);
  const vinBebe = vincular(v, bebe, { parentesco: 'filho', origem: 'familia', proximidade: moraComigo ? 80 : 35, convivio: moraComigo ? ['casa'] : [] });
  vinBebe.tInicio = g.tParto;
  vinBebe.presenca = moraComigo ? 50 : 15;
  bebe.genitores = ['eu', ...(outro ? [outro.id] : [])];
  if (g.reconhecidoId && v.pessoas[g.reconhecidoId]?.vivo) { bebe.reconhecidoPor = g.reconhecidoId; bebe.origemSabida = ['eu', ...(outro ? [outro.id] : [])]; }
  garantirVida(bebe);
  v.fatos[`outro_genitor_${bebe.id}`] = outro ? 1 : 0;
  if (g.gestanteId === 'eu') v.corpo.saude = clamp(v.corpo.saude - 3);
  // VIDA 70: o segundo bebê, com o mesmo vínculo do primeiro. O corpo e o cansaço contam uma vez só (mais fundo).
  if (g.bebes === 2) {
    const b = segundoGemeo70(v, bebe, !!g.identicos, [geneticaDe(v.eu), geneticaDe(outro)]);
    b.nome = '';
    const vinB = vincular(v, b, { parentesco: 'filho', origem: 'familia', proximidade: moraComigo ? 80 : 35, convivio: moraComigo ? ['casa'] : [] });
    vinB.tInicio = g.tParto;
    vinB.presenca = moraComigo ? 50 : 15;
    garantirVida(b);
    v.fatos[`outro_genitor_${b.id}`] = outro ? 1 : 0;
  }
  abalar(v, g.bebes === 2 ? 'a chegada dos gêmeos' : 'a chegada do bebê', 0, g.bebes === 2 ? 13 : 8);
  return bebe;
}

export function registrarNascimento(v: Vida, bebe: Pessoa, nome: string): void {
  bebe.nome = nome;
  bebe.municipioNatal ??= v.moradia.municipioId;
  const mes = MESES[mesDe(bebe.tNasc)];
  const primeiro = seusFilhos71(v).filter(f => f.id !== bebe.id).length === 0;
  // REWORK 11.5 · REL-21: o registro diz quem a família conhece como o outro genitor (a parceria que reconhece).
  const outroId = bebe.reconhecidoPor ?? bebe.genitores?.find(x => x !== 'eu');
  const outro = outroId ? v.pessoas[outroId] : undefined;
  escrever(v, {
    t: bebe.tNasc,
    texto: `Em ${mes}, nasceu ${nome}. ${primeiro ? `${flex(ge(v), 'Pai', 'Mãe', 'Mãe')} pela primeira vez, aos ${idadeEm(v.eu.tNasc, bebe.tNasc)}.` : `Mais ${flex(bebe.genero, 'um filho', 'uma filha')} na casa.`}`,
    relevancia: 'marco', tema: 'filhos', tom: 'bom', pessoas: [bebe.id, ...(outro ? [outro.id] : [])],
    evento: { tipo: 'filho_nasceu', pessoaId: bebe.id, peso: 80 }
  });
  // Os pais do jogador viram avós: isso também é história deles com você.
  for (const x of vinculosVivos(v)) if (x.vin.parentesco === 'mae' || x.vin.parentesco === 'pai') lembrarCom(v, x.p.id, primeiro ? `Viraram avós: nasceu ${nome}.` : `Nasceu ${nome}, mais um neto.`, 'filho', primeiro ? 2 : 1, bebe.tNasc);
  lembrarCom(v, bebe.id, `Nasceu em ${mes} de ${Math.floor(bebe.tNasc / 12)}${outro ? `, ${flex(bebe.genero, 'filho seu', 'filha sua', 'filhe sue')} e de ${outro.nome}` : ''}. Você tinha ${idadeEm(v.eu.tNasc, bebe.tNasc)} anos.`, 'inicio', 3, bebe.tNasc);
  // REWORK 11.5 · REL-22: no trio, a terceira pessoa também cria — e lembra.
  const trio = v.trisal;
  if (trio) for (const id of [trio.a, trio.b]) if (id !== outroId && v.pessoas[id]?.vivo && v.vinculos[id]) lembrarCom(v, id, `Nasceu ${nome} — uma criança criada pelos três.`, 'filho', 2, bebe.tNasc);
  if (outro && v.vinculos[outro.id]) lembrarCom(v, outro.id, `Nasceu ${nome}, ${primeiro ? 'o primeiro filho de vocês' : 'mais um filho de vocês'}.`.replace('o primeiro filho', flex(bebe.genero, 'o primeiro filho', 'a primeira filha', 'e primeire filhe')), 'filho', 3, bebe.tNasc);
  abalar(v, `o nascimento de ${nome}`, 12, 0);
}

/** VIDA 70: o registro dos dois de uma vez (a Linha da Vida, os avós e a parceria lembram um nascimento só, com os dois nomes). */
export function registrarGemeos70(v: Vida, a: Pessoa, b: Pessoa, nomeA: string, nomeB: string): void {
  const mes = MESES[mesDe(a.tNasc)], nomes = `${nomeA} e ${nomeB}`;
  const primeiro = seusFilhos71(v).filter(f => f.id !== a.id && f.id !== b.id).length === 0;
  a.nome = nomeA; b.nome = nomeB;
  for (const x of [a, b]) x.municipioNatal ??= v.moradia.municipioId;
  const outroId = a.reconhecidoPor ?? a.genitores?.find(x => x !== 'eu');
  const outro = outroId ? v.pessoas[outroId] : undefined;
  const minha = idadeEm(v.eu.tNasc, a.tNasc);
  escrever(v, {
    t: a.tNasc,
    texto: `Em ${mes}, nasceram ${nomes}, ${quaisSao70(a, b)}${a.identico70 ? flex(generoDaDupla70(a, b), ' idênticos', ' idênticas') : ''}. ${primeiro ? `${flex(ge(v), 'Pai', 'Mãe', 'Mãe')} pela primeira vez, aos ${minha}, e de dois.` : 'Dois a mais na casa, de uma vez.'}`,
    relevancia: 'marco', tema: 'filhos', tom: 'bom', pessoas: [a.id, b.id, ...(outro ? [outro.id] : [])],
    evento: { tipo: 'filho_nasceu', pessoaId: a.id, peso: 85 }
  });
  for (const x of vinculosVivos(v)) if (x.vin.parentesco === 'mae' || x.vin.parentesco === 'pai') lembrarCom(v, x.p.id, primeiro ? `Viraram avós de dois: nasceram ${nomes}.` : `Nasceram ${nomes}, mais dois netos.`, 'filho', 2, a.tNasc);
  for (const [x, o] of [[a, b], [b, a]]) lembrarCom(v, x.id, `Nasceu em ${mes} de ${Math.floor(a.tNasc / 12)}, ${x.minutos70 ? `${minutos70(x.minutos70)} depois de ${o.nome}` : `${minutos70(o.minutos70 ?? 5)} antes de ${o.nome}`}. Você tinha ${minha} anos.`, 'inicio', 3, a.tNasc);
  const trio = v.trisal;
  if (trio) for (const id of [trio.a, trio.b]) if (id !== outroId && v.pessoas[id]?.vivo && v.vinculos[id]) lembrarCom(v, id, `Nasceram ${nomes}: duas crianças criadas pelos três.`, 'filho', 2, a.tNasc);
  if (outro && v.vinculos[outro.id]) lembrarCom(v, outro.id, `Nasceram ${nomes}, os gêmeos de vocês.`, 'filho', 3, a.tNasc);
  abalar(v, `o nascimento de ${nomes}`, 14, 0);
}

export const NOMES_SUGERIDOS = (r: Rng, g: 'masculino' | 'feminino', ano: number) => {
  const nomes = new Set<string>();
  for (let k = 0; k < 20 && nomes.size < 3; k++) nomes.add(criarNomeBebe(r, g, ano));
  return [...nomes];
};

function criarNomeBebe(r: Rng, g: 'masculino' | 'feminino', ano: number): string {
  // O nome sugerido é do país onde a família mora (nunca a lista brasileira para quem vive em Tóquio).
  return sortearNome(r, g, ano, paisCorrente());
}


/**
 * REWORK 11.5 · REL-21 — a dúvida sobre quem é o pai ou a mãe: a parceria que reconhece a criança pode passar a
 * desconfiar (raramente por acaso; muito mais quando o caso vem à tona). A dúvida vira a decisão `rel115_paternidade`.
 * Ninguém fica sabendo da verdade sem uma causa (o caso descoberto, a semelhança, a conversa).
 */
export function processarPaternidade(v: Vida): void {
  for (const f of seusFilhos71(v)) {
    const quem = f.reconhecidoPor;
    if (!quem || !v.pessoas[quem]?.vivo || (f.origemSabida ?? []).includes(quem)) continue;
    if (v.fatos[`paternidade_duvida:${f.id}`] !== undefined && v.t - v.fatos[`paternidade_duvida:${f.id}`] < 36) continue;
    const bio = f.genitores?.find(x => x !== 'eu');
    const casoVeio = bio !== undefined && v.fatos[`caso_descoberto:${bio}`] !== undefined;
    const negou = v.fatos[`negou_paternidade_${f.id}`] !== undefined;
    const chance = (casoVeio ? 0.45 : 0.02) + (negou ? 0.15 : 0);
    if (rngDe(v.id, 'paternidade', f.id, v.t).chance(chance)) { v.fatos[`paternidade_duvida:${f.id}`] = v.t; v.fatos['paternidade_duvida'] = v.t; return; }
  }
}
