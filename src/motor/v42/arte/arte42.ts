/**
 * VIDA 42 · A ARTE A FUNDO: as cinco datas marcantes do ano (os shows, a temporada da peça, o festival, a feira, os testes
 * de elenco, os momentos da produção), o grupo (a banda, a companhia, o elenco, a editora), os fãs, o contrato, a escada
 * e o rival de geração, as regras da época — e as ações.
 *
 *   MÚSICA    o show de lançamento, o festival da época, a casa grande, a estrada, o fim de ano; tocar os sucessos,
 *             mostrar as novas, improvisar, chamar um convidado.
 *   ATUAÇÃO   sem produção: os testes (a série, o comercial, a leitura, o festival de curtas, a peça dos amigos) — um teste
 *             bom vira proposta de verdade no audiovisual; com produção: a leitura, a cena difícil, a estreia, a coletiva,
 *             o último capítulo.
 *   DANÇA     a estreia, o festival, a turnê, a temporada no municipal, a gala.
 *   ESCRITA   o lançamento, a bienal, a feira literária, a escola que adotou o livro, a entrevista.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { habilidade } from '../../sistemas/frentes';
import { somarAoNome, nomePor } from '../../sistemas/notoriedade';
import { crescerPublico, linguagemEmCena, registrarNoCurriculo } from '../../sistemas/cena';
import { modoDoTrabalho } from '../../sistemas/profissao';
import { agenteDe, emProducao, GANCHOS_AV42, novaProposta, porteMaximoDoTeste, receberDaCena71 } from '../../sistemas/audiovisual';
import { casasDoTipo } from '../../sistemas/midias71';
import { premioGrande71, tituloNovo } from '../../sistemas/producoes';
import type { ContratoAV } from '../../tipos';
import { testeDaData71, testesDoAno71 } from './testes71';
import { paisDaVida } from '../../mundo/vida';
import { economiaLocal, municipio } from '../../dados/lugares';
import { lancar } from '../../sistemas/extrato';
import type { Art42, Data42, Pessoa42 } from '../tipos42';
import { ano42, anoTemporada42, marca42, mudar, nome42, pessoa42, vivos42 } from '../comum42';
import { DOMINIO_DA_LINGUAGEM42, alcanceDoContrato, suporteDaEpoca42, type Linguagem42 } from './projeto42';
import { vagas53 } from '../../v53/vagas53';

/* ------------------------------------------------------------------ quem é artista agora */

const DA_TRILHA: Record<string, Linguagem42> = { musica: 'musica', orquestra: 'musica', cena: 'cena', danca: 'danca', literatura: 'escrita' };

/** A arte desta vida, se há uma a sério: o trabalho (principal ou em paralelo), ou o grupo de fora (a banda, o grupo de teatro). */
export function artistaAtivo42(v: Vida): { ling: Linguagem42; oficio: 'principal' | 'paralelo' | 'grupo' } | undefined {
  if (idade(v) < 14 || v.morte) return undefined;
  const tr = v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId)?.trilha : undefined;
  // VIDA 53 · Fase 6: o músico de orquestra e o produtor musical têm o ciclo próprio (`v53/arte/obra53`), não o do palco.
  const semPalco = (id?: string) => id === 'musico_orquestra' || id === 'produtor_musical';
  if (tr && DA_TRILHA[tr] && !semPalco(v.trabalho.atual?.ocupacaoId)) return { ling: DA_TRILHA[tr], oficio: 'principal' };
  const tp = v.trabalho.paralela ? ocupacaoOuNula(v.trabalho.paralela.ocupacaoId)?.trilha : undefined;
  if (tp && DA_TRILHA[tp]) return { ling: DA_TRILHA[tp], oficio: 'paralelo' };
  const p = v.caminhos.arte;
  if (p?.ativo) {
    const l: Linguagem42 | undefined = p.linguagem === 'musica' ? 'musica' : p.linguagem === 'teatro' ? 'cena' : p.linguagem === 'danca' ? 'danca' : p.linguagem === 'escrita' ? 'escrita' : undefined;
    if (l) return { ling: l, oficio: 'grupo' };
  }
  if (modoDoTrabalho(v) === 'artista' && linguagemEmCena(v) === 'teatro') return { ling: 'cena', oficio: 'principal' };
  return undefined;
}

export const publicoDe42 = (v: Vida) => (v.caminhos.arte?.ativo ? v.caminhos.arte.publico : Math.max(v.trabalho.atual?.clientela ?? 0, v.trabalho.paralela?.clientela ?? 0, 0));

export function art42De(v: Vida, ano = anoTemporada42(v)): Art42 | undefined {
  const a = artistaAtivo42(v);
  if (!a) return undefined;
  const c = (v.c42 ??= { mesa: [], arcos: {}, vistos: {}, marcas: [] });
  if (!c.art || c.art.linguagem !== a.ling) {
    c.art = { linguagem: a.ling, ano: 0, datas: [], projetos: [], grupo: grupoArtistico42(v, a.ling), fas: Math.round(clamp(20 + publicoDe42(v) * 0.4)), feitas: {}, livro: [] };
  }
  const x = c.art;
  if (!x.rival) x.rival = { nome: nome42(v, `rival_arte_${a.ling}`, Math.max(18, idade(v))), forca: Math.round(clamp(habilidade(v, DOMINIO_DA_LINGUAGEM42[a.ling]) + 3)), desde: v.t, vencidas: 0, perdidas: 0 };
  if (x.ano !== ano) { x.ano = ano; x.datas = datasDoAno42(v, a.ling, ano); }
  return x;
}

/* ------------------------------------------------------------------ o grupo */

export function grupoArtistico42(v: Vida, ling: Linguagem42): Pessoa42[] {
  const s = (k: string) => `arte_${ling}_${k}_${Math.floor(v.t / 12)}`;
  const banda = v.caminhos.arte?.ativo && v.caminhos.arte.tipo === 'banda';
  if (ling === 'musica') return banda || v.trabalho.atual?.ocupacaoId !== 'musico_orquestra'
    ? [pessoa42(v, s('guitarra'), banda ? 'na guitarra' : 'o guitarrista da banda de apoio', 28, undefined, 'vaidoso'), pessoa42(v, s('baixo'), banda ? 'no baixo' : 'a baixista', 30, 'feminino', 'leal'), pessoa42(v, s('bateria'), banda ? 'na bateria' : 'o baterista', 27, 'masculino', 'festeiro'), pessoa42(v, s('produtor'), 'o produtor', 40, undefined, 'exigente'), pessoa42(v, s('empresario'), 'o empresário', 45, undefined, 'esperto')]
    : [pessoa42(v, s('maestro'), 'o maestro', 55, undefined, 'exigente'), pessoa42(v, s('spalla'), 'a spalla', 40, 'feminino', 'líder'), pessoa42(v, s('naipe'), 'o colega de naipe', 33, undefined, 'ambicioso')];
  if (ling === 'cena') {
    const ag = agenteDe(v);
    // VIDA 71: o papel segue o gênero de quem o faz (era "o diretor" com nome de mulher).
    const g = (k: string): 'masculino' | 'feminino' => (rngDe(v.id, 'genero42', s(k)).chance(0.5) ? 'masculino' : 'feminino');
    const gd = g('diretor'), gr = v.eu.genero === 'feminino' ? 'feminino' : v.eu.genero === 'masculino' ? 'masculino' : g('rival');
    const agF = ag?.pessoaId ? v.pessoas[ag.pessoaId]?.genero === 'feminino' : false;
    return [...(ag ? [{ id: 'p42_agente', nome: ag.nome, papel: agF ? 'a agente' : 'o agente', relacao: 55, desde: ag.tInicio }] : []), pessoa42(v, s('diretor'), gd === 'feminino' ? 'a diretora' : 'o diretor', 50, gd, 'exigente'), pessoa42(v, s('colega'), 'a colega de elenco', 30, 'feminino', 'generosa'), pessoa42(v, s('preparador'), 'a preparadora de elenco', 45, 'feminino', 'calma'), pessoa42(v, s('rival'), gr === 'feminino' ? 'a atriz da mesma geração' : 'o ator da mesma geração', Math.max(18, idade(v)), gr, 'ambicioso')];
  }
  if (ling === 'danca') return [pessoa42(v, s('diretor'), 'a diretora artística', 52, 'feminino', 'exigente'), pessoa42(v, s('coreografo'), 'o coreógrafo', 40, undefined, 'visionário'), pessoa42(v, s('parceiro'), 'o parceiro de dança', 26, undefined, 'leal'), pessoa42(v, s('ensaiadora'), 'a ensaiadora', 48, 'feminino', 'rigorosa'), pessoa42(v, s('rival'), 'a bailarina que disputa os papéis', 24, 'feminino', 'ambiciosa')];
  return [pessoa42(v, s('editor'), 'a editora', 46, 'feminino', 'exigente'), pessoa42(v, s('agente'), 'o agente literário', 50, undefined, 'esperto'), pessoa42(v, s('leitor'), 'o primeiro leitor (o amigo que lê tudo)', 40, undefined, 'sincero'), pessoa42(v, s('livreiro'), 'o livreiro da esquina', 60, undefined, 'apaixonado')];
}

/* ------------------------------------------------------------------ as datas */

const ROCK_IN_RIO = [1985, 1991, 2001, 2011, 2013, 2015, 2017, 2019, 2022, 2024];

export function datasDoAno42(v: Vida, ling: Linguagem42, ano: number): Data42[] {
  const br = paisDaVida(v) === 'BR';
  const cidade = municipio(v.moradia.municipioId).nome;
  const pub = publicoDe42(v);
  const D = (k: number, mes: number, tipo: string, titulo: string, lugar: string, peso: 1 | 2 | 3): Data42 => ({ id: `d42_${ano}_${k}`, ano, mes, tipo, titulo, lugar, peso });
  // VIDA 53 (0.3): a primeira e a última data do ano ficam; as três do meio saem de um banco, com memória (o festival
  // deste ano, a estrada, a televisão, o bar da volta às origens — não as mesmas três todo ano).
  type Vaga = [tipo: string, titulo: string, lugar: string, peso: 1 | 2 | 3];
  const meio = (pool: string, banco: Vaga[], meses: [number, number, number]): Data42[] =>
    vagas53(v, `arte53_${pool}`, banco, b => b[0], ano, 3, 3).sort((a, b) => banco.indexOf(a) - banco.indexOf(b)).map((b, i) => D(i + 1, meses[i], b[0], b[1], b[2], b[3]));
  if (ling === 'musica') {
    const festival = br && ano >= 1965 && ano <= 1972 ? 'o festival da canção da TV' : br && ROCK_IN_RIO.includes(ano) && pub >= 60 ? 'o Rock in Rio' : br && ano >= 2012 && pub >= 55 ? 'um grande festival de música em São Paulo' : 'um festival de verão';
    const casa = pub >= 75 ? 'um estádio' : pub >= 50 ? 'a maior casa de shows da capital' : pub >= 25 ? 'um teatro da capital' : 'o bar de sempre';
    const tv = ano >= 2010 ? 'Um programa de auditório na TV e um podcast grande' : ano >= 1955 ? 'Um programa de auditório na TV' : 'Um programa de auditório no rádio';
    return [
      D(0, 3, 'lancamento', pub >= 25 ? 'O show de lançamento' : 'O show da sexta-feira', pub >= 25 ? 'um teatro da cidade' : `um bar de ${cidade}`, 1),
      ...meio('musica', [
        ['festival', `${festival.charAt(0).toUpperCase()}${festival.slice(1)}`, festival, 2],
        ['casa_grande', `A noite em ${casa}`, casa, 2],
        ['estrada', 'A estrada: três cidades do interior em quatro dias', 'o interior', 1],
        ['tv', tv, ano >= 1955 ? 'um estúdio de TV' : 'uma rádio', 2],
        ['origem', 'A volta ao bar onde tudo começou', `um bar de ${cidade}`, 1],
        ['dueto', 'O dueto no show de outro artista', 'o show de um colega', 2],
        ['beneficente', 'O show beneficente', 'uma praça', 1],
        ...(br ? [['carnaval', ano >= 1990 ? 'O trio elétrico no carnaval' : 'O baile de carnaval', ano >= 1990 ? 'o circuito do carnaval' : 'um clube', 2] as Vaga] : [])
      ], [5, 7, 9]),
      D(4, 12, 'fim_de_ano', pub >= 50 ? 'O show de fim de ano, na praia' : 'O show de fim de ano', pub >= 50 ? 'a praia, ao ar livre' : cidade, 3)
    ];
  }
  if (ling === 'cena') {
    const prod = emProducao(v)[0];
    if (prod) return datasDaProducao71(prod, ano, 2);
    // VIDA 71: os testes saem de um banco com época e país, e esperam alguns anos para voltar (`testes71`).
    return vagas53(v, 'arte53_testes', testesDoAno71(v), t => t.id, ano, 5, 3).map((t, k) => D(k, 2 + k * 2, t.id, t.titulo, t.lugar, t.peso));
  }
  if (ling === 'danca') return [
    D(0, 3, 'estreia', 'A estreia da temporada', 'o teatro da companhia', 2),
    ...meio('danca', [
      ['festival', br && ano >= 1983 ? 'O Festival de Dança de Joinville' : 'Um festival de dança', br && ano >= 1983 ? 'Joinville' : 'o festival', 2],
      ['turne', 'A turnê pelo interior', 'o interior', 1],
      ['municipal', 'A temporada no teatro municipal', 'o teatro municipal', 2],
      ['convidada', 'A companhia de fora que chamou você como convidada', 'outra companhia', 2],
      ['escola', 'A apresentação nas escolas públicas', 'as escolas da cidade', 1],
      ['concurso', 'O concurso internacional', 'o exterior', 3],
      ['remontagem', 'A remontagem de um clássico', 'o teatro da companhia', 2]
    ], [7, 8, 10]),
    D(4, 12, 'gala', 'A gala de fim de ano', 'o teatro', 3)
  ];
  return [
    D(0, 3, 'lancamento', 'A noite de autógrafos', `uma livraria de ${cidade}`, 1),
    ...meio('letras', [
      ['bienal', br && ano >= 1970 ? 'A Bienal do Livro' : 'Uma feira do livro', br ? 'São Paulo' : 'a feira', 2],
      ['flip', br && ano >= 2003 ? 'A Flip, em Paraty' : 'Um encontro de escritores', br && ano >= 2003 ? 'Paraty' : 'o encontro', 3],
      ['escola', 'A escola que adotou o seu livro', 'uma escola pública', 1],
      ['clube', 'O clube de leitura que escolheu o seu livro', 'a casa de uma leitora', 1],
      ['oficina', 'A oficina de escrita que você vai dar', 'um centro cultural', 1],
      ['traducao', 'A editora estrangeira que quer traduzir o livro', 'uma feira internacional', 2],
      ['universidade', 'A mesa na universidade', 'uma universidade', 2]
    ], [5, 7, 9]),
    D(4, 11, 'entrevista', ano >= 2018 ? 'A entrevista num podcast grande' : ano >= 1970 ? 'A entrevista na TV' : 'A entrevista no rádio', 'a imprensa', 2)
  ];
}

export interface EscolhaArte42 { id: string; rotulo: string; sobre: string; media: number; variancia: number; critica: number }

export function escolhasDaData42(ling: Linguagem42, d: Data42): EscolhaArte42[] {
  if (ling === 'musica') return [
    { id: 'sucessos', rotulo: 'Tocar os sucessos', sobre: 'A plateia canta junto; quem queria novidade sai frio.', media: 0.2, variancia: 0.6, critica: -1 },
    { id: 'novas', rotulo: 'Mostrar as músicas novas', sobre: 'Pode ser a noite em que nasce o próximo sucesso — ou a plateia conversando.', media: 0, variancia: 1.2, critica: 2 },
    { id: 'improviso', rotulo: 'Improvisar, ler a plateia', sobre: 'As noites lendárias são assim. As desastrosas também.', media: 0.1, variancia: 1.6, critica: 1 },
    { id: 'convidado', rotulo: 'Chamar um convidado especial', sobre: 'Mais gente, mais custo, um dueto que pode viralizar.', media: 0.25, variancia: 0.8, critica: 0 }
  ];
  if (ling === 'cena') {
    if (ehTeste71(d.tipo)) return [
      { id: 'preparar', rotulo: 'Estudar o papel a fundo', sobre: 'Chega pronto. Às vezes, pronto demais.', media: 0.2, variancia: 0.7, critica: 1 },
      { id: 'natural', rotulo: 'Ir como você é', sobre: 'Quando o papel é você, ninguém faz melhor.', media: 0, variancia: 1.1, critica: 0 },
      { id: 'indicacao', rotulo: 'Pedir a alguém que indique você', sobre: 'Abre a porta; a sala ainda decide.', media: 0.25, variancia: 0.8, critica: 0 },
      { id: 'ousar', rotulo: 'Propor algo que ninguém pediu', sobre: 'Ou te chamam na hora, ou nunca mais.', media: 0.05, variancia: 1.6, critica: 2 }
    ];
    return [
      { id: 'entregar', rotulo: 'Entregar o que a direção pede', sobre: 'Seguro; o diretor confia.', media: 0.05, variancia: 0.6, critica: 0 },
      { id: 'propor', rotulo: 'Propor, arriscar na cena', sobre: 'A cena pode virar a cena do trabalho.', media: 0.15, variancia: 1.3, critica: 2 },
      { id: 'imprensa', rotulo: 'Aparecer: imprensa, redes, bastidores', sobre: 'O público te conhece; a crítica, nem tanto.', media: 0.1, variancia: 0.9, critica: -1 }
    ];
  }
  if (ling === 'danca') return [
    { id: 'tecnica', rotulo: 'Precisão técnica, sem riscos', sobre: 'A banca e a crítica respeitam.', media: 0.1, variancia: 0.6, critica: 1 },
    { id: 'expressao', rotulo: 'Arriscar na interpretação', sobre: 'A noite em que a plateia levanta — ou a queda no meio do palco.', media: 0.15, variancia: 1.4, critica: 2 },
    { id: 'poupar', rotulo: 'Poupar o corpo para a temporada', sobre: 'Menos brilho; o corpo agradece.', media: -0.4, variancia: 0.6, critica: 0 }
  ];
  return [
    { id: 'ler', rotulo: 'Ler um trecho do livro', sobre: 'Quem ouve quer ler.', media: 0.1, variancia: 0.7, critica: 1 },
    { id: 'polemica', rotulo: 'Dizer o que pensa, sem medo', sobre: 'Vira manchete — para o bem ou para o mal.', media: 0.15, variancia: 1.6, critica: 0 },
    { id: 'ouvir', rotulo: 'Ouvir os leitores', sobre: 'Devagar, e para sempre.', media: 0.05, variancia: 0.6, critica: 0 },
    { id: 'vender', rotulo: 'Foco em vender e autografar', sobre: 'A fila anda; a conversa, não.', media: 0.1, variancia: 0.5, critica: -1 }
  ];
}

/** O teste (o que abre porta) e a data de uma produção que já é sua são coisas diferentes. */
const ehTeste71 = (tipo: string) => tipo.startsWith('comercial') || !!testeDaData71(tipo);

/** As datas da produção em andamento, a partir de um mês. */
export function datasDaProducao71(p: Pick<ContratoAV, 'id' | 'titulo' | 'casa' | 'tipo' | 'meses'>, ano: number, mes: number): Data42[] {
  const D = (k: number, tipo: string, titulo: string, peso: 1 | 2 | 3): Data42 => ({ id: `d42_${ano}_${p.id}_${k}`, ano, mes: Math.min(12, mes + Math.round(k * Math.max(1, p.meses) / 4)), tipo, titulo, lugar: p.casa, peso });
  const palco = p.tipo === 'teatro';
  const todas = [
    D(0, 'mesa_leitura', `A primeira leitura de "${p.titulo}"`, 1),
    D(1, 'cena_dificil', palco ? 'O ensaio da cena que ninguém acerta' : 'A cena mais difícil do trabalho', 2),
    D(2, 'estreia', p.tipo === 'novela' || p.tipo === 'serie' ? (/plataforma/.test(p.casa) ? 'O dia em que a série entra no ar' : 'A estreia na TV') : p.tipo === 'curta' ? 'A primeira exibição do curta' : 'A estreia', 2),
    D(3, 'imprensa', 'A coletiva de imprensa', 1),
    D(4, 'fim', p.tipo === 'novela' ? 'O último capítulo' : p.tipo === 'teatro' ? 'A última sessão' : 'A festa de fim de filmagem', 3)
  ];
  return p.meses <= 1 ? [todas[1], todas[2]] : p.meses <= 3 ? [todas[0], todas[1], todas[2], todas[4]] : todas;
}
/** Assinou no meio do ano: as datas da produção entram na agenda (antes, ela só mudava no ano seguinte, com tudo já acabado). */
GANCHOS_AV42.comeco = (v, c) => {
  const x = v.c42?.art;
  const ano = anoTemporada42(v);
  if (!x || x.linguagem !== 'cena' || x.ano !== ano || x.datas.some(d => d.id.includes(`_${c.id}_`))) return;
  const feitas = x.datas.filter(d => d.feito || !ehTeste71(d.tipo)), testes = x.datas.filter(d => !d.feito && ehTeste71(d.tipo));
  const mes = Math.min(10, (feitas[feitas.length - 1]?.mes ?? 1) + 1);
  // A dedicação integral toma o ano; o trabalho de meio período deixa os testes que faltavam.
  x.datas = [...feitas, ...datasDaProducao71(c, ano, mes), ...(c.integral ? [] : testes.map(d => ({ ...d, mes: Math.min(12, Math.max(d.mes, mes + 1)) })))];
};

const r1 = (x: number) => Math.round(x * 10) / 10;

/** Faz a data: a nota da noite, a lotação, o dinheiro, os fãs, o nome — e, no teste bom, a proposta de verdade. */
export function fazerData42(v: Vida, x: Art42, id: string, escolha: string, simulado = false): string {
  const d = x.datas.find(y => y.id === id)!;
  const ling = x.linguagem as Linguagem42;
  const op = escolhasDaData42(ling, d).find(o => o.id === escolha) ?? escolhasDaData42(ling, d)[0];
  const r = rngDe(v.id, 'data42', d.id, op.id);
  const h = habilidade(v, DOMINIO_DA_LINGUAGEM42[ling]);
  const pub = publicoDe42(v);
  const esperado = 5.6 + (h - 60) / 14 + (pub - 40) / 90 + (x.fas - 50) / 160;
  const grupo = vivos42(x.grupo);
  const media = grupo.length ? grupo.reduce((s, p) => s + p.relacao, 0) / grupo.length : 50;
  const nota = r1(clamp(esperado + op.media + (media - 50) / 160 + r.normal() * op.variancia, 2, 10));
  const lotacao = Math.round(clamp(0.3 + pub / 140 + (nota - 6) * 0.07 + (d.peso - 1) * 0.05, 0.08, 1) * 100);
  const custo = economiaLocal(v.moradia.municipioId).custo;
  const abre = ling === 'cena' ? testeDaData71(d.tipo) : undefined;
  const comercial = ling === 'cena' && d.tipo.startsWith('comercial');
  const teste = !!abre || comercial;
  // VIDA 71: a data de uma produção não paga bilheteria (quem paga é o contrato, no fim): a noite soma na recepção do trabalho.
  const daProducao = ling === 'cena' && !teste;
  const renda = daProducao ? 0 : teste ? (comercial && nota >= 7.2 ? Math.round(1700 * custo * (1 + pub / 60) / 100) * 100 : 0) : Math.round(600 * custo * (1 + pub / 12) * lotacao / 100 * (op.id === 'convidado' ? 0.8 : 1) / 100) * 100;
  if (renda) {
    v.financas.conta += renda;
    if (teste) {
      receberDaCena71(v, renda, 0, 'Cachês de cena');
      // VIDA 71: o comercial da agenda também é trabalho feito (pagava e não entrava no currículo).
      registrarNoCurriculo(v, { tipo: 'publicidade', titulo: tituloNovo(v, 'publicidade', d.id), papel: 'elenco', onde: casasDoTipo(v, 'publicidade')[0], repercussao: 0, cache: renda });
    } else lancar(v, 'Cachês de apresentações', 'renda', renda);
  }
  if (daProducao) {
    const prod = emProducao(v).find(c => d.id.includes(`_${c.id}_`)) ?? emProducao(v)[0];
    if (prod) { const s = ((x.av ??= {})[prod.id] ??= { critica: 0, publico: 0 }); s.critica = Math.round((s.critica + (nota - 6.4) * 0.008 * d.peso + op.critica * 0.004) * 1000) / 1000; s.publico = Math.round((s.publico + (nota - 6.4) * 0.006 * d.peso - op.critica * 0.004) * 1000) / 1000; }
  }
  const marcante = nota >= 8.6;
  crescerPublico(v, (nota - 5.5) * 0.6 * d.peso);
  {
    // Os fãs: só a noite acima do comum traz gente nova; acima de 60, devagar (o fã-clube é de quem marcou época).
    let df = Math.round((nota - 7.2) * d.peso) + (op.id === 'ouvir' ? 1 : 0);
    if (df > 0 && x.fas >= 60) df = Math.round(df * 0.5);
    x.fas = mudar(x.fas, df);
  }
  // VIDA 71: em cena, a noite boa corre a cidade, não o país (o teatro de bairro fazia estrela).
  if (marcante) somarAoNome(v, 'arte', d.peso * (ling === 'cena' ? 0.3 : 0.8));
  if (op.id === 'polemica' && r.chance(0.35)) { x.fas = mudar(x.fas, -6); somarAoNome(v, 'arte', 1); }
  // O teste que deu certo vira proposta (o sistema do audiovisual: aceitar, negociar, recusar).
  let proposta = '';
  if (abre && !comercial && nota >= 7.7 && !simulado) {
    const tipo = abre.abre;
    const porte = Math.min(porteMaximoDoTeste(v), d.peso >= 3 ? 2 : 1) as 0 | 1 | 2 | 3;
    const papel = nota >= 9.1 ? 'protagonista' : nota >= 8.4 ? 'papel de destaque' : 'elenco de apoio';
    const c = novaProposta(v, { tipo, porte, papel, casa: d.tipo === 't_plataforma' ? 'uma plataforma de streaming' : r.pick(casasDoTipo(v, tipo)), titulo: tituloNovo(v, tipo, d.id) });
    proposta = ` Ligaram depois: a proposta (${c.papel}) está na mesa do trabalho.`;
  }
  const resultado = daProducao ? (nota >= 7.3 ? 'você saiu de lá maior do que entrou' : nota >= 5.5 ? 'deu certo, sem brilho' : 'não foi o seu dia, e a equipe notou') : comercial ? (renda ? `você ficou com o trabalho: ${renda.toLocaleString('pt-BR')} de cachê` : 'escolheram outro rosto') : teste ? (nota >= 7.3 ? 'a sala gostou' : nota >= 5.5 ? 'agradeceram e disseram que ligam' : 'não ligaram') : `${lotacao}% da casa${renda ? `, ${renda.toLocaleString('pt-BR')} de bilheteria` : ''}`;
  const texto = `${d.titulo}: ${marcante ? 'uma noite para lembrar, e ' : nota <= 4.5 ? 'uma noite difícil: ' : ''}${resultado}.${proposta}`;
  d.feito = { escolha: op.id, nota, lotacao, renda, texto, ...(marcante ? { marcante: true } : {}), ...(simulado ? { simulado: true } : {}) };
  if (!simulado && (marcante || d.peso >= 3)) escrever(v, { texto, relevancia: marcante ? 'marco' : 'biografia', tema: 'trabalho', tom: nota >= 7 ? 'bom' : nota <= 4.5 ? 'ruim' : undefined, escolha: true });
  if (marcante && !simulado) marca42(v, texto);
  fasClube42(v, x);
  return texto;
}

/** O fã-clube nasce quando os fãs passam de 75 (com nome). */
function fasClube42(v: Vida, x: Art42): void {
  if (x.fas >= 75 && !x.faClube) {
    const n = `${v.eu.nome} ${v.eu.sobrenome}`;
    x.faClube = x.linguagem === 'escrita' ? `o clube de leitura "Leitores de ${n}"` : `o fã-clube oficial de ${n}`;
    const t = `Nasceu ${x.faClube}: gente que viaja para ver você, que sabe tudo de você.`;
    escrever(v, { texto: t, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    marca42(v, t);
  }
}

/* ------------------------------------------------------------------ as ações de grupo */

export type AcaoGrupoArte42 = 'aproximar' | 'ouvir' | 'impor' | 'creditos' | 'ensaiar' | 'fas' | 'descansar';

export const ROTULO_GRUPO_ARTE42: Record<Exclude<AcaoGrupoArte42, 'aproximar'>, string> = {
  ouvir: 'Ouvir o grupo antes de decidir',
  impor: 'Decidir sozinho, do seu jeito',
  creditos: 'Dividir os créditos e os direitos com o grupo',
  ensaiar: 'Ensaiar mais (estudo, técnica, repertório)',
  fas: 'Um encontro com os fãs (ou os leitores)',
  descansar: 'Parar uma semana'
};

export function fazerGrupoArte42(v: Vida, x: Art42, acao: AcaoGrupoArte42, alvo?: string): string {
  const a = anoTemporada42(v);
  const r = rngDe(v.id, 'grupoarte42', acao, alvo ?? '', a);
  x.feitas[acao === 'aproximar' ? `aproximar:${alvo}` : acao] = a;
  const g = vivos42(x.grupo);
  switch (acao) {
    case 'aproximar': { const p = g.find(y => y.id === alvo); if (!p) return 'Não há com quem.'; p.relacao = mudar(p.relacao, r.int(7, 14)); return `Você e ${p.nome} (${p.papel}) ficaram mais próximos.`; }
    case 'ouvir': for (const p of g) p.relacao = mudar(p.relacao, 5); return 'Você ouviu todo mundo antes de decidir. Demorou mais; o grupo saiu junto.';
    case 'impor': for (const p of g) p.relacao = mudar(p.relacao, p.traco === 'leal' ? -2 : -6); return 'Você decidiu sozinho. O trabalho ficou com a sua cara — e o grupo ficou calado.';
    case 'creditos': { for (const p of g) p.relacao = mudar(p.relacao, 9); if (x.contrato) x.contrato.royalties = Math.max(0.1, Math.round((x.contrato.royalties - 0.05) * 100) / 100); return 'Os créditos e os direitos agora são de todos. O grupo nunca esteve tão junto; a sua parte ficou menor.'; }
    case 'ensaiar': { v.mente.estresse = clamp(v.mente.estresse + 3); const f = v.caminhos.frentes[DOMINIO_DA_LINGUAGEM42[x.linguagem as Linguagem42]]; if (f) f.habilidade = clamp(f.habilidade + 0.8); return 'Mais horas de estudo e ensaio. Aparece no palco — e no cansaço.'; }
    case 'fas': x.fas = mudar(x.fas, r.int(3, 7)); fasClube42(v, x); return 'Uma tarde com os fãs: fotos, histórias, gente que viajou para estar ali.';
    case 'descansar': v.mente.estresse = clamp(v.mente.estresse - 8); return 'Uma semana parado. A cabeça voltou.';
  }
}

/** O grupo muda com o tempo: quem está mal sai (a carreira solo, outro projeto), entra alguém novo; o rival anda. */
export function anoDoGrupoArte42(v: Vida, x: Art42, ano: number): void {
  const r = rngDe(v.id, 'grupoarte42_ano', ano);
  for (const p of vivos42(x.grupo)) {
    p.relacao = mudar(p.relacao, p.relacao > 55 ? -3 : p.relacao < 45 ? 2 : 0);
    if (p.relacao < 30 && r.chance(0.45) && !/agente|editora|diretor/.test(p.papel)) {
      p.saiu = v.t;
      const novo = pessoa42(v, `${p.id}_sub_${ano}`, p.papel, 28, undefined, r.pick(['tímido', 'ambicioso', 'leal']));
      x.grupo.push(novo);
      const t = x.linguagem === 'musica' ? `${p.nome} saiu da banda (${p.papel}) — disse que era "diferença criativa". Entrou ${novo.nome}.` : `${p.nome} (${p.papel}) foi embora. Entrou ${novo.nome}.`;
      escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
      x.livro.push({ ano, linhas: [], resumo: t });
    }
  }
  if (x.rival) {
    const h = habilidade(v, DOMINIO_DA_LINGUAGEM42[x.linguagem as Linguagem42]);
    x.rival.forca = Math.round(clamp(x.rival.forca + (h - x.rival.forca) * 0.2 + r.normal() * 3));
    if (r.chance(0.35)) {
      const ganhou = x.rival.forca > h + 4;
      const ev = x.linguagem === 'musica' ? (ganhou ? 'lançou o disco do ano' : 'teve um disco morno') : x.linguagem === 'cena' ? (ganhou ? 'ficou com o papel que você queria' : 'perdeu um papel grande para você') : x.linguagem === 'danca' ? (ganhou ? 'virou solista antes de você' : 'perdeu a vaga de solista') : (ganhou ? 'ganhou o prêmio a que vocês dois concorriam' : 'foi finalista no seu lugar — e perdeu');
      if (ganhou) x.rival.perdidas++; else x.rival.vencidas++;
      x.rival.ultimo = { ano, texto: `${x.rival.nome} ${ev}.` };
    }
  }
  if (x.fas < 75) x.fas = mudar(x.fas, x.fas > 55 ? -2 : 0);
}

/* ------------------------------------------------------------------ a escada */

export interface DegrauArte42 { nome: string; feito: boolean; falta?: string }

export function escadaDaArte42(v: Vida, x: Art42): DegrauArte42[] {
  const pub = publicoDe42(v);
  const fama = nomePor(v, 'arte');
  const obras = (v.caminhos.obras ?? []).filter(o => o.linguagem === DOMINIO_DA_LINGUAGEM42[x.linguagem as Linguagem42]);
  const premio = obras.some(o => o.premio?.venceu) || (v.caminhos.curriculo ?? []).some(c => c.premio?.venceu && premioGrande71(c.premio));
  const alc = alcanceDoContrato(x);
  if (x.linguagem === 'musica') return [
    { nome: 'Bares e festas', feito: true },
    { nome: 'Independente, com público', feito: pub >= 25, falta: 'Público de 25: shows, um trabalho que pegue.' },
    { nome: 'Um selo', feito: alc >= 1, falta: 'Um contrato com um selo (a proposta chega na mesa).' },
    { nome: 'Uma gravadora grande', feito: alc >= 3, falta: 'Uma gravadora grande: público e um disco que repercuta.' },
    { nome: 'Estrela nacional', feito: pub >= 80 || fama >= 70, falta: 'O país cantando junto.' },
    { nome: 'Carreira internacional', feito: fama >= 90, falta: 'O nome lá fora.' }
  ];
  if (x.linguagem === 'cena') {
    const cv = v.caminhos.curriculo ?? [];
    const tem = (re: RegExp) => cv.some(c => re.test(c.papel));
    return [
      { nome: 'Figuração e testes', feito: true },
      { nome: 'Elenco de apoio', feito: cv.length > 0, falta: 'O primeiro trabalho no currículo.' },
      { nome: 'Papel de destaque', feito: tem(/destaque|coadjuvante|protagonista/), falta: 'Um teste muito bom, ou alguém na direção que confie.' },
      { nome: 'Protagonista', feito: tem(/protagonista/), falta: 'O papel principal: nome e um trabalho que repercutiu.' },
      { nome: 'Estrela', feito: fama >= 75 || premio, falta: 'O prêmio ou o público inteiro.' }
    ];
  }
  if (x.linguagem === 'danca') return [
    { nome: 'Escola', feito: true },
    { nome: 'Corpo de baile', feito: pub >= 10 || !!v.trabalho.atual, falta: 'Entrar numa companhia.' },
    { nome: 'Solista', feito: pub >= 40, falta: 'Os papéis de solo: técnica, presença e a diretora do seu lado.' },
    { nome: 'Primeiro bailarino', feito: pub >= 65 || premio, falta: 'O papel principal da temporada.' },
    { nome: 'Coreógrafo ou diretor', feito: (v.caminhos.obras ?? []).filter(o => o.linguagem === 'danca').length >= 3 && pub >= 50, falta: 'Criar os próprios espetáculos.' }
  ];
  return [
    { nome: 'Inédito', feito: true },
    { nome: 'Uma editora pequena', feito: obras.length >= 1, falta: 'O primeiro livro publicado.' },
    { nome: 'Uma editora grande', feito: alc >= 3 || obras.some(o => (o.comercial ?? o.recepcao) >= 2), falta: 'Um livro que venda — ou uma editora grande que aposte.' },
    { nome: 'Um prêmio literário', feito: premio, falta: 'Um livro que a crítica consagre.' },
    { nome: 'Cânone', feito: premio && fama >= 70, falta: 'Ser lido nas escolas e citado pelos outros.' }
  ];
}

/* ------------------------------------------------------------------ a época */

export function regrasDaArte42(v: Vida, x: Art42): { titulo: string; texto: string }[] {
  const ano = ano42(v);
  const br = paisDaVida(v) === 'BR';
  const out: { titulo: string; texto: string }[] = [];
  if (br && ano >= 1968 && ano <= 1988) out.push({ titulo: ano <= 1978 ? 'A censura prévia (AI-5)' : 'A Censura Federal', texto: 'Letras, peças e filmes passam pelo censor antes de chegar ao público. Um veto pode cortar a música do disco ou tirar a peça de cartaz.' });
  if (x.linguagem === 'musica') {
    const s = suporteDaEpoca42(ano);
    out.push({ titulo: `O disco: ${s.nome}`, texto: ano >= 2014 ? 'O que rende é o play — centavos por audição. O show e o nome pagam as contas.' : ano >= 2005 ? 'A pirataria e o download derrubaram a venda de discos; o show virou a renda.' : ano >= 1990 ? 'O auge da indústria: tiragens enormes, disco de ouro, de platina.' : 'A gravadora decide quem grava; o rádio decide quem toca.' });
    if (br) out.push(ano >= 1998 ? { titulo: 'O direito autoral (Lei 9.610/1998) e o ECAD', texto: 'Cada vez que a sua música toca em público (rádio, show, bar), o ECAD arrecada e repassa ao autor.' } : ano >= 1973 ? { titulo: 'O direito autoral (Lei 5.988/1973) e o ECAD', texto: 'A lei de 1973 criou o ECAD, que arrecada pelo que toca em público e repassa ao autor.' } : { titulo: 'O direito autoral antes do ECAD', texto: 'Várias sociedades arrecadam, cada uma com o seu repertório; muita coisa não chega ao autor.' });
  }
  if (x.linguagem === 'cena' && br && ano >= 1965) out.push({ titulo: 'A novela', texto: ano >= 2015 ? 'A TV aberta ainda tem a novela das nove; as plataformas de streaming disputam o elenco com contratos por obra.' : 'A novela diária é a maior vitrine do país: quem faz novela das nove é reconhecido na rua no dia seguinte.' });
  if (br && ano >= 1991) out.push({ titulo: 'A Lei Rouanet (Lei 8.313/1991)', texto: 'Empresas patrocinam projetos culturais e abatem do imposto. O projeto precisa ser aprovado antes e prestar contas depois.' });
  else if (br && ano >= 1986) out.push({ titulo: 'A Lei Sarney (Lei 7.505/1986)', texto: 'A primeira lei de incentivo fiscal à cultura (até 1990).' });
  if (x.linguagem === 'escrita' && br && ano >= 2003) out.push({ titulo: 'As feiras e a Flip', texto: 'Desde 2003, a Festa Literária de Paraty põe o autor na mesa com o leitor; as feiras e as bienais vendem e lançam nomes.' });
  return out;
}

export const nomeDaLinguagem42 = (l: Linguagem42) => ({ musica: 'música', cena: 'atuação', danca: 'dança', escrita: 'escrita' }[l]);
