/**
 * VIDA 55 · OS CAMINHOS QUE A BUSCA NÃO ACHAVA — dirigir cinema, ser astronauta, a escola de samba e cada carreira do
 * submundo que existe no lugar e na época (o jogo do bicho, o estelionato…). Mesmo formato do explorador
 * (`v26/carreira/trajetorias26`), com `faltam`: o que esta vida já tem e o que falta, lido das regras que o jogo cobra.
 */
import type { Vida } from '../../tipos';
import { idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { paisDaVida } from '../../mundo/vida';
import { regiaoRural } from '../../v18/rural/fazenda18';
import { CARREIRAS40, ANOS_NO_CRIME40, LIMIAR_REP40, LIMIAR_TRAB40, type Carreira40 } from '../../v40/crime/dados40';
import { cidadeDoCarnaval53 } from '../../v53/carnaval/tiposCarnaval53';
import type { EstadoDoTrajeto, Trajeto26 } from '../../v26/carreira/trajetorias26';
import { rumos56 } from '../../v56/rumos56';
import { faltaParaDirigir55, faltaParaOEspaco55, IDADE_CINEMA55, IDADE_ESPACO55, portaDoCinema55, selecaoAberta55, type Falta55 } from './portas55';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const etapas = (l: [string, string][], aqui = -1) => l.map(([nome, como], k) => ({ nome: cap(nome), como, aqui: k === aqui, feita: aqui > k }));

function cinema(v?: Vida): Trajeto26 {
  const dirige = v?.trabalho.atual?.ocupacaoId === 'diretor_cinema';
  const passou = !dirige && !!v?.trabalho.historico.some(h => h.ocupacaoId === 'diretor_cinema');
  const i = v ? idade(v) : 30;
  const [estado, porque]: [EstadoDoTrajeto, string] = dirige ? ['andamento', 'É o seu trabalho agora.']
    : v && portaDoCinema55(v) ? ['disponivel', 'Você já tem estrada para ser chamado: o convite chega num dos próximos anos.']
      : passou ? ['encerrado', 'Você já dirigiu.']
        : i > IDADE_CINEMA55[1] ? ['fora', 'O primeiro convite costuma vir antes dos 62.'] : ['futuro', 'Ninguém se candidata: alguém chama. Veja o que falta.'];
  return {
    id: 'rumo_cinema', grupo: 'rumos', nome: 'Diretor de cinema', area: 'arte · cinema', estado, porque,
    entradas: ['Pelo palco e pela tela: o ator com estrada', 'Pela imagem: o fotógrafo ou o produtor audiovisual', 'Pelo livro: o escritor chamado para a adaptação'],
    ...(v && !dirige ? { faltam: faltaParaDirigir55(v) } : {}),
    ir: dirige ? { rotulo: 'Ver o filme', destino: 'trabalho' } : { rotulo: 'Ver a arte em Outros caminhos', destino: 'outros_caminhos' },
    chaves: 'cinema diretor diretora direcao dirigir filme filmes longa curta cineasta roteirista roteiro produtor set camera festival oscar',
    comeco: 'Começa noutra arte — o palco, a fotografia, o livro — até um produtor chamar para dirigir um curta.',
    etapas: etapas([['o primeiro curta', 'O convite; o set pequeno, quase sem dinheiro.'], ['assistente de direção', 'O set dos outros: aprender como se faz.'], ['o primeiro longa', 'Um longa com o seu nome, do roteiro à estreia.'], ['diretor estabelecido', 'Os produtores ligam com projetos.'], ['autor ou blockbuster', 'O cinema de autor nos festivais, ou a bilheteria dos grandes.']], dirige ? v!.obra53?.degrau ?? 0 : -1),
    fatores: ['Cada filme é um projeto em etapas: o dinheiro, o elenco, a filmagem, a montagem, a estreia.', 'A crítica e a bilheteria nem sempre concordam.'],
    destinos: ['curta', 'longa', 'festival', 'bilheteria'], depois: ['produzir', 'ensinar', 'a obra que fica'],
    alternativas: ['Fotografar e produzir vídeo, sem dirigir.', 'Atuar no teatro, na novela, no cinema.'], meu: dirige
  };
}

function astronauta(v?: Vida): Trajeto26 {
  const a = v?.astro53;
  const ativo = v?.trabalho.atual?.ocupacaoId === 'astronauta';
  const i = v ? idade(v) : 30;
  const [estado, porque]: [EstadoDoTrajeto, string] = ativo ? ['andamento', 'É o seu trabalho agora.'] : a ? ['encerrado', 'Você já foi astronauta.']
    : i > IDADE_ESPACO55[1] ? ['fora', `A seleção vai até os ${IDADE_ESPACO55[1]} anos.`]
      : v && selecaoAberta55(v) ? ['disponivel', 'A seleção está aberta este ano e você cabe nela. Passar é raro.'] : ['futuro', 'Veja o que falta. Quem cabe na seleção fica sabendo no ano em que ela abre — e pode não passar.'];
  return {
    id: 'rumo_astronauta', grupo: 'rumos', nome: 'Astronauta', area: 'serviço público · o espaço', estado, porque,
    entradas: ['Pela ciência: diploma superior e trabalho em engenharia, pesquisa, medicina, tecnologia ou dados', 'Pelo voo: cinco anos na Aeronáutica'],
    ...(v && !ativo ? { faltam: faltaParaOEspaco55(v) } : {}),
    ir: ativo ? { rotulo: 'Ver a missão', destino: 'trabalho' } : { rotulo: 'Ver a faculdade', destino: 'faculdade' },
    chaves: 'astronauta espaco espacial nasa esa foguete lua orbita estacao cosmonauta aeroespacial agencia piloto missao',
    comeco: 'Começa muito antes do foguete: a faculdade de ciência ou engenharia, ou a farda da Aeronáutica.',
    etapas: etapas([['a seleção', `Dos ${IDADE_ESPACO55[0]} aos ${IDADE_ESPACO55[1]} anos, quando a agência abre: milhares de inscritos por vaga.`], ['em treinamento', 'A centrífuga, a piscina, o simulador, o idioma.'], ['astronauta qualificado', 'Pronto para voar: a fila da missão.'], ['especialista de missão', 'O lançamento, a órbita, a caminhada.'], ['chefe dos astronautas', 'Quem escala os outros.']], ativo ? 1 + (a?.degrau ?? 0) : -1),
    fatores: ['A saúde, a forma física e o preparo em exatas ou ciências pesam na chance.', 'Mestrado ou doutorado ajudam; anos de voo, mais ainda.'],
    destinos: ['seleção', 'treinamento', 'órbita'], depois: ['a chefia', 'a palestra', 'a universidade'],
    alternativas: ['Trabalhar no programa espacial como engenheiro ou cientista.'], meu: ativo
  };
}

function samba(v?: Vida): Trajeto26 {
  const c = v?.carnaval53;
  const ativo = !!c && c.saiu === undefined;
  const cidade = v && cidadeDoCarnaval53(v.moradia.municipioId);
  const i = v ? idade(v) : 25, ano = v ? anoDe(v.t) : 2020;
  const faltam: Falta55[] = [
    { ok: !!cidade, texto: 'Morar no Rio de Janeiro ou em São Paulo (as cidades com escola de samba no jogo)' },
    { ok: i >= 12 && i <= 75, texto: 'Ter entre 12 e 75 anos' },
    ...(ano < 1935 ? [{ ok: false, texto: 'O desfile oficial, que começa em 1935' }] : [])
  ];
  const pronto = faltam.every(x => x.ok);
  const [estado, porque]: [EstadoDoTrajeto, string] = ativo ? ['andamento', `Você é da ${c!.escola}.`] : c ? ['encerrado', `Você já desfilou pela ${c.escola}. Dá para voltar, quando o convite vier.`]
    : pronto ? ['disponivel', 'Dá para ir à quadra hoje e pedir lugar na ala.'] : i > 75 ? ['fora', 'O convite para a ala vai até os 75.'] : ['futuro', 'Veja o que falta.'];
  return {
    id: 'rumo_samba', grupo: 'rumos', nome: 'Escola de samba', area: 'carnaval · a escola do bairro', estado, porque,
    entradas: ['Ir à quadra e pedir lugar na ala (Minha Semana · Hobbies)', 'O convite da vizinhança, que pode chegar sozinho'], ...(v && !ativo ? { faltam } : {}),
    ir: { rotulo: ativo ? 'Ver a escola' : 'Ver Minha Semana', destino: 'atividades' },
    chaves: 'samba escola de samba carnaval desfile avenida sambodromo bateria ritmista passista mestre sala porta bandeira carnavalesco puxador enredo ala quadra barracao',
    comeco: 'Começa na ala, como componente. Os cargos vêm com o tempo e o preparo.',
    etapas: [
      { nome: 'Componente de ala', como: 'O ano inteiro da escola: o enredo, o samba, o barracão, o ensaio, o desfile, a apuração.' },
      { nome: 'A bateria e o passo', como: 'Ritmista pede ritmo (a música); passista pede samba no pé (a dança) e até 45 anos.' },
      { nome: 'A voz e o pavilhão', como: 'Puxador pede voz; mestre-sala ou porta-bandeira, dança e até 50 anos; compositor, música ou escrita.' },
      { nome: 'Mestre de bateria, carnavalesco', como: 'Quatro carnavais na bateria e ouvido; ou cinco na escola e mão de artista.' },
      { nome: 'Presidente', como: 'Dez carnavais na escola, 35 anos — e ganhar a eleição.' }
    ],
    fatores: ['O barracão sem dinheiro e o ensaio faltado aparecem na nota.', 'O patrono ajuda — e cobra.'],
    destinos: ['ala', 'bateria', 'cargo', 'presidência'], depois: ['a velha guarda'], alternativas: ['Dançar ou tocar sem escola.'], meu: ativo
  };
}

const PALAVRAS: Partial<Record<Carreira40['id'], string>> = {
  bicheiro: 'bicho jogo do bicho bicheiro banca banqueiro apontador aposta contravencao cupula milhar', estelionatario: 'golpe golpista estelionato estelionatario fraude piramide conto do vigario 171',
  traficante: 'trafico droga boca faccao vapor', ladrao: 'furto roubo assalto assaltante ladra', hacker: 'invasao hacker golpe digital', contrabandista: 'contrabando muamba fronteira'
};

/** Cada carreira do submundo como um caminho: os degraus e o que falta para o próximo. A porta é sempre um contato. */
function crime(v: Vida | undefined, k: Carreira40): Trajeto26 {
  const ca = v?.crime40?.carreiras[k.id];
  const minima = k.idade ?? (k.violenta ? 18 : 16);
  const i = v ? idade(v) : 25;
  const passado = v?.crime40?.parou?.[k.id] !== undefined;
  const temContato = !!v && (!!v.crime40?.contato || (!!v.caminhos.envolvimento && v.caminhos.envolvimento.parou === undefined) || Object.keys(v.crime40?.carreiras ?? {}).length > 0);
  const prox = ca && ca.degrau < 3 ? ca.degrau + 1 : undefined;
  const faltam: Falta55[] = prox ? [
    { ok: ca!.rep >= LIMIAR_REP40[prox], texto: `Para ${k.degraus[prox]}: nome no meio em ${LIMIAR_REP40[prox]} (o seu: ${Math.round(ca!.rep)})` },
    { ok: ca!.trabalhos >= LIMIAR_TRAB40[prox], texto: `${LIMIAR_TRAB40[prox]} trabalhos que deram certo (você fez ${ca!.trabalhos})` },
    { ok: (v!.t - ca!.desde) / 12 >= ANOS_NO_CRIME40[prox], texto: `${ANOS_NO_CRIME40[prox]} ${ANOS_NO_CRIME40[prox] === 1 ? 'ano' : 'anos'} nesta vida (você tem ${Math.floor((v!.t - ca!.desde) / 12)})` }
  ] : [{ ok: i >= minima, texto: `Ter ${minima} anos ou mais` }, { ok: temContato, texto: 'Conhecer alguém do meio (Caminhos · Submundo · Procurar um contato)' }];
  const [estado, porque]: [EstadoDoTrajeto, string] = ca ? ['andamento', `Hoje: ${k.degraus[ca.degrau]}.`] : passado ? ['encerrado', 'Você já passou por aqui.']
    : i < minima ? ['futuro', `A partir dos ${minima} anos.`] : ['disponivel', temContato ? 'Você já conhece gente do meio.' : 'A porta é um contato.'];
  return {
    id: `crime_${k.id}`, grupo: 'rumos', nome: k.nome, area: 'à margem da lei', estado, porque,
    entradas: ['Procurar um contato (Caminhos · Submundo) e aceitar o primeiro trabalho', 'O esquema por fora que alguém oferece — e o passo seguinte'], ...(v && !(ca && !prox) ? { faltam } : {}),
    ir: { rotulo: 'Ver o Submundo', destino: 'submundo' }, chaves: `crime submundo ilegal ${k.nome} ${PALAVRAS[k.id] ?? ''} ${k.degraus.join(' ')}`,
    comeco: `Começa como ${k.degraus[0]}, pela mão de um contato.`,
    etapas: k.degraus.map((nome, j) => ({ nome: cap(nome), como: j ? `Nome no meio em ${LIMIAR_REP40[j]} e ${LIMIAR_TRAB40[j]} trabalhos que deram certo, com ${ANOS_NO_CRIME40[j]} ${ANOS_NO_CRIME40[j] === 1 ? 'ano' : 'anos'} de casa.` : 'A entrada.', aqui: ca?.degrau === j, feita: !!ca && ca.degrau > j })),
    fatores: [k.perigo, 'A polícia presta mais atenção a cada trabalho; a ficha fecha portas.'],
    destinos: k.degraus.map(cap), depois: ['a prisão', 'a vida limpa', 'a fuga'], alternativas: ['Não entrar: o jogo conta o que custa, nunca obriga.'], meu: !!ca
  };
}

/** As carreiras do crime que existem no ano e no país desta vida (as que ela já tem, sempre). */
function crimesDaVida(v?: Vida): Carreira40[] {
  if (!v) return CARREIRAS40.filter(k => !k.epoca || k.epoca.ate === 9999);
  const ano = anoDe(v.t), pais = paisDaVida(v).toUpperCase();
  return CARREIRAS40.filter(k => v.crime40?.carreiras[k.id] || (k.epoca ? ano >= k.epoca.de && ano <= k.epoca.ate && k.epoca.paises.includes(pais) && (!k.epoca.regioes || k.epoca.regioes.includes(regiaoRural(v.moradia.municipioId))) : ano >= (k.desde ?? 1980)));
}

export function rumos55(v?: Vida): Trajeto26[] {
  return [cinema(v), astronauta(v), samba(v), ...rumos56(v), ...crimesDaVida(v).map(k => crime(v, k))];
}
