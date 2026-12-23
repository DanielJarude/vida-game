/**
 * VIDA 41 · O PODER ALÉM DO VOTO. Antes, ministros e o STF existiam só nas crises de quem governava. Agora:
 *
 *   O GOVERNO    o convite (ou o pedido) para uma pasta — no ministério (CF, art. 87: brasileiro maior de 21 anos) ou numa
 *                secretaria estadual ou municipal; o deputado e o senador se licenciam e o mandato fica (CF, art. 56); a
 *                verba, as entregas, a confiança de quem nomeou, as crises da pasta, a reforma ministerial
 *   A MESA       a presidência da casa (a Câmara Municipal, a Assembleia, a Câmara, o Senado): a eleição a cada dois anos,
 *                com os votos contados contra a maioria absoluta, a campanha entre as bancadas, e a regra da recondução
 *                (CF, art. 57, §4º: não na eleição seguinte dentro da mesma legislatura); a pauta, a CPI
 *   O STF        só no Brasil: formado em Direito, idade de indicação (35 a 65 anos; a 70 desde a EC 122/2022), o nome
 *                cotado, o convite, a sabatina, a votação no Senado (maioria absoluta, 41), os casos, a presidência por
 *                antiguidade e a aposentadoria compulsória (70 anos; 75 desde a EC 88/2015)
 *
 * Fontes: docs/VIDA41-PESQUISA.md. Sorteios derivados (`rngDe`).
 */
import { emAnos } from '../../texto';
import { flex, ge } from '../../texto';
import type { CargoEletivo, Genero, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { lancar } from '../../sistemas/extrato';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { naPolitica, nomeCargo, renunciar } from '../../sistemas/politica';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { marca41, nomeNpc41, nivelInterno41, pol41De } from './partido41';
import type { Governo41, Mesa41 } from './tipos41';
import { sortear53 } from '../../v53/vistos53';

const ano = (v: Vida) => anoDe(v.t);
/** VIDA 53 · Fase 4: os casos próprios de cada pasta (`v53/politica/pastas53`) entram pela crise do ano. */
export const GANCHOS_PODER53: {
  caso?: (v: Vida, g: Governo41, r: import('../../rng').Rng, a: number) => Governo41['crise'] | undefined;
  resolver?: (v: Vida, g: Governo41, id: string, opcao: string) => string;
} = {};
const receber = (v: Vida, rotulo: string, x: number) => { v.financas.conta += x; lancar(v, rotulo, 'renda', x); };

/* ------------------------------------------------------------------ o governo */

export const PASTAS41 = ['Saúde', 'Educação', 'Fazenda', 'Justiça', 'Trabalho', 'Agricultura', 'Cidades', 'Esporte', 'Cultura', 'Meio Ambiente', 'Transportes', 'Desenvolvimento Social', 'Ciência e Tecnologia', 'Relações Exteriores'] as const;
const NIVEL41: Record<Governo41['nivel'], { nome: (p: string, g?: Genero) => string; salario: number; rep: number }> = {
  ministerio: { nome: (p, g = 'masculino') => `${flex(g, 'ministro', 'ministra', 'ministre')} da pasta de ${p}`, salario: 40000, rep: 55 },
  secretaria_estadual: { nome: (p, g = 'masculino') => `${flex(g, 'secretário', 'secretária', 'secretárie')} estadual de ${p}`, salario: 25000, rep: 40 },
  secretaria_municipal: { nome: (p, g = 'masculino') => `${flex(g, 'secretário', 'secretária', 'secretárie')} municipal de ${p}`, salario: 15000, rep: 28 }
};
export const nomeDoGoverno41 = (g: { nivel: Governo41['nivel']; pasta: string }, genero?: Genero) => NIVEL41[g.nivel].nome(g.pasta, genero);
const LEGISLATIVOS: CargoEletivo[] = ['vereador', 'deputado_estadual', 'deputado_federal', 'senador'];
const EXECUTIVOS: CargoEletivo[] = ['prefeito', 'governador', 'presidente'];

/** Até onde a pessoa chega no governo (o nível mais alto que o nome dela alcança). */
export function nivelAlcancavel41(v: Vida): Governo41['nivel'] | undefined {
  const p = v.caminhos.politica;
  if (!p || idade(v) <= 21) return undefined;
  const pesoExtra = nivelInterno41(v) * 3 + (p.mandato && ['deputado_federal', 'senador'].includes(p.mandato.cargo) ? 10 : 0) + (v.pol41?.exGoverno?.length ?? 0) * 5;
  const nota = p.reputacao + pesoExtra;
  return nota >= NIVEL41.ministerio.rep ? 'ministerio' : nota >= NIVEL41.secretaria_estadual.rep ? 'secretaria_estadual' : nota >= NIVEL41.secretaria_municipal.rep ? 'secretaria_municipal' : undefined;
}

const CRISES41 = [
  { id: 'greve', titulo: 'Greve na pasta', texto: 'Os servidores da área cruzaram os braços: pedem reajuste e plano de carreira.', opcoes: [{ id: 'negociar', nome: 'Negociar (custa verba)' }, { id: 'endurecer', nome: 'Cortar o ponto' }] },
  { id: 'escandalo', titulo: 'Contrato suspeito', texto: 'Um jornal mostra um contrato da pasta com preço acima do mercado, assinado antes de você chegar.', opcoes: [{ id: 'auditar', nome: 'Mandar auditar e afastar os responsáveis' }, { id: 'defender', nome: 'Defender o contrato' }] },
  { id: 'corte', titulo: 'Corte de orçamento', texto: 'A área econômica quer cortar a verba da pasta pela metade.', opcoes: [{ id: 'brigar', nome: 'Brigar publicamente pela verba' }, { id: 'aceitar', nome: 'Aceitar e reprogramar' }] },
  { id: 'tragedia', titulo: 'Tragédia no noticiário', texto: 'Uma tragédia na área da pasta virou manchete: todos perguntam o que o governo vai fazer.', opcoes: [{ id: 'ir', nome: 'Ir ao local e anunciar medidas' }, { id: 'nota', nome: 'Soltar uma nota técnica' }] },
  { id: 'base', titulo: 'O partido quer cargos', texto: 'Os deputados do partido querem indicar os diretores da pasta, em troca de votos para o governo.', opcoes: [{ id: 'ceder', nome: 'Ceder os cargos' }, { id: 'tecnico', nome: 'Manter os técnicos' }] }
] as const;

/* ------------------------------------------------------------------ a Mesa */

export const CASA41: Record<Mesa41['casa'], { nome: string; total: (a: number) => number; de: CargoEletivo }> = {
  camara: { nome: 'a Câmara dos Deputados', total: a => (a >= 1995 ? 513 : 487), de: 'deputado_federal' },
  senado: { nome: 'o Senado', total: a => (a >= 1991 ? 81 : 69), de: 'senador' },
  assembleia: { nome: 'a Assembleia Legislativa', total: () => 70, de: 'deputado_estadual' },
  camara_municipal: { nome: 'a Câmara Municipal', total: () => 21, de: 'vereador' }
};
export const casaDoMandato41 = (c?: CargoEletivo): Mesa41['casa'] | undefined => (c === 'deputado_federal' ? 'camara' : c === 'senador' ? 'senado' : c === 'deputado_estadual' ? 'assembleia' : c === 'vereador' ? 'camara_municipal' : undefined);
/** A eleição da Mesa: no 1º e no 3º ano da legislatura (anos ímpares, no calendário brasileiro). */
export const anoDeEleicaoDaMesa41 = (a: number) => a % 2 === 1;

export function reconducaoVedada41(v: Vida, casa: Mesa41['casa'], a: number): boolean {
  const ex = (v.pol41?.exMesa ?? []).filter(m => m.casa === casa).sort((x, y) => y.inicio - x.inicio)[0];
  if (!ex || ex.fim !== a - 1) return false;
  // Federal/estadual: legislatura começa em a%4===3; municipal: a%4===1.
  const inicioLeg = casa === 'camara_municipal' ? 1 : 3;
  return ex.inicio % 4 === inicioLeg; // o mandato anterior foi o 1º biênio: esta eleição é dentro da mesma legislatura.
}

/* ------------------------------------------------------------------ o STF */

export const formadoEmDireito41 = (v: Vida) => v.educacao.concluidos.some(x => x.nivel === 'superior' && x.area === 'direito');
export const idadeMaxIndicacao41 = (a: number) => (a >= 2023 ? 69 : 64);
export const aposentadoriaCompulsoria41 = (a: number) => (a >= 2015 ? 75 : 70);
/** O quanto o nome está cotado para o STF (0..100). */
export function cotacaoStf41(v: Vida): number {
  const p = v.caminhos.politica;
  const x = v.pol41;
  const oc = v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId) : undefined;
  const juridico = oc?.trilha === 'direito' ? 10 + (oc.nivel ?? 0) * 6 : 0;
  const justica = (x?.governo?.pasta === 'Justiça' ? 25 : 0) + ((x?.exGoverno ?? []).some(g => g.pasta === 'Justiça') ? 15 : 0);
  return Math.round(clamp((p?.reputacao ?? 0) * 0.35 + juridico + justica + (x?.lado === 'base' ? 8 : 0) + (x?.mesa ? 8 : 0)));
}
export function podeSerIndicadoStf41(v: Vida): Veredito {
  if (paisDaVida(v) !== 'BR') return bloqueio('impossivel', 'O caminho até a corte suprema, por ora, só no Brasil.');
  if (!formadoEmDireito41(v)) return bloqueio('requisito', 'Notável saber jurídico: o caminho começa no curso de Direito.');
  const i = idade(v);
  const max = idadeMaxIndicacao41(ano(v));
  if (i < 35 || i > max) return bloqueio('requisito', `A indicação é de quem tem de 35 a ${max + 1} anos incompletos (CF, art. 101${ano(v) >= 2023 ? ', com a EC 122/2022' : ''}).`);
  return PERMITIDO;
}
/** `desde`: o assunto só chega à corte quando existe (a plataforma, o SUS, o aplicativo). VIDA 66. */
const CASOS41: readonly { id: string; titulo: string; texto: string; desde?: number }[] = [
  { id: 'imprensa', titulo: 'A censura e o jornal', texto: 'Um juiz proibiu um jornal de publicar uma reportagem. A proibição pode ficar?' },
  { id: 'liberdade', desde: 2010, titulo: 'Liberdade de expressão e redes', texto: 'Até onde vai a responsabilidade das plataformas pelo que os usuários publicam?' },
  { id: 'tributo', titulo: 'Um tributo contestado', texto: 'Uma cobrança federal bilionária: constitucional ou não?' },
  { id: 'prisao', titulo: 'A prisão depois da segunda instância', texto: 'Pode-se prender antes do fim de todos os recursos?' },
  { id: 'saude', desde: 1990, titulo: 'O remédio que o SUS não dá', texto: 'O Estado é obrigado a fornecer um remédio de alto custo fora da lista?' },
  { id: 'eleitoral', titulo: 'Uma regra eleitoral nova', texto: 'Uma lei mudou a regra das eleições a menos de um ano do pleito.' },
  { id: 'federativo', titulo: 'Estado contra a União', texto: 'Um estado cobra da União uma compensação por perda de arrecadação.' },
  { id: 'ambiente', desde: 1988, titulo: 'Desmatamento e a omissão', texto: 'O governo foi omisso na proteção da floresta?' },
  { id: 'trabalho', desde: 2016, titulo: 'O trabalho por aplicativo', texto: 'O motorista de aplicativo é empregado?' }
];

/* ------------------------------------------------------------------ as ações */

export type OpPoder41 =
  | { o: 'poder41'; acao: 'pedir_cargo' | 'aceitar_governo' | 'recusar_governo' | 'programa' | 'verba' | 'deixar_governo' }
  | { o: 'poder41'; acao: 'crise'; opcao: string }
  | { o: 'poder41'; acao: 'mesa_candidatar' | 'mesa_bancadas' | 'mesa_governo' | 'mesa_cargos' | 'mesa_pauta' | 'mesa_votacao' | 'pautar_governo' | 'engavetar' }
  | { o: 'poder41'; acao: 'stf_aceitar' | 'stf_recusar' | 'stf_votacao' | 'stf_aposentar' }
  | { o: 'poder41'; acao: 'stf_responder'; resposta: 'tecnica' | 'politica' | 'evasiva' }
  | { o: 'poder41'; acao: 'stf_votar'; voto: 'relator' | 'divergir' | 'vista' };

export function disponibilidadePoder41(v: Vida, op: OpPoder41): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const x = pol41De(v);
  const a = ano(v);
  const p = v.caminhos.politica;
  const feito = (k: string) => (v.fatos[`poder41:${k}`] === a ? bloqueio('incompativel', 'Já foi feito este ano.') : undefined);
  const noStf = x.stf && x.stf.aposentado === undefined;
  switch (op.acao) {
    case 'pedir_cargo':
      if (noStf) return bloqueio('incompativel', 'Ministro do STF não ocupa cargo de governo.');
      if (!naPolitica(v)) return bloqueio('requisito', 'Primeiro, a vida política.');
      if (x.governo) return bloqueio('incompativel', `Você já é ${nomeDoGoverno41(x.governo, ge(v))}.`);
      if (p?.mandato && EXECUTIVOS.includes(p.mandato.cargo)) return bloqueio('incompativel', 'Quem governa nomeia; não é nomeado.');
      if (!nivelAlcancavel41(v)) return bloqueio('requisito', idade(v) <= 21 ? 'Ministro e secretário, só depois dos 21 anos (CF, art. 87).' : 'O nome ainda não pesa o bastante para pedir uma pasta.');
      if (x.lado === 'oposicao') return bloqueio('incompativel', 'Na oposição, o governo não dá pasta.');
      return feito('pedir') ?? PERMITIDO;
    case 'aceitar_governo': case 'recusar_governo':
      if (!x.convite || x.convite.ano !== a) return bloqueio('incompativel', 'Não há convite.');
      if (op.acao === 'aceitar_governo' && p?.mandato && EXECUTIVOS.includes(p.mandato.cargo)) return bloqueio('incompativel', `Para aceitar, teria de renunciar ao mandato de ${nomeCargo(v, p.mandato.cargo)}.`);
      return PERMITIDO;
    case 'programa': case 'verba': case 'deixar_governo':
      if (!x.governo) return bloqueio('requisito', 'Você não está no governo.');
      return op.acao === 'deixar_governo' ? PERMITIDO : feito(op.acao) ?? PERMITIDO;
    case 'crise':
      return x.governo?.crise?.ano === a && x.governo.crise.opcoes.some(o => o.id === op.opcao) ? PERMITIDO : bloqueio('incompativel', 'Não há crise na pasta agora.');
    case 'mesa_candidatar': {
      const casa = casaDoMandato41(p?.mandato?.cargo);
      if (!casa) return bloqueio('requisito', 'A presidência da casa é disputada pelos parlamentares (vereador, deputado, senador).');
      if (x.governo?.licencaDoMandato) return bloqueio('incompativel', 'Licenciado para o governo, você não vota nem é votado na casa.');
      if (!anoDeEleicaoDaMesa41(a)) return bloqueio('incompativel', `A Mesa se elege a cada dois anos: a próxima, em ${a + 1}.`);
      if (x.mesa && x.mesa.fim >= a) return bloqueio('incompativel', 'Você já preside a casa.');
      if (x.campanhaMesa?.ano === a) return bloqueio('incompativel', 'A candidatura já está lançada.');
      if (reconducaoVedada41(v, casa, a)) return bloqueio('impossivel', 'Recondução vedada: não se reelege para a Mesa na eleição seguinte dentro da mesma legislatura (CF, art. 57, §4º).');
      return PERMITIDO;
    }
    case 'mesa_bancadas': case 'mesa_governo': case 'mesa_cargos': case 'mesa_pauta': {
      const cm = x.campanhaMesa;
      if (!cm || cm.ano !== a) return bloqueio('requisito', 'Primeiro, lance a candidatura.');
      if (cm.feitos.includes(op.acao)) return bloqueio('incompativel', 'Já foi feito nesta campanha.');
      if (op.acao === 'mesa_governo' && x.lado === 'oposicao') return bloqueio('incompativel', 'Da oposição, o governo não apoia.');
      return PERMITIDO;
    }
    case 'mesa_votacao':
      return x.campanhaMesa?.ano === a ? PERMITIDO : bloqueio('requisito', 'Não há candidatura neste ano.');
    case 'pautar_governo': case 'engavetar':
      if (!x.mesa || x.mesa.fim < a) return bloqueio('requisito', 'É poder de quem preside a casa.');
      return feito(op.acao) ?? PERMITIDO;
    case 'stf_aceitar': case 'stf_recusar':
      return x.indicacao?.etapa === 'convite' && x.indicacao.ano === a ? PERMITIDO : bloqueio('incompativel', 'Não há indicação.');
    case 'stf_responder':
      return x.indicacao?.etapa === 'sabatina' && x.indicacao.respostas.length < 3 ? PERMITIDO : bloqueio('incompativel', 'Não há sabatina em curso.');
    case 'stf_votacao':
      return x.indicacao?.etapa === 'sabatina' && x.indicacao.respostas.length >= 3 ? PERMITIDO : bloqueio('requisito', 'A sabatina não terminou.');
    case 'stf_votar':
      return noStf && x.stf!.caso?.ano === a ? PERMITIDO : bloqueio('incompativel', 'Não há caso em pauta.');
    case 'stf_aposentar':
      return noStf ? PERMITIDO : bloqueio('incompativel', 'Você não está no STF.');
  }
}

function sortearConvite(v: Vida, quem?: string) {
  const x = pol41De(v);
  const nivel = nivelAlcancavel41(v)!;
  const r = rngDe(v.id, 'poder41_convite', ano(v));
  const bandeira = v.caminhos.politica?.prioridade;
  const porBandeira: Record<string, string> = { saude: 'Saúde', educacao: 'Educação', mobilidade: 'Transportes', emprego: 'Trabalho', seguranca: 'Justiça', ambiente: 'Meio Ambiente', contas: 'Fazenda', cultura: 'Cultura' };
  const pasta = bandeira && r.chance(0.6) ? porBandeira[bandeira] : r.pick(PASTAS41.filter(p => nivel === 'ministerio' || p !== 'Relações Exteriores'));
  x.convite = { ano: ano(v), nivel, pasta, quem: quem ?? (nivel === 'ministerio' ? 'o presidente da República' : nivel === 'secretaria_estadual' ? 'o governador' : 'o prefeito') };
}

function deixarGoverno(v: Vida, motivo: string) {
  const x = pol41De(v);
  const g = x.governo!;
  (x.exGoverno ??= []).push({ nivel: g.nivel, pasta: g.pasta, ate: ano(v) });
  delete x.governo;
  const t = `Deixou o cargo de ${nomeDoGoverno41(g, ge(v))} ${motivo}.${g.licencaDoMandato ? ' Voltou ao mandato.' : ''}`;
  escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho' });
  marca41(v, t, 'neutro');
  return t;
}

export function fazerPoder41(v: Vida, op: OpPoder41): string {
  const x = pol41De(v);
  const a = ano(v);
  const p = v.caminhos.politica;
  const r = rngDe(v.id, 'poder41', op.acao, a, v.t);
  switch (op.acao) {
    case 'pedir_cargo': {
      v.fatos['poder41:pedir'] = a;
      const deu = r.chance(clamp(0.25 + (p?.reputacao ?? 0) / 200 + (x.lado === 'base' ? 0.2 : 0) + nivelInterno41(v) * 0.04, 0.1, 0.85));
      if (!deu) return 'Você pediu, o governo ouviu, a resposta foi "vamos ver". Por ora, nada.';
      sortearConvite(v);
      return `O convite veio: ${nomeDoGoverno41(x.convite!, ge(v))}.`;
    }
    case 'aceitar_governo': {
      const c = x.convite!;
      const leg = !!p?.mandato && LEGISLATIVOS.includes(p.mandato.cargo);
      x.governo = { nivel: c.nivel, pasta: c.pasta, desde: v.t, entregas: 0, verba: 50, confianca: 60, licencaDoMandato: leg || undefined };
      delete x.convite;
      const t = `Você tomou posse como ${nomeDoGoverno41(x.governo, ge(v))}, a convite de ${c.quem}.${leg ? ' Licenciou-se do mandato: o suplente assume a cadeira enquanto você estiver no governo (CF, art. 56).' : ''}`;
      escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
      marca41(v, t, 'bom');
      if (p) p.reputacao = clamp(p.reputacao + 6);
      return t;
    }
    case 'recusar_governo': { delete x.convite; return 'Você agradeceu e recusou. Quem convidou anotou.'; }
    case 'programa': {
      v.fatos['poder41:programa'] = a;
      const g = x.governo!;
      const deu = r.chance(0.3 + g.verba / 160);
      g.entregas += deu ? 1 : 0; g.confianca = clamp(g.confianca + (deu ? 6 : -3));
      if (p) p.reputacao = clamp(p.reputacao + (deu ? 4 : 0));
      return deu ? `O programa da pasta saiu do papel: inauguração, números, foto. Uma entrega com o seu nome.` : 'O programa travou na licitação: recurso de uma empresa perdedora, prazo perdido.';
    }
    case 'verba': {
      v.fatos['poder41:verba'] = a;
      const g = x.governo!;
      const deu = r.chance(0.45);
      g.verba = clamp(g.verba + (deu ? 15 : -5)); g.confianca = clamp(g.confianca + (deu ? 0 : -5));
      return deu ? 'Você brigou com a área econômica e levou: mais verba para a pasta.' : 'A área econômica não cedeu — e reclamou de você ao chefe.';
    }
    case 'deixar_governo': return deixarGoverno(v, 'a pedido');
    case 'crise': {
      const g = x.governo!;
      const c = g.crise!;
      delete g.crise;
      if (c.id.startsWith('p53:') && GANCHOS_PODER53.resolver) return GANCHOS_PODER53.resolver(v, g, c.id, op.opcao);
      const bom = (k: number) => { g.confianca = clamp(g.confianca + k); if (p) p.reputacao = clamp(p.reputacao + Math.round(k / 2)); };
      switch (`${c.id}:${op.opcao}`) {
        case 'greve:negociar': g.verba = clamp(g.verba - 10); bom(4); return 'Acordo com os servidores: a greve acabou, a verba encolheu.';
        case 'greve:endurecer': if (r.chance(0.5)) { bom(5); return 'O corte do ponto funcionou: a greve acabou em duas semanas.'; } bom(-8); return 'O corte do ponto endureceu a greve: dois meses parados, e a culpa caiu em você.';
        case 'escandalo:auditar': bom(6); return 'A auditoria achou o problema e você afastou os responsáveis. Saiu maior.';
        case 'escandalo:defender': if (r.chance(0.4)) { bom(2); return 'O contrato se sustentou na auditoria do tribunal de contas.'; } bom(-14); if (p) p.desgaste = clamp(p.desgaste + 10); return 'O contrato era mesmo superfaturado — e você tinha defendido. O desgaste é seu.';
        case 'corte:brigar': if (r.chance(0.4)) { g.verba = clamp(g.verba + 5); bom(3); return 'A briga pública funcionou: o corte foi menor.'; } bom(-10); return 'A briga pública irritou o chefe: o corte veio inteiro e a sua cadeira balançou.';
        case 'corte:aceitar': g.verba = clamp(g.verba - 20); bom(2); return 'Você aceitou o corte e reprogramou: menos entregas, mais confiança do chefe.';
        case 'tragedia:ir': bom(r.chance(0.6) ? 6 : -4); return 'Você foi ao local, ouviu as famílias e anunciou medidas. A imagem ficou.';
        case 'tragedia:nota': bom(-5); return 'A nota técnica pareceu fria demais. A imprensa cobrou a sua ausência.';
        case 'base:ceder': bom(5); if (p) p.desgaste = clamp(p.desgaste + 4); return 'Os cargos foram para o partido; os votos vieram para o governo. A pasta ficou mais política.';
        case 'base:tecnico': bom(-4); if (p) p.reputacao = clamp(p.reputacao + 3); return 'Você manteve os técnicos. O partido ficou contra você; a imprensa, a favor.';
      }
      return '';
    }
    case 'mesa_candidatar': {
      const casa = casaDoMandato41(p!.mandato!.cargo)!;
      const total = CASA41[casa].total(a);
      const precisa = Math.floor(total / 2) + 1;
      const base = Math.round(total * clamp(0.12 + (p!.reputacao) / 400 + (x.lado === 'base' ? 0.08 : 0) + nivelInterno41(v) * 0.015 + (x.partido?.bancada.federal ?? 0) / Math.max(total, 1), 0.05, 0.45));
      x.campanhaMesa = { ano: a, casa, votos: base, precisa, total, feitos: [], adversario: nomeNpc41(v, `mesa_${a}`) };
      return `Você lançou a candidatura à presidência d${CASA41[casa].nome.slice(0, 1) === 'o' ? 'o' : 'a'} ${CASA41[casa].nome.replace(/^(a|o) /, '')}. Precisa de ${precisa} votos de ${total}; começa com ${base}. O adversário: ${x.campanhaMesa.adversario}.`;
    }
    case 'mesa_bancadas': case 'mesa_governo': case 'mesa_cargos': case 'mesa_pauta': {
      const cm = x.campanhaMesa!;
      cm.feitos.push(op.acao);
      const k = op.acao === 'mesa_bancadas' ? 0.12 : op.acao === 'mesa_governo' ? 0.14 : op.acao === 'mesa_cargos' ? 0.1 : 0.07;
      const ganho = Math.round(cm.total * k * (0.5 + r.next()));
      cm.votos = Math.min(cm.total, cm.votos + ganho);
      if (op.acao === 'mesa_cargos' && p) p.desgaste = clamp(p.desgaste + 3);
      if (op.acao === 'mesa_governo') x.lado = 'base';
      const texto = { mesa_bancadas: 'Uma semana de café com os líderes de cada bancada', mesa_governo: 'O governo entrou na sua campanha', mesa_cargos: 'As vagas da Mesa e das comissões prometidas aos aliados', mesa_pauta: 'O compromisso de pautar os projetos de cada grupo' }[op.acao];
      return `${texto}: +${ganho} votos. Agora, ${cm.votos} de ${cm.precisa} necessários.`;
    }
    case 'mesa_votacao': return votarMesa(v);
    case 'pautar_governo': { v.fatos['poder41:pautar_governo'] = a; x.lado = 'base'; if (p) p.reputacao = clamp(p.reputacao + 3); x.mesa!.pautados++; return 'Você pôs a agenda do governo em votação: aprovada. O Planalto agradece; a oposição chama de submissão.'; }
    case 'engavetar': { v.fatos['poder41:engavetar'] = a; x.lado = x.lado === 'base' ? 'independente' : x.lado; if (p) p.reputacao = clamp(p.reputacao + 2); return 'O projeto do governo ficou na gaveta. Quem preside a casa decide a pauta — e o governo descobriu isso.'; }
    case 'stf_aceitar': { x.indicacao!.etapa = 'sabatina'; return 'Você aceitou a indicação. Agora, a sabatina na Comissão de Constituição e Justiça do Senado: três perguntas, horas de transmissão ao vivo.'; }
    case 'stf_recusar': { delete x.indicacao; return 'Você recusou a indicação ao Supremo. Poucos recusam.'; }
    case 'stf_responder': {
      const ind = x.indicacao!;
      ind.respostas.push(op.resposta);
      const juridico = formadoEmDireito41(v) ? 1 : 0;
      ind.nota += op.resposta === 'tecnica' ? Math.round(6 + r.next() * 8) * juridico : op.resposta === 'politica' ? (x.lado === 'base' ? 9 : -4) : 3;
      const n = ind.respostas.length;
      const pergunta = ['sobre a sua carreira e o notável saber', 'sobre um tema que divide o país', 'sobre a sua relação com quem indicou'][n - 1];
      return `A resposta ${pergunta}: ${op.resposta === 'tecnica' ? 'técnica, com doutrina e jurisprudência' : op.resposta === 'politica' ? 'política, de quem conhece o Congresso' : 'evasiva, sem se comprometer'}.${n === 3 ? ' A sabatina acabou: agora, a votação.' : ''}`;
    }
    case 'stf_votacao': {
      const ind = x.indicacao!;
      const votos = Math.round(clamp(38 + ind.nota + (x.lado === 'base' ? 6 : 0) + r.int(-6, 6), 10, 81));
      delete x.indicacao;
      if (votos < 41) {
        const t = `O Senado rejeitou a sua indicação ao Supremo: ${votos} votos, quando eram precisos 41. Uma rejeição rara na história.`;
        escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
        marca41(v, t, 'ruim');
        return t;
      }
      // Ministro: deixa a política (magistrado não tem partido, CF, art. 95, parágrafo único, III).
      if (p?.mandato) renunciar(v, 'para assumir no Supremo Tribunal Federal');
      if (x.governo) deixarGoverno(v, 'para assumir no Supremo');
      if (p) {
        const ab = (p.partidos ?? []).find(y => y.sigla === p.partido && y.tFim === undefined);
        if (ab) ab.tFim = v.t;
        p.partido = undefined; p.tFiliacao = undefined; p.fase = 'encerrada'; p.tFim = v.t;
      }
      const i = idade(v);
      x.stf = { desde: v.t, aposentaEm: ano(v) + (aposentadoriaCompulsoria41(ano(v)) - i), prestigio: 50, votos: [] };
      const t = `Aprovado pelo Senado com ${votos} votos, você tomou posse como ministro do Supremo Tribunal Federal. Deixou o partido: magistrado não tem filiação.`;
      escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
      marca41(v, t, 'bom');
      return t;
    }
    case 'stf_votar': {
      const s = x.stf!;
      const c = s.caso!;
      delete s.caso;
      const maioria = r.chance(0.5) ? 'relator' : 'divergir';
      const venceu = op.voto === 'vista' ? undefined : op.voto === maioria;
      s.prestigio = clamp(s.prestigio + (op.voto === 'vista' ? -2 : venceu ? 3 : r.chance(0.5) ? 5 : -1));
      const resultado = op.voto === 'vista' ? 'pedido de vista: o julgamento parou' : venceu ? 'a sua posição venceu' : 'vencido';
      s.votos.unshift({ ano: a, caso: c.titulo, voto: op.voto === 'relator' ? 'acompanhou o relator' : op.voto === 'divergir' ? 'abriu divergência' : 'pediu vista', resultado });
      if (s.votos.length > 30) s.votos.pop();
      return `${c.titulo}: você ${s.votos[0].voto} — ${resultado}.`;
    }
    case 'stf_aposentar': return aposentarStf(v, 'a pedido');
  }
}

function votarMesa(v: Vida): string {
  const x = pol41De(v);
  const cm = x.campanhaMesa!;
  const a = cm.ano;
  const r = rngDe(v.id, 'poder41_mesa', a);
  const final = Math.round(clamp(cm.votos + cm.total * (r.next() - 0.5) * 0.1, 0, cm.total));
  delete x.campanhaMesa;
  const nome = CASA41[cm.casa].nome;
  if (final >= cm.precisa) {
    x.mesa = { casa: cm.casa, inicio: a, fim: a + 1, pautados: 0, feitos: [] };
    const p = v.caminhos.politica;
    if (p) p.reputacao = clamp(p.reputacao + 10);
    const t = `Eleito presidente d${nome.startsWith('o ') ? 'o' : 'a'} ${nome.replace(/^(a|o) /, '')} com ${final} votos (eram precisos ${cm.precisa}). Por dois anos, a pauta é sua.`;
    escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    marca41(v, t, 'bom');
    return t;
  }
  const t = `${cm.adversario} venceu a eleição da Mesa. Você teve ${final} votos; eram precisos ${cm.precisa}.`;
  escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
  marca41(v, t, 'ruim');
  return t;
}

function aposentarStf(v: Vida, motivo: string): string {
  const s = v.pol41!.stf!;
  s.aposentado = ano(v);
  const t = `Aposentou-se do Supremo Tribunal Federal ${motivo}, depois de ${emAnos(ano(v) - anoDe(s.desde))} e ${s.votos.length} votos registrados.`;
  escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho' });
  marca41(v, t, 'neutro');
  return t;
}

/* ------------------------------------------------------------------ o ano */

export function anoDoPoder41(v: Vida): void {
  const x = v.pol41;
  const p = v.caminhos.politica;
  const a = ano(v);
  const r = rngDe(v.id, 'poder41_ano', a);
  // O STF: o salário, o caso do ano, a presidência por antiguidade, a compulsória.
  if (x?.stf && x.stf.aposentado === undefined) {
    const s = x.stf;
    receber(v, 'Subsídio de ministro do STF', 46000 * 12);
    if (a >= s.aposentaEm) { aposentarStf(v, `pela compulsória, aos ${aposentadoriaCompulsoria41(a)} anos`); return; }
    const anos = a - anoDe(s.desde);
    if (!s.presidencia && anos >= 8 + (r.int(0, 4)) && s.aposentaEm - a >= 2) { s.presidencia = { inicio: a, fim: a + 1 }; escrever(v, { texto: 'Pela antiguidade, chegou a sua vez: presidente do Supremo Tribunal Federal por dois anos.', relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); marca41(v, 'Presidente do STF.', 'bom'); s.prestigio = clamp(s.prestigio + 10); }
    // VIDA 53: o caso do ano não repete antes de seis anos (era um sorteio sem memória).
    const c = sortear53(v, 'stf41', CASOS41.filter(c => a >= (c.desde ?? 0)), c => c.id, r, a) ?? r.pick(CASOS41.filter(c => a >= (c.desde ?? 0)));
    s.caso = { ano: a, id: c.id, titulo: c.titulo, texto: c.texto };
    return;
  }
  if (!x) return;
  // A indicação ao STF: uma vaga abre; o nome cotado é chamado.
  if (!x.indicacao && !x.stf && podeSerIndicadoStf41(v).grau === 'permitido' && r.chance(0.3)) {
    const cot = cotacaoStf41(v);
    if (cot >= 45 && r.chance(cot / 130)) {
      x.indicacao = { ano: a, etapa: 'convite', nota: 0, respostas: [], vaga: nomeNpc41(v, `stf_vaga_${a}`, 72) };
      escrever(v, { texto: `Com a aposentadoria de ${x.indicacao.vaga}, abriu uma vaga no Supremo — e o seu nome é o escolhido.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    }
  } else if (x.indicacao && x.indicacao.ano < a) delete x.indicacao;
  // A Mesa: a campanha que não foi a voto é votada no fim do ano; o biênio termina.
  if (x.campanhaMesa && x.campanhaMesa.ano < a) votarMesa(v);
  if (x.mesa && x.mesa.fim < a) { (x.exMesa ??= []).push({ casa: x.mesa.casa, inicio: x.mesa.inicio, fim: x.mesa.fim }); delete x.mesa; }
  if (x.mesa && !p?.mandato) { (x.exMesa ??= []).push({ casa: x.mesa.casa, inicio: x.mesa.inicio, fim: a }); delete x.mesa; }
  // O governo: o salário (sem o do mandato, quando licenciado), as crises, a reforma ministerial.
  if (x.governo) {
    const g = x.governo;
    receber(v, `Salário de ${nomeDoGoverno41(g, ge(v))}`, NIVEL41[g.nivel].salario * 12);
    g.confianca = clamp(g.confianca + (g.entregas > 0 ? 2 : -4) + (x.lado === 'oposicao' ? -15 : 0));
    if (r.chance(0.12 + (60 - g.confianca) / 150)) { deixarGoverno(v, 'na reforma do governo'); }
    else if (r.chance(0.55)) {
      // VIDA 53: sete em cada dez crises são da pasta (`pastas53`); as outras, as gerais — todas com memória.
      const daPasta = GANCHOS_PODER53.caso?.(v, g, r, a);
      if (daPasta) g.crise = daPasta;
      else { const c = sortear53(v, 'crise41', CRISES41, c => c.id, r, a); if (c) g.crise = { ano: a, id: c.id, titulo: c.titulo, texto: c.texto, opcoes: c.opcoes.map(o => ({ id: o.id, nome: o.nome })) }; }
    }
  } else if (x.convite && x.convite.ano < a) delete x.convite;
  // O convite espontâneo: quem tem nome e está na base é lembrado.
  if (!x.governo && !x.convite && p && naPolitica(v) && nivelAlcancavel41(v) && x.lado !== 'oposicao' && !(p.mandato && EXECUTIVOS.includes(p.mandato.cargo)) && r.chance(x.lado === 'base' ? 0.18 : 0.06)) sortearConvite(v);
}

registrarExtra38(['poder41'], disponibilidadePoder41 as never, fazerPoder41 as never);
registrarGanchoDoAno39(v => anoDoPoder41(v));
