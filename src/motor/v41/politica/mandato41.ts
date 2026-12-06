/**
 * VIDA 41 · O MANDATO POR DENTRO. Antes: prioridade do mandato e uma crise por vez. Agora, para quem tem cadeira na casa:
 *
 *   OS PROJETOS  apresentar, articular, pedir urgência; a tramitação (protocolo → comissões → plenário → a outra casa, no
 *                Congresso → sanção ou veto), com o tempo de verdade de cada etapa
 *   A CPI        as assinaturas de um terço da casa, a instalação (quem preside decide), a investigação e o relatório
 *   AS EMENDAS   a verba do orçamento que o parlamentar destina — impositivas desde a EC 86/2015; antes, dependiam do
 *                governo liberar
 *   O GABINETE   o chefe de gabinete (técnico ou político)
 *   O LADO       base do governo, oposição ou independente: muda a pauta, a CPI, a pasta, a emenda
 *   AS PESQUISAS a pesquisa encomendada, para acompanhar a corrida (o gráfico)
 */
import type { CargoEletivo, Prioridade, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal } from '../../dados/lugares';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { CARGOS, NOME_PRIORIDADE, chanceDeVitoria, proximaEleicao, tDaEleicaoDe } from '../../sistemas/politica';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { marca41, nomeNpc41, pol41De } from './partido41';
import { CASA41, casaDoMandato41 } from './poder41';
import type { Projeto41 } from './tipos41';

const ano = (v: Vida) => anoDe(v.t);
const LEGISLATIVOS: CargoEletivo[] = ['vereador', 'deputado_estadual', 'deputado_federal', 'senador'];
export const temCadeira41 = (v: Vida) => { const m = v.caminhos.politica?.mandato; return !!m && LEGISLATIVOS.includes(m.cargo) && !v.pol41?.governo?.licencaDoMandato; };

export const ETAPAS_PROJETO41 = ['protocolado', 'nas comissões', 'no plenário', 'na outra casa', 'na sanção'] as const;
const TITULOS: Record<Prioridade, string[]> = {
  saude: ['o atendimento noturno nos postos de saúde', 'a fila única de cirurgias', 'o remédio gratuito para doenças raras'],
  educacao: ['o ensino integral nas escolas públicas', 'a merenda com produto local', 'a bolsa para professores em formação'],
  mobilidade: ['a tarifa social no transporte', 'as ciclovias nas avenidas', 'o corredor de ônibus nas periferias'],
  emprego: ['o primeiro emprego com incentivo fiscal', 'a qualificação para desempregados', 'o crédito para o pequeno negócio'],
  seguranca: ['a iluminação dos bairros', 'a guarda nas escolas', 'as câmeras nas fardas'],
  ambiente: ['a coleta seletiva obrigatória', 'a proteção das nascentes', 'o plantio nas calçadas'],
  contas: ['o teto de gastos com pessoal', 'a transparência das compras públicas', 'o fim dos supersalários'],
  cultura: ['os pontos de cultura nos bairros', 'a meia-entrada para professores', 'o tombamento dos cinemas de rua']
};
const TEMAS_CPI41 = ['os contratos do governo', 'as apostas e a manipulação de resultados no futebol', 'a violência nos estádios', 'o crime organizado', 'as filas da saúde', 'as obras paradas'] as const;
const passosDaCasa = (cargo: CargoEletivo) => (cargo === 'deputado_federal' || cargo === 'senador' ? 5 : 4);

export type OpMandato41 =
  | { o: 'mandato41'; acao: 'apresentar'; tema: Prioridade }
  | { o: 'mandato41'; acao: 'articular' | 'urgencia'; id: string }
  | { o: 'mandato41'; acao: 'cpi'; tema: string }
  | { o: 'mandato41'; acao: 'cpi_assinaturas' }
  | { o: 'mandato41'; acao: 'emenda'; destino: 'saude' | 'obra' | 'base' }
  | { o: 'mandato41'; acao: 'gabinete'; perfil: 'tecnico' | 'politico' }
  | { o: 'mandato41'; acao: 'lado'; lado: 'base' | 'oposicao' | 'independente' }
  | { o: 'mandato41'; acao: 'pesquisa' };

export const precoPesquisa41 = (v: Vida) => Math.round(25000 * economiaLocal(v.moradia.municipioId).custo / 100) * 100;
/** O valor da emenda individual de um ano (aproximação [A], em reais de hoje). */
export function valorDaEmenda41(cargo: CargoEletivo, a: number): number {
  const fed = a >= 2024 ? 37e6 : a >= 2015 ? 15e6 : 8e6;
  return cargo === 'deputado_federal' || cargo === 'senador' ? fed : cargo === 'deputado_estadual' ? fed / 6 : fed / 40;
}

export function disponibilidadeMandato41(v: Vida, op: OpMandato41): Veredito {
  const x = pol41De(v);
  const a = ano(v);
  const p = v.caminhos.politica;
  const feito = (k: string) => (v.fatos[`mandato41:${k}`] === a ? bloqueio('incompativel', 'Já foi feito este ano.') : undefined);
  if (op.acao === 'pesquisa') {
    if (!p) return bloqueio('requisito', 'Sem vida política, sem pesquisa.');
    return feito('pesquisa') ?? vereditoDePagar(v, precoPesquisa41(v), 'O instituto cobra');
  }
  if (op.acao === 'lado') {
    if (!p?.mandato) return bloqueio('requisito', 'O lado é de quem tem mandato.');
    if (x.lado === op.lado) return bloqueio('incompativel', 'Você já está desse lado.');
    if (x.governo && op.lado === 'oposicao') return bloqueio('incompativel', 'Quem está no governo não faz oposição: deixe a pasta antes.');
    return feito('lado') ?? PERMITIDO;
  }
  if (!temCadeira41(v)) return bloqueio('requisito', x.governo?.licencaDoMandato ? 'Licenciado para o governo, o mandato está com o suplente.' : 'Projeto, CPI e emenda são de quem tem cadeira na casa.');
  const ativos = (x.projetos ?? []).filter(y => !y.resultado);
  switch (op.acao) {
    case 'apresentar':
      if (ativos.length >= 3) return bloqueio('incompativel', 'Três projetos tramitando já é o que o gabinete dá conta.');
      return feito('apresentar') ?? PERMITIDO;
    case 'articular': case 'urgencia': {
      const pr = ativos.find(y => y.id === op.id);
      if (!pr) return bloqueio('impossivel', 'Esse projeto não está tramitando.');
      if (op.acao === 'urgencia' && pr.urgencia) return bloqueio('incompativel', 'Já está em regime de urgência.');
      if (op.acao === 'urgencia' && x.lado !== 'base' && !x.mesa) return bloqueio('requisito', 'A urgência precisa da base do governo ou da presidência da casa.');
      return feito(`${op.acao}_${op.id}`) ?? PERMITIDO;
    }
    case 'cpi':
      if (x.cpi && ['coleta', 'instalada'].includes(x.cpi.fase)) return bloqueio('incompativel', 'Já há uma CPI sua em curso.');
      return feito('cpi') ?? PERMITIDO;
    case 'cpi_assinaturas':
      if (x.cpi?.fase !== 'coleta') return bloqueio('incompativel', 'Não há pedido de CPI colhendo assinaturas.');
      return feito('cpi_assinaturas') ?? PERMITIDO;
    case 'emenda':
      return feito('emenda') ?? PERMITIDO;
    case 'gabinete':
      if (x.gabinete && anoDe(x.gabinete.desde) === a) return bloqueio('incompativel', 'O gabinete mudou há pouco.');
      return PERMITIDO;
  }
}

export function fazerMandato41(v: Vida, op: OpMandato41): string {
  const x = pol41De(v);
  const a = ano(v);
  const p = v.caminhos.politica!;
  const r = rngDe(v.id, 'mandato41', op.acao, a, v.t);
  const m = p.mandato;
  const casa = casaDoMandato41(m?.cargo);
  switch (op.acao) {
    case 'pesquisa': {
      v.fatos['mandato41:pesquisa'] = a;
      pagar(v, precoPesquisa41(v));
      const cargo = p.campanha?.cargo ?? m?.cargo ?? 'vereador';
      const t = p.campanha?.tEleicao ?? tDaEleicaoDe(cargo, proximaEleicao(v.t).ano);
      const ch = chanceDeVitoria(v, cargo, t);
      const maj = !!CARGOS[cargo]?.executivo || cargo === 'senador';
      const voce = Math.round(clamp(maj ? 8 + ch * 45 + (r.next() - 0.5) * 6 : ch * 100 + (r.next() - 0.5) * 8, 1, 95));
      const lider = maj ? Math.round(clamp(Math.max(voce + r.int(-12, 14), 12), 5, 70)) : 50;
      (x.pesquisas ??= []).push({ t: v.t, voce, lider, cargo });
      if (x.pesquisas.length > 24) x.pesquisas.shift();
      return maj ? `A pesquisa: você tem ${voce}% das intenções de voto; o primeiro colocado${voce >= lider ? ' é você' : `, ${lider}%`}.` : `A pesquisa: a chance de se eleger, hoje, é de ${voce}%.`;
    }
    case 'lado': {
      v.fatos['mandato41:lado'] = a;
      const antes = x.lado;
      x.lado = op.lado;
      if (antes && antes !== op.lado) p.desgaste = clamp(p.desgaste + 3);
      return op.lado === 'base' ? 'Você entrou para a base do governo: mais pauta, mais emenda liberada, mais cobrança nas votações.' : op.lado === 'oposicao' ? 'Você foi para a oposição: menos acesso, mais microfone — e CPI fica mais fácil.' : 'Independente: vota caso a caso. Nem o governo nem a oposição confiam em você inteiramente.';
    }
    case 'apresentar': {
      v.fatos['mandato41:apresentar'] = a;
      const titulo = `${r.pick(TITULOS[op.tema])}`;
      const pr: Projeto41 = { id: `${a}_${(x.projetos?.length ?? 0) + 1}`, tema: op.tema, titulo, etapa: 0, desde: v.t };
      (x.projetos ??= []).unshift(pr);
      if (x.projetos.length > 20) x.projetos.pop();
      return `Você protocolou o projeto sobre ${titulo} (${NOME_PRIORIDADE[op.tema].toLowerCase()}). Agora, as comissões.`;
    }
    case 'articular': {
      v.fatos[`mandato41:articular_${op.id}`] = a;
      const pr = x.projetos!.find(y => y.id === op.id)!;
      const deu = r.chance(0.4 + (x.gabinete?.qualidade ?? 40) / 300 + (x.lado === 'base' ? 0.1 : 0));
      if (deu) avancar(v, pr);
      return deu ? `A articulação funcionou: o projeto sobre ${pr.titulo} está ${ETAPAS_PROJETO41[Math.min(pr.etapa, 4)]}.` : `Os relatores não se mexeram: o projeto sobre ${pr.titulo} continua parado.`;
    }
    case 'urgencia': {
      v.fatos[`mandato41:urgencia_${op.id}`] = a;
      const pr = x.projetos!.find(y => y.id === op.id)!;
      pr.urgencia = true;
      if (pr.etapa < 2) pr.etapa = 2;
      return `Regime de urgência aprovado: o projeto sobre ${pr.titulo} pula as comissões e vai direto ao plenário.`;
    }
    case 'cpi': {
      v.fatos['mandato41:cpi'] = a;
      const total = CASA41[casa!].total(a);
      const precisa = Math.ceil(total / 3);
      const ass = Math.round(precisa * clamp(0.3 + (x.lado === 'oposicao' ? 0.35 : x.lado === 'base' ? -0.1 : 0.1) + p.reputacao / 300 + r.next() * 0.2, 0.1, 1.2));
      x.cpi = { tema: op.tema, assinaturas: Math.min(total, ass), precisa, fase: 'coleta', desde: v.t };
      if (x.cpi.assinaturas >= precisa) instalarCpi(v);
      return x.cpi.fase === 'instalada' ? `O pedido de CPI sobre ${op.tema} passou de um terço da casa logo de cara (${x.cpi.assinaturas} assinaturas) e foi instalado.` : `O pedido de CPI sobre ${op.tema} tem ${x.cpi.assinaturas} assinaturas; são precisas ${precisa} (um terço da casa).`;
    }
    case 'cpi_assinaturas': {
      v.fatos['mandato41:cpi_assinaturas'] = a;
      const c = x.cpi!;
      c.assinaturas = Math.min(CASA41[casa!].total(a), c.assinaturas + Math.round(c.precisa * (0.15 + r.next() * 0.25 + (x.lado === 'oposicao' ? 0.1 : 0))));
      if (c.assinaturas >= c.precisa) instalarCpi(v);
      return c.fase === 'instalada' ? `${c.assinaturas} assinaturas: a CPI foi instalada.` : c.fase === 'arquivada' ? 'Com as assinaturas, o pedido chegou à presidência da casa — que engavetou.' : `Agora são ${c.assinaturas} de ${c.precisa} assinaturas.`;
    }
    case 'emenda': {
      v.fatos['mandato41:emenda'] = a;
      const impositiva = a >= 2015;
      const liberou = impositiva || x.lado === 'base' ? true : r.chance(x.lado === 'oposicao' ? 0.25 : 0.55);
      const valor = Math.round(valorDaEmenda41(m!.cargo, a) / 1000) * 1000;
      if (!liberou) return 'A emenda foi aprovada no orçamento, mas o governo não liberou o dinheiro. Antes de 2015, emenda era promessa.';
      (x.emendas ??= []).unshift({ ano: a, destino: op.destino, valor });
      if (x.emendas.length > 20) x.emendas.pop();
      if (op.destino === 'base') { p.apoio = clamp(p.apoio + 6); p.desgaste = clamp(p.desgaste + 1); }
      else { p.apoio = clamp(p.apoio + 3); p.reputacao = clamp(p.reputacao + 2); if (m) m.aprovacao = clamp(m.aprovacao + 2); }
      const onde = { saude: 'para hospitais e postos de saúde', obra: 'para uma obra que estava parada', base: 'para as prefeituras dos seus redutos' }[op.destino];
      return `A emenda de ${(valor / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} milhões foi ${onde}${impositiva ? ' (impositiva: o governo é obrigado a pagar)' : ''}.`;
    }
    case 'gabinete': {
      const chefe = nomeNpc41(v, `gabinete_${a}`, 45);
      x.gabinete = { chefe, qualidade: op.perfil === 'tecnico' ? 75 : 50, desde: v.t };
      if (op.perfil === 'politico') p.apoio = clamp(p.apoio + 4);
      return op.perfil === 'tecnico' ? `${chefe}, servidor de carreira da casa, assumiu o seu gabinete: os projetos andam melhor.` : `${chefe}, liderança da sua base, assumiu o gabinete: a base fica mais perto; o regimento, mais longe.`;
    }
  }
}

function avancar(v: Vida, pr: Projeto41) {
  const cargo = v.caminhos.politica?.mandato?.cargo ?? 'vereador';
  const ultimo = passosDaCasa(cargo) - 1;
  pr.etapa = pr.etapa + 1;
  if (pr.etapa === 3 && ultimo === 3) pr.etapa = 4; // casa única (Câmara Municipal, Assembleia): sem a outra casa
  if (pr.etapa >= 4) sancionar(v, pr);
}

function sancionar(v: Vida, pr: Projeto41) {
  const x = v.pol41!;
  const p = v.caminhos.politica!;
  const r = rngDe(v.id, 'mandato41_sancao', pr.id);
  const veto = r.chance(x.lado === 'oposicao' ? 0.4 : x.lado === 'base' ? 0.08 : 0.2);
  pr.resultado = veto ? 'vetado' : 'sancionado';
  pr.ano = anoDe(v.t);
  if (veto) { escrever(v, { texto: `O projeto sobre ${pr.titulo} passou pelo plenário e foi vetado pelo Executivo.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); marca41(v, `Projeto vetado: ${pr.titulo}.`, 'ruim'); return; }
  if (p.mandato) { p.mandato.feito++; p.mandato.aprovacao = clamp(p.mandato.aprovacao + 4); (p.mandato.marcos ??= []).push(`Lei aprovada: ${pr.titulo}.`); }
  p.reputacao = clamp(p.reputacao + 5);
  const t = `Virou lei o seu projeto sobre ${pr.titulo}.`;
  escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
  marca41(v, t, 'bom');
}

function instalarCpi(v: Vida) {
  const x = v.pol41!;
  const c = x.cpi!;
  const r = rngDe(v.id, 'mandato41_cpi', c.desde);
  // Quem preside a casa decide quando instalar: a sua Mesa instala; a dos outros pode engavetar.
  if (x.mesa || r.chance(x.lado === 'base' ? 0.75 : 0.55)) { c.fase = 'instalada'; c.voceRelator = r.chance(0.5); }
  else c.fase = 'arquivada';
}

/* ------------------------------------------------------------------ o ano */

export function anoDoMandato41(v: Vida): void {
  const x = v.pol41;
  if (!x) return;
  const a = ano(v);
  const p = v.caminhos.politica;
  const r = rngDe(v.id, 'mandato41_ano', a);
  // Sem cadeira (o mandato acabou), os projetos param; os que tramitavam são arquivados no fim da legislatura.
  if (!p?.mandato) { for (const pr of x.projetos ?? []) if (!pr.resultado) { pr.resultado = 'arquivado'; pr.ano = a; } if (x.cpi && x.cpi.fase !== 'relatorio') x.cpi.fase = 'arquivada'; return; }
  for (const pr of (x.projetos ?? []).filter(y => !y.resultado)) {
    const chance = 0.22 + (pr.urgencia ? 0.3 : 0) + (x.mesa ? 0.15 : 0) + (x.gabinete?.qualidade ?? 40) / 400 + (x.lado === 'base' ? 0.08 : 0);
    if (r.chance(chance)) avancar(v, pr);
    else if (r.chance(0.06)) { pr.resultado = 'arquivado'; pr.ano = a; }
  }
  const c = x.cpi;
  if (c?.fase === 'instalada') {
    c.achados = (c.achados ?? 0) + r.int(0, 3);
    if (a - anoDe(c.desde) >= 1) {
      c.fase = 'relatorio';
      const forte = (c.achados ?? 0) >= 3;
      p.reputacao = clamp(p.reputacao + (forte ? 8 : 2) + (c.voceRelator ? 4 : 0));
      if (forte && x.lado === 'base' && c.tema === 'os contratos do governo') { x.lado = 'independente'; p.desgaste = clamp(p.desgaste + 6); }
      const t = `A CPI sobre ${c.tema} terminou${c.voceRelator ? ', com o seu relatório' : ''}: ${forte ? 'pedidos de indiciamento e manchete nacional' : 'um relatório morno, quase esquecido'}.`;
      escrever(v, { texto: t, relevancia: forte ? 'marco' : 'biografia', tema: 'trabalho', tom: forte ? 'bom' : 'neutro' });
      marca41(v, t, forte ? 'bom' : 'neutro');
    }
  }
}

export const TEMAS_CPI = TEMAS_CPI41;
registrarExtra38(['mandato41'], disponibilidadeMandato41 as never, fazerMandato41 as never);
registrarGanchoDoAno39(v => anoDoMandato41(v));
