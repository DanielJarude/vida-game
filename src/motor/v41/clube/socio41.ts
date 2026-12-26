/**
 * VIDA 41 · O CAMINHO DO SÓCIO ATÉ A PRESIDÊNCIA DO CLUBE. Até aqui só se mandava num clube comprando-o (o dono). No
 * Brasil, na Argentina, em Portugal, na Alemanha e em parte da Espanha, o clube é uma associação: quem manda é eleito
 * pelos sócios ou pelo conselho, e o dinheiro do clube não é do presidente. O caminho:
 *
 *   SÓCIO           paga a mensalidade, frequenta a sede e as assembleias, escolhe um grupo político (a situação, que
 *                   apoia a diretoria, ou a oposição) e, depois de dois anos [A: os estatutos pedem tempo mínimo de
 *                   associação], pode se candidatar ao conselho deliberativo
 *   CONSELHEIRO     vota as contas da diretoria, discursa, pede investigação da gestão (a oposição), recebe convite
 *                   para uma diretoria (a situação), monta chapa para presidente
 *   DIRETOR         uma pasta (futebol, finanças, patrimônio, marketing, social): trabalha, bate de frente com o
 *                   presidente ou sai; pode ser vice na chapa da situação
 *   VICE            substitui o presidente, prepara a sucessão
 *   PRESIDENTE      comanda o clube como o dono comanda (o mesmo painel), mas sem pôr nem tirar dinheiro do bolso; o
 *                   conselho vota as contas todo ano (contas reprovadas duas vezes abrem o impeachment); mandato de três
 *                   anos [A], uma reeleição; no Brasil, desde 2021, pode propor ao conselho virar SAF (Lei 14.193) —
 *                   com um investidor de fora ou com você comprando
 *
 * As eleições são de três em três anos [A: cada estatuto tem o seu prazo; três é comum]. Cada ação, uma vez por ano.
 * Sorteios derivados (`rngDe`).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { doClubeParaVida } from '../../mundo/moeda';
import { dinheiro, dinheiroDoClube as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clubePorNome, clubesDoPais, oClube } from '../../dados/clubes';
import { economiaLocal } from '../../dados/lugares';
import { paisDaVida } from '../../mundo/vida';
import { sortearNome, sortearSobrenome } from '../../dados/nomes';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { lancar } from '../../sistemas/extrato';
import { avaliarClube, montarClube20 } from '../../v20/clubes/clubes20';
import { criarPessoa, vincular } from '../../pessoas';
import { registrarExtra38 } from '../../sistemas/extras38';
import { pesoDoVotoNasContas64, relatorioDoClube64 } from '../../v64/contasDoClube64';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { ehAcaoPresidencia65, fazerPresidencia65, ACOES_PRESIDENCIA65, type AcaoPresidencia65 } from '../../v65/presidencia65';
import { CARGO_DA_ACAO65, ehAcaoDiretoria65, fazerDiretoria65, type AcaoDiretoria65 } from '../../v65/diretoria65';

export const CARGOS_SOCIO41 = ['sócio', 'conselheiro', 'diretor', 'vice-presidente', 'presidente'] as const;
export type Pasta41 = 'futebol' | 'financas' | 'patrimonio' | 'marketing' | 'social';
export const PASTAS41: Record<Pasta41, { nome: string; faz: string }> = {
  futebol: { nome: 'diretor de futebol', faz: 'contratações, o técnico e o vestiário' },
  financas: { nome: 'diretor financeiro', faz: 'o caixa, os bancos e a dívida' },
  patrimonio: { nome: 'diretor de patrimônio', faz: 'a sede, o estádio e o CT' },
  marketing: { nome: 'diretor de marketing', faz: 'o sócio-torcedor, a camisa e os patrocínios' },
  social: { nome: 'diretor social', faz: 'o clube social, as piscinas, os esportes amadores' }
};
export type Grupo41 = 'situacao' | 'oposicao';

export interface Socio41 {
  clube: string; pais: string; desde: number;
  cargo: 0 | 1 | 2 | 3 | 4;
  pasta?: Pasta41;
  /** O nome entre os sócios e os conselheiros (0..100). */
  prestigio: number;
  grupo?: Grupo41;
  /** O presidente de agora (quando não é você). */
  presidente: { nome: string; desde: number; mandatos: number };
  /** A força da situação no conselho (0..100: a fatia das cadeiras). */
  situacao: number;
  /** Os anos de eleição são os que deixam este resto na divisão por 3. */
  ciclo: number;
  /** O mandato de presidente (o seu). */
  mandato?: { inicio: number; fim: number; numero: number };
  /** As contas votadas no seu mandato. */
  contas: { ano: number; aprovadas: boolean; placar: string }[];
  /** A candidatura do ano de eleição (o cargo e os pontos de campanha). */
  campanha?: { ano: number; cargo: 'conselho' | 'presidencia' | 'vice'; pontos: number };
  /** O convite do presidente para uma diretoria. */
  convite?: { pasta: Pasta41; ano: number };
  /** O que já se fez no ano. */
  feito?: { ano: number; acoes: string[] };
  /** A SAF (Lei 14.193/2021): quem comprou o futebol. */
  saf?: { ano: number; investidor: string; voce?: boolean };
  /** Os conselheiros que você conhece (vínculos de verdade). */
  aliados: string[];
  historico: { t: number; texto: string }[];
  saiu?: number;
}

export type AcaoSocio41 =
  | 'sede' | 'social' | 'grupo_situacao' | 'grupo_oposicao' | 'candidatar_conselho'
  | 'campanha_visitar' | 'campanha_debate' | 'campanha_alianca'
  | 'votar_aprovar' | 'votar_reprovar' | 'discurso' | 'investigar' | 'aceitar_convite' | 'recusar_convite' | 'candidatar_presidente'
  | 'pasta' | 'enfrentar' | 'deixar_pasta' | 'candidatar_vice'
  | 'substituir' | 'sucessao'
  | 'recompor' | 'saf_externo' | 'saf_voce' | 'renunciar' | 'sair'
  | AcaoDiretoria65 | AcaoPresidencia65;

export type OpSocio41 = { o: 'socio41'; acao: AcaoSocio41 } | { o: 'socio41'; acao: 'associar'; clube: string; pais: string };

/** Onde o clube é uma associação (o presidente é eleito). [A] Espanha: desde 1992 só quatro clubes seguiram associações. */
const ASSOCIATIVOS = new Set(['BR', 'AR', 'PT', 'DE', 'ES', 'UY', 'CL', 'PY']);
const SOCIOS_ES = ['Real Madrid', 'Barcelona', 'Athletic Bilbao', 'Athletic Club', 'Osasuna'];
export function clubeAssociativo41(nome: string, pais: string, ano: number): boolean {
  if (!ASSOCIATIVOS.has(pais)) return false;
  if (pais === 'ES' && ano >= 1992) return SOCIOS_ES.includes(nome);
  return true;
}
export const porqueNaoAssociativo41 = (pais: string) => (pais === 'ES' ? 'Na Espanha, desde 1992, os clubes viraram sociedades anônimas desportivas — só Real Madrid, Barcelona, Athletic e Osasuna seguem sendo dos sócios.' : 'Nesta liga, os clubes são empresas: não há presidente eleito pelos sócios. Para mandar, só comprando.');

const ano = (v: Vida) => anoDe(v.t);
const doClube = (nome: string) => oClube(nome).replace(/^o /, 'do ').replace(/^a /, 'da ').replace(/^os /, 'dos ').replace(/^as /, 'das ');
const CAP = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const socioAtivo41 = (v: Vida): Socio41 | undefined => (v.socio41 && v.socio41.saiu === undefined ? v.socio41 : undefined);
export const anoDeEleicao41 = (s: Socio41, a: number) => a % 3 === s.ciclo;
export const proximaEleicao41 = (s: Socio41, a: number) => { let x = a; while (x % 3 !== s.ciclo) x++; return x; };
export const nomeDoCargo41 = (s: Socio41) => (s.cargo === 2 && s.pasta ? PASTAS41[s.pasta].nome : CARGOS_SOCIO41[s.cargo]);
export const mensalidade41 = (v: Vida) => Math.round(1200 * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
const feitoNoAno = (s: Socio41, a: number) => (s.feito && s.feito.ano === a ? s.feito : (s.feito = { ano: a, acoes: [] }));
export const fezNoAno41 = (v: Vida, acao: AcaoSocio41) => { const s = socioAtivo41(v); return !!s && s.feito?.ano === ano(v) && s.feito.acoes.includes(acao); };
const nota = (s: Socio41, t: number, texto: string) => { s.historico.unshift({ t, texto }); if (s.historico.length > 40) s.historico.length = 40; };
const nomeNpc = (v: Vida, seed: string) => { const r = rngDe(v.id, 'socio41_nome', seed); const a = ano(v); return `${sortearNome(r, 'masculino', a - 55, v.socio41?.pais ?? 'BR')} ${sortearSobrenome(r, v.socio41?.pais ?? 'BR')}`; };

/** Os clubes em que se pode virar sócio (os do país em que se vive que são associações). */
export function clubesParaSe41(v: Vida): { nome: string; pais: string; porte: string; associativo: boolean }[] {
  const pais = paisDaVida(v);
  return clubesDoPais(pais).map(c => ({ nome: c.nome, pais, porte: c.porte, associativo: clubeAssociativo41(c.nome, pais, ano(v)) }));
}

/* ------------------------------------------------------------------ disponibilidade */

const ACAO_CARGO: Partial<Record<AcaoSocio41, number[]>> = {
  sede: [0, 1, 2, 3], social: [0, 1, 2, 3], grupo_situacao: [0, 1], grupo_oposicao: [0, 1], candidatar_conselho: [0],
  votar_aprovar: [1], votar_reprovar: [1], discurso: [1, 2, 3], investigar: [1], aceitar_convite: [1], recusar_convite: [1], candidatar_presidente: [1, 2, 3, 4],
  pasta: [2], enfrentar: [2], deixar_pasta: [2], candidatar_vice: [1, 2],
  substituir: [3], sucessao: [3],
  recompor: [4], saf_externo: [4], saf_voce: [4], renunciar: [4],
  // VIDA 65: as rotinas do presidente (cargo 4), do diretor (cargo 2) e do vice (cargo 3).
  ...(Object.fromEntries(ACOES_PRESIDENCIA65.map(k => [k, [4]])) as Partial<Record<AcaoSocio41, number[]>>),
  ...(Object.fromEntries(Object.entries(CARGO_DA_ACAO65).map(([k, c]) => [k, [c]])) as Partial<Record<AcaoSocio41, number[]>>)
};

export function disponibilidadeSocio41(v: Vida, op: OpSocio41): Veredito {
  const a = ano(v);
  if (op.acao === 'associar') {
    if (idade(v) < 16) return bloqueio('requisito', 'Sócio com voto, só a partir dos 16 anos [A: a idade muda de estatuto para estatuto].');
    if (socioAtivo41(v)) return bloqueio('incompativel', `Você já é ${nomeDoCargo41(v.socio41!)} ${doClube(v.socio41!.clube)}: sair antes de se associar a outro.`);
    if (!clubePorNome(op.clube, op.pais)) return bloqueio('impossivel', 'Clube não encontrado.');
    if (!clubeAssociativo41(op.clube, op.pais, a)) return bloqueio('incompativel', porqueNaoAssociativo41(op.pais));
    if (v.clube20 && v.clube20.modo41 !== 'presidente') return bloqueio('incompativel', `Você é dono ${doClube(v.clube20.nome)}: ser sócio com voto em outro clube é conflito de interesses.`);
    return vereditoDePagar(v, mensalidade41(v), 'A anuidade custa');
  }
  const s = socioAtivo41(v);
  if (!s) return bloqueio('impossivel', 'Você não é sócio de nenhum clube.');
  if (op.acao === 'sair') return s.cargo === 4 ? bloqueio('incompativel', 'Presidente não sai do quadro: renuncie primeiro.') : PERMITIDO;
  const cargos = ACAO_CARGO[op.acao];
  if (cargos && !cargos.includes(s.cargo)) return bloqueio('incompativel', 'Isso não é do seu cargo no clube.');
  if (fezNoAno41(v, op.acao)) return bloqueio('incompativel', 'Uma vez por ano.');
  const eleicao = anoDeEleicao41(s, a);
  switch (op.acao) {
    case 'grupo_situacao': case 'grupo_oposicao': {
      const g = op.acao === 'grupo_situacao' ? 'situacao' : 'oposicao';
      if (s.grupo === g) return bloqueio('incompativel', 'Você já está nesse grupo.');
      if (s.cargo >= 2) return bloqueio('incompativel', 'Quem está na diretoria é da situação.');
      return PERMITIDO;
    }
    case 'candidatar_conselho':
      if (!eleicao) return bloqueio('requisito', `A próxima eleição do conselho é em ${proximaEleicao41(s, a)}.`);
      if (a - anoDe(s.desde) < 2) return bloqueio('requisito', 'O estatuto pede dois anos de sócio para se candidatar ao conselho [A].');
      if (s.prestigio < 20) return bloqueio('requisito', 'Ninguém na sede conhece você ainda: frequente as assembleias e ajude no clube.');
      if (s.campanha?.ano === a) return bloqueio('incompativel', 'Você já é candidato.');
      return PERMITIDO;
    case 'candidatar_presidente':
      if (!eleicao) return bloqueio('requisito', `A próxima eleição para presidente é em ${proximaEleicao41(s, a)}.`);
      if (s.campanha?.ano === a) return bloqueio('incompativel', 'Você já é candidato.');
      if (s.cargo === 4) return s.mandato && s.mandato.numero >= 2 ? bloqueio('incompativel', 'O estatuto permite uma reeleição só [A].') : PERMITIDO;
      if (idade(v) < 25) return bloqueio('requisito', 'Os estatutos pedem idade mínima para presidir o clube [A: o jogo usa 25].');
      if (s.prestigio < 50) return bloqueio('requisito', 'Falta nome para encabeçar uma chapa: o conselho ainda não vê você como presidente.');
      if (v.clube20 && v.clube20.modo41 !== 'presidente') return bloqueio('incompativel', `Você é dono ${doClube(v.clube20.nome)}: não pode presidir outro clube.`);
      return PERMITIDO;
    case 'candidatar_vice':
      if (!eleicao) return bloqueio('requisito', `A próxima eleição é em ${proximaEleicao41(s, a)}.`);
      if (s.grupo !== 'situacao') return bloqueio('requisito', 'A vaga de vice na chapa é da situação.');
      if (s.prestigio < 35) return bloqueio('requisito', 'O presidente ainda não vê você como vice.');
      if (s.campanha?.ano === a) return bloqueio('incompativel', 'Você já é candidato.');
      return PERMITIDO;
    case 'campanha_visitar': case 'campanha_debate': case 'campanha_alianca':
      return s.campanha?.ano === a ? PERMITIDO : bloqueio('requisito', 'Só para quem é candidato neste ano.');
    case 'aceitar_convite': case 'recusar_convite':
      return s.convite && s.convite.ano === a ? PERMITIDO : bloqueio('requisito', 'Nenhum convite do presidente neste ano.');
    case 'saf_externo': case 'saf_voce': {
      if (s.pais !== 'BR') return bloqueio('incompativel', 'A Sociedade Anônima do Futebol é a lei brasileira (Lei 14.193/2021).');
      if (a < 2021) return bloqueio('requisito', 'A SAF só existe a partir da Lei 14.193, de agosto de 2021.');
      if (s.saf) return bloqueio('incompativel', 'O futebol do clube já é uma SAF.');
      if (!v.clube20) return bloqueio('impossivel', '');
      if (op.acao === 'saf_voce') { const preco = precoDaSaf41(v); return v.financas.conta >= naConta(v, preco) ? PERMITIDO : bloqueio('requisito', `Comprar 90% da SAF custa ${fmt(preco)}; você não tem.`); }
      return PERMITIDO;
    }
    case 'enfrentar': case 'deixar_pasta': case 'pasta': case 'substituir': case 'sucessao': case 'recompor': case 'renunciar':
    case 'sede': case 'social': case 'discurso': case 'investigar': case 'votar_aprovar': case 'votar_reprovar':
      if ((op.acao === 'votar_aprovar' || op.acao === 'votar_reprovar') && (fezNoAno41(v, 'votar_aprovar') || fezNoAno41(v, 'votar_reprovar'))) return bloqueio('incompativel', 'Você já votou as contas neste ano.');
      if (op.acao === 'investigar' && s.grupo !== 'oposicao') return bloqueio('requisito', 'Pedir investigação da gestão é coisa da oposição.');
      return PERMITIDO;
  }
  return PERMITIDO;
}

const naConta = (v: Vida, valor: number) => Math.round(doClubeParaVida(valor, paisDaVida(v)));
/** 90% do futebol do clube, pelo valor de agora (nas contas do clube). */
export const precoDaSaf41 = (v: Vida) => Math.round(Math.max(5e6, (v.clube20?.valor ?? 0) * 0.9) / 1e5) * 1e5;

/* ------------------------------------------------------------------ as ações */

export function fazerSocio41(v: Vida, op: OpSocio41): string {
  const a = ano(v);
  if (op.acao === 'associar') {
    const r = rngDe(v.id, 'socio41_novo', op.clube, a);
    const valor = mensalidade41(v);
    pagar(v, valor); lancar(v, `Anuidade de sócio (${op.clube})`, 'despesa', -valor);
    v.socio41 = { clube: op.clube, pais: op.pais, desde: v.t, cargo: 0, prestigio: 8, presidente: { nome: '', desde: a - r.int(0, 2), mandatos: 1 }, situacao: 52 + r.int(0, 14), ciclo: r.int(0, 2), contas: [], aliados: [], historico: [] };
    v.socio41.presidente.nome = nomeNpc(v, `pres_${op.clube}_${a}`);
    nota(v.socio41, v.t, `Virou sócio ${doClube(op.clube)}.`);
    escrever(v, { texto: `Você virou sócio ${doClube(op.clube)}, com carteirinha e direito a voto: a política do clube começa na sede.`, relevancia: 'biografia', tema: 'lazer', escolha: true });
    return `Sócio ${doClube(op.clube)}. Anuidade de ${dinheiro(valor)}.`;
  }
  const s = socioAtivo41(v)!;
  const r = rngDe(v.id, 'socio41_acao', op.acao, a, s.prestigio);
  feitoNoAno(s, a).acoes.push(op.acao);
  const sobe = (x: number) => { s.prestigio = clamp(Math.round(s.prestigio + x)); };
  const pres = s.presidente.nome;
  const clube = doClube(s.clube);
  let texto = '';
  if (ehAcaoPresidencia65(op.acao) && v.clube20) {
    const c = v.clube20;
    const ef = fazerPresidencia65(v, c, op.acao, r);
    sobe(ef.prestigio);
    if (ef.situacao) s.situacao = clamp(s.situacao + ef.situacao);
    if (ef.torcida) c.torcida = clamp(c.torcida + ef.torcida);
    if (ef.reputacao) c.reputacao = clamp(c.reputacao + ef.reputacao);
    if (ef.caixa) c.caixa += ef.caixa;
    nota(s, v.t, ef.texto);
    return ef.texto;
  }
  if (ehAcaoDiretoria65(op.acao)) {
    const ef = fazerDiretoria65(v, s, op.acao, r);
    sobe(ef.prestigio);
    if (ef.situacao) s.situacao = clamp(s.situacao + ef.situacao);
    if (ef.marco) escrever(v, { texto: ef.texto, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    nota(s, v.t, ef.texto);
    return ef.texto;
  }
  switch (op.acao) {
    case 'sede': sobe(4 + r.int(0, 3)); texto = r.pick([`Na assembleia ${clube}, você pediu a palavra e falou do que os sócios reclamam no corredor. Saiu com mais gente cumprimentando.`, `Sábado na sede ${clube}: o churrasco dos sócios antigos, as histórias de eleições passadas, um conselheiro que guardou o seu nome.`, 'Você foi a todas as assembleias do ano. Na quarta reunião, já sabiam quem você era.']); break;
    case 'social': {
      sobe(3 + r.int(0, 2));
      if (s.aliados.length < 6) { const p = criarAliado(v, r); s.aliados.push(p); texto = `Você ajudou a organizar a festa junina do clube social e ficou amigo de ${v.pessoas[p]?.nome ?? 'um conselheiro antigo'}, conselheiro há décadas.`; }
      else texto = 'Você ajudou nos esportes amadores do clube: a natação infantil, o futsal dos sócios. Gente que vota conhece você.';
      break;
    }
    case 'grupo_situacao': case 'grupo_oposicao': {
      const antes = s.grupo; s.grupo = op.acao === 'grupo_situacao' ? 'situacao' : 'oposicao';
      if (antes) sobe(-6);
      texto = s.grupo === 'situacao' ? `Você fechou com a situação, o grupo de ${pres}: a porta da diretoria fica mais perto${antes ? '; a oposição chamou de traição' : ''}.` : `Você foi para a oposição a ${pres}: menos portas abertas agora, mais votos quando a gestão tropeçar${antes ? '; a situação não esqueceu' : ''}.`;
      break;
    }
    case 'candidatar_conselho': s.campanha = { ano: a, cargo: 'conselho', pontos: 0 }; texto = `Seu nome está na chapa ${s.grupo === 'situacao' ? 'da situação' : s.grupo === 'oposicao' ? 'da oposição' : 'independente'} para o conselho deliberativo. A votação é no fim do ano.`; break;
    case 'candidatar_presidente':
      s.campanha = { ano: a, cargo: 'presidencia', pontos: s.cargo === 4 ? 1 : 0 };
      texto = s.cargo === 4 ? 'Você vai tentar a reeleição: a gestão é o seu cartão de visita — e o alvo da oposição.' : `Você lançou a sua chapa à presidência ${clube}${s.grupo === 'oposicao' ? `, contra o grupo de ${pres}` : s.grupo === 'situacao' ? `, com a bênção de ${pres}` : ''}. A eleição é no fim do ano.`;
      break;
    case 'candidatar_vice': s.campanha = { ano: a, cargo: 'vice', pontos: 0 }; texto = `Você será o vice na chapa da situação. Se a chapa vencer, sobe junto.`; break;
    case 'campanha_visitar': { const p = 1 + (r.chance(0.5) ? 1 : 0); s.campanha!.pontos += p; sobe(2); texto = p > 1 ? 'Você visitou sócio por sócio, nos bairros e no clube: a conversa olho no olho rendeu.' : 'Visitas aos sócios: alguns prometeram voto, muitos só ouviram.'; break; }
    case 'campanha_debate': {
      const ok = r.chance(0.35 + s.prestigio / 200);
      s.campanha!.pontos += ok ? 2 : -1; sobe(ok ? 3 : -2);
      texto = ok ? 'No debate da TV do clube, você foi melhor: números na mão, resposta curta, uma frase que a torcida repetiu.' : 'No debate, você travou numa pergunta sobre a dívida. Os vídeos circularam.';
      break;
    }
    case 'campanha_alianca': {
      const custo = Math.round(s.prestigio * 0.1);
      s.campanha!.pontos += 2; sobe(-custo);
      texto = `Você fechou com um grupo menor, que traz votos em troca de cargos na próxima gestão. Alguns aliados antigos torceram o nariz.`;
      break;
    }
    case 'votar_aprovar': case 'votar_reprovar': {
      const aprova = op.acao === 'votar_aprovar';
      const coerente = (aprova && s.grupo === 'situacao') || (!aprova && s.grupo === 'oposicao');
      // VIDA 64: o voto é pesado contra as contas que o conselheiro tem diante dos olhos (receita, resultado, dívida).
      const peso = pesoDoVotoNasContas64(relatorioDoClube64(v, s.clube, s.pais), aprova);
      sobe((coerente ? 2 : -1) + peso.delta);
      if (!aprova) s.situacao = clamp(s.situacao - 2);
      texto = aprova ? `Você votou pela aprovação das contas de ${pres}.${s.grupo === 'oposicao' ? ' A oposição estranhou.' : ''}` : `Você votou contra as contas de ${pres} e disse por quê no microfone.${s.grupo === 'situacao' ? ' Na situação, ficou o silêncio.' : ''}${peso.frase}`;
      break;
    }
    case 'discurso': { const ok = r.chance(0.45 + s.prestigio / 250); sobe(ok ? 5 : 1); texto = ok ? 'O seu discurso no conselho virou assunto: aplausos dos dois lados — e jornalista pedindo entrevista.' : 'Você falou no conselho. Metade estava no celular.'; break; }
    case 'investigar': {
      const achou = r.chance(0.35);
      if (achou) { sobe(10); s.situacao = clamp(s.situacao - 10); texto = `A comissão que você pediu achou contratos sem licitação na gestão de ${pres}. A situação perdeu cadeiras no conselho — e o seu nome cresceu.`; }
      else { sobe(-5); texto = `A comissão de investigação não achou nada de errado na gestão de ${pres}. Ficou a fama de criador de caso.`; }
      break;
    }
    case 'aceitar_convite': {
      const p = s.convite!.pasta; s.cargo = 2; s.pasta = p; s.grupo = 'situacao'; s.convite = undefined; sobe(5);
      texto = `Você é o novo ${PASTAS41[p].nome} ${clube}: ${PASTAS41[p].faz}. Cargo sem salário, cobrança de profissional.`;
      escrever(v, { texto: `Virou ${PASTAS41[p].nome} ${clube}, a convite do presidente ${pres}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
      break;
    }
    case 'recusar_convite': s.convite = undefined; texto = `Você agradeceu e recusou o convite de ${pres}: a independência vale mais agora.`; break;
    case 'pasta': {
      const ok = r.chance(0.5 + s.prestigio / 300);
      sobe(ok ? 6 : -3);
      const p = s.pasta ?? 'social';
      const bom: Record<Pasta41, string> = { futebol: 'O reforço que você indicou virou titular: o conselho viu.', financas: 'Você renegociou com dois bancos e o clube pagou menos juros no ano.', patrimonio: 'A reforma da arquibancada saiu no prazo e no orçamento.', marketing: 'A campanha de sócio-torcedor bateu a meta.', social: 'As piscinas reabriram; os sócios antigos agradeceram por escrito.' };
      const ruim: Record<Pasta41, string> = { futebol: 'O reforço caro que você bancou não jogou nada. A conta caiu no seu colo.', financas: 'Um empréstimo que você assinou saiu caro: a oposição pediu explicações.', patrimonio: 'A obra atrasou três meses. O conselho cobrou.', marketing: 'A camisa nova dividiu a torcida: venda abaixo do esperado.', social: 'A festa do clube deu prejuízo.' };
      texto = ok ? bom[p] : ruim[p];
      break;
    }
    case 'enfrentar': {
      s.cargo = 1; s.pasta = undefined; s.grupo = 'oposicao'; sobe(r.chance(0.5) ? 6 : -4); s.situacao = clamp(s.situacao - 4);
      texto = `Você bateu de frente com ${pres} numa reunião de diretoria e saiu batendo a porta. Agora é oposição — com o que sabe de dentro.`;
      escrever(v, { texto: `Rompeu com o presidente ${pres} ${clube} e foi para a oposição.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      break;
    }
    case 'deixar_pasta': s.cargo = 1; s.pasta = undefined; texto = 'Você entregou a pasta com uma carta educada. Segue conselheiro.'; break;
    case 'substituir': sobe(5); texto = r.pick([`${pres} viajou e você presidiu a reunião de diretoria: decisões rápidas, ninguém reclamou.`, 'Na ausência do presidente, você representou o clube na federação. A foto saiu no site oficial.']); break;
    case 'sucessao': sobe(4); s.situacao = clamp(s.situacao + 2); texto = `${pres} apontou você como nome da situação para a próxima eleição. Os conselheiros começaram a ligar.`; break;
    case 'recompor': {
      s.situacao = clamp(s.situacao + 8); sobe(-3);
      texto = 'Você deu duas diretorias para gente da oposição: o conselho ficou mais calmo, e alguns aliados reclamaram de "fisiologismo".';
      break;
    }
    case 'saf_externo': case 'saf_voce': return votarSaf(v, s, op.acao === 'saf_voce');
    case 'renunciar': return renunciar(v, s, 'renunciou');
    case 'sair': {
      s.saiu = v.t;
      texto = `Você entregou a carteirinha ${clube}.`;
      escrever(v, { texto: `Deixou de ser sócio ${clube}.`, relevancia: 'cotidiano', tema: 'lazer' });
      return texto;
    }
  }
  nota(s, v.t, texto);
  return texto;
}

function criarAliado(v: Vida, r: ReturnType<typeof rngDe>): string {
  const p = criarPessoa(v, r, { idade: 50 + r.int(0, 25), municipioId: v.moradia.municipioId, genero: r.chance(0.8) ? 'masculino' : 'feminino' });
  vincular(v, p, { origem: 'apresentado', proximidade: 40 + r.int(0, 15), estagio: 'conhecido' });
  return p.id;
}

function votarSaf(v: Vida, s: Socio41, voce: boolean): string {
  const c = v.clube20!;
  const a = ano(v);
  const r = rngDe(v.id, 'socio41_saf', a);
  const rec = c.historico[c.historico.length - 1]?.receita ?? 0;
  const chance = clamp(0.4 + (c.divida > rec ? 0.2 : 0) + (s.situacao - 50) / 150 - (voce ? 0.1 : 0), 0.1, 0.9);
  if (!r.chance(chance)) {
    s.prestigio = clamp(s.prestigio - 6); s.situacao = clamp(s.situacao - 5);
    const t = `O conselho deliberativo rejeitou a SAF ${voce ? 'que você mesmo compraria' : ''}: "o clube é dos sócios". A oposição saiu fortalecida.`;
    nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    return t;
  }
  const investidor = voce ? v.eu.nome : `${r.pick(['um fundo americano', 'um grupo de investidores', 'um empresário do agronegócio', 'um grupo europeu de futebol', 'um banco de investimentos'])}`;
  const preco = precoDaSaf41(v);
  if (voce) {
    pagar(v, naConta(v, preco)); lancar(v, `Compra de 90% da SAF (${c.nome})`, 'despesa', -naConta(v, preco));
    c.modo41 = 'dono'; c.preco = preco; c.desde = v.t;
    c.caixa += Math.round(preco * 0.4 / 1e5) * 1e5;
    s.saf = { ano: a, investidor, voce: true };
    s.cargo = 1; s.mandato = undefined;
    const t = `O conselho aprovou a SAF e você comprou 90% do futebol ${doClube(s.clube)} por ${fmt(preco)}: deixou a presidência da associação (ser dono e presidente seria conflito) e virou o dono. A associação guarda as ações classe A — e o veto nas decisões que a lei lhe reserva.`;
    nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'marco', tema: 'dinheiro', tom: 'bom', escolha: true });
    return t;
  }
  s.saf = { ano: a, investidor };
  v.clube20 = undefined;
  s.prestigio = clamp(s.prestigio + (c.divida > rec ? 6 : -4));
  const t = `O conselho aprovou a SAF: ${investidor} comprou 90% do futebol ${doClube(s.clube)} por ${fmt(preco)}. O futebol agora é deles; você segue presidente da associação — o clube social, o patrimônio e as ações classe A, com voto nas decisões que a lei reserva ao clube.`;
  nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', escolha: true });
  return t;
}

function renunciar(v: Vida, s: Socio41, como: 'renunciou' | 'impeachment' | 'fim'): string {
  const a = ano(v);
  const clube = doClube(s.clube);
  if (v.clube20 && v.clube20.modo41 === 'presidente') v.clube20 = undefined;
  s.cargo = 1; s.pasta = undefined; s.mandato = undefined;
  s.presidente = { nome: nomeNpc(v, `pres_${s.clube}_${a}_${como}`), desde: a, mandatos: 1 };
  const t = como === 'renunciou' ? `Você renunciou à presidência ${clube}. O vice assume; você volta ao conselho.` : como === 'impeachment' ? `O conselho aprovou o impeachment: você deixou a presidência ${clube}. ${s.presidente.nome} assume.` : `Acabou o seu mandato de presidente ${clube}. ${s.presidente.nome} assume; você volta ao conselho como ex-presidente.`;
  nota(s, v.t, t);
  escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: como === 'fim' ? 'neutro' : 'ruim' });
  return t;
}

/* ------------------------------------------------------------------ o ano */

export function anoDoSocio41(v: Vida): void {
  const s = socioAtivo41(v);
  if (!s || v.morte) return;
  const a = ano(v);
  const r = rngDe(v.id, 'socio41_ano', a);
  const clube = doClube(s.clube);
  // A anuidade.
  const valor = mensalidade41(v);
  pagar(v, valor); lancar(v, `Anuidade de sócio (${s.clube})`, 'despesa', -valor);
  // Quem não aparece esfria.
  const fezAlgo = s.feito?.ano === a - 1 && s.feito.acoes.length > 0;
  if (!fezAlgo && s.cargo < 4) s.prestigio = clamp(s.prestigio - 3);
  // O presidente (você): o conselho vota as contas da temporada.
  if (s.cargo === 4 && v.clube20 && v.clube20.modo41 === 'presidente') {
    const c = v.clube20;
    const h = c.historico[c.historico.length - 1];
    if (h && !s.contas.some(x => x.ano === h.ano)) {
      const saldo = h.receita - h.despesa;
      const chance = clamp(0.45 + (s.situacao - 50) / 120 + (saldo >= 0 ? 0.2 : -0.15) + (h.titulo || h.acesso ? 0.12 : 0) - (h.queda ? 0.2 : 0), 0.08, 0.95);
      const aprovadas = r.chance(chance);
      const sim = Math.round(clamp(s.situacao + (aprovadas ? 8 : -8) + r.int(-6, 6), 10, 90));
      s.contas.push({ ano: h.ano, aprovadas, placar: `${sim} a ${100 - sim}` });
      if (s.contas.length > 12) s.contas.shift();
      s.situacao = clamp(s.situacao + (aprovadas ? 3 : -6));
      const t = aprovadas ? `O conselho aprovou as contas de ${h.ano} da sua gestão (${sim}% a favor).` : `O conselho reprovou as contas de ${h.ano} da sua gestão (${100 - sim}% contra)${saldo < 0 ? `: um déficit de ${fmt(-saldo)}` : ''}.`;
      nota(s, v.t, t); escrever(v, { texto: `${CAP(clube.replace(/^d[oa]s? /, ''))}: ${t}`, relevancia: aprovadas ? 'cotidiano' : 'biografia', tema: 'trabalho', tom: aprovadas ? 'bom' : 'ruim' });
      const reprovadas = s.contas.filter(x => !x.aprovadas && s.mandato && x.ano >= s.mandato.inicio - 1).length;
      if (!aprovadas && reprovadas >= 2) {
        const cai = r.chance(clamp(0.55 - (s.situacao - 50) / 100, 0.15, 0.85));
        if (cai) { renunciar(v, s, 'impeachment'); return; }
        const t2 = 'A oposição pediu o seu impeachment no conselho. Faltaram votos: você segue, mas sangrando.';
        nota(s, v.t, t2); escrever(v, { texto: t2, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      }
    }
  }
  // O convite para a diretoria (o presidente chama quem é da situação e tem nome).
  if (s.cargo === 1 && s.grupo === 'situacao' && s.prestigio >= 35 && !s.convite && r.chance(0.45)) {
    const p = r.pick(Object.keys(PASTAS41) as Pasta41[]);
    s.convite = { pasta: p, ano: a };
    nota(s, v.t, `${s.presidente.nome} convidou você para ser ${PASTAS41[p].nome}.`);
  }
  // A eleição (de três em três anos): o conselho, a presidência, o vice.
  if (!anoDeEleicao41(s, a - 1)) { if (s.campanha && s.campanha.ano < a - 1) s.campanha = undefined; return; }
  const camp = s.campanha?.ano === a - 1 ? s.campanha : undefined;
  s.campanha = undefined;
  const pontos = camp?.pontos ?? 0;
  const lado = (g?: Grupo41) => (g === 'situacao' ? (s.situacao - 50) / 200 : g === 'oposicao' ? (50 - s.situacao) / 200 : 0);
  // A chapa da situação ganha ou perde (com ou sem você).
  let situacaoVence = r.chance(clamp(s.situacao / 100 + 0.05, 0.15, 0.85));
  if (camp?.cargo === 'presidencia') {
    const chance = clamp(0.18 + s.prestigio / 180 + pontos * 0.05 + lado(s.cargo === 4 ? 'situacao' : s.grupo) + (s.cargo === 4 ? 0.1 : 0), 0.05, 0.92);
    const venceu = r.chance(chance);
    if (venceu) {
      if (s.cargo === 4 && s.mandato) {
        s.mandato = { inicio: a, fim: a + 3, numero: s.mandato.numero + 1 };
        const t = `Reeleito presidente ${clube} até ${a + 3}.`;
        nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      } else {
        const x = avaliarClube(v, s.clube, s.pais);
        s.cargo = 4; s.pasta = undefined; s.convite = undefined;
        s.mandato = { inicio: a, fim: a + 3, numero: 1 };
        s.grupo = 'situacao'; s.situacao = clamp(Math.max(s.situacao, 55));
        if (x && !v.clube20) montarClube20(v, s.clube, s.pais, 0, 'presidente');
        const t = `Eleito presidente ${clube} para ${a}–${a + 3}! O clube não é seu: é dos sócios que votaram — e que vão cobrar.`;
        nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      }
      return;
    }
    if (s.cargo === 4) { renunciar(v, s, 'fim'); s.prestigio = clamp(s.prestigio - 5); return; }
    s.prestigio = clamp(s.prestigio - 6);
    situacaoVence = s.grupo === 'oposicao';
    const t = `A sua chapa perdeu a eleição ${clube}. ${situacaoVence ? `${s.presidente.nome} segue presidente.` : 'Ganhou outro grupo.'}`;
    nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
  } else if (s.cargo === 4 && s.mandato && s.mandato.fim <= a) {
    renunciar(v, s, 'fim'); return;
  }
  // A presidência muda de mãos (sem você na disputa).
  if (!situacaoVence && camp?.cargo !== 'presidencia') {
    const novo = nomeNpc(v, `pres_${s.clube}_${a}`);
    const antes = s.presidente.nome;
    s.presidente = { nome: novo, desde: a, mandatos: 1 };
    s.situacao = 50 + r.int(2, 12);
    if (s.grupo) s.grupo = s.grupo === 'situacao' ? 'oposicao' : 'situacao';
    if (s.cargo === 2 || s.cargo === 3) { s.cargo = 1; s.pasta = undefined; }
    nota(s, v.t, `A oposição venceu: ${novo} é o novo presidente, no lugar de ${antes}.`);
    escrever(v, { texto: `Eleição ${clube}: ${novo} venceu e tirou o grupo de ${antes} do poder.${s.cargo === 1 && s.grupo === 'oposicao' ? ' Você, que era da situação, agora é oposição.' : ''}`, relevancia: 'cotidiano', tema: 'trabalho' });
  } else if (situacaoVence && camp?.cargo !== 'presidencia') {
    s.presidente.mandatos += 1;
    if (s.presidente.mandatos > 2) { s.presidente = { nome: nomeNpc(v, `pres_${s.clube}_${a}_suc`), desde: a, mandatos: 1 }; }
  }
  if (camp?.cargo === 'vice') {
    if (situacaoVence) { s.cargo = 3; s.pasta = undefined; const t = `A chapa da situação venceu: você é o vice-presidente ${clube}.`; nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); }
    else { s.cargo = 1; s.pasta = undefined; nota(s, v.t, 'A chapa em que você era vice perdeu.'); }
  }
  if (camp?.cargo === 'conselho') {
    const chance = clamp(0.3 + s.prestigio / 140 + pontos * 0.06 + lado(s.grupo), 0.1, 0.92);
    if (r.chance(chance)) { s.cargo = 1; s.prestigio = clamp(s.prestigio + 4); const t = `Eleito conselheiro ${clube}: agora você vota as contas e as decisões grandes.`; nota(s, v.t, t); escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); }
    else { nota(s, v.t, 'Não foi eleito para o conselho. Ficou perto.'); escrever(v, { texto: `Faltaram votos para o conselho ${clube}.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' }); }
  }
  // Os conselheiros têm mandato: quem não tenta de novo segue (o jogo simplifica: o mandato de conselheiro se renova).
}

/* ------------------------------------------------------------------ registro */

registrarExtra38(['socio41'], disponibilidadeSocio41 as never, fazerSocio41 as never);
registrarGanchoDoAno39(v => anoDoSocio41(v));
