/**
 * VIDA 52 · menus — os caminhos que o explorador de carreiras ainda não mostrava: o banco de reservas (técnico e comissão),
 * o dono de clube e de organização de e-sports, o sócio que chega à presidência do clube, a torcida organizada (do
 * integrante ao presidente), o empresário, o dono de terra, o influenciador, a vida religiosa, o serviço de inteligência e
 * o submundo. Cada um diz como começa, as etapas, onde se dá o
 * próximo passo (um destino de navegação que já existe) e o estado desta vida — lido só dos campos que a vida guarda,
 * sem importar os sistemas (que moram noutros pacotes): orientar não concede nada.
 *
 * Os nomes dos cargos repetem os de `sistemas/torcida40.CARGOS40` e `v41/clube/socio41.CARGOS_SOCIO41` (sem importar,
 * para não puxar aqueles pacotes para o do explorador); o teste `vida52Menus` confere que continuam iguais.
 */
import type { Vida } from '../../tipos';
import { idade } from '../../nucleo';
import type { EstadoDoTrajeto, Trajeto26 } from './trajetorias26';

export const CARGOS_TORCIDA52 = ['integrante', 'ritmista da bateria', 'organizador de caravana', 'diretor', 'vice-presidente', 'presidente'];
export const CARGOS_SOCIO52 = ['sócio', 'conselheiro', 'diretor', 'vice-presidente', 'presidente'];

const COMISSAO = ['treinador_escolinha', 'auxiliar_tecnico', 'treinador_goleiros', 'tecnico_futebol'];
const INTELIGENCIA = ['oficial_inteligencia', 'agente_campo', 'chefe_estacao'];

function estadoPor(v: Vida | undefined, ativo: boolean, passou: boolean, idadeMin: number, porqueAtivo: string): [EstadoDoTrajeto, string] {
  const i = v ? idade(v) : 25;
  if (ativo) return ['andamento', porqueAtivo];
  if (passou) return ['encerrado', 'Você já passou por aqui — dá para voltar, se a porta abrir.'];
  if (i < idadeMin) return ['futuro', `Começa por volta dos ${idadeMin} anos.`];
  return ['disponivel', 'Dá para começar: o primeiro passo está no lugar indicado.'];
}

const etapas = (nomes: string[], como: (k: number) => string, aqui = -1) =>
  nomes.map((nome, k) => ({ nome: nome.charAt(0).toUpperCase() + nome.slice(1), como: como(k), aqui: k === aqui, feita: aqui > k }));

function tecnico(v?: Vida): Trajeto26 {
  const oc = v?.trabalho.atual?.ocupacaoId;
  const k = oc ? COMISSAO.indexOf(oc) : -1;
  const passou = !!v?.trabalho.historico.some(h => COMISSAO.includes(h.ocupacaoId));
  const [estado, porque] = estadoPor(v, k >= 0, passou, 18, 'É o seu trabalho agora: o banco, os treinos, a diretoria.');
  return {
    id: 'rumo_tecnico', grupo: 'rumos', nome: 'Técnico e comissão técnica', area: 'esporte · o banco', estado, porque,
    entradas: ['Ex-atleta: o convite chega no ano seguinte ao fim da carreira', 'Educação física e cursos de treinador: a escolinha, depois a base', 'Auxiliar de um técnico que confia em você'],
    ir: { rotulo: k >= 0 ? 'Ver o banco' : 'Ver as vagas', destino: k >= 0 ? 'trabalho' : 'vagas' },
    chaves: 'tecnico treinador tecnica comissao banco auxiliar escalar tatica prancheta diretoria demissao',
    comeco: 'Começa ensinando — a escolinha, a base de um clube — ou pelo nome que a carreira de atleta deixou.',
    etapas: etapas(['treinador de escolinha', 'auxiliar técnico', 'treinador de goleiros (a comissão)', 'técnico'], j => [
      'Ensinar crianças: o salário é pouco, o olho de treinador começa aí.',
      'Ao lado de um técnico: o treino, a análise, o vestiário.',
      'Um caminho à parte dentro da comissão, com progressão própria.',
      'O banco: escalar, o plano de cada jogo, o intervalo, os cinco jogos que decidem a temporada, a diretoria que cobra e a demissão que pode vir.'
    ][j], k),
    fatores: ['O resultado manda: a tabela de verdade, os jogos que decidem, a copa fase a fase.', 'A relação com a diretoria e com o elenco pesa tanto quanto a tática.'],
    destinos: ['escolinha', 'base', 'profissional', 'clube grande', 'seleção'],
    depois: ['comentarista', 'diretor de futebol', 'coordenador de base'],
    alternativas: ['Ficar na formação: a base tem carreira própria.', 'A análise de desempenho, longe do banco.'],
    meu: k >= 0
  };
}

function donoDeClube(v?: Vida): Trajeto26 {
  const tem = !!v?.clube20 || !!v?.equipes32?.length;
  const [estado, porque] = estadoPor(v, tem, false, 18, v?.clube20 ? 'Você é dono de um clube.' : 'Você fundou um time.');
  return {
    id: 'rumo_dono_clube', grupo: 'rumos', nome: 'Dono de clube', area: 'esporte · a mesa do dono', estado, porque,
    entradas: ['Comprar um clube (a SAF ou o clube-empresa que está à venda)', 'Fundar um time de quadra (basquete, vôlei, futsal) e subir de divisão', 'Herdar ou entrar como sócio de quem já tem'],
    ir: { rotulo: 'Ver em Patrimônio · Esporte', destino: 'pertences' },
    chaves: 'dono clube saf comprar clube fundar time presidente investidor patrocinio estadio elenco copa do dono',
    comeco: 'Começa com dinheiro — muito — ou com um time pequeno fundado do zero.',
    etapas: etapas(['comprar ou fundar', 'a identidade (nome, cores, escudo)', 'investir: elenco, base, instalações', 'a temporada: tabela, copas, a torcida', 'o legado (títulos, a venda, o nome)'], j => [
      'A oferta do mercado ou a fundação: quanto custa, o que vem junto.',
      'O que o clube é: as cores reais, o escudo, a casa.',
      'Onde o dinheiro vai: contratações em faixas, a base, o centro de treinamento, o estádio.',
      'O ano do dono: a diretoria com números, os patrocínios, a loja, as copas do dono.',
      'Vender, passar adiante — ou ficar para a história do clube.'
    ][j], tem ? 3 : -1),
    fatores: ['O caixa do clube não é o seu: o prejuízo pesa no patrimônio.', 'A torcida cobra; o título paga muita coisa.'],
    destinos: ['divisão de baixo', 'acesso', 'elite', 'copas'],
    depois: ['vender o clube', 'conselheiro', 'o nome na história'],
    alternativas: ['Sócio do clube associativo: o caminho político até a presidência.', 'A torcida: o clube sem ser dono.'],
    meu: tem
  };
}

function donoDeOrg(v?: Vida): Trajeto26 {
  const tem = !!v?.orgEsports31;
  const [estado, porque] = estadoPor(v, tem, false, 18, 'Você é dono de uma organização de e-sports.');
  return {
    id: 'rumo_org_esports', grupo: 'rumos', nome: 'Dono de organização de e-sports', area: 'e-sports · a gestão', estado, porque,
    entradas: ['Montar uma organização do zero (a primeira line)', 'Comprar uma organização pronta', 'Ex-jogador: o nome atrai jogadores e patrocínio'],
    ir: { rotulo: 'Ver em Patrimônio · Esporte', destino: 'pertences' },
    chaves: 'org organizacao esports e-sports dono line gaming house academy equipamento patrocinio circuito',
    comeco: 'Começa montando uma line — ou comprando uma organização que já compete.',
    etapas: etapas(['montar ou comprar', 'a line e a academy', 'a gaming house e o equipamento', 'os circuitos', 'o nome da org'], j => [
      'Os jogadores, o jogo, a primeira temporada.',
      'Reformular, comprar uma line inteira, formar na academy.',
      'Os cômodos da casa, o equipamento, o dia a dia da org.',
      'Os campeonatos de cada jogo; o mundial vem por classificação.',
      'Patrocínios, várias lines, o lugar no cenário.'
    ][j], tem ? 1 : -1),
    fatores: ['Patrocínio e resultado andam juntos.', 'O equipamento e a casa pesam no rendimento dos jogadores.'],
    destinos: ['amador', 'divisão de acesso', 'liga principal', 'mundial'],
    depois: ['vender a org', 'a gestão de outras orgs'],
    alternativas: ['Jogar, em vez de gerir: Caminhos de carreira · E-sports.'],
    meu: tem
  };
}

function socio(v?: Vida): Trajeto26 {
  const s = v?.socio41;
  const [estado, porque] = estadoPor(v, !!s, false, 18, s ? `${CARGOS_SOCIO52[s.cargo] ?? 'sócio'} do clube.` : '');
  return {
    id: 'rumo_socio', grupo: 'rumos', nome: 'Do sócio à presidência do clube', area: 'clube associativo · política do clube', estado, porque,
    entradas: ['Virar sócio do clube de coração', 'O nome entre os conselheiros: frequentar, ajudar, compor um grupo'],
    ir: { rotulo: 'Ver em Patrimônio · Esporte', destino: 'pertences' },
    chaves: 'socio conselho conselheiro diretoria presidente clube eleicao chapa mandato associativo',
    comeco: 'Começa com a carteirinha de sócio e o voto nas eleições do clube.',
    etapas: etapas(CARGOS_SOCIO52, j => [
      'O voto, a assembleia, as festas do clube.',
      'O conselho: aprovar contas, compor um grupo.',
      'Uma pasta da diretoria: o futebol, as finanças, o patrimônio.',
      'A chapa: o vice que prepara a sucessão.',
      'O mandato: o calendário, as finanças, as contratações — e a cobrança.'
    ][j], s ? s.cargo : -1),
    fatores: ['O prestígio entre os sócios decide eleição.', 'O resultado em campo pesa no mandato.'],
    destinos: CARGOS_SOCIO52,
    depois: ['conselheiro vitalício', 'o nome na galeria'],
    alternativas: ['Comprar um clube-empresa: o atalho do dinheiro.'],
    meu: !!s
  };
}

function torcida(v?: Vida): Trajeto26 {
  const t = v?.torcida40;
  const ativo = !!t && t.saiu === undefined;
  const [estado, porque] = estadoPor(v, ativo, !!t && !ativo, 14, t ? `${CARGOS_TORCIDA52[t.cargo] ?? 'integrante'} na ${t.nome}.` : '');
  return {
    id: 'rumo_torcida', grupo: 'rumos', nome: 'A torcida organizada', area: 'arquibancada · a organizada do clube', estado, porque,
    entradas: ['Entrar na organizada do seu clube (a partir dos 14)', 'Ir aos jogos, às caravanas, à sede'],
    ir: { rotulo: 'Ver a torcida', destino: 'atividades' },
    chaves: 'torcida organizada estadio arquibancada caravana bateria bandeira sede cargo presidente da torcida briga classico',
    comeco: 'Começa indo ao estádio com o grupo — os jogos de verdade do seu clube, na tabela real.',
    etapas: etapas(CARGOS_TORCIDA52, j => [
      'Os jogos do ano, as caravanas (com o que acontece na estrada), a sede.',
      'A bateria: o ritmo do grupo.',
      'A estrada: ônibus, rotas, quem vai.',
      'A diretoria do grupo: as situações do ano — a diretoria do clube, a polícia, a política, o dinheiro.',
      'O braço direito do presidente.',
      'O grupo na mão: a gestão, os acordos, as consequências.'
    ][j], ativo ? t!.cargo : -1),
    fatores: ['O nome lá dentro (reputação) vem de presença e de lealdade.', 'Briga e escândalo trazem processo e afastamento do estádio.'],
    destinos: CARGOS_TORCIDA52,
    depois: ['a velha guarda', 'o conselho do clube'],
    alternativas: ['Torcer sem organizada: o estádio como passeio.'],
    meu: ativo
  };
}

function inteligencia(v?: Vida): Trajeto26 {
  const oc = v?.trabalho.atual?.ocupacaoId;
  const k = oc ? INTELIGENCIA.indexOf(oc) : -1;
  const passou = !!v?.trabalho.historico.some(h => INTELIGENCIA.includes(h.ocupacaoId));
  const [estado, porque] = estadoPor(v, k >= 0, passou, 21, 'É o seu trabalho agora — e ninguém em casa pode saber.');
  return {
    id: 'rumo_inteligencia', grupo: 'rumos', nome: 'Serviço de inteligência', area: 'serviço público · sigilo', estado, porque,
    entradas: ['Concurso do serviço de inteligência do país (com investigação social de quem entra)', 'Vir da polícia ou das Forças Armadas, com a formação que o edital pede'],
    ir: { rotulo: 'Ver os concursos', destino: 'concursos' },
    chaves: 'espiao espionagem inteligencia abin agente missao fonte cobertura agente duplo sigilo',
    comeco: 'Começa num concurso — e num sigilo para a vida inteira.',
    etapas: etapas(['oficial de inteligência', 'agente de campo', 'chefe de estação'], j => [
      'A análise: o trabalho de mesa.',
      'As missões: recrutar fontes, vigilância, infiltração, contraespionagem.',
      'A operação no exterior, com ou sem cobertura diplomática.'
    ][j], k),
    fatores: ['A exposição cresce a cada missão arriscada: alta demais, a identidade cai.', 'O segredo pesa na cabeça e no casamento.'],
    destinos: ['oficial', 'agente de campo', 'chefe de estação'],
    depois: ['consultoria', 'o silêncio'],
    alternativas: ['As carreiras de farda: Forças Armadas e segurança pública.'],
    meu: k >= 0
  };
}

function submundo(v?: Vida): Trajeto26 {
  const c = v?.crime40;
  const ativo = !!c && Object.keys(c.carreiras ?? {}).length > 0;
  const passou = !!c?.parou && Object.keys(c.parou).length > 0;
  const [estado, porque] = estadoPor(v, ativo, passou, 16, 'Você está no submundo.');
  return {
    id: 'rumo_submundo', grupo: 'rumos', nome: 'O submundo', area: 'à margem da lei', estado, porque,
    entradas: ['Um contato que oferece o primeiro serviço', 'A dívida, a vizinhança, a oportunidade'],
    ir: { rotulo: 'Ver o Submundo', destino: 'submundo' },
    chaves: 'crime submundo faccao trafico golpe roubo contrabando processo prisao ficha calor',
    comeco: 'Começa com um contato — e cada degrau aumenta o calor da polícia e o medo de quem está em volta.',
    etapas: etapas(['o primeiro serviço', 'o nome no meio', 'a carreira (o degrau, os inimigos)', 'a investigação, o processo', 'sair (ou não)'], j => [
      'O dinheiro fácil e o risco dito antes.',
      'Quem sabe o seu nome; a confiança do meio.',
      'Cada carreira do crime tem degraus, código e dívidas.',
      'O calor vira inquérito; o inquérito, processo; o processo, ficha.',
      'Parar é possível — o passado nem sempre deixa.'
    ][j], ativo ? 2 : -1),
    fatores: ['O calor (a polícia) e o medo (os outros) sobem com cada serviço.', 'A ficha fecha portas de emprego e de concurso.'],
    destinos: ['pequeno', 'conhecido', 'chefe'],
    depois: ['a prisão', 'a vida limpa', 'a fuga'],
    alternativas: ['Não entrar: o jogo conta o que custa, nunca obriga.'],
    meu: ativo
  };
}


function empresario(v?: Vida): Trajeto26 {
  const ativas = (v?.financas.empresas ?? []).filter(e => e.estado !== 'encerrada').length;
  const passou = (v?.financas.empresas ?? []).length > 0 && !ativas;
  const [estado, porque] = estadoPor(v, ativas > 0, passou, 18, ativas === 1 ? 'Você tem uma empresa.' : `Você tem ${ativas} empresas.`);
  return {
    id: 'rumo_empresario', grupo: 'rumos', nome: 'Empresário', area: 'negócios · a empresa', estado, porque,
    entradas: ['Abrir um negócio pequeno (Carreira · Trabalho · Procurar trabalho)', 'Comprar uma empresa ou a parte de um sócio (Patrimônio · Empresas)', 'Herdar o negócio da família'],
    ir: { rotulo: 'Ver as empresas', destino: 'pertences' },
    chaves: 'empresario empresa negocio dono socio abrir empresa comprar empresa lucro diretoria executivo grupo',
    comeco: 'Começa com um negócio pequeno — ou com dinheiro para comprar um que já anda.',
    etapas: etapas(['o negócio próprio', 'quem toca (você ou alguém contratado)', 'crescer: o ramo, os funcionários, o preço', 'a diretoria e os executivos', 'o grupo, a venda, a sucessão'], j => [
      'O ponto, o ramo, o primeiro ano: o caixa é da empresa, não seu.',
      'Tocar pessoalmente ou contratar quem toque — e manter a profissão.',
      'As decisões do ano: crescer, cortar, o preço, quando aperta.',
      'Os executivos: cada um mostra se se paga.',
      'Várias empresas, vender bem, deixar para quem continua.'
    ][j], ativas ? 2 : -1),
    fatores: ['O lucro só vira seu quando é distribuído.', 'O ramo e a economia do ano pesam: a recessão chega para todos.'],
    destinos: ['pequeno negócio', 'empresa média', 'grande empresa', 'grupo'],
    depois: ['vender', 'conselho', 'sucessão na família'],
    alternativas: ['Investir como sócio, sem tocar o dia a dia.', 'Dono de clube ou de organização: o esporte como negócio.'],
    meu: ativas > 0
  };
}

function influenciador(v?: Vida): Trajeto26 {
  const contas = Object.values(v?.redes?.contas ?? {});
  const max = Math.max(0, ...contas.map(c => c.seguidores));
  const k = !contas.length ? -1 : max >= 1_000_000 ? 3 : max >= 100_000 ? 2 : max >= 10_000 ? 1 : 0;
  const [estado, porque] = estadoPor(v, contas.length > 0, false, 13, `${contas.length === 1 ? 'Uma conta' : `${contas.length} contas`}; a maior com ${max.toLocaleString('pt-BR')} seguidores.`);
  return {
    id: 'rumo_influenciador', grupo: 'rumos', nome: 'Criador de conteúdo e influenciador', area: 'internet · as redes', estado, porque,
    entradas: ['Criar uma conta e postar (Semana · Redes sociais)', 'Levar uma carreira (esporte, música, arte) para as redes', 'A fama que veio de outro lugar'],
    ir: { rotulo: 'Ver as redes', destino: 'redes' },
    chaves: 'influenciador influencer youtuber streamer tiktok instagram criador de conteudo seguidores monetizar publi',
    comeco: 'Começa com uma conta e as primeiras publicações — a idade de cada rede conta.',
    etapas: etapas(['a primeira conta', 'os primeiros dez mil', 'cem mil: a publicidade', 'um milhão: o nome'], j => [
      'Postar, achar o jeito: a credibilidade vale tanto quanto o número.',
      'Quem segue começa a esperar: a constância pesa.',
      'Monetizar: as publis, as parcerias — e o cuidado com o que se vende.',
      'O nome público: convites, polêmicas, a fama que cobra.'
    ][j], k),
    fatores: ['Comprar seguidores sobe o número e derruba a credibilidade quando descobrem.', 'Polêmica e sumiço custam público.'],
    destinos: ['dez mil', 'cem mil', 'um milhão', 'o nome público'],
    depois: ['a marca própria', 'a apresentação', 'o negócio que a fama abre'],
    alternativas: ['As redes como hobby, sem monetizar.', 'Criador de conteúdo como emprego (a família "imagem, texto e internet").'],
    meu: contas.length > 0
  };
}

function terra(v?: Vida): Trajeto26 {
  const tem = !!v && (v.financas.bens.some(b => b.tipo === 'imovel' && !!(b as { rural?: unknown }).rural) || !!v.rural18?.arrendadas.length);
  const [estado, porque] = estadoPor(v, tem, false, 18, 'Você tem (ou arrenda) terra.');
  return {
    id: 'rumo_terra', grupo: 'rumos', nome: 'Dono de terra: sítio, fazenda, haras', area: 'campo · a propriedade', estado, porque,
    entradas: ['Comprar ou arrendar um sítio, uma chácara, uma fazenda (Dinheiro e lugares · Campo)', 'Herdar a terra da família'],
    ir: { rotulo: 'Ver o campo', destino: 'campo' },
    chaves: 'fazenda sitio chacara haras terra gado lavoura plantar safra rebanho cavalo rodeio vaquejada agro',
    comeco: 'Começa com a terra — comprada, arrendada ou herdada — e a primeira safra.',
    etapas: etapas(['a terra', 'a lavoura e o rebanho', 'as estruturas e os empregados', 'o haras, a montaria, as provas'], j => [
      'O tipo de propriedade, a região, o preço da terra.',
      'Plantar, criar: o clima e o preço decidem o ano.',
      'Galpão, curral, maquinário: quem trabalha na terra.',
      'Os cavalos, o rodeio, a vaquejada, as festas do campo.'
    ][j], tem ? 1 : -1),
    fatores: ['O clima e o preço do produto mandam no ano.', 'A terra valoriza devagar; a dívida da safra, rápido.'],
    destinos: ['sítio', 'fazenda', 'grande propriedade'],
    depois: ['arrendar', 'deixar para os filhos', 'vender'],
    alternativas: ['Trabalhar no campo sem ser dono (a família "campo e água").'],
    meu: tem
  };
}

function religiosa(v?: Vida): Trajeto26 {
  const r = v?.religiao16;
  const ativo = !!r && !(r as { saiu?: unknown }).saiu;
  const [estado, porque] = estadoPor(v, ativo, !!r && !ativo, 14, 'Você segue a vida religiosa.');
  return {
    id: 'rumo_religiosa', grupo: 'rumos', nome: 'Vida religiosa', area: 'fé · servir', estado, porque,
    entradas: ['A tradição da família ou a fé escolhida (Eu · Resumo: a crença)', 'O chamado: a formação que a tradição pede (Carreira · Esporte, arte e fé)'],
    ir: { rotulo: 'Ver a vida religiosa', destino: 'outros_caminhos' },
    chaves: 'religiao padre pastor freira monge rabino sacerdote seminario igreja templo terreiro fe vocacao',
    comeco: 'Começa na fé de todo dia — e, para quem sente o chamado, na formação que a tradição pede.',
    etapas: etapas(['a fé de todo dia', 'a formação', 'servir a comunidade', 'a liderança'], j => [
      'Frequentar, participar, a comunidade.',
      'Seminário, noviciado, os estudos: cada tradição tem os seus.',
      'Os gestos do ano, o projeto, a questão que divide a comunidade.',
      'O reconhecimento: a influência, os cargos da tradição.'
    ][j], ativo ? Math.min(3, 1 + (r!.etapa ?? 0)) : -1),
    fatores: ['A formação e o prestígio na comunidade decidem a próxima etapa.', 'As regras da tradição pesam na vida pessoal.'],
    destinos: ['fiel', 'formação', 'ministério', 'liderança'],
    depois: ['o ensino', 'a vida de retiro'],
    alternativas: ['A fé sem carreira: a crença continua na vida de todo dia.'],
    meu: ativo
  };
}

/** Os caminhos de comando e os outros rumos (o grupo "rumos" do explorador). */
export function outrosRumos52(v?: Vida): Trajeto26[] {
  return [tecnico(v), donoDeClube(v), donoDeOrg(v), socio(v), torcida(v), empresario(v), terra(v), influenciador(v), religiosa(v), inteligencia(v), submundo(v)];
}
