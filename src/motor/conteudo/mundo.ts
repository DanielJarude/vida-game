/**
 * O mundo, que acontece sem pedir licença: a economia do país, a cidade,
 * o calendário. E mais cenas de adolescência e juventude.
 */

import { abrirFesta70 } from '../sistemas/festaAberta70';
import { materiasDoProfessor } from '../mundo/materias';
import { rodizio53 } from '../v53/vistos53';
import { dinheiro as moeda } from '../texto';
import { OCUPACOES_DE_ATLETA } from '../sistemas/esporte';
import { perfilDe } from '../sistemas/perfisEsportivos';
import { disponivel as guardado } from '../sistemas/dinheiro';
import { variante52, variante52d, type Conteudo, type Ctx } from './base';
import { destinosDeExcursao52 } from './acontecimentosVariantes52';
import * as P from './papeis';
import { dinheiro, estresse, fato, feliz, gp, prox, tensao, custa, local } from './efeitos';
import { emRecessao, idadePessoa, temFato, tirarBem } from '../nucleo';
import { entrouEmCrise, saiuDaCrise } from '../sistemas/economia';
import { municipio } from '../dados/lugares';
import { paisDaVida } from '../mundo/vida';
import { rngDe } from '../rng';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { destinoDaFamilia, migrarComAFamilia } from '../sistemas/migracao';
import { moraComFamiliaDeOrigem } from '../sistemas/domicilio';
import type { Vida } from '../tipos';
import { cidadesDaVida, temFesta } from './local';

/** O carro ou a moto que dorme na rua: na cidade, com placa, fora da garagem de outro imóvel e sem bloqueio da Justiça. */
const veiculoNaRua = (v: Vida) => v.financas.bens.find((b): b is Veiculo => b.tipo === 'veiculo' && ['carro', 'moto'].includes(categoriaDoVeiculo(b)) && !guardadoLonge(v, b) && !b.garagem && !b.bloqueio && b.restauro71?.aberto === undefined && !modeloVeiculo(b.modeloId).foraDaRua && !modeloVeiculo(b.modeloId).pista);

/** Para onde foi o primeiro voo: escolhido à mão (o Brasil) ou as cidades grandes do país onde se mora. */
const VOOS: Record<string, string[]> = { BR: ['visitar um parente em São Paulo', 'um casamento em Recife', 'uma entrevista de emprego em Brasília', 'as férias em Salvador', 'um congresso em Porto Alegre'] };
function primeirosVoos(v: Vida): string[] {
  const curados = VOOS[paisDaVida(v)];
  // VIDA 55: Brasília é de abril de 1960; antes, a capital era o Rio.
  if (curados) return Math.floor(v.t / 12) < 1960 ? curados.map(x => x.replace('em Brasília', 'no Rio de Janeiro')) : curados;
  const grandes = cidadesDaVida(v).filter(m => m.id !== v.moradia.municipioId && (m.perfil === 'metropole' || m.capital));
  const cidades = (grandes.length ? grandes : cidadesDaVida(v).filter(m => m.id !== v.moradia.municipioId)).map(m => m.nome);
  if (!cidades.length) return ['uma viagem de férias'];
  return ['visitar um parente em', 'um casamento em', 'uma entrevista de emprego em', 'as férias em', 'um congresso em'].map((x, i) => `${x} ${cidades[i % cidades.length]}`);
}
import { criarPessoa, vincular } from '../pessoas';
import { anoDe } from '../tempo';
import { curso } from '../dados/cursos';
import { em } from '../sistemas/escola';
import { categoriaDoVeiculo, guardadoLonge, gv, textoVeiculo } from '../sistemas/veiculos';
import { cobreRoubo66, PAGA_NO_ROUBO66 } from '../v66/dinheiro/regras66';
import { dividaSemVeiculo } from '../sistemas/obrigacoes';
import { modeloVeiculo } from '../dados/bens';
import { checkupDoEvento } from '../sistemas/corpo';


/** O pai ou a mãe que mora em casa e tem um ofício qualificado — quem um empregador de fora patrocina e leva a família junto. */
const quemLevaAFamilia = (v: Vida) => P.genitorEmCasa(v).find(p => { const oc = p.ocupacao ? ocupacaoOuNula(p.ocupacao) : undefined; return !!oc && oc.nivel >= 2; });

/** Os estados do Nordeste brasileiro (o escopo do São João e da seca do sertão). */
const NORDESTE = ['BR-AL', 'BR-BA', 'BR-CE', 'BR-MA', 'BR-PB', 'BR-PE', 'BR-PI', 'BR-RN', 'BR-SE'];
import type { Veiculo } from '../tipos';


/** A recessão contada a partir de onde a pessoa está: empregada, estudando, aposentada. */
function textoDeRecessao(c: Ctx): string {
  const v = c.v;
  const e = v.trabalho.atual;
  const abertura = c.vezes === 0 ? 'O país entrou em recessão' : c.r.pick(['Mais uma crise econômica', 'O país voltou a entrar em recessão', 'Veio outra recessão']);
  if (v.trabalho.aposentadoria) return `${abertura}. A aposentadoria não mudou, mas o supermercado sim: a lista do mês encolheu.`;
  // A crise chega a cada trabalho do jeito DELE (FIX pós-REWORK 2: o "corte nas reuniões" de escritório vazava para o jogador de futebol).
  const esp = v.caminhos.esporte;
  if (e && esp?.fase === 'profissional' && OCUPACOES_DE_ATLETA.includes(e.ocupacaoId)) {
    const estrutura = perfilDe(esp.modalidade).estrutura;
    if (estrutura === 'circuito') return `${abertura}. No circuito, os patrocinadores encolheram: os torneios menores cortaram premiação, e cada viagem passou a pesar mais na conta.`;
    if (estrutura === 'equipe') return `${abertura}. Na equipe, o patrocínio não renovou e a coordenação avisou: a ajuda de custo pode atrasar, e a próxima viagem de competição está em dúvida.`;
    return `${abertura}. No clube, o patrocínio master não renovou e a diretoria avisou: ninguém contrata na próxima janela, e os salários podem atrasar.`;
  }
  if (e?.contrato === 'eletivo') return `${abertura}. No mandato, a arrecadação caiu e a cobrança subiu: cada obra prometida virou pergunta sem resposta.`;
  const n = v.caminhos.negocio;
  if (n && n.estado !== 'fechado' && (!e || e.ocupacaoId === n.ocupacaoId)) return `${abertura}. Em ${n.nome}, o movimento caiu primeiro e os fornecedores reajustaram depois.`;
  if (e && v.caminhos.arte?.ativo && ['musica', 'teatro', 'danca', 'arte', 'imagem', 'conteudo'].includes(e.ocupacaoId.split('_')[0])) return `${abertura}. Os editais foram adiados, as casas de show cortaram datas.`;
  if (e?.contrato === 'militar') return `${abertura}. Na caserna, o soldo continuou; o orçamento das operações, não.`;
  if (e && e.contrato === 'servidor') return `${abertura}. No serviço público o emprego ficou, mas o reajuste foi congelado e os colegas de fora começaram a ser demitidos.`;
  if (e && (e.contrato === 'autonomo' || e.contrato === 'informal')) return `${abertura}. Os clientes sumiram primeiro: quem pagava à vista passou a pedir fiado.`;
  if (e) return `${abertura}. ${em(e.empregador).charAt(0).toUpperCase()}${em(e.empregador).slice(1)}, a palavra "corte" começou a aparecer nas reuniões.`;
  if (v.educacao.matricula) return `${abertura}. Os estágios minguaram, e os veteranos formados voltaram para a casa dos pais.`;
  return `${abertura}: fábricas demitindo, lojas fechando, e as vagas que sobraram pedindo experiência.`;
}

/**
 * A recuperação, montada: o sinal na rua da cidade de quem vive (o "contrata-se", a obra, o shopping) + o que mudou NA
 * vida (o trabalho, o negócio, a procura, a casa da infância) + às vezes quem estava junto. Sorteio derivado.
 */
function textoDeRecuperacao(c: Ctx, k: number): string {
  const v = c.v;
  const r = rngDe(v.id, 'recuperacao', v.t, k);
  const cidade = municipio(v.moradia.municipioId).nome;
  const sinal = r.pick([
    `Em ${cidade}, os anúncios de vaga voltaram aos postes`,
    `As obras paradas de ${cidade} voltaram a fazer barulho`,
    `O comércio de ${cidade} voltou a pôr "contrata-se" na vitrine`,
    `O jornal anunciou o fim da recessão`,
    `A crise foi passando sem aviso`,
    `${cidade} voltou a ter fila no restaurante do almoço`
  ]);
  const quando = c.vezes === 0 ? '' : r.pick([' — de novo', ', mais uma vez', '']);
  const e = v.trabalho.atual;
  const n = v.caminhos.negocio;
  const pais = Object.values(v.vinculos).filter(x => (x.parentesco === 'mae' || x.parentesco === 'pai') && x.convivio.includes('casa')).map(x => v.pessoas[x.pessoaId]).filter(p => p?.vivo);
  const par = Object.values(v.vinculos).find(x => x.romance && ['namoro', 'morando_junto', 'casamento'].includes(x.romance.estagio) && v.pessoas[x.pessoaId]?.vivo);
  let vida: string;
  if (c.idade < 16) vida = pais[0] ? r.pick([`em casa, ${pais[0].nome} parou de fazer conta na ponta do lápis`, `o lanche da escola voltou para a mochila`, `${pais[0].nome} voltou a falar em viagem de fim de ano`]) : 'em casa, a conta do mercado parou de encolher';
  else if (v.trabalho.aposentadoria) vida = r.pick(['a aposentadoria voltou a render o mês inteiro', 'a lista do mercado voltou a ter o que tinha antes']);
  else if (n && n.estado !== 'fechado' && (!e || e.ocupacaoId === n.ocupacaoId)) vida = r.pick([`em ${n.nome}, o movimento voltou antes dos fornecedores`, `${n.nome} voltou a ter cliente na porta antes de abrir`]);
  else if (e?.contrato === 'servidor') vida = 'no serviço público, o reajuste congelado voltou à mesa';
  else if (e && (e.contrato === 'autonomo' || e.contrato === 'informal')) vida = r.pick(['os clientes voltaram a pagar à vista', 'a agenda voltou a encher sem precisar baixar o preço']);
  else if (e && v.caminhos.esporte?.fase === 'profissional') vida = 'o patrocínio voltou a aparecer na camisa';
  else if (e) vida = r.pick([`${em(e.empregador)}, a palavra "corte" sumiu das reuniões`, `${em(e.empregador)}, voltaram a falar em contratação`, `o medo de ser o próximo da lista foi passando`]);
  else if (v.educacao.matricula) vida = 'os estágios reapareceram no mural da faculdade';
  else if (c.idade >= 18) vida = r.pick(['as vagas voltaram — algumas pedindo o que você sabe fazer', 'a procura ficou menos sozinha: o telefone voltou a tocar']);
  else vida = 'o preço das coisas parou de ser assunto no almoço';
  const comQuem = par && c.idade >= 18 && r.chance(0.35) ? ` ${v.pessoas[par.pessoaId].nome} respirou junto.` : '';
  return `${sinal}${quando}; ${vida}.${comQuem}`;
}

function recessaoEmCasa(c: Ctx): string {
  const r = rngDe(c.v.id, 'recessao_casa', c.v.t);
  const pais = Object.values(c.v.vinculos).filter(x => (x.parentesco === 'mae' || x.parentesco === 'pai') && x.convivio.includes('casa')).map(x => c.v.pessoas[x.pessoaId]).filter(p => p?.vivo);
  const sem = pais.find(p => p.aperto?.tipo === 'desemprego' || !p.renda);
  const quem = pais[0];
  const opcoes = [
    'O país entrou em recessão. Em casa, a palavra apareceu no jornal da noite e depois na conta do mercado.',
    ...(sem ? [`O país entrou em recessão, e a recessão entrou em casa: ${sem.nome} passou a procurar trabalho todo dia.`] : []),
    ...(quem ? [`A crise chegou pelas conversas baixas de ${quem.nome} na cozinha, depois que as crianças iam dormir.`, `Na crise, ${quem.nome} cortou o que dava: a TV a cabo, o lanche da escola, a viagem do fim do ano.`] : []),
    c.v.origem.classe === 'alta' || c.v.origem.classe === 'media' ? 'A recessão apareceu como notícia na TV e como amigos da escola mudando de colégio no meio do ano.' : 'Na recessão, o mercado do bairro passou a vender fiado — e a anotar tudo num caderno.'
  ];
  return opcoes[Math.floor(r.next() * opcoes.length)];
}

/** REWORK 7.5: a notícia da cidade sobre a mesma virada da economia, deste ano (a origem do que chega em casa). */
function noticiaDaEconomia(v: Vida, qual: 'crise' | 'recuperacao'): string | undefined {
  for (let k = v.biografia.length - 1; k >= 0; k--) {
    const e = v.biografia[k];
    if (v.t - e.t > 12) return undefined;
    if (e.fato?.dados?.economia === qual) return e.id;
  }
  return undefined;
}

export const MUNDO: Conteudo[] = [
  /* ============================================================== ECONOMIA */
  {
    // A crise vem da economia do país (`sistemas/economia`): a biografia só conta quando ela chega.
    id: 'mun_recessao', tipo: 'acontecimento', idade: [6, 110], tema: 'dinheiro', repetir: 7, prioritario: true, origem: c => noticiaDaEconomia(c.v, 'crise'),
    quando: c => entrouEmCrise(c.v) || (!c.v.economia && !emRecessao(c.v) && false),
    narrar: c => ({
      // REWORK 4: para a criança, a crise chega pela casa DELA (quem perdeu o trabalho, o que deixou de ter) — não a
      // mesma frase em toda vida.
      texto: c.idade < 16 ? recessaoEmCasa(c) : textoDeRecessao(c),
      relevancia: 'biografia', tom: 'ruim',
      efeito: () => { estresse(c, 5); }
    })
  },
  {
    id: 'mun_recuperacao', tipo: 'acontecimento', idade: [6, 110], tema: 'dinheiro', repetir: 7, prioritario: true, origem: c => noticiaDaEconomia(c.v, 'recuperacao'),
    quando: c => saiuDaCrise(c.v),
    // FIX pós-REWORK 4: a recuperação chega a cada vida do jeito dela (a cidade, o trabalho, a casa) — não a mesma frase
    // para todas as vidas do país. (O sorteio de sempre é consumido igual: o resto da vida não muda.)
    narrar: c => ({ texto: textoDeRecuperacao(c, c.r.int(0, 1)), relevancia: c.vezes < 3 ? 'cotidiano' : 'tecnico' })
  },
  {
    id: 'mun_chuva_cidade', tipo: 'acontecimento', idade: [5, 110], tema: 'lugar', repetir: 10,
    quando: c => ['metropole', 'metropolitana', 'capital'].includes(municipio(c.v.moradia.municipioId).perfil),
    narrar: c => ({ texto: `Uma tempestade parou ${municipio(c.v.moradia.municipioId).nome}: avenidas alagadas, ônibus parados, gente dormindo no trabalho.`, relevancia: 'cotidiano' })
  },
  {
    id: 'mun_seca', tipo: 'acontecimento', idade: [5, 110], tema: 'lugar', repetir: 10,
    // O sertão: escopo de DIVISÃO (os estados do Nordeste), não de país.
    escopo: { divisoes: NORDESTE },
    quando: c => municipio(c.v.moradia.municipioId).perfil !== 'metropole',
    narrar: c => ({ texto: [
      'Um ano de seca: caminhão-pipa na rua, torneira seca dia sim, dia não, e o preço do feijão lá em cima.',
      'A chuva não veio de novo. O açude baixou até aparecer a torre da igreja velha, e a água passou a ser racionada.',
      'Seca outra vez. Quem tinha cisterna dividia com o vizinho; quem não tinha esperava o carro-pipa da prefeitura.',
      'O sertão ficou cinza. Na feira, o preço do milho e da farinha dobrou em poucos meses.'
    ][(c.vezes + c.r.int(0, 1)) % 4], relevancia: 'cotidiano', efeito: () => estresse(c, 3) })
  },
  {
    // A família muda de país (o pai ou a mãe foi trabalhar fora) e a criança vai junto — raro, e não é escolha dela.
    id: 'mun_familia_emigra', tipo: 'acontecimento', idade: [3, 15], tema: 'lugar', prioritario: true,
    // O sorteio é derivado (da vida e do ano) e sem papéis sorteados: não mexe no fluxo aleatório do resto do ano.
    quando: c => moraComFamiliaDeOrigem(c.v) && rngDe(c.v.id, 'familia_emigra', c.v.t).chance(0.002) && !!quemLevaAFamilia(c.v) && !!destinoDaFamilia(c.v, rngDe(c.v.id, 'destino_familia', c.v.t)),
    narrar: c => {
      const destino = destinoDaFamilia(c.v, rngDe(c.v.id, 'destino_familia', c.v.t));
      // A mudança acontece aqui (o texto conta onde a família foi parar, já com a moeda e a escola de lá).
      const texto = destino ? migrarComAFamilia(c.v, destino, quemLevaAFamilia(c.v)?.nome, { escrever: false }) : undefined;
      return texto ? { texto, relevancia: 'marco' } : null;
    }
  },
  {
    id: 'mun_sao_joao', tipo: 'acontecimento', idade: [5, 90], tema: 'lazer', repetir: 6,
    escopo: { divisoes: NORDESTE },
    narrar: c => ({ texto: rodizio53(c.v, 'sao_joao', SAO_JOAO53)(municipio(c.v.moradia.municipioId).nome), relevancia: 'cotidiano', tom: 'bom', efeito: () => feliz(c, 3) })
  },
  {
    id: 'mun_carnaval', tipo: 'decisao', idade: [16, 60], tema: 'lazer', repetir: 3,
    papeis: { amigo: P.amigo },
    quando: c => temFesta(c.v, 'carnaval') && ['metropole', 'capital', 'metropolitana'].includes(municipio(c.v.moradia.municipioId).perfil),
    titulo: 'Carnaval',
    texto: c => `${c.p.amigo.nome} chama para os quatro dias de bloco. Você também tem a opção de viajar para o interior e descansar.`,
    opcoes: [
      { id: 'bloco', texto: 'Cair no bloco', comportamento: { sociabilidade: 1 },
        resolver: c => ({ texto: 'Quatro dias de fantasia improvisada, marchinha e pé inchado.', memoria: null, efeito: () => { prox(c, 'amigo', 8); feliz(c, 5); dinheiro(c, -local(c, 300)); } }) },
      { id: 'descanso', texto: 'Descansar longe da folia', resolver: c => ({ texto: 'Rede, silêncio e cidade vazia.', memoria: null, efeito: () => estresse(c, -6) }) }
    ]
  },

  /* =========================================================== ADOLESCÊNCIA */
  {
    id: 'ado_professor', tipo: 'acontecimento', idade: [12, 17], tema: 'escola',
    quando: c => !!c.v.educacao.basica,
    narrar: c => {
      // A matéria é da escola de onde se estuda (`mundo/materias`): a língua do lugar, nunca "Português" fixo.
      const mat = c.r.pick(materiasDoProfessor());
      const materia = mat.nome;
      // Um professor marcante acende o gosto pela matéria dele.
      const frente = mat.frente as 'humanas';
      const fr = c.v.caminhos.frentes[frente];
      if (fr) fr.interesse = Math.min(100, fr.interesse + 15);
      const p = criarPessoa(c.v, c.r, { idade: c.r.int(28, 58), municipioId: c.v.moradia.municipioId });
      p.ocupacao = p.genero === 'feminino' ? `professora de ${materia}` : `professor de ${materia}`;
      const vin = vincular(c.v, p, { origem: 'escola', proximidade: 35, convivio: ['escola'], estagio: 'colega' });
      vin.ambiente = `escola:${c.v.moradia.municipioId}:${c.v.educacao.basica!.rede}:${c.v.educacao.basica!.etapa === 'medio' ? 'medio' : 'fund2'}`;
      vin.historia.push({ t: c.v.t, texto: `${p.genero === 'feminino' ? 'A professora' : 'O professor'} que marcou a escola.` });
      return { texto: `${p.nome}, ${p.genero === 'feminino' ? 'a professora' : 'o professor'} de ${materia}, devolveu uma prova sua com um bilhete: "você tem jeito para isso". Ninguém tinha dito aquilo antes.`, relevancia: 'biografia', tom: 'bom', efeito: () => { c.v.mente.cognicao = Math.min(100, c.v.mente.cognicao + 2); } };
    }
  },
  {
    id: 'ado_excursao', tipo: 'acontecimento', idade: [11, 17], tema: 'escola',
    papeis: { colega: P.genteDe('escola') },
    quando: c => !!c.v.educacao.basica,
    narrar: c => ({
      // VIDA 52: o destino pela cidade (o interior vai à capital; a capital vai ao campo) e pela época; o que vira a viagem.
      texto: `A excursão da escola foi ${variante52(c, 'ado_excursao_destino', destinosDeExcursao52(c))}. ${variante52d(c, 'ado_excursao_volta', [`Na volta, você sentou do lado de ${c.p.colega.nome} no ônibus e conversaram a viagem inteira.`, `No ônibus, ${c.p.colega.nome} puxou a música e a turma inteira cantou até a professora desistir de pedir silêncio.`, `Você e ${c.p.colega.nome} se perderam do grupo por meia hora e voltaram fingindo que não.`, `${c.p.colega.nome} enjoou na estrada e você segurou o saquinho. Ficaram amigos por isso.`])}`,
      relevancia: 'cotidiano', efeito: () => prox(c, 'colega', 10)
    })
  },
  {
    // VIDA 12.5: a festa de quinze anos perdia o sorteio (0 em 27 vidas de meninas): agora a família pergunta.
    id: 'ado_quinze', tipo: 'decisao', idade: [15, 15], tema: 'familia', biografica: true, prioritario: true, prioridade: 2,
    papeis: { adulto: P.genitorEmCasa },
    quando: c => c.v.eu.genero === 'feminino' || c.v.eu.tratamento === 'feminino',
    titulo: 'Quinze anos',
    texto: c => `${c.p.adulto.nome} anda fazendo contas: quer saber o que você prefere para os quinze anos.`,
    opcoes: [
      { id: 'festa', texto: 'Uma festa, com valsa e tudo', disponivel: c => (['vulneravel'].includes(c.v.origem.classe) ? 'Não cabe no orçamento da casa.' : true),
        // VIDA 70: a família separa o dinheiro, e a festa se monta em Pessoas (nada sai do bolso de quem faz quinze).
        resolver: c => ({ texto: `${c.p.adulto.nome} separou o dinheiro da festa. O lugar, a lista e as mesas ficaram com você, em Pessoas.`, memoria: 'Teve festa de quinze anos, com valsa.', relevancia: 'biografia', efeito: () => { prox(c, 'adulto', 6); feliz(c, 6); abrirFesta70(c.v, 'meus15', local(c, { vulneravel: 1200, trabalhadora: 2200, media_baixa: 3500, media: 5500, alta: 12000 }[c.v.origem.classe])); } }) },
      { id: 'viagem', texto: 'Uma viagem', disponivel: c => (['vulneravel', 'trabalhadora'].includes(c.v.origem.classe) ? 'Não cabe no orçamento da casa.' : true),
        resolver: () => ({ texto: 'Em vez de festa, uma viagem de uma semana com a família.', memoria: 'Nos quinze anos, preferiu uma viagem a uma festa.', relevancia: 'biografia' }) },
      { id: 'simples', texto: 'Um bolo em casa com as amigas', resolver: c => ({ texto: 'Bolo, refrigerante e as amigas até tarde.', memoria: 'Comemorou os quinze anos em casa, com as amigas.', efeito: () => feliz(c, 3) }) }
    ]
  },
  {
    id: 'ado_mudar_escola', tipo: 'acontecimento', idade: [11, 16], tema: 'escola',
    papeis: { amigo: P.amigo },
    quando: c => !!c.v.educacao.basica && c.v.vinculos[c.p.amigo.id].convivio.includes('escola'),
    narrar: c => ({
      texto: `${c.p.amigo.nome} mudou de turno na escola. Vocês passaram a se ver só nos fins de semana.`,
      relevancia: 'cotidiano', efeito: () => { c.v.vinculos[c.p.amigo.id].ambiente = undefined; }
    })
  },
  {
    id: 'ado_show', tipo: 'decisao', idade: [14, 19], tema: 'lazer', repetir: 3,
    papeis: { amigo: P.amigo, adulto: P.genitorEmCasa },
    titulo: 'O show',
    texto: c => `A banda preferida de ${c.p.amigo.nome} vai tocar na cidade. O ingresso custa ${moeda(local(c, 180))} e você tem ${moeda(Math.max(0, c.v.financas.conta))}.`,
    opcoes: [
      { id: 'juntar', texto: 'Juntar o dinheiro e ir', disponivel: c => custa(c, local(c, 180), 'Você não tem esse dinheiro.'),
        resolver: c => ({ texto: 'Grade da frente, garganta rouca, celular sem bateria.', memoria: `Foi ao show com ${c.p.amigo.nome}.`, efeito: () => { dinheiro(c, -local(c, 180)); prox(c, 'amigo', 8); feliz(c, 6); } }) },
      { id: 'pedir', texto: c => `Pedir o dinheiro para ${c.p.adulto.nome}`, resolver: c => c.v.origem.classe === 'vulneravel' || c.r.chance(0.4)
        ? { texto: `${c.p.adulto.nome} disse que não dava. Você viu o show pelos stories.`, memoria: null }
        : { texto: `${c.p.adulto.nome} deu o dinheiro, com a condição de você arrumar o quarto por um mês.`, memoria: null, efeito: () => { prox(c, 'amigo', 8); feliz(c, 5); } } },
      { id: 'nao', texto: 'Deixar para lá', resolver: () => ({ texto: 'Você ficou em casa.', memoria: null }) }
    ]
  },

  /* =============================================================== JUVENTUDE */
  {
    id: 'jov_primeira_noite', tipo: 'acontecimento', idade: [17, 35], tema: 'casa', repetir: 0, prioritario: true,
    quando: c => c.v.moradia.tipo !== 'pais' && c.v.moradia.tipo !== 'parente' && c.v.t - c.v.moradia.tInicio === 0 && !temFato(c.v, 'primeira_noite_fora'),
    narrar: c => ({
      texto: c.r.pick(['A primeira noite na casa nova foi num colchão no chão, comendo miojo na panela, com um silêncio estranho.', 'Na primeira noite fora de casa, a geladeira tinha só água e um pote de margarina. Ainda assim, era sua.']),
      relevancia: 'biografia', efeito: () => fato(c, 'primeira_noite_fora')
    })
  },
  {
    id: 'jov_greve_federal', tipo: 'acontecimento', idade: [17, 85], tema: 'estudo', repetir: 4,
    quando: c => !!c.v.educacao.matricula && c.v.educacao.matricula.rede === 'publica' && c.v.educacao.matricula.modalidade === 'presencial',
    narrar: c => ({
      texto: 'Os professores da universidade entraram em greve por quatro meses. O semestre se arrastou até o ano seguinte.',
      relevancia: 'cotidiano', tom: 'ruim', efeito: () => { if (c.v.educacao.matricula) c.v.educacao.matricula.mesesRestantes += 4; }
    })
  },
  {
    id: 'jov_tcc', tipo: 'decisao', idade: [18, 85], tema: 'estudo',
    quando: c => !!c.v.educacao.matricula && c.v.educacao.matricula.mesesRestantes <= 12 && curso(c.v.educacao.matricula.cursoId).nivel === 'superior',
    titulo: 'O TCC',
    texto: c => `Faltam dois meses para entregar o TCC e você escreveu três páginas. Um conhecido diz que "resolve" o trabalho inteiro por ${moeda(local(c, 1500))}.`,
    opcoes: [
      { id: 'escrever', texto: 'Virar as noites e escrever', comportamento: { disciplina: 2 },
        resolver: c => ({ texto: 'Dois meses de café e madrugada. A banca aprovou com elogios a um capítulo.', memoria: null, efeito: () => estresse(c, 8) }) },
      { id: 'comprar', texto: 'Pagar para fazerem', comportamento: { impulsividade: 1, disciplina: -1 },
        resolver: c => c.r.chance(0.25)
          ? { texto: 'O programa antiplágio da faculdade pegou. Reprovação no TCC e um semestre a mais.', memoria: 'Comprou um TCC pronto e foi pego pelo antiplágio.'.replace('pego', c.g('pego', 'pega', 'pegue')), tom: 'ruim', efeito: () => { dinheiro(c, -local(c, 1500)); if (c.v.educacao.matricula) c.v.educacao.matricula.mesesRestantes += 6; } }
          : { texto: 'Você decorou o trabalho para a apresentação. Passou.', memoria: null, efeito: () => dinheiro(c, -local(c, 1500)) } },
      { id: 'adiar', texto: 'Pedir para adiar a entrega', resolver: c => ({ texto: 'O orientador concedeu mais um semestre.', memoria: null, efeito: () => { if (c.v.educacao.matricula) c.v.educacao.matricula.mesesRestantes += 6; } }) }
    ]
  },
  {
    id: 'jov_aviao', tipo: 'acontecimento', idade: [16, 90], tema: 'lazer',
    // VIDA 59: só para quem nunca voou (nem pelas viagens da 57, nem numa viagem para fora do país).
    quando: c => (c.v.financas.conta > 3000 || ['media', 'alta'].includes(c.v.origem.classe)) && c.v.fatos['voou59'] === undefined && !(c.v.viagens14?.registro ?? []).some(x => x.internacional),
    narrar: c => ({ texto: `A primeira viagem de avião foi para ${c.r.pick(primeirosVoos(c.v))}. Você não tirou o rosto da janela.`, relevancia: 'biografia', tom: 'bom' })
  },
  {
    id: 'jov_formatura_amigo', tipo: 'acontecimento', idade: [20, 32], tema: 'amizade',
    papeis: { amigo: P.comIdade(P.amigo, 20, 35) },
    narrar: c => ({ texto: `${c.p.amigo.nome} se formou${c.r.chance(0.5) ? ' — primeir' + gp(c, 'amigo', 'o', 'a', 'e') + ' da família' : ''}. Você gritou o nome ${gp(c, 'amigo', 'dele', 'dela', 'delu')} da plateia.`, relevancia: 'cotidiano', efeito: () => prox(c, 'amigo', 5) })
  },

  /* ================================================================= ADULTO */
  {
    id: 'adu_reuniao_turma', tipo: 'acontecimento', idade: [35, 70], tema: 'amizade', repetir: 10,
    papeis: { antigo: v => Object.values(v.vinculos).filter(x => !x.parentesco && (x.ambiente ?? '').startsWith('escola:') && v.pessoas[x.pessoaId]?.vivo).map(x => v.pessoas[x.pessoaId]) },
    narrar: c => ({
      texto: `Teve reunião da turma da escola, ${c.idade - 17} anos depois. ${c.p.antigo.nome} ${c.r.pick(['estava igualzinh' + gp(c, 'antigo', 'o', 'a', 'e'), 'mostrou fotos dos filhos para todo mundo', 'chorou no discurso', 'chegou por último, como sempre'])}.`,
      relevancia: 'cotidiano', efeito: () => { const vin = c.v.vinculos[c.p.antigo.id]; vin.proximidade = Math.min(100, vin.proximidade + 10); vin.tUltimoContato = c.v.t; }
    })
  },
  {
    // VIDA 66: só o que fica na rua, na cidade onde se mora (antes, levavam até o iate "estacionada na rua").
    id: 'adu_carro_roubado', tipo: 'acontecimento', idade: [18, 90], tema: 'lugar', repetir: 15,
    quando: c => !!veiculoNaRua(c.v) && ['metropole', 'metropolitana'].includes(municipio(c.v.moradia.municipioId).perfil),
    peso: 0.5,
    narrar: c => {
      const vei = veiculoNaRua(c.v)!;
      const escolhido = cobreRoubo66(vei), seguro = escolhido ?? categoriaDoVeiculo(vei) === 'carro';
      return {
        texto: seguro ? `Roubaram ${textoVeiculo(vei)} na porta de casa, de madrugada. ${c.v.financas.dividas.some(d => d.bemId === vei.id && d.saldo > 0) ? 'O seguro pagou primeiro o financiamento' : 'O seguro pagou'}, depois de três meses de papelada.` : `Levaram ${textoVeiculo(vei)} ${gv(vei, 'estacionado', 'estacionada')} na rua. ${escolhido === false ? 'Sem seguro, como você tinha escolhido' : 'Moto sem seguro'}: prejuízo inteiro.`,
        relevancia: 'biografia', tom: 'ruim',
        efeito: () => {
          tirarBem(c.v.financas, vei.id);
          // O seguro quita o que falta do financiamento e só o resto é de quem perdeu o carro (antes, pagava os dois).
          let indenizacao = seguro ? Math.round(vei.valor * PAGA_NO_ROUBO66) : 0;
          for (const d of c.v.financas.dividas) if (d.bemId === vei.id) { const quita = Math.min(d.saldo, indenizacao); d.saldo -= quita; indenizacao -= quita; }
          c.v.financas.dividas = c.v.financas.dividas.filter(d => d.bemId !== vei.id || d.saldo > 0);
          dividaSemVeiculo(c.v, vei.id, gv(vei, 'roubado', 'roubada'));
          if (indenizacao > 0) dinheiro(c, indenizacao);
          estresse(c, 8);
        }
      };
    }
  },
  {
    id: 'adu_reforma', tipo: 'decisao', idade: [28, 80], tema: 'casa', repetir: 12,
    quando: c => c.v.moradia.tipo === 'propria' && guardado(c.v) > 15000,
    titulo: 'A reforma',
    texto: () => 'A casa está pedindo reforma: banheiro velho, pintura descascando, a cozinha que nunca foi como você queria.',
    opcoes: [
      { id: 'grande', texto: 'Reforma completa', comportamento: { impulsividade: 1 },
        resolver: c => ({ texto: 'Quatro meses de poeira, pedreiro que sumiu na metade e uma casa que parece outra.', memoria: 'Reformou a casa inteira.', efeito: () => { dinheiro(c, -local(c, 35000)); const im = c.v.financas.bens.find(b => b.id === c.v.moradia.imovelId); if (im) { im.valor = Math.round(im.valor * 1.08); im.estado = 100; } feliz(c, 5); } }) },
      { id: 'pequena', texto: 'Só o necessário', comportamento: { disciplina: 1 },
        resolver: c => ({ texto: 'Banheiro novo e pintura. O resto fica para depois.', memoria: null, efeito: () => { dinheiro(c, -local(c, 9000)); const im = c.v.financas.bens.find(b => b.id === c.v.moradia.imovelId); if (im) im.estado = Math.min(100, im.estado + 30); } }) },
      { id: 'nada', texto: 'Deixar como está', resolver: () => ({ texto: 'A casa continuou do jeito que estava.', memoria: null }) }
    ]
  },
  {
    id: 'adu_check_up', tipo: 'decisao', idade: [40, 90], tema: 'saude', repetir: 5,
    quando: c => c.v.corpo.condicoes.every(x => x.diagnosticada === false),
    titulo: 'O check-up',
    texto: c => `${P.parceiro(c.v)[0] ? `${P.parceiro(c.v)[0].nome} insiste` : 'O posto de saúde mandou uma carta insistindo'}: faz anos que você não faz exame nenhum.`,
    opcoes: [
      { id: 'fazer', texto: 'Marcar os exames', comportamento: { disciplina: 1 },
        resolver: c => checkupDoEvento(c.v) },
      { id: 'adiar', texto: 'Deixar para depois', resolver: () => ({ texto: 'A carta foi para a gaveta.', memoria: null }) }
    ]
  },
  {
    id: 'adu_amigo_divorcio', tipo: 'decisao', idade: [30, 70], tema: 'amizade', repetir: 10,
    papeis: { amigo: P.comIdade(P.amigo, 28, 75) },
    quando: c => !!c.p.amigo.parceiroId,
    titulo: c => `${c.p.amigo.nome}`,
    texto: c => `${c.p.amigo.nome} está se separando e aparece na sua porta às onze da noite com uma mochila, perguntando se pode dormir no seu sofá "só hoje".`,
    opcoes: [
      { id: 'sim', texto: 'Arrumar o sofá e ouvir', comportamento: { empatia: 1, generosidade: 1 },
        resolver: c => ({ texto: `"Só hoje" virou três semanas. ${c.p.amigo.nome} nunca esqueceu.`, memoria: `Abrigou ${c.p.amigo.nome} no sofá durante a separação.`, efeito: () => { prox(c, 'amigo', 15); c.p.amigo.parceiroId = undefined; for (const par of P.conjuge(c.v)) { const vin = c.v.vinculos[par.id]; vin.tensao = Math.min(100, vin.tensao + 8); } }, lembrar: ['amigo', 'Você abriu a porta quando precisou.'] }) },
      { id: 'hotel', texto: 'Ajudar a pagar uma pousada', disponivel: c => custa(c, local(c, 800), 'Não sobra dinheiro.'),
        resolver: c => ({ texto: 'Você pagou três diárias numa pousada perto.', memoria: null, efeito: () => { dinheiro(c, -local(c, 600)); prox(c, 'amigo', 6); c.p.amigo.parceiroId = undefined; } }) },
      { id: 'nao', texto: 'Dizer que hoje não dá', resolver: c => ({ texto: `${c.p.amigo.nome} disse que entendia e foi para a casa de um primo.`, memoria: null, efeito: () => { prox(c, 'amigo', -8); c.p.amigo.parceiroId = undefined; } }) }
    ]
  }
];

void tensao; void idadePessoa; void anoDe;


/** VIDA 53: o São João volta; a festa contada de outro jeito. */
const SAO_JOAO53: ((cidade: string) => string)[] = [
  c => `O São João de ${c} tomou a cidade por duas semanas: forró até de manhã, milho assado e quadrilha na praça.`,
  c => `São João em ${c}: a fogueira na rua, a quadrilha ensaiada desde maio e o sanfoneiro que tocou até o dia clarear.`,
  c => `No São João de ${c} deste ano choveu na noite principal — e o arrasta-pé continuou debaixo da lona, mais apertado e mais animado.`,
  c => `O São João de ${c} teve show grande no palco da praça, mas a melhor noite foi a da rua de casa: pamonha, canjica e vizinho dançando com vizinho.`
];
