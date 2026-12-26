/**
 * VIDA 70 · A BUSCA PELA ORIGEM. Quem chegou por adoção pode procurar quem gerou, em etapas (a dúvida, as pistas, o exame,
 * o encontro, o depois). Quem não chegou assim também pode fazer o exame, e de vez em quando ele mostra um meio-irmão.
 *
 * A verdade (quem são, se vivem, se abrem a porta) sai de `rngDe` com o id da pessoa e fica gravada quando a história
 * começa: nenhuma resposta a muda. Esperar muda: quem gerou envelhece e pode morrer antes do encontro. As pessoas só
 * entram no mundo da vida quando aparecem, e ficam em `biologicos`, nunca em `genitores` (não há herança nem luto por
 * quem não se conheceu).
 *
 * O EXAME só existe a partir de 2012 (2008 nos Estados Unidos): aproximação do ano em que virou um produto comum.
 * Estado: `v.origem70` (opcional). A adoção em si: `v.eu.adotado70`; escondida pela casa: `fatos.adocao_escondida70`.
 */
import type { Genero, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade, idadePessoa, irmaos, lembrarCom, pais, parceiro, seusFilhos71 } from '../nucleo';
import { emAnos, flex, listaNatural } from '../texto';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { cidadesDoPais, economiaLocal, existeMunicipio, municipio, nomeLugar, paisDaCidade } from '../dados/lugares';
import { sortearNome, sortearSobrenome } from '../dados/nomes';
import { criarPessoa, vincular, visualHerdado } from '../pessoas';
import { empregarAdulto } from '../sistemas/filhos';
import { ancestralidadeDe, geneticaDe, visualDeQuemGerou } from '../sistemas/identidade';
import { pagar, vereditoDePagar } from '../sistemas/dinheiro';
import { lancar } from '../sistemas/extrato';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';

export interface Verdade70 {
  nome: string; sobrenome: string; idadeAoTer: number; morre: number; cidade: string;
  /** Como ela recebe quem procura: abre a porta, demora anos, não abre. */
  abre: 'sim' | 'tarde' | 'nao';
  porque: string;
  /** O cartório ainda tem o nome completo dela. */
  arquivo: boolean;
  irmao?: { nome: string; genero: Genero; meses: number; naBase: boolean };
  maeNaBase: boolean;
}
export interface Achado70 { papel: 'mae' | 'irmao'; id: string; modo: 'achou' | 'esperando' | 'contato' | 'perto' | 'fechada' | 'morte'; t: number; responde?: number }
export interface BuscaDoFilho70 { t: number; reacao?: 'ajudar' | 'contar' | 'esperar' | 'segredo'; fim?: string }
export interface Origem70 {
  desde: number;
  motivo: 'adocao' | 'exame';
  /** 0 a dúvida, 1 as pistas, 2 o exame, 3 o encontro, 4 o depois. */
  etapa: number;
  /** A família de criação sabe da busca. */
  sabem: boolean;
  verdade?: Verdade70;
  pistas: string[];
  feitos: Record<string, number>;
  exame?: { t: number; aberto?: number };
  achados: Achado70[];
  caso?: { id: 'juntar' | 'data'; t: number };
  livro: { t: number; texto: string }[];
  /** Os seus filhos por adoção que quiseram procurar. */
  filhos?: Record<string, BuscaDoFilho70>;
}
type Simples70 = 'segredo' | 'deixar' | 'cidade' | 'arquivo' | 'exame' | 'contar' | 'nada';
export type OpOrigem70 = { o: 'origem70'; acao: Simples70 } | { o: 'origem70'; acao: 'perguntar'; pessoa: string } | { o: 'origem70'; acao: 'abrir'; pessoa?: string }
  | { o: 'origem70'; acao: 'encontrar' | 'escrever' | 'guardar' | 'visitar'; pessoa: string } | { o: 'origem70'; acao: 'caso'; opcao: 'juntar' | 'separado' | 'ir' | 'ligar' }
  | { o: 'origem70'; acao: 'filho'; pessoa: string; reacao: 'ajudar' | 'contar' | 'esperar' };

export const ANO_DO_EXAME70: Record<string, number> = { US: 2008 };
export const anoDoExame70 = (v: Vida) => ANO_DO_EXAME70[paisDaCidade(v.moradia.municipioId)] ?? 2012;
const preco = (v: Vida, x: number) => Math.round(x * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
export const precoDoExame70 = (v: Vida) => preco(v, 390);
export const precoDaViagem70 = (v: Vida) => preco(v, 1200);
export const PASSOS_DA_ORIGEM70 = ['A dúvida', 'As pistas', 'O exame', 'O encontro', 'O depois'];

/* ------------------------------------------------------------------ A verdade */
const PORQUES = ['Tinha pouca idade e a família não deixou ficar.', 'Estava sem trabalho e sem casa naquele ano.', 'Ficou doente logo depois do parto.', 'Criava outra criança e não tinha com quem contar.', 'Nunca contou a ninguém da família.'];
export function verdade70(v: Vida, chave: string, tNasc: number, natal: string, meioIrmao = false): Verdade70 {
  const r = rngDe(v.id, 'origem70', 'verdade', chave), cidadeNatal = existeMunicipio(natal) ? natal : v.moradia.municipioId, pais = paisDaCidade(cidadeNatal);
  const uf = municipio(cidadeNatal).uf, idadeAoTer = r.int(16, 32), anoDela = anoDe(tNasc) - idadeAoTer;
  const sobrenome = sortearSobrenome(r, pais, uf, 'feminino'), cidades = cidadesDoPais(pais);
  const cedo = r.chance(0.14);
  const abre = r.weighted(['sim', 'tarde', 'nao'] as const, x => ({ sim: 5, tarde: 3, nao: 2 })[x])!;
  const temIrmao = meioIrmao || r.chance(0.5), genero: Genero = r.chance(0.5) ? 'masculino' : 'feminino', meses = r.int(20, 130) * (r.chance(0.5) ? 1 : -1);
  return {
    nome: sortearNome(r, 'feminino', anoDela, pais, uf, sobrenome), sobrenome, idadeAoTer,
    morre: tNasc + (cedo ? r.int(19, 36) : r.int(62, 90) - idadeAoTer) * 12 + r.int(0, 11),
    cidade: r.chance(0.6) || !cidades.length ? cidadeNatal : r.pick([...cidades]).id,
    abre, porque: r.pick(PORQUES), arquivo: r.chance(0.6), maeNaBase: r.chance(0.18),
    // O irmão mais velho só existe se ela já tinha idade para isso.
    ...(temIrmao ? { irmao: { nome: sortearNome(r, genero, anoDe(tNasc + meses), pais, uf, sobrenome), genero, meses: meses < 0 && idadeAoTer * 12 + meses < 16 * 12 ? -meses : meses, naBase: meioIrmao || r.chance(0.6) } } : {})
  };
}
const minhaChave = (v: Vida) => v.eu.semente ?? 'eu';
function garantir(v: Vida): Origem70 {
  const x = (v.origem70 ??= { desde: v.t, motivo: v.eu.adotado70 ? 'adocao' : 'exame', etapa: 0, sabem: true, pistas: [], feitos: {}, achados: [], livro: [] });
  if (!x.verdade && (x.motivo === 'exame' || v.eu.adotado70)) x.verdade = verdade70(v, minhaChave(v), v.eu.tNasc, v.eu.municipioNatal, x.motivo === 'exame');
  return x;
}
/** Quem joga chegou por adoção e sabe disso. */
export const sabeQueChegou70 = (v: Vida): boolean => !!v.eu.adotado70 && v.fatos['adocao_escondida70'] === undefined;
/** Há um meio-irmão que ninguém conhece (só para quem não chegou por adoção e tem pai registrado): 7%, fixo. */
export const temMeioIrmao70 = (v: Vida): boolean => !v.eu.adotado70 && pais(v).some(p => p.genero === 'masculino') && rngDe(v.id, 'origem70', 'meio', minhaChave(v)).chance(0.07);
export const deCriacao70 = (v: Vida): Pessoa[] => pais(v).filter(p => p.vivo);
export const achado70 = (v: Vida, papel: 'mae' | 'irmao') => v.origem70?.achados.find(a => a.papel === papel);

const nota = (v: Vida, x: Origem70, texto: string, marco = false, pessoas: string[] = []) => {
  x.livro.push({ t: v.t, texto }); if (x.livro.length > 24) x.livro.splice(0, x.livro.length - 24);
  escrever(v, { texto, relevancia: marco ? 'marco' : 'biografia', tema: 'familia', pessoas, escolha: !marco });
  return texto;
};
const sente = (v: Vida, humor: number, cabeca: number) => { v.mente.felicidade = clamp(v.mente.felicidade + humor); v.mente.estresse = clamp(v.mente.estresse + cabeca); };
const mexe = (v: Vida, id: string, prox: number, tensao = 0) => { const x = v.vinculos[id]; if (x) { x.proximidade = clamp(x.proximidade + prox); x.tensao = clamp(x.tensao + tensao); } };
const pista = (x: Origem70, s: string) => { if (!x.pistas.includes(s)) x.pistas.push(s); };
const cobrar = (v: Vida, x: number, rotulo: string) => { pagar(v, x); lancar(v, rotulo, 'escolha', -x); };

/** A pessoa aparece no mundo da vida: o rosto lembra o seu, e o laço começa do zero. */
function aparecer(v: Vida, x: Origem70, papel: 'mae' | 'irmao', modo: Achado70['modo'] = 'achou'): Achado70 {
  const ja = x.achados.find(a => a.papel === papel);
  if (ja) return ja;
  const d = x.verdade!, r = rngDe(v.id, 'origem70', 'pessoa', papel, minhaChave(v));
  const mae = papel === 'mae', genero: Genero = mae ? 'feminino' : d.irmao!.genero;
  const nasc = mae ? v.eu.tNasc - d.idadeAoTer * 12 : v.eu.tNasc + d.irmao!.meses, anc = ancestralidadeDe(v.eu), meu = geneticaDe(v.eu)!;
  const p = criarPessoa(v, r, {
    genero, idade: Math.max(0, Math.floor((v.t - nasc) / 12)), municipioId: d.cidade, nome: mae ? d.nome : d.irmao!.nome, sobrenome: mae ? d.sobrenome : x.motivo === 'exame' ? undefined : d.sobrenome,
    visual: mae ? visualDeQuemGerou(r, genero, anc, meu) : visualHerdado(r, genero, meu, undefined, anc), familia: { ancestralidade: anc }
  });
  p.tNasc = nasc;
  if (mae) {
    v.eu.biologicos = [...(v.eu.biologicos ?? []), p.id];
    const irmao = x.achados.find(a => a.papel === 'irmao'); if (irmao && v.pessoas[irmao.id]) v.pessoas[irmao.id].genitores = [p.id];
  } else {
    const m = x.achados.find(a => a.papel === 'mae'); if (m) p.genitores = [m.id];
    // O exame de quem não chegou por adoção: o irmão é do lado do pai.
    if (x.motivo === 'exame') { const pai = pais(v).find(q => q.genero === 'masculino'); if (pai) p.genitores = [pai.id]; }
  }
  const i = idadePessoa(v, p);
  if (modo !== 'morte') {
    if (i >= 22) empregarAdulto(v, p, i); else if (i >= 6) p.ocupacao = 'estudante';
    // Quem gerou não vira "mãe" no registro da família: é alguém que você acabou de conhecer.
    vincular(v, p, { ...(mae ? {} : { parentesco: 'meio_irmao' as const }), origem: 'familia', proximidade: 12, confianca: 20 });
    // Com uma lembrança, quem apareceu não sai da memória do jogo como um desconhecido qualquer.
    lembrarCom(v, p.id, mae ? 'O nome apareceu na sua busca.' : 'Vocês descobriram que são irmãos.', 'descoberta', 2);
  } else { p.vivo = false; p.tMorte = d.morre; p.renda = 0; }
  const a: Achado70 = { papel, id: p.id, modo, t: v.t };
  x.achados.push(a);
  if (x.etapa < 3) x.etapa = 3;
  return a;
}
/** Criança não está no banco do exame nem atende a porta. */
const irmaoCrescido = (v: Vida, d: Verdade70) => !!d.irmao && v.t - v.eu.tNasc - d.irmao.meses >= 16 * 12;
const maeMorreu = (v: Vida, x: Origem70) => v.t >= x.verdade!.morre;
/** O caminho chegou até ela: viva ou tarde demais. */
function acharMae(v: Vida, x: Origem70): string {
  const d = x.verdade!;
  if (maeMorreu(v, x)) {
    aparecer(v, x, 'mae', 'morte');
    sente(v, -7, 6);
    const irmao = irmaoCrescido(v, d) && !achado70(v, 'irmao') ? aparecer(v, x, 'irmao') : undefined;
    return `${d.nome} ${d.sobrenome} morreu em ${anoDe(d.morre)}. Você chegou depois.${irmao ? ` Quem contou foi ${v.pessoas[irmao.id].nome}, ${flex(d.irmao!.genero, 'filho', 'filha', 'filhe')} dela.` : ' Uma vizinha guardava uma foto e deu para você.'}`;
  }
  aparecer(v, x, 'mae');
  return `O nome completo é ${d.nome} ${d.sobrenome}. Mora em ${nomeLugar(d.cidade)}.`;
}

/* ------------------------------------------------------------------ O que dá para fazer */
const JA = bloqueio('incompativel', 'Você já fez isso este ano.');
const preso = (v: Vida) => (v.justica?.prisao ? bloqueio('incompativel', 'Na prisão, não.') : undefined);
export function dispOrigem70(v: Vida, op: OpOrigem70): Veredito {
  const x = v.origem70, i = idade(v);
  if (op.acao === 'nada') return bloqueio('impossivel', 'Não há o que fazer.');
  if (op.acao === 'filho') {
    const b = x?.filhos?.[op.pessoa];
    if (!b || b.reacao !== undefined || !v.pessoas[op.pessoa]?.vivo) return bloqueio('impossivel', 'Isso já passou.');
    return op.reacao === 'ajudar' ? vereditoDePagar(v, preco(v, 800)) : PERMITIDO;
  }
  // O exame é de qualquer adulto; o resto é de quem sabe que chegou por adoção (ou já achou alguém).
  if (op.acao === 'exame') {
    if (i < 18) return bloqueio('requisito', 'A partir dos 18 anos.');
    if (anoDe(v.t) < anoDoExame70(v)) return bloqueio('requisito', 'Esse exame ainda não é vendido.');
    if (x?.exame && x.exame.aberto === undefined) return bloqueio('incompativel', 'O resultado já chegou. Falta abrir.');
    if (x?.exame && v.t - x.exame.t < 60) return bloqueio('incompativel', 'Mais gente precisa entrar no banco. Tente daqui a uns anos.');
    if (x && x.achados.length > 0) return bloqueio('incompativel', 'O exame já mostrou o que tinha para mostrar.');
    return preso(v) ?? vereditoDePagar(v, precoDoExame70(v));
  }
  if (op.acao === 'abrir') {
    if (!x?.exame || x.exame.aberto !== undefined) return bloqueio('impossivel', 'Não há resultado fechado.');
    return op.pessoa && !v.pessoas[op.pessoa]?.vivo ? bloqueio('impossivel', 'Essa pessoa não está mais aqui.') : PERMITIDO;
  }
  if (!x) return bloqueio('impossivel', 'Não há busca nenhuma.');
  switch (op.acao) {
    case 'perguntar':
      if (!sabeQueChegou70(v) || !deCriacao70(v).some(p => p.id === op.pessoa)) return bloqueio('impossivel', 'Essa pessoa não pode responder.');
      if (x.feitos.perguntar !== undefined) return bloqueio('incompativel', 'O que havia em casa você já sabe.');
      return i < 12 ? bloqueio('requisito', 'A partir dos 12 anos.') : v.vinculos[op.pessoa]?.ruptura ? bloqueio('incompativel', 'Vocês não estão se falando.') : PERMITIDO;
    case 'segredo':
      if (!sabeQueChegou70(v) || x.etapa > 0) return bloqueio('impossivel', 'A busca já começou.');
      return i < 16 ? bloqueio('requisito', 'A partir dos 16 anos.') : preso(v) ?? PERMITIDO;
    case 'deixar': return x.etapa !== 0 || !sabeQueChegou70(v) ? bloqueio('impossivel', 'A busca já começou.') : i < 12 ? bloqueio('requisito', 'A partir dos 12 anos.') : x.feitos.deixar !== undefined && v.t - x.feitos.deixar < 12 ? JA : PERMITIDO;
    case 'cidade': case 'arquivo': {
      if (x.motivo !== 'adocao' || x.etapa < 1 || !sabeQueChegou70(v)) return bloqueio('impossivel', 'Falta uma pista.');
      if (achado70(v, 'mae')) return bloqueio('impossivel', 'Você já sabe quem é.');
      if (x.feitos[op.acao] !== undefined) return bloqueio('incompativel', op.acao === 'cidade' ? 'Você já foi. Ninguém lá sabe mais do que contou.' : 'O arquivo já respondeu.');
      if (i < 18) return bloqueio('requisito', 'A partir dos 18 anos.');
      return preso(v) ?? (op.acao === 'cidade' ? vereditoDePagar(v, precoDaViagem70(v)) : PERMITIDO);
    }
    case 'contar': return x.sabem || !deCriacao70(v).length ? bloqueio('impossivel', 'Em casa já sabem.') : PERMITIDO;
    case 'caso': return x.caso ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.');
    default: {
      const quem = 'pessoa' in op ? op.pessoa : undefined, a = x.achados.find(y => y.id === quem), p = a && v.pessoas[a.id];
      if (!a || !p?.vivo) return bloqueio('impossivel', 'Essa pessoa não está mais aqui.');
      if (a.modo === 'fechada') return bloqueio('incompativel', `${p.nome} pediu para não ser procurad${flex(p.genero, 'o', 'a', 'e')}.`);
      if (op.acao === 'visitar') return a.modo !== 'contato' && a.modo !== 'perto' ? bloqueio('impossivel', 'Vocês ainda não se conhecem.') : x.feitos[`visita:${a.id}`] === v.t ? JA : preso(v) ?? PERMITIDO;
      if (a.modo === 'esperando') return bloqueio('incompativel', 'A resposta ainda não veio.');
      if (a.modo !== 'achou') return bloqueio('impossivel', 'Vocês já se conhecem.');
      if (op.acao === 'guardar') return x.feitos[`guardar:${a.id}`] !== undefined ? bloqueio('incompativel', 'O contato já está guardado.') : PERMITIDO;
      if (op.acao === 'encontrar' && a.papel === 'mae') return bloqueio('requisito', 'Escreva primeiro: ela não espera ninguém na porta.');
      return op.acao === 'encontrar' ? (i < 16 ? bloqueio('requisito', 'A partir dos 16 anos.') : preso(v) ?? PERMITIDO) : PERMITIDO;
    }
  }
}

export function fazerOrigem70(v: Vida, op: OpOrigem70): string {
  if (op.acao === 'filho') return reagirAoFilho(v, op.pessoa, op.reacao);
  const x = garantir(v), d = x.verdade;
  switch (op.acao) {
    case 'perguntar': {
      const p = v.pessoas[op.pessoa], vin = v.vinculos[p.id], bem = vin.proximidade >= 55;
      x.feitos.perguntar = v.t; x.sabem = true; x.etapa = Math.max(x.etapa, 1);
      pista(x, `O primeiro nome dela é ${d!.nome}.`); pista(x, `Você nasceu em ${nomeLugar(v.eu.municipioNatal)}, numa maternidade que ${p.nome} sabe onde fica.`);
      if (bem) pista(x, d!.porque);
      mexe(v, p.id, bem ? 3 : -3, bem ? 2 : 10); sente(v, bem ? 1 : -2, 3);
      lembrarCom(v, p.id, 'Você perguntou de onde veio.', bem ? 'apoio' : 'conflito', 2);
      return nota(v, x, bem ? `${p.nome} foi até o armário e voltou com uma caixa. Dentro havia uma pulseira de maternidade e um nome: ${d!.nome}.` : `${p.nome} demorou a responder. Disse um nome, ${d!.nome}, e saiu da sala.`, false, [p.id]);
    }
    case 'segredo':
      x.feitos.segredo = v.t; x.sabem = false; x.etapa = 1; sente(v, 0, 5);
      pista(x, `O primeiro nome dela é ${d!.nome}.`);
      return nota(v, x, `O cartório levou quatro meses para responder. O papel tem um primeiro nome: ${d!.nome}. Em casa, ninguém sabe.`);
    case 'deixar': x.feitos.deixar = v.t; return nota(v, x, 'Você guardou a pergunta. Ela continua no mesmo lugar.');
    case 'contar': {
      x.sabem = true; const ps = deCriacao70(v);
      for (const p of ps) { mexe(v, p.id, 2, 4); lembrarCom(v, p.id, 'Você contou que estava procurando a sua origem.', 'apoio', 2); }
      sente(v, 2, -6);
      return nota(v, x, `Você contou da busca a ${listaNatural(ps.map(p => p.nome))}. Teve silêncio, depois teve pergunta.`, false, ps.map(p => p.id));
    }
    case 'cidade': {
      cobrar(v, precoDaViagem70(v), 'Viagem em busca da origem'); x.feitos.cidade = v.t; sente(v, 1, 3);
      const r = rngDe(v.id, 'origem70', 'cidade', minhaChave(v));
      if (r.chance(0.45)) return nota(v, x, `A maternidade fechou, mas a porteira do prédio lembrava de uma ${d!.nome}. ${acharMae(v, x)}`, true);
      pista(x, `Em ${nomeLugar(v.eu.municipioNatal)}, uma ${d!.nome} trabalhou perto da maternidade e foi embora.`);
      return nota(v, x, `A maternidade virou uma escola. Uma vizinha conheceu uma ${d!.nome}, que foi embora sem dizer para onde.`);
    }
    case 'arquivo':
      x.feitos.arquivo = v.t; sente(v, 0, 2);
      if (d!.arquivo) return nota(v, x, `O processo da adoção ainda existia. ${acharMae(v, x)}`, true);
      pista(x, 'O registro da maternidade se perdeu numa enchente.');
      return nota(v, x, 'O arquivo respondeu com uma folha: os registros daquele ano se perderam numa enchente.');
    case 'exame':
      cobrar(v, precoDoExame70(v), 'Exame de DNA'); x.exame = { t: v.t }; if (x.motivo === 'adocao') x.etapa = Math.max(x.etapa, 2);
      return 'O tubo foi pelo correio. O resultado voltou em seis semanas e está fechado.';
    case 'abrir': return abrirExame(v, x, op.pessoa);
    case 'guardar': x.feitos[`guardar:${op.pessoa}`] = v.t; x.etapa = 4; return nota(v, x, `O contato de ${v.pessoas[op.pessoa].nome} está guardado, com um nome só.`);
    case 'encontrar': case 'escrever': return procurar(v, x, x.achados.find(a => a.id === op.pessoa)!, op.acao);
    case 'visitar': {
      const a = x.achados.find(y => y.id === op.pessoa)!, p = v.pessoas[a.id], vin = v.vinculos[a.id];
      const n = Object.keys(x.feitos).filter(k => k.startsWith(`n:${a.id}:`)).length;
      x.feitos[`visita:${a.id}`] = v.t; x.feitos[`n:${a.id}:${v.t}`] = v.t;
      if (vin) { mexe(v, a.id, n < 4 ? 9 : 5, -3); vin.tUltimoContato = v.t; }
      sente(v, 3, -1);
      const frases = [`${p.nome} mostrou fotos de gente com o seu queixo.`, `Vocês descobriram que odeiam a mesma comida.`, `${p.nome} perguntou como tinha sido a sua infância e ouviu até o fim.`, `Desta vez ninguém precisou de assunto. ${p.nome} lavou a louça e você secou.`, `${p.nome} apresentou você a uma vizinha sem explicar nada: só disse o seu nome.`, `Passaram a tarde consertando uma janela. Foi a melhor visita até agora.`];
      if (a.modo === 'contato' && (vin?.proximidade ?? 0) >= 50) { a.modo = 'perto'; return nota(v, x, `${p.nome} pôs um prato a mais na mesa antes de você avisar que vinha.`, true, [p.id]); }
      return frases[Math.min(n, frases.length - 1)];
    }
    case 'caso': return resolverCaso(v, x, op.opcao);
    default: return '';
  }
}

function abrirExame(v: Vida, x: Origem70, comQuem?: string): string {
  x.exame!.aberto = v.t;
  const c = comQuem ? v.pessoas[comQuem] : undefined, com = c ? ` ${c.nome} leu junto.` : '';
  if (c) { mexe(v, c.id, 4); if (irmaos(v).some(p => p.id === c.id) || pais(v).some(p => p.id === c.id)) x.sabem = true; }
  // A casa escondeu, e o exame conta.
  if (v.fatos['adocao_escondida70'] !== undefined) { revelar(v, `O exame não encontrou nenhum parentesco com a família em que você cresceu.${com}`); x.etapa = 1; return x.livro[x.livro.length - 1].texto; }
  if (x.motivo === 'exame') {
    if (!temMeioIrmao70(v)) { sente(v, 2, 0); return nota(v, x, `O exame contou de onde vieram os seus: ${origensEmPalavras70(v)}. Nenhum parente próximo.${com}`); }
    const a = aparecer(v, x, 'irmao'), p = v.pessoas[a.id], pai = pais(v).find(q => q.genero === 'masculino');
    sente(v, -3, 8); x.sabem = false;
    return nota(v, x, `${flex(p.genero, 'Meio-irmão', 'Meia-irmã', 'Meie-irmane')}: 99,8%. O nome é ${p.nome}, ${emAnos(idadePessoa(v, p))}.${pai ? ` É do lado de ${pai.nome}, que nunca falou disso.` : ''}${com}`, true, [p.id]);
  }
  const d = x.verdade!;
  if (d.irmao?.naBase && irmaoCrescido(v, d) && !achado70(v, 'irmao')) {
    const a = aparecer(v, x, 'irmao'), p = v.pessoas[a.id];
    sente(v, 3, 6);
    return nota(v, x, `Metade do sangue bate com o de ${p.nome}, ${emAnos(idadePessoa(v, p))}. ${flex(p.genero, 'Ele', 'Ela', 'Elu')} já tinha mandado uma mensagem.${com}`, true, [p.id]);
  }
  if (d.maeNaBase && !maeMorreu(v, x)) { const s = acharMae(v, x); return nota(v, x, `O exame encontrou quem gerou você. ${s}${com}`, true); }
  x.etapa = Math.min(x.etapa, 2); sente(v, -4, 2);
  return nota(v, x, `Só primos distantes, espalhados por três cidades. O banco cresce a cada ano.${com}`);
}
const NOME_ORIGEM: Record<string, string> = { eu: 'Europa', af: 'África', ea: 'leste da Ásia', sa: 'sul da Ásia', mena: 'Oriente Médio e norte da África', am: 'povos originários das Américas', oc: 'Oceania' };
/** "Europa 62%, África 30%": do que a vida já guarda sobre você. */
export function origensEmPalavras70(v: Vida): string {
  const xs = Object.entries(ancestralidadeDe(v.eu)).filter(([, n]) => (n ?? 0) >= 0.03).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0)).slice(0, 4);
  return xs.map(([k, n]) => `${NOME_ORIGEM[k] ?? k} ${Math.round((n ?? 0) * 100)}%`).join(', ') || 'de muitos lugares';
}

function procurar(v: Vida, x: Origem70, a: Achado70, como: 'encontrar' | 'escrever'): string {
  const p = v.pessoas[a.id];
  x.etapa = 4;
  if (a.papel === 'mae') {
    const d = x.verdade!;
    if (d.abre === 'sim') { conhecer(v, a, 14); sente(v, 7, -2); return nota(v, x, `A resposta veio em papel: "Eu pensei em você em todos os seus aniversários". ${d.porque} Vocês se viram um mês depois.`, true, [p.id]); }
    a.modo = 'esperando';
    a.responde = v.t + (d.abre === 'tarde' ? rngDe(v.id, 'origem70', 'demora', p.id).int(2, 4) * 12 : 12);
    return nota(v, x, `Você escreveu para ${p.nome}. A carta não voltou, e a resposta também não veio.`, false, [p.id]);
  }
  conhecer(v, a, como === 'encontrar' ? 16 : 8); sente(v, como === 'encontrar' ? 6 : 3, 0);
  return nota(v, x, como === 'encontrar' ? `${p.nome} chegou quarenta minutos antes. Vocês seguram o copo do mesmo jeito.` : `${p.nome} respondeu no mesmo dia, com três fotos e uma pergunta: "Você também tem alergia a camarão?"`, true, [p.id]);
}
function conhecer(v: Vida, a: Achado70, prox: number): void {
  a.modo = 'contato'; mexe(v, a.id, prox);
  const vin = v.vinculos[a.id]; if (vin) vin.tUltimoContato = v.t;
  lembrarCom(v, a.id, 'Vocês se viram pela primeira vez.', 'inicio', 3);
}

function resolverCaso(v: Vida, x: Origem70, opcao: string): string {
  const caso = x.caso!; x.caso = undefined; x.feitos[`caso:${caso.id}`] = v.t;
  const a = x.achados.find(y => (y.modo === 'contato' || y.modo === 'perto') && v.pessoas[y.id]?.vivo), p = a && v.pessoas[a.id], ps = deCriacao70(v);
  if (!p) return nota(v, x, 'O convite ficou para outro dia.');
  if (caso.id === 'juntar') {
    if (opcao === 'juntar') {
      const bem = ps.every(q => (v.vinculos[q.id]?.proximidade ?? 0) >= 45);
      for (const q of ps) { mexe(v, q.id, bem ? 5 : 1, bem ? -3 : 5); lembrarCom(v, q.id, `Conheceu ${p.nome}.`, 'apoio', 2); }
      mexe(v, p.id, 7); sente(v, bem ? 6 : 1, bem ? -3 : 4);
      return nota(v, x, bem ? `${ps[0].nome} levou a caixa com a pulseira. ${ps[0].nome} e ${p.nome} choraram na mesma foto.` : `Foi um almoço curto. ${ps[0].nome} foi embora antes do café e, no portão, agradeceu o convite.`, true, [p.id, ...ps.map(q => q.id)]);
    }
    for (const q of ps) mexe(v, q.id, -1, 4);
    return nota(v, x, 'Você passou a ter duas famílias em dias diferentes. Em uma delas, sempre falta contar alguma coisa.');
  }
  if (opcao === 'ir') { mexe(v, p.id, 7); sente(v, 4, -1); return nota(v, x, `${p.nome} tinha comprado um bolo para cada aniversário que perdeu. Vocês comeram três.`, false, [p.id]); }
  mexe(v, p.id, 2); return nota(v, x, `${p.nome} atendeu no primeiro toque.`, false, [p.id]);
}

/* ------------------------------------------------------------------ O segredo da casa */
function revelar(v: Vida, como: string): void {
  delete v.fatos['adocao_escondida70'];
  const x = garantir(v);
  x.motivo = 'adocao'; x.sabem = true; x.verdade = verdade70(v, minhaChave(v), v.eu.tNasc, v.eu.municipioNatal);
  for (const p of deCriacao70(v)) { mexe(v, p.id, -6, 14); lembrarCom(v, p.id, 'Você descobriu que tinha chegado por adoção, e ninguém tinha contado.', 'conflito', 3); }
  sente(v, -9, 10);
  nota(v, x, `${como} Você chegou por adoção, e ninguém tinha contado.`, true, deCriacao70(v).map(p => p.id));
}

/* ------------------------------------------------------------------ Os seus filhos por adoção */
export const pedidosDosFilhos70 = (v: Vida): Pessoa[] => Object.entries(v.origem70?.filhos ?? {}).filter(([, b]) => b.reacao === undefined).map(([id]) => v.pessoas[id]).filter(p => p?.vivo);
function reagirAoFilho(v: Vida, id: string, reacao: 'ajudar' | 'contar' | 'esperar'): string {
  const b = v.origem70!.filhos![id], p = v.pessoas[id], g = p.genero;
  b.reacao = reacao; b.t = v.t;
  if (reacao === 'ajudar') { cobrar(v, preco(v, 800), `Busca pela origem de ${p.nome}`); mexe(v, id, 9, -4); sente(v, -1, 3); lembrarCom(v, id, 'Você ajudou a procurar quem gerou.', 'apoio', 3); return `Vocês abriram a pasta da adoção na mesa da cozinha. ${p.nome} segurou a sua mão por baixo dela.`; }
  if (reacao === 'contar') { mexe(v, id, 4); lembrarCom(v, id, 'Você contou tudo o que sabia da adoção.', 'apoio', 2); return `Você contou o que sabia: um nome, uma cidade, uma data. ${p.nome} anotou tudo e disse que ia ${flex(g, 'sozinho', 'sozinha', 'sozinhe')}.`; }
  mexe(v, id, -6, 12); lembrarCom(v, id, 'Você pediu que não procurasse agora.', 'conflito', 2);
  return `${p.nome} disse "tudo bem" e fechou a porta do quarto. Vai procurar do mesmo jeito.`;
}
function anoDosFilhos(v: Vida): void {
  for (const f of seusFilhos71(v)) {
    if (!f.vivo || (v.fatos[`adotado_${f.id}`] === undefined && !f.adotado70)) continue;
    const b = v.origem70?.filhos?.[f.id], r = rngDe(v.id, 'origem70', 'filho', f.id, v.t);
    if (!b) {
      const i = idadePessoa(v, f);
      if (i < 13 || i > 35 || !r.chance(0.1) || v.vinculos[f.id]?.ruptura) continue;
      const x = (v.origem70 ??= { desde: v.t, motivo: 'exame', etapa: 0, sabem: true, pistas: [], feitos: {}, achados: [], livro: [] });
      (x.filhos ??= {})[f.id] = { t: v.t };
      continue;
    }
    if (b.t >= v.t || b.fim) continue;
    if (b.reacao === undefined) { b.reacao = 'segredo'; b.t = v.t; mexe(v, f.id, -4, 7); escrever(v, { texto: `${f.nome} esperou uma resposta sua sobre a adoção. Depois, foi procurar sem você.`, relevancia: 'biografia', tema: 'filhos', tom: 'ruim', pessoas: [f.id] }); continue; }
    const d = verdade70(v, f.id, f.tNasc, f.municipioNatal ?? v.eu.municipioNatal), junto = b.reacao === 'ajudar';
    b.fim = v.t >= d.morre ? `${d.nome} já tinha morrido, em ${anoDe(d.morre)}.` : !d.arquivo && !d.irmao ? 'Os registros se perderam.' : d.abre === 'nao' ? `${d.nome} pediu para não ser procurada.` : d.irmao && !d.arquivo ? `Achou ${d.irmao.nome}, ${flex(d.irmao.genero, 'um meio-irmão', 'uma meia-irmã', 'ume meie-irmane')}.` : `Conheceu ${d.nome}, em ${nomeLugar(d.cidade)}.`;
    if (junto) mexe(v, f.id, 5);
    escrever(v, { texto: `${f.nome} foi atrás da própria origem. ${b.fim} ${junto ? 'Na volta, jantou em casa e contou tudo.' : b.reacao === 'contar' ? 'Ligou para contar.' : 'Você soube por outra pessoa.'}`, relevancia: 'biografia', tema: 'filhos', tom: junto ? 'bom' : 'neutro', pessoas: [f.id] });
    lembrarCom(v, f.id, `Procurou a própria origem. ${b.fim}`, 'descoberta', 2);
  }
}

/* ------------------------------------------------------------------ O ano */
export function anoDaOrigem70(v: Vida, _r?: Rng): void {
  if (v.morte) return;
  anoDosFilhos(v);
  const r = rngDe(v.id, 'origem70', 'ano', v.t), i = idade(v);
  if (v.eu.adotado70 && v.fatos['adocao_escondida70'] !== undefined) {
    if (i >= 10 && r.chance(i === 18 ? 0.35 : 0.08)) revelar(v, r.pick(['Uma tia falou demais num almoço.', 'Havia uma pasta no fundo do armário, com o seu nome.', 'O seu tipo de sangue não combinava com o de ninguém em casa.', 'Chamaram você para conversar na sala, com a televisão desligada.']));
    return;
  }
  if (v.eu.adotado70 && !v.origem70?.verdade && i >= 5) {
    const x = garantir(v);
    if (x.motivo !== 'adocao') { x.motivo = 'adocao'; x.verdade = undefined; garantir(v); }
    if (i <= 9) { const p = deCriacao70(v)[0]; if (p) escrever(v, { texto: `${p.nome} contou, de novo, a história do dia em que você chegou. Você já sabe as falas de cor.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [p.id] }); }
  }
  const x = v.origem70;
  if (!x) return;
  if (x.exame && x.exame.aberto === undefined && x.exame.t < v.t) abrirExame(v, x);
  // O segredo da busca não dura: a conta do cartório, um recado.
  if (!x.sabem && (x.etapa > 0 || x.achados.length) && deCriacao70(v).length && r.chance(0.3)) {
    x.sabem = true; const ps = deCriacao70(v);
    for (const p of ps) { mexe(v, p.id, -3, 12); lembrarCom(v, p.id, 'Descobriu por outra pessoa que você estava procurando a sua origem.', 'conflito', 2); }
    nota(v, x, `${ps[0].nome} achou o recibo da busca numa gaveta. "Você podia ter me contado."`, false, ps.map(p => p.id));
  }
  for (const a of x.achados) {
    const p = v.pessoas[a.id];
    if (!p || a.modo === 'morte') continue;
    if (a.papel === 'mae' && p.vivo && x.verdade && v.t >= x.verdade.morre && a.modo !== 'contato' && a.modo !== 'perto') {
      // Quem esperou demais para escrever: ela morre como estava escrito desde o começo.
      a.modo = 'morte'; p.vivo = false; p.tMorte = v.t; sente(v, -6, 4);
      nota(v, x, `${p.nome} morreu antes de vocês se conhecerem.`, true, [p.id]); continue;
    }
    if (!p.vivo) continue;
    if (a.modo === 'esperando' && v.t >= (a.responde ?? 0)) {
      if (x.verdade!.abre === 'tarde') { conhecer(v, a, 12); sente(v, 6, -2); nota(v, x, `${p.nome} respondeu, anos depois: "Eu precisava contar aos meus primeiro". Vocês se viram numa praça.`, true, [p.id]); }
      else { a.modo = 'fechada'; delete v.vinculos[p.id]; sente(v, -6, 3); nota(v, x, `${p.nome} respondeu com uma linha: pediu para não ser procurada.`, true, [p.id]); }
    }
  }
  if (x.caso && x.caso.t < v.t) { x.feitos[`caso:${x.caso.id}`] = v.t; x.caso = undefined; nota(v, x, 'O convite entre as duas famílias ficou sem resposta.'); }
  const junto = x.achados.some(a => (a.modo === 'contato' || a.modo === 'perto') && v.t - a.t >= 12 && v.pessoas[a.id]?.vivo);
  if (!x.caso && junto && !v.justica?.prisao) {
    if (x.feitos['caso:juntar'] === undefined && x.sabem && deCriacao70(v).length && x.motivo === 'adocao') x.caso = { id: 'juntar', t: v.t };
    else if (x.feitos['caso:data'] === undefined && r.chance(0.4)) x.caso = { id: 'data', t: v.t };
  }
}
/** A pergunta aberta depois do encontro, em palavras. */
export function casoDaOrigem70(v: Vida): { id: string; titulo: string; sobre: string; texto: string; ops: { id: 'juntar' | 'separado' | 'ir' | 'ligar'; rotulo: string; efeito: string }[] } | undefined {
  const x = v.origem70, a = x?.achados.find(y => (y.modo === 'contato' || y.modo === 'perto') && v.pessoas[y.id]?.vivo), p = a && v.pessoas[a.id];
  if (!x?.caso || !p) return undefined;
  if (x.caso.id === 'juntar') { const m = deCriacao70(v)[0]; return m && { id: 'juntar', titulo: `${m.nome} quer conhecer ${p.nome}`, sobre: 'A sua família de sempre e a que apareceu', texto: `${m.nome} perguntou se pode levar um bolo.`, ops: [{ id: 'juntar', rotulo: 'Juntar as duas famílias', efeito: (v.vinculos[m.id]?.proximidade ?? 0) >= 45 ? 'Todo mundo na mesma mesa' : 'Vocês andam distantes; pode ser um almoço difícil' }, { id: 'separado', rotulo: 'Manter separado', efeito: 'Mais simples; alguém fica de fora' }] }; }
  return { id: 'data', titulo: `${p.nome} quer passar o seu aniversário com você`, sobre: 'O primeiro juntos', texto: `${p.nome} sabe a data de cor.`, ops: [{ id: 'ir', rotulo: 'Passar o dia juntos', efeito: 'Aproxima vocês' }, { id: 'ligar', rotulo: 'Só ligar', efeito: 'Um passo menor' }] };
}
/** Com quem dá para abrir o resultado: o par e um irmão. */
export const paraAbrirJunto70 = (v: Vida): Pessoa[] => [parceiro(v)?.p, irmaos(v).filter(p => p.vivo && idadePessoa(v, p) >= 14 && !v.origem70?.achados.some(a => a.id === p.id)).sort((a, b) => (v.vinculos[b.id]?.proximidade ?? 0) - (v.vinculos[a.id]?.proximidade ?? 0))[0]].filter((p): p is Pessoa => !!p && p.vivo);
export const tituloDaOrigem70 = (v: Vida): string => (sabeQueChegou70(v) ? 'Você chegou à família por adoção' : 'Quem apareceu');

registrarExtra38(['origem70'], dispOrigem70 as never, fazerOrigem70 as never);
registrarGanchoDoAno39(anoDaOrigem70);
ESPERAS58.push(v => { const p = pedidosDosFilhos70(v)[0]; return p ? { id: `origem70:filho:${p.id}`, titulo: `${p.nome} quer saber de onde veio`, onde: 'Pessoas' } : undefined; });
ESPERAS58.push(v => { const c = casoDaOrigem70(v); return c ? { id: `origem70:${c.id}:${v.origem70!.caso!.t}`, titulo: c.titulo, onde: 'Pessoas' } : undefined; });
