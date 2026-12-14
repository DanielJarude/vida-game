/**
 * VIDA 53 · Fase 5.3 — O ASSUNTO DA FAZENDA. Modelo: Mesa (o assunto do ano) + Campo (a terra responde).
 *
 * A propriedade tinha seis acontecimentos (a herança, o prejuízo, o mutirão, a divisa, a estrada, a infância). Agora,
 * uma vez por ano, quem produz recebe um assunto da terra, sorteado com a memória da Fase 0 (nada volta antes de seis
 * anos): a praga, a geada, o incêndio do vizinho, o roubo de gado, o comprador que some, o fiscal ambiental, o filho que
 * não quer a roça, a proposta da mineradora, o funcionário antigo que se aposenta, a renegociação da dívida, o corte de
 * custos, o imposto da terra, a seca, a certificação. Cada saída mexe no que a propriedade tem (o solo, a água, o
 * rebanho, o caixa) e diz o efeito antes.
 */
import type { Conteudo, Ctx } from './base';
import { clamp, rngDe } from '../rng';
import { anoDe } from '../tempo';
import { filhos, idadePessoa } from '../nucleo';
import { estresse, feliz } from './efeitos';
import { lancar } from '../sistemas/extrato';
import { dinheiro as fmt } from '../texto';
import { custoLocal, todasAsPropriedades, type PropriedadeRural18 } from '../v18/rural/fazenda18';
import { marcarVisto53, sortear53 } from '../v53/vistos53';

interface SaidaF53 { id: string; texto: string; consequencia: string; custo?: (c: Ctx, p: PropriedadeRural18) => number; efeito: (c: Ctx, p: PropriedadeRural18) => void; fim: string }
interface SitF53 { id: string; titulo: string; texto: (c: Ctx, p: PropriedadeRural18) => string; quando?: (c: Ctx, p: PropriedadeRural18) => boolean; desde?: number; saidas: SaidaF53[] }

const valor = (_c: Ctx, p: PropriedadeRural18, base: number) => Math.round((base * custoLocal(p.municipioId) * Math.max(1, Math.sqrt(p.ha / 50))) / 100) * 100;
const tirar = (c: Ctx, x: number, rotulo: string) => { c.v.financas.conta -= x; lancar(c.v, rotulo, 'escolha', -x); };
const somar = (c: Ctx, x: number, rotulo: string) => { c.v.financas.conta += x; lancar(c.v, rotulo, 'escolha', x); };
const solo = (p: PropriedadeRural18, d: number) => { p.solo = clamp(p.solo + d, 5, 100); };
const agua = (p: PropriedadeRural18, d: number) => { p.agua = clamp(p.agua + d, 5, 100); };
const rebanho = (p: PropriedadeRural18, k: number) => { for (const r of p.rebanhos) r.cabecas = Math.max(0, Math.round(r.cabecas * k)); };
const temGado = (_c: Ctx, p: PropriedadeRural18) => p.rebanhos.some(r => r.cabecas > 0);
const temRoca = (_c: Ctx, p: PropriedadeRural18) => p.talhoes.length > 0;
const sorte = (c: Ctx, id: string, chance: number) => rngDe(c.v.id, 'rural53', id, anoDe(c.v.t)).chance(chance);

const SITUACOES_F53: SitF53[] = [
  { id: 'praga', titulo: 'A praga na lavoura', quando: temRoca,
    texto: (_c, p) => `Uma lagarta apareceu nos talhões de ${p.nome}. O agrônomo da cooperativa diz que, sem aplicação, leva um terço da safra.`,
    saidas: [
      { id: 'quimico', texto: 'Aplicar defensivo já', consequencia: 'Salva a safra; custa e cansa o solo.', custo: (c, p) => valor(c, p, 4000), efeito: (_c, p) => { solo(p, -3); }, fim: 'O avião passou de madrugada. A lagarta morreu; o cheiro ficou uma semana.' },
      { id: 'biologico', texto: 'Controle biológico (vespinhas e fungo)', consequencia: 'Mais lento: perde um pouco da safra, ganha o solo.', custo: (c, p) => valor(c, p, 2500), efeito: (_c, p) => { solo(p, 2); }, fim: 'As vespinhas chegaram em caixinhas. Um talhão se perdeu; os outros, não.' },
      { id: 'esperar', texto: 'Esperar a chuva lavar', consequencia: 'Pode lavar. Pode levar um terço.', efeito: (c, p) => { if (!sorte(c, 'praga', 0.4)) for (const t of p.talhoes) t.ha = Math.max(0, Math.round(t.ha * 0.9 * 10) / 10); }, fim: 'Você esperou o céu.' }
    ] },
  { id: 'geada', titulo: 'A geada', quando: (c, p) => temRoca(c, p) && /-(pr|sc|rs|sp|mg|ms)$/.test(p.municipioId),
    texto: () => 'A previsão é de geada forte para esta madrugada. O café (ou o que estiver em flor) pode queimar.',
    saidas: [
      { id: 'fogueira', texto: 'Acender fogueiras nos talhões a noite toda', consequencia: 'Uma noite em claro com a equipe; salva uma parte.', efeito: c => { estresse(c, 5); }, fim: 'Fogueiras a noite inteira, todo mundo de cobertor. De manhã, metade do talhão de baixo queimou; o resto, não.' },
      { id: 'seguro', texto: 'Confiar no seguro rural', consequencia: 'Se tiver seguro, a perda é coberta em parte.', efeito: (c, p) => { if (p.seguro) somar(c, valor(c, p, 3000), 'Seguro rural (geada)'); }, fim: 'A geada veio. O perito do seguro chegou três semanas depois.' }
    ] },
  { id: 'incendio', titulo: 'O fogo do vizinho', desde: 1960,
    texto: (_c, p) => `O vizinho de ${p.nome} queimou o pasto para limpar, e o vento virou. O fogo está a trezentos metros da sua cerca.`,
    saidas: [
      { id: 'aceiro', texto: 'Abrir aceiro com o trator e chamar os vizinhos', consequencia: 'Uma tarde de trabalho; a cerca fica.', efeito: c => { estresse(c, 4); c.v.fatos['rural29_ajudou'] = c.v.t; }, fim: 'O aceiro segurou o fogo. Os vizinhos ficaram até a última brasa.' },
      { id: 'bombeiros', texto: 'Ligar para os bombeiros e esperar', consequencia: 'Demoram — e o fogo não espera.', efeito: (_c, p) => { solo(p, -4); agua(p, -2); }, fim: 'Os bombeiros chegaram em duas horas. Vinte hectares de pasto viraram cinza.' },
      { id: 'denunciar', texto: 'Denunciar o vizinho ao órgão ambiental', consequencia: 'Multa para ele; a vizinhança azeda.', efeito: c => { c.v.fatos['rural29_recusou'] = c.v.t; }, fim: 'O vizinho foi multado. Não te cumprimenta mais.' }
    ] },
  { id: 'abigeato', titulo: 'O roubo de gado', quando: temGado,
    texto: (_c, p) => `Sumiram doze cabeças do pasto de ${p.nome} numa noite. As marcas de caminhão estão na estrada.`,
    saidas: [
      { id: 'policia', texto: 'Registrar e cobrar a polícia', consequencia: 'Pode achar. Quase nunca acha.', efeito: (c, p) => { if (!sorte(c, 'abigeato', 0.25)) rebanho(p, 0.97); }, fim: 'O boletim foi registrado. O delegado prometeu uma ronda.' },
      { id: 'vigia', texto: 'Contratar vigia e trocar a cerca', consequencia: 'Caro por ano; não roubam de novo.', custo: (c, p) => valor(c, p, 5000), efeito: (_c, p) => { rebanho(p, 0.97); }, fim: 'Vigia à noite, cerca nova. O que foi não volta.' },
      { id: 'vizinhos', texto: 'Juntar os vizinhos numa ronda', consequencia: 'De graça; arriscado.', efeito: (c, p) => { rebanho(p, 0.97); estresse(c, 4); }, fim: 'Três noites de ronda com lanterna e espingarda velha. Nada apareceu.' }
    ] },
  { id: 'comprador', titulo: 'O comprador que sumiu', quando: temRoca,
    texto: () => 'A trading que comprou a safra adiantada atrasou o pagamento. Corre o boato de que está quebrando.',
    saidas: [
      { id: 'cobrar', texto: 'Cobrar na Justiça já', consequencia: 'Advogado caro; recebe uma parte, um dia.', custo: (c, p) => valor(c, p, 2000), efeito: (c, p) => { somar(c, valor(c, p, 3000), 'Parte da safra recebida na Justiça'); }, fim: 'O juiz bloqueou as contas da trading. Você recebeu metade, um ano depois.' },
      { id: 'cooperativa', texto: 'Vender o que sobrou pela cooperativa', consequencia: 'Preço menor; dinheiro certo.', efeito: (_c, p) => { p.cooperativa = true; }, fim: 'Você entrou na cooperativa. Nunca mais vendeu adiantado para quem não conhece.' },
      { id: 'esperar', texto: 'Esperar: eles sempre pagaram', consequencia: 'Pode pagar. Pode quebrar.', efeito: (c, p) => { if (sorte(c, 'comprador', 0.5)) somar(c, valor(c, p, 5000), 'Safra paga com atraso'); else estresse(c, 8); }, fim: 'Você esperou.' }
    ] },
  { id: 'fiscal_ambiental', titulo: 'O fiscal ambiental', desde: 1998,
    texto: (_c, p) => `O fiscal do órgão ambiental passou por ${p.nome}: a mata da beira do córrego está abaixo do que a lei pede.`,
    saidas: [
      { id: 'recompor', texto: 'Assinar o termo e replantar a mata', consequencia: 'Perde uma faixa de pasto; ganha água em alguns anos.', custo: (c, p) => valor(c, p, 2500), efeito: (_c, p) => { agua(p, 6); }, fim: 'Duas mil mudas na beira do córrego. Em cinco anos, a água voltou a correr no seco.' },
      { id: 'recorrer', texto: 'Recorrer da autuação', consequencia: 'Advogado; pode cair, pode dobrar a multa.', custo: (c, p) => valor(c, p, 1500), efeito: (c, p) => { if (!sorte(c, 'fiscal', 0.4)) tirar(c, valor(c, p, 4000), 'Multa ambiental'); }, fim: 'O recurso correu um ano.' }
    ] },
  { id: 'filho_roca', titulo: 'O filho que não quer a roça', quando: c => filhos(c.v).some(f => idadePessoa(c.v, f) >= 17 && idadePessoa(c.v, f) <= 30),
    texto: c => { const f = filhos(c.v).find(x => idadePessoa(c.v, x) >= 17 && idadePessoa(c.v, x) <= 30)!; return `${f.nome} disse no jantar: não quer cuidar da terra. Quer estudar na cidade grande e não voltar.`; },
    saidas: [
      { id: 'apoiar', texto: 'Apoiar e pagar os estudos', consequencia: 'A terra fica sem herdeiro de bota; o filho, com você.', efeito: c => { const f = filhos(c.v).find(x => idadePessoa(c.v, x) >= 17 && idadePessoa(c.v, x) <= 30); const vin = f && c.v.vinculos[f.id]; if (vin) vin.proximidade = clamp(vin.proximidade + 8); feliz(c, 2); }, fim: 'A mala ficou pronta em março. Ele liga todo domingo — e pergunta da chuva.' },
      { id: 'insistir', texto: 'Insistir: a terra é da família', consequencia: 'Pode ficar. Pode ficar ressentido.', efeito: c => { const f = filhos(c.v).find(x => idadePessoa(c.v, x) >= 17 && idadePessoa(c.v, x) <= 30); const vin = f && c.v.vinculos[f.id]; if (vin) vin.tensao = clamp(vin.tensao + 12); }, fim: 'Ele ficou mais um ano. Depois foi, sem avisar.' },
      { id: 'meio', texto: 'Propor que estude agronomia', consequencia: 'Um meio-termo que às vezes vira vocação.', efeito: c => { c.v.fatos['rural53_filho_agro'] = c.v.t; }, fim: 'Ele aceitou pensar. Dois anos depois, estava ensinando você a usar drone.' }
    ] },
  { id: 'mineradora', titulo: 'A proposta da mineradora', quando: (_c, p) => p.ha >= 30,
    texto: (c, p) => `Uma mineradora achou alguma coisa no subsolo de ${p.nome}. Oferece ${fmt(valor(c, p, 60000))} pela terra — o dobro do preço.`,
    saidas: [
      { id: 'vender', texto: 'Vender', consequencia: 'O dinheiro de uma vida. A terra vira buraco.', efeito: (c, p) => { somar(c, valor(c, p, 60000), 'Venda para a mineradora'); p.uso = 'investimento'; p.talhoes = []; p.rebanhos = []; c.v.fatos['rural53_vendeu_mineradora'] = c.v.t; }, fim: 'Você assinou. Na última vez que passou na estrada, a casa da sede já não estava lá.' },
      { id: 'recusar', texto: 'Recusar', consequencia: 'A terra fica. A mineradora volta.', efeito: c => { feliz(c, 1); }, fim: 'Você recusou. O advogado deles deixou um cartão "para quando mudar de ideia".' }
    ] },
  { id: 'peao_velho', titulo: 'O funcionário mais antigo', quando: (_c, p) => (p.equipe29 ?? 0) > 0,
    texto: (_c, p) => `O capataz que trabalha em ${p.nome} há trinta anos vai se aposentar. Ele sabe onde fica cada cano, cada cerca, cada vaca brava.`,
    saidas: [
      { id: 'festa', texto: 'Uma festa e um bezerro de presente', consequencia: 'Ele vai embora feliz — e o conhecimento vai junto.', custo: (c, p) => valor(c, p, 800), efeito: c => { feliz(c, 3); }, fim: 'Churrasco, discurso, choro. Ele levou o bezerro amarrado na caminhonete.' },
      { id: 'ensinar', texto: 'Pedir que ensine o sucessor por seis meses, pagando', consequencia: 'O jeito da fazenda fica.', custo: (c, p) => valor(c, p, 3000), efeito: (_c, p) => { solo(p, 2); }, fim: 'Seis meses de caderninho e caminhada no pasto. O novo aprendeu.' }
    ] },
  { id: 'renegociar', titulo: 'A renegociação da dívida', quando: (_c, p) => !!p.safra19 || (p.historico.slice(-1)[0]?.resultado ?? 0) < 0,
    texto: () => 'O banco chamou para conversar: a parcela do custeio venceu e o ano foi ruim. Há três caminhos na mesa do gerente.',
    saidas: [
      { id: 'prorrogar', texto: 'Prorrogar com juros', consequencia: 'Alívio agora; mais caro depois.', efeito: (c, p) => { if (p.safra19) { p.safra19.vence += 12; p.safra19.prorrogado = true; } estresse(c, -2); }, fim: 'Prorrogado por um ano. O gerente anotou "cliente em observação".' },
      { id: 'vender_maquina', texto: 'Vender uma máquina e quitar', consequencia: 'Dívida zerada; o trabalho fica mais lento.', efeito: (c, p) => { const m = p.maquinas.pop(); if (m) somar(c, valor(c, p, 6000), 'Venda de máquina'); if (p.safra19) delete p.safra19; }, fim: 'A colheitadeira foi para o vizinho. A dívida, embora.' },
      { id: 'arrendar_parte', texto: 'Arrendar uma parte da terra para pagar', consequencia: 'Menos área; aluguel certo por três anos.', efeito: (c, p) => { somar(c, valor(c, p, 4000), 'Arrendamento parcial'); for (const t of p.talhoes) t.ha = Math.round(t.ha * 0.75 * 10) / 10; }, fim: 'Um quarto da terra arrendado ao vizinho. A conta fechou.' }
    ] },
  { id: 'corte', titulo: 'O corte de custos', quando: (_c, p) => (p.historico.slice(-1)[0]?.resultado ?? 0) < 0,
    texto: (_c, p) => `O contador fez as contas de ${p.nome}: do jeito que está, o ano que vem também fecha no vermelho.`,
    saidas: [
      { id: 'equipe', texto: 'Dispensar um funcionário', consequencia: 'A conta melhora; o trabalho fica com você.', efeito: (c, p) => { if (p.equipe29) p.equipe29 = Math.max(0, p.equipe29 - 1); estresse(c, 5); }, fim: 'Você chamou o funcionário mais novo na varanda. A conversa foi a pior do ano.' },
      { id: 'insumo', texto: 'Cortar adubo e defensivo', consequencia: 'Economiza agora; o solo cobra depois.', efeito: (_c, p) => { solo(p, -5); }, fim: 'Menos adubo, menos veneno, menos custo. Menos colheita também.' },
      { id: 'diversificar', texto: 'Diversificar: horta, queijo, turismo rural', consequencia: 'Trabalho novo; renda nova.', custo: (c, p) => valor(c, p, 2000), efeito: c => { c.v.fatos['rural53_diversificou'] = c.v.t; feliz(c, 2); }, fim: 'O queijo da fazenda começou a sair na feira de sábado.' }
    ] },
  { id: 'itr', titulo: 'O imposto da terra', desde: 1965,
    texto: (c, p) => `Chegou a cobrança do imposto territorial de ${p.nome}, com multa: são ${fmt(valor(c, p, 1500))}. O despachante diz que a área produtiva não foi declarada direito.`,
    saidas: [
      { id: 'pagar', texto: 'Pagar e regularizar', consequencia: 'Paz com a Receita.', custo: (c, p) => valor(c, p, 1500), efeito: () => {}, fim: 'Pago e regularizado. O despachante cobrou a parte dele.' },
      { id: 'retificar', texto: 'Contratar um técnico para retificar a declaração', consequencia: 'Pode baixar o imposto pela metade.', custo: (c, p) => valor(c, p, 600), efeito: (c, p) => { tirar(c, valor(c, p, sorte(c, 'itr', 0.6) ? 600 : 1500), 'Imposto territorial'); }, fim: 'O técnico mediu tudo de novo com GPS.' }
    ] },
  { id: 'seca', titulo: 'A seca', quando: (_c, p) => p.agua < 70,
    texto: (_c, p) => `Três meses sem chuva. O açude de ${p.nome} está pela metade e o pasto, amarelo.`,
    saidas: [
      { id: 'poco', texto: 'Furar um poço artesiano', consequencia: 'Caro; água por muitos anos.', custo: (c, p) => valor(c, p, 7000), efeito: (_c, p) => { agua(p, 15); }, fim: 'A água brotou a cento e vinte metros. O sondador comemorou com você.' },
      { id: 'vender_gado', texto: 'Vender parte do gado antes que emagreça', consequencia: 'Dinheiro agora, rebanho menor.', efeito: (c, p) => { if (temGado(c, p)) { rebanho(p, 0.8); somar(c, valor(c, p, 3000), 'Venda de gado na seca'); } }, fim: 'O caminhão levou um quinto do rebanho. O resto aguentou até a chuva.' },
      { id: 'esperar', texto: 'Esperar a chuva', consequencia: 'O pasto e o gado sofrem.', efeito: (_c, p) => { solo(p, -3); rebanho(p, 0.93); }, fim: 'A chuva veio em novembro. Algumas vacas não viram.' }
    ] },
  { id: 'certificacao', titulo: 'O selo de qualidade', desde: 2000, quando: (_c, p) => p.foco !== 'volume',
    texto: (_c, p) => `Um comprador de fora quer o que ${p.nome} produz — se a propriedade tiver certificação de boas práticas.`,
    saidas: [
      { id: 'certificar', texto: 'Fazer a certificação', consequencia: 'Um ano de papelada; preço melhor depois.', custo: (c, p) => valor(c, p, 3500), efeito: (_c, p) => { p.foco = 'qualidade'; solo(p, 2); }, fim: 'O auditor passou três dias. O selo chegou pelo correio.' },
      { id: 'nao', texto: 'Seguir vendendo como sempre', consequencia: 'Sem custo; sem preço novo.', efeito: () => {}, fim: 'Você seguiu como sempre.' }
    ] }
];

const producao = (c: Ctx) => todasAsPropriedades(c.v).find(x => x.p.uso === 'producao')?.p;

function situacaoDoAno(c: Ctx): SitF53 | undefined {
  const p = producao(c);
  if (!p) return undefined;
  const a = anoDe(c.v.t);
  const xs = SITUACOES_F53.filter(s => (!s.desde || a >= s.desde) && (!s.quando || s.quando(c, p)));
  return sortear53(c.v, 'rural53', xs, s => s.id, rngDe(c.v.id, 'rural53', a), a, { marcar: false });
}

const ASSUNTO: Conteudo = {
  id: 'rural53_assunto', tipo: 'decisao', idade: [18, 110], tema: 'trabalho', repetir: 0, peso: 3,
  quando: c => c.v.fatos['rural53_ano'] !== anoDe(c.v.t) && !!producao(c) && !!situacaoDoAno(c),
  titulo: c => situacaoDoAno(c)!.titulo,
  texto: c => situacaoDoAno(c)!.texto(c, producao(c)!),
  opcoes: [0, 1, 2].map(k => ({
    id: `s${k}`,
    texto: (c: Ctx) => { const s = situacaoDoAno(c)?.saidas[k]; const p = producao(c); return s ? (s.custo && p ? `${s.texto} (${fmt(s.custo(c, p))})` : s.texto) : '—'; },
    disponivel: (c: Ctx) => { const s = situacaoDoAno(c)?.saidas[k]; const p = producao(c); if (!s || !p) return false; return !s.custo || c.v.financas.conta >= s.custo(c, p) ? true : 'Não há esse dinheiro na conta.'; },
    consequencia: (c: Ctx) => situacaoDoAno(c)?.saidas[k]?.consequencia,
    resolver: (c: Ctx) => {
      const sit = situacaoDoAno(c)!;
      const s = sit.saidas[k];
      const p = producao(c)!;
      return { texto: s.fim, memoria: null, efeito: () => { const a = anoDe(c.v.t); c.v.fatos['rural53_ano'] = a; marcarVisto53(c.v, 'rural53', sit.id, a); if (s.custo) tirar(c, s.custo(c, p), sit.titulo); s.efeito(c, p); } };
    }
  }))
};

export const ACONTECIMENTOS_53_FAZENDA: Conteudo[] = [ASSUNTO];
export const SITUACOES_FAZENDA53 = SITUACOES_F53.length;
