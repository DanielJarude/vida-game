/**
 * VIDA 53 · Fase 7.2 — A ESCOLA DE SAMBA. Modelo: Grupo + Temporada (o ciclo do carnaval) e Escada (os cargos).
 *
 * Quem mora no Rio ou em São Paulo pode entrar na escola do bairro (`conteudo/acontecimentos53Artes`) e viver o ano dela:
 *
 *   O CICLO       o enredo (o afro, o histórico, a homenagem polêmica, o patrocinado) → a disputa de samba → o barracão
 *                 (o dinheiro que não chega, o atraso, o fogo) → os ensaios técnicos → O DESFILE, com escolhas na
 *                 avenida → A APURAÇÃO, nota por quesito, e o acesso ou o rebaixamento entre os grupos.
 *   OS CARGOS     componente de ala → passista, ritmista (→ mestre de bateria), puxador, mestre-sala ou porta-bandeira,
 *                 compositor (a disputa de samba-enredo), carnavalesco, presidente — cada um com teste ou eleição.
 *   AS PONTES     o patrono (o bicheiro de `v53/bicho`, que põe dinheiro no barracão — e cobra), a rival do bairro.
 *
 * As escolas são inventadas (nenhuma escola real fala pelo jogo). Outras cidades ficam para depois.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../../sistemas/ganchosDoAno39';
import { habilidade } from '../../sistemas/frentes';
import { lancar } from '../../sistemas/extrato';
import { economiaLocal } from '../../dados/lugares';
import { dinheiro as fmt } from '../../texto';
import { anoDe } from '../../tempo';
import { naEstrada70 } from '../../sistemas/estrada70';
import { cidadeDoCarnaval53, entrarNaEscola55, type Carnaval53, type CargoCarnaval53 } from './tiposCarnaval53';

const ano = (v: Vida) => anoDe(v.t);
const fem = (v: Vida) => v.eu.genero === 'feminino';
const g = (v: Vida, m: string, f: string) => (fem(v) ? f : m);
const hab = (v: Vida, d: string) => habilidade(v, d as never);
const anosNaEscola = (v: Vida, c: Carnaval53) => ano(v) - c.desde;
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo / 100;

/** VIDA 55: o nome do grupo é o da época (o Grupo Especial é de 1990; a Série Ouro e a Série Prata, dos anos 2020). Simplificação: os mesmos anos nas duas cidades. */
export const NOME_GRUPO53 = (c: Carnaval53, a = c.ciclo?.ano ?? 2026) => (a < 1990 ? ['o primeiro grupo', 'o segundo grupo', 'o terceiro grupo']
  : c.cidade === 'rio' && a >= 2021 ? ['o Grupo Especial', 'a Série Ouro', 'a Série Prata'] : c.cidade === 'sp' ? ['o Grupo Especial', 'o Acesso I', 'o Acesso II'] : ['o Grupo Especial', 'o primeiro grupo de acesso', 'o segundo grupo de acesso'])[c.grupo];
/** Onde se desfila: o Sambódromo do Rio é de 1984; o do Anhembi, de 1991. Antes, a avenida com arquibancada montada. */
const PASSARELA = (c: Carnaval53) => ((c.ciclo?.ano ?? 2026) >= (c.cidade === 'rio' ? 1984 : 1991) ? 'no Sambódromo' : 'na avenida, entre arquibancadas de madeira');
export const QUESITOS53 = ['Bateria', 'Samba-enredo', 'Harmonia', 'Evolução', 'Enredo', 'Alegorias e adereços', 'Fantasias', 'Comissão de frente', 'Mestre-sala e porta-bandeira'];

export const NOME_CARGO53: Record<CargoCarnaval53, (v: Vida) => string> = {
  componente: () => 'componente de ala', passista: () => 'passista', ritmista: () => 'ritmista da bateria', mestre_bateria: v => g(v, 'mestre de bateria', 'mestra de bateria'),
  puxador: v => g(v, 'puxador de samba', 'puxadora de samba'), mestre_sala: () => 'mestre-sala', porta_bandeira: () => 'porta-bandeira', compositor: v => g(v, 'compositor', 'compositora'),
  carnavalesco: v => g(v, 'carnavalesco', 'carnavalesca'), presidente: v => g(v, 'presidente da escola', 'presidenta da escola')
};

export function carnaval53De(v: Vida): Carnaval53 | undefined {
  const c = v.carnaval53;
  if (!c || c.saiu !== undefined || v.morte) return undefined;
  if (cidadeDoCarnaval53(v.moradia.municipioId) !== c.cidade) return undefined;
  const a = ano(v);
  if (!c.ciclo || c.ciclo.ano !== a) c.ciclo = { ano: a, etapa: 0, forca: 45 + (2 - c.grupo) * 5, quesitos: {}, marcas: [] };
  return c;
}

/* ------------------------------------------------------------------ os cargos */

interface Cargo53 { id: CargoCarnaval53; sobre: string; requisito: (v: Vida, c: Carnaval53) => string | true; chance: (v: Vida, c: Carnaval53) => number }
export const CARGOS53: Cargo53[] = [
  { id: 'passista', sobre: 'Samba no pé, na frente da bateria.', requisito: v => (idade(v) > 45 ? 'Passista é para quem tem o fôlego dos vinte.' : hab(v, 'danca') < 35 ? 'Falta samba no pé (a dança).' : true), chance: v => clamp(0.3 + hab(v, 'danca') / 150, 0.2, 0.85) },
  { id: 'ritmista', sobre: 'Um instrumento na bateria: o surdo, a caixa, o tamborim.', requisito: v => (hab(v, 'musica') < 30 ? 'Falta ritmo (a música).' : true), chance: v => clamp(0.4 + hab(v, 'musica') / 150, 0.3, 0.9) },
  { id: 'mestre_bateria', sobre: 'Comandar trezentos ritmistas com um apito.', requisito: (v, c) => (c.cargo !== 'ritmista' ? 'Só quem já é da bateria.' : anosNaEscola(v, c) < 4 ? 'Quatro carnavais na bateria, antes.' : hab(v, 'musica') < 55 ? 'Falta ouvido (a música).' : true), chance: v => clamp(0.15 + hab(v, 'musica') / 200, 0.1, 0.6) },
  { id: 'puxador', sobre: 'A voz da escola na avenida, por setenta minutos.', requisito: v => (hab(v, 'musica') < 50 ? 'Falta voz (a música).' : true), chance: v => clamp(0.1 + hab(v, 'musica') / 200, 0.1, 0.55) },
  { id: 'mestre_sala', sobre: 'O casal que defende o pavilhão (é quesito na apuração).', requisito: v => (hab(v, 'danca') < 55 ? 'Falta dança.' : idade(v) > 50 ? 'O casal de bandeira pede fôlego.' : true), chance: v => clamp(0.1 + hab(v, 'danca') / 200, 0.1, 0.5) },
  { id: 'porta_bandeira', sobre: 'Carregar o pavilhão da escola (é quesito na apuração).', requisito: v => (hab(v, 'danca') < 55 ? 'Falta dança.' : idade(v) > 50 ? 'O casal de bandeira pede fôlego.' : true), chance: v => clamp(0.1 + hab(v, 'danca') / 200, 0.1, 0.5) },
  { id: 'compositor', sobre: 'Inscrever samba na disputa de samba-enredo.', requisito: v => (Math.max(hab(v, 'musica'), hab(v, 'escrita')) < 40 ? 'Falta mão para compor (a música ou a escrita).' : true), chance: () => 0.9 },
  { id: 'carnavalesco', sobre: 'Desenhar o carnaval inteiro: o enredo, as fantasias, os carros.', requisito: (v, c) => (anosNaEscola(v, c) < 5 ? 'Cinco carnavais na escola, antes.' : Math.max(hab(v, 'desenho'), hab(v, 'escrita')) < 50 ? 'Falta mão de artista (o desenho ou a escrita).' : true), chance: v => clamp(0.1 + Math.max(hab(v, 'desenho'), hab(v, 'escrita')) / 250, 0.08, 0.45) },
  { id: 'presidente', sobre: 'A eleição da escola: a quadra, as contas, o patrono, a liga.', requisito: (v, c) => (anosNaEscola(v, c) < 10 ? 'Dez carnavais na escola, antes.' : idade(v) < 35 ? 'A velha guarda não vota em quem tem menos de 35.' : true), chance: (_v, c) => clamp(0.15 + c.historico.filter(h => h.colocacao <= 3).length * 0.05, 0.1, 0.5) }
];
/** VIDA 55: o casal é um mestre-sala e uma porta-bandeira: cada pessoa vê o seu lugar (quem não é homem nem mulher escolhe). */
export const cargosPossiveis53 = (v: Vida, c: Carnaval53) => CARGOS53.filter(k => k.id !== c.cargo && !(k.id === 'mestre_sala' && v.eu.genero === 'feminino') && !(k.id === 'porta_bandeira' && v.eu.genero === 'masculino'));
/** VIDA 55: o que a escola paga por carnaval (estimativa do jogo, em reais de hoje, no grupo mais alto; os de baixo pagam menos). Ala, bateria e presidência não têm cachê. */
const CACHE55: Partial<Record<CargoCarnaval53, number>> = { puxador: 18000, carnavalesco: 30000, mestre_bateria: 12000, mestre_sala: 9000, porta_bandeira: 9000 };
const FATOR_GRUPO55 = [1, 0.4, 0.12];
export const cacheDoCarnaval55 = (v: Vida, c: Carnaval53) => Math.round((CACHE55[c.cargo] ?? 0) * FATOR_GRUPO55[c.grupo] * custo(v) / 10) * 10;
/** A fantasia de quem sai na ala ou no chão: paga por quem desfila (os outros cargos vestem a escola). */
export const fantasia55 = (v: Vida, c: Carnaval53) => (c.cargo === 'componente' || c.cargo === 'passista' ? Math.round(500 * (1 - c.grupo * 0.25) * custo(v) / 10) * 10 : 0);

/* ------------------------------------------------------------------ o ciclo do ano */

export interface Saida53 { id: string; rotulo: string; sobre: string; forca?: number; quesitos?: Record<string, number>; custo?: number; chance?: number; falhou?: string; texto: string; cabe?: (v: Vida, c: Carnaval53) => boolean; marca?: string; risco?: number }
export interface EtapaCarnaval53 { titulo: string; texto: (v: Vida, c: Carnaval53) => string; saidas: Saida53[] }

const patrono = (v: Vida, c: Carnaval53) => v.bicho53?.patrono?.escola === c.escola;

export const CICLO53: EtapaCarnaval53[] = [
  { titulo: 'O enredo', texto: (_v, c) => `A diretoria da ${c.escola} reuniu a quadra para escolher o enredo do ano.`, saidas: [
    { id: 'afro', rotulo: 'Um enredo afro-brasileiro', sobre: 'A raiz da escola. O júri de Enredo costuma gostar.', forca: 6, quesitos: { Enredo: 0.2 }, marca: 'o enredo afro', texto: 'O enredo afro passou na quadra com a velha guarda de pé.' },
    { id: 'historico', rotulo: 'Um personagem da história do país', sobre: 'Seguro, didático.', forca: 3, quesitos: { Enredo: 0.1 }, marca: 'o enredo histórico', texto: 'Um personagem da história, contado do jeito da escola.' },
    { id: 'homenagem', rotulo: 'A homenagem a alguém vivo e polêmico', sobre: 'A imprensa fala o ano inteiro. O júri pode torcer o nariz.', forca: 4, quesitos: { Enredo: -0.1 }, risco: 6, marca: 'a homenagem polêmica', texto: 'A homenagem dividiu a quadra — e encheu os jornais.' },
    { id: 'patrocinado', rotulo: 'Um enredo patrocinado (uma cidade, uma empresa)', sobre: 'O dinheiro do barracão vem garantido; o samba fica mais difícil.', forca: 8, quesitos: { Enredo: -0.15, 'Alegorias e adereços': 0.2 }, marca: 'o enredo patrocinado', texto: 'O patrocinador mandou o cheque e o briefing.' }
  ] },
  { titulo: 'A disputa de samba', texto: (_v, c) => (c.cargo === 'compositor' ? 'A disputa de samba-enredo começou: são doze parcerias. A sua está na quadra.' : 'Doze sambas disputam o carnaval. A quadra lota toda sexta.'), saidas: [
    { id: 'inscrever', rotulo: 'Defender o seu samba até a final', sobre: 'Se ganhar, o samba é seu na avenida (e os direitos do disco). A torcida da parceria custa.', cabe: (_v, c) => c.cargo === 'compositor', custo: 1500, chance: 0.35, falhou: 'O seu samba caiu na semifinal. Você chorou no fundo da quadra — e já pensou no do ano que vem.', forca: 6, quesitos: { 'Samba-enredo': 0.3 }, marca: 'o seu samba', texto: 'O seu samba ganhou a disputa. Na quadra, mil pessoas cantaram o que você escreveu.' },
    { id: 'torcer', rotulo: 'Torcer pelo samba mais bonito', sobre: 'A quadra decide junto.', forca: 3, quesitos: { 'Samba-enredo': 0.1 }, texto: 'Ganhou o samba que a quadra cantava de olho fechado.' },
    { id: 'diretoria', rotulo: 'Deixar a diretoria escolher o samba mais "seguro"', sobre: 'Sem briga. Sem arrepio.', forca: 1, texto: 'A diretoria escolheu. Ninguém reclamou alto.' }
  ] },
  { titulo: 'O barracão', texto: (v, c) => `Faltam três meses e o barracão está atrasado.${patrono(v, c) ? ' O dinheiro do patrono chegou — é o seu.' : ' O dinheiro da liga não chegou.'}`, saidas: [
    { id: 'virar', rotulo: 'Virar noites no barracão com a comunidade', sobre: 'Os carros saem. A escola cansa.', forca: 5, quesitos: { 'Alegorias e adereços': 0.2, Fantasias: 0.1 }, texto: 'Três meses de madrugada no barracão. O último carro saiu pintado ainda molhado.' },
    { id: 'patrono_npc', rotulo: 'Aceitar o dinheiro do bicheiro do bairro', sobre: 'O barracão fica pronto. A escola passa a dever um favor.', cabe: (v, c) => !patrono(v, c) && c.cargo === 'presidente', forca: 8, quesitos: { 'Alegorias e adereços': 0.3 }, risco: 5, marca: 'o dinheiro do patrono', texto: 'O envelope chegou numa caixa de sapato. O barracão nunca esteve tão bonito.' },
    { id: 'cortar', rotulo: 'Cortar um carro e caprichar nos outros', sobre: 'Menos volume; mais acabamento.', forca: 2, quesitos: { 'Alegorias e adereços': -0.1, Fantasias: 0.15 }, texto: 'Um carro a menos. Os outros, impecáveis.' },
    { id: 'doar', rotulo: 'Pôr dinheiro do próprio bolso', sobre: 'Você paga; a escola agradece.', custo: 4000, forca: 5, quesitos: { Fantasias: 0.2 }, texto: 'O seu dinheiro virou plumas e paetês.' }
  ] },
  { titulo: 'Os ensaios', texto: (_v, c) => ((c.ciclo?.ano ?? 2026) >= 2000 ? 'Os ensaios técnicos na avenida: a escola inteira cronometrada, a evolução testada.' : 'Os ensaios de rua: a escola inteira no bairro, a evolução testada no asfalto.'), saidas: [
    { id: 'todos', rotulo: 'Ir a todos os ensaios, de domingo a domingo', sobre: 'A escola chega afiada; o corpo chega no limite.', forca: 5, quesitos: { Harmonia: 0.15, Evolução: 0.15 }, texto: 'Você não faltou a nenhum. A ala aprendeu a andar junto.' },
    { id: 'alguns', rotulo: 'Ir aos principais', sobre: 'O equilíbrio.', forca: 2, quesitos: { Evolução: 0.05 }, texto: 'Os ensaios principais, sem faltar.' }
  ] },
  { titulo: 'O desfile', texto: (v, c) => `A noite do desfile d${NOME_GRUPO53(c)}. Você entra como ${NOME_CARGO53[c.cargo](v)}. ${PASSARELA(c).charAt(0).toUpperCase()}${PASSARELA(c).slice(1)}. A escola está na concentração.${fantasia55(v, c) ? ` A sua fantasia custa ${fmt(fantasia55(v, c))}.` : ''}`, saidas: [
    { id: 'ousar', rotulo: 'Ousar na avenida', sobre: 'A paradinha da bateria, o giro do casal, a ala que dança fora do script: o público delira, o júri pode punir.', forca: 8, risco: 12, quesitos: { Bateria: 0.15, 'Mestre-sala e porta-bandeira': 0.15, 'Comissão de frente': 0.1 }, texto: 'Você ousou. A arquibancada levantou.' },
    { id: 'correto', rotulo: 'Desfilar no tempo e no script', sobre: 'Sem estouro de tempo, sem buraco.', forca: 4, quesitos: { Harmonia: 0.1, Evolução: 0.1 }, texto: 'Sessenta e oito minutos: no tempo, sem buraco.' },
    { id: 'emocao', rotulo: 'Cantar o samba com a alma', sobre: 'Harmonia é a escola cantando.', forca: 5, quesitos: { Harmonia: 0.2, 'Samba-enredo': 0.1 }, texto: 'A escola inteira cantou. Você não lembra de ter respirado.' }
  ] }
];

export const saidasDaEtapa53 = (v: Vida, c: Carnaval53) => (CICLO53[c.ciclo?.etapa ?? 99]?.saidas ?? []).filter(s => !s.cabe || s.cabe(v, c));
export const custoDaSaida53 = (v: Vida, s: Saida53) => (s.custo ? Math.round(s.custo * custo(v) / 10) * 10 : 0);

/* ------------------------------------------------------------------ as operações */

export type OpCarnaval53 =
  | { o: 'carnaval53'; acao: 'etapa'; saida: string }
  | { o: 'carnaval53'; acao: 'cargo'; cargo: CargoCarnaval53 }
  | { o: 'carnaval53'; acao: 'sair' }
  /** VIDA 55: ir à quadra e pedir lugar na ala (sem esperar o convite). */
  | { o: 'carnaval53'; acao: 'entrar' };

export function dispCarnaval53(v: Vida, op: OpCarnaval53): Veredito {
  const c = carnaval53De(v);
  if (op.acao === 'entrar') {
    if (c) return bloqueio('incompativel', 'Você já é de uma escola.');
    if (!cidadeDoCarnaval53(v.moradia.municipioId)) return bloqueio('requisito', 'Só no Rio de Janeiro e em São Paulo.');
    if (ano(v) < 1935) return bloqueio('requisito', 'O desfile oficial começa em 1935.');
    return idade(v) < 12 || idade(v) > 75 ? bloqueio('requisito', 'A ala recebe dos 12 aos 75 anos.') : v.justica?.prisao ? bloqueio('incompativel', 'Preso, não dá para ir à quadra.') : PERMITIDO;
  }
  if (!c) return bloqueio('requisito', 'Só quem é de uma escola de samba (no Rio ou em São Paulo).');
  if (op.acao === 'sair') return PERMITIDO;
  if (op.acao === 'cargo') {
    const k = CARGOS53.find(x => x.id === op.cargo);
    if (!k || k.id === c.cargo) return bloqueio('requisito', 'Esse cargo não cabe.');
    if (c.tentativas[k.id] === ano(v)) return bloqueio('incompativel', 'Uma tentativa por ano.');
    const req = k.requisito(v, c);
    return req === true ? { ...PERMITIDO, chance: k.chance(v, c) } : bloqueio('requisito', req);
  }
  const s = saidasDaEtapa53(v, c).find(x => x.id === op.saida);
  if (!s) return bloqueio('requisito', 'Isso não cabe agora.');
  const p = custoDaSaida53(v, s);
  return p > v.financas.conta ? bloqueio('requisito', 'Não há esse dinheiro na conta.') : PERMITIDO;
}

export function fazerCarnaval53(v: Vida, op: OpCarnaval53): string {
  if (op.acao === 'entrar') {
    entrarNaEscola55(v);
    escrever(v, { texto: `Foi à quadra da ${v.carnaval53!.escola} e entrou para a ala.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' });
    return 'A moça da porta anotou o seu nome num caderno. Na segunda sexta, você já tinha apelido.';
  }
  const c = carnaval53De(v)!;
  const a = c.ciclo?.ano ?? ano(v);
  const r = rngDe(v.id, 'carnaval53', v.t, op.acao, 'saida' in op ? op.saida : 'cargo' in op ? op.cargo : '');
  if (op.acao === 'sair') { c.saiu = a; c.livro.push({ ano: a, texto: `Saiu da ${c.escola}.` }); return `Você se despediu da ${c.escola}. A quadra fica, e a saudade também.`; }
  if (op.acao === 'cargo') {
    const k = CARGOS53.find(x => x.id === op.cargo)!;
    c.tentativas[k.id] = a;
    if (!r.chance(k.chance(v, c))) return k.id === 'presidente' ? 'A eleição da escola foi apertada. A chapa da situação ganhou por quarenta votos.' : `O teste para ${NOME_CARGO53[k.id](v)} ficou com outra pessoa. No ano que vem, de novo.`;
    (c.cargos ??= []).push({ cargo: c.cargo, ate: a });
    c.cargo = k.id;
    c.livro.push({ ano: a, texto: `Virou ${NOME_CARGO53[k.id](v)}.` });
    escrever(v, { texto: `Na ${c.escola}, você virou ${NOME_CARGO53[k.id](v)}.`, relevancia: k.id === 'presidente' || k.id === 'carnavalesco' || k.id === 'mestre_bateria' ? 'marco' : 'biografia', tema: 'lazer', tom: 'bom' });
    return k.id === 'presidente' ? 'Você ganhou a eleição. A chave da quadra agora é sua — e as contas também.' : `${NOME_CARGO53[k.id](v).replace(/^./, x => x.toUpperCase())}: ${k.sobre.charAt(0).toLowerCase()}${k.sobre.slice(1)}`;
  }
  const ci = c.ciclo!;
  const s = saidasDaEtapa53(v, c).find(x => x.id === op.saida)!;
  const p = custoDaSaida53(v, s);
  if (p) { v.financas.conta -= p; lancar(v, `${c.escola}: ${s.rotulo.toLowerCase()}`, 'escolha', -p); }
  let texto = s.texto;
  if (s.chance !== undefined && !r.chance(s.chance)) texto = s.falhou ?? 'Não deu.';
  else {
    ci.forca = Math.round(clamp(ci.forca + (s.forca ?? 0)));
    for (const [q, d] of Object.entries(s.quesitos ?? {})) ci.quesitos[q] = Math.round(((ci.quesitos[q] ?? 0) + d) * 100) / 100;
    if (s.marca) ci.marcas.push(s.marca);
    if (s.risco && r.chance(s.risco / 100)) {
      ci.quesitos.Harmonia = (ci.quesitos.Harmonia ?? 0) - 0.3;
      texto += ci.etapa === 4 ? ' Mas um carro quebrou na dispersão e abriu um buraco na evolução.' : ' Mas o preço apareceu: a imprensa e o júri vão lembrar.';
    }
  }
  if (ci.etapa === 0) ci.enredo = { id: s.id, titulo: s.marca ?? s.rotulo };
  ci.etapa++;
  if (ci.etapa === CICLO53.length) {
    // VIDA 55: o dinheiro do carnaval — a fantasia de quem sai na ala, o cachê de quem tem cargo, os direitos de quem ganhou o samba.
    const f = fantasia55(v, c);
    if (f && v.financas.conta >= f) { v.financas.conta -= f; lancar(v, `${c.escola}: a fantasia`, 'escolha', -f); texto += ` A fantasia custou ${fmt(f)}.`; }
    else if (f) texto += ' Sem dinheiro para a fantasia, você saiu com uma emprestada da comunidade.';
    const cache = cacheDoCarnaval55(v, c) + (ci.marcas.includes('o seu samba') ? Math.round(6000 * FATOR_GRUPO55[c.grupo] * custo(v) / 10) * 10 : 0);
    if (cache) { v.financas.conta += cache; lancar(v, `${c.escola}: o cachê`, 'escolha', cache); texto += ` A escola pagou ${fmt(cache)}.`; }
    texto += ' ' + apurar(v, c, r);
  }
  v.mente.felicidade = Math.round(clamp(v.mente.felicidade + 1));
  return texto;
}

/** VIDA 55: a força média das rivais em cada grupo (medida: quem deixa o ano passar fica no meio ou cai; quem se dedica disputa o título). */
const MEDIA_RIVAIS55 = [86.6, 85.6, 84.5];

/** A apuração: nove quesitos, de 9 a 10, quatro jurados cada (aqui, a média); a colocação; o acesso e a queda. */
function apurar(v: Vida, c: Carnaval53, r: Rng): string {
  const ci = c.ciclo!;
  const a = ci.ano;
  const notas = QUESITOS53.map(q => Math.round(clamp(9.3 + (ci.forca - 55) / 120 + (ci.quesitos[q] ?? 0) + r.normal() * 0.12, 9, 10) * 10) / 10);
  const total = Math.round(notas.reduce((s, n) => s + n, 0) * 10) / 10;
  const escolas = c.grupo === 0 ? 12 : 14;
  // As rivais: a força do grupo e a sorte do ano.
  const melhores = Array.from({ length: escolas - 1 }, () => MEDIA_RIVAIS55[c.grupo] + r.normal() * 0.9).filter(x => x > total).length;
  const colocacao = melhores + 1;
  const subiu = c.grupo > 0 && colocacao === 1;
  const caiu = c.grupo < 2 && colocacao === escolas;
  const de = NOME_GRUPO53(c, a);
  if (subiu) c.grupo--;
  if (caiu) c.grupo++;
  const melhor = QUESITOS53[notas.indexOf(Math.max(...notas))];
  const pior = QUESITOS53[notas.indexOf(Math.min(...notas))];
  const texto = colocacao === 1 ? (subiu ? `Campeã d${de}: a ${c.escola} sobe para ${NOME_GRUPO53(c)}! ${total} pontos.` : `CAMPEÃ! A ${c.escola} ganhou o carnaval com ${total} pontos. A quadra virou a madrugada.`)
    : caiu ? `Última colocada: a ${c.escola} cai para ${NOME_GRUPO53(c)}. ${total} pontos; a nota de ${pior} pesou.`
    : `A ${c.escola} ficou em ${colocacao}º lugar, com ${total} pontos. O melhor quesito: ${melhor}; o pior: ${pior}.`;
  c.historico.push({ notas, ano: a, grupo: subiu ? c.grupo + 1 : caiu ? c.grupo - 1 : c.grupo, colocacao, nota: total, texto, ...(subiu ? { subiu } : {}), ...(caiu ? { caiu } : {}) });
  c.livro.push({ ano: a, texto });
  v.mente.felicidade = Math.round(clamp(v.mente.felicidade + (colocacao === 1 ? 10 : caiu ? -8 : colocacao <= 3 ? 4 : 0)));
  escrever(v, { texto, relevancia: colocacao === 1 || caiu ? 'marco' : 'biografia', tema: 'lazer', tom: colocacao <= 3 ? 'bom' : caiu ? 'ruim' : undefined });
  return texto;
}

registrarExtra38(['carnaval53'], dispCarnaval53 as never, fazerCarnaval53 as never);

/** O ano que fechou sem o ciclo completo: o resto se resolve pelo padrão (a última saída de cada etapa). */
registrarGanchoAntesDoAno43((v: Vida) => {
  // VIDA 55: o ano já virou quando isto roda — só o ciclo do ano que FECHOU se completa. Antes, criava-se o do ano novo e ele
  // saía jogado sozinho: os botões do carnaval só existiam no primeiro ano.
  const c = v.carnaval53;
  if (!c?.ciclo || c.saiu !== undefined || c.ciclo.ano >= ano(v) || c.ciclo.etapa >= CICLO53.length || cidadeDoCarnaval53(v.moradia.municipioId) !== c.cidade) return;
  if (naEstrada70(v)) { delete c.ciclo; return; } // VIDA 71: de longe, a escola desfilou sem você: nada seu entra no livro
  const hoje = v.t;
  v.t = hoje - 12;
  for (let i = 0; i < CICLO53.length && c.ciclo.etapa < CICLO53.length; i++) {
    const ss = saidasDaEtapa53(v, c).filter(s => !s.custo && s.chance === undefined);
    const s = ss[ss.length - 1];
    if (!s) break;
    fazerCarnaval53(v, { o: 'carnaval53', acao: 'etapa', saida: s.id });
  }
  v.t = hoje;
});
