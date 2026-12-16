/**
 * VIDA 43 · A CAMPANHA VIVIDA (modelo Temporada + Grupo): a candidatura registrada ganha cinco datas — a convenção, o
 * primeiro debate (o comício, antes da TV), o horário eleitoral, o ataque do adversário e o último debate —, cada uma
 * com uma escolha e uma nota; depois de cada data, a pesquisa anda. O que as datas somam entra na nota da campanha (o
 * `campanha.nota` que a apuração já pesa), com teto: a trajetória ainda pesa mais que a campanha.
 *
 * A equipe da campanha tem nome (o coordenador, o marqueteiro, a tesoureira, o cabo eleitoral do bairro, a assessoria
 * de imprensa); a relação com cada um muda o que a data rende. As regras são as da época: o debate na TV (1982 nos
 * estados, 1989 para presidente), a Lei Falcão (1976–1984: no horário eleitoral, só a foto e o currículo), a urna
 * eletrônica (1996), a Ficha Limpa (2010), o fim da doação de empresas (2015), o fundo eleitoral (2018), o fim das
 * coligações na eleição proporcional (2020), as redes.
 *
 * A corrida presidencial tem a campanha dela (`presidencia129`): não entra aqui.
 */
import { flex } from '../../texto';
import type { CargoEletivo, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { habilidade } from '../../sistemas/frentes';
import { cargoNoPais, chanceDeVitoria, nomeCargo, partidosDoPais, perspectiva } from '../../sistemas/politica';
import { desgastar } from '../../sistemas/desgastePolitico';
import { oPartido } from '../../dados/partidos';
import { paisDaVida } from '../../mundo/vida';
import { mudar, nome42, pessoa42, vivos42 } from '../../v42/comum42';
import type { DataCampanha43, Livro43, Pol43 } from '../tipos43';
import { c43De, marca43 } from '../comum43';

/* ------------------------------------------------------------------ a campanha em curso */

export function campanhaAtiva43(v: Vida): NonNullable<NonNullable<Vida['caminhos']['politica']>['campanha']> | undefined {
  const c = v.caminhos.politica?.campanha;
  if (!c || c.cargo === 'presidente' || v.justica?.prisao) return undefined;
  return c;
}

export const majoritario43 = (v: Vida, cargo: CargoEletivo) => cargo === 'senador' || !!cargoNoPais(cargo, paisDaVida(v)).executivo;

export function pol43De(v: Vida): Pol43 | undefined {
  const c = campanhaAtiva43(v);
  if (!c) return undefined;
  const cc = c43De(v);
  if (!cc.pol || cc.pol.tEleicao !== c.tEleicao) {
    const r = rngDe(v.id, 'pol43', c.tEleicao);
    const ano = anoDe(c.tEleicao);
    const pais = paisDaVida(v);
    const meu = v.caminhos.politica?.partido;
    const outros = partidosDoPais(pais).filter(p => p !== meu);
    const livro = cc.pol?.livro ?? [];
    const x: Pol43 = {
      tEleicao: c.tEleicao, cargo: c.cargo, ano, adversario: nome42(v, `pol43_adv_${c.tEleicao}`, 52), partidoAdv: outros.length ? r.pick(outros) : undefined,
      datas: datasDaCampanha43(v, c.cargo, ano), equipe: equipeInicial43(v, c.tEleicao, ano), pesquisas: [], somado: 0, feitas: {}, livro
    };
    cc.pol = x;
    x.pesquisas.push({ mes: 6, valor: pesquisa43(v, x), rotulo: 'no registro' });
  }
  return cc.pol;
}

function equipeInicial43(v: Vida, t: number, ano: number) {
  const s = `pol43_${t}`;
  return [
    pessoa42(v, `${s}_coord`, 'o coordenador da campanha', 48, undefined, 'organizado'),
    pessoa42(v, `${s}_mkt`, ano >= 1985 ? 'o marqueteiro' : 'o redator dos discursos', 42, undefined, rngDe(v.id, s, 'mkt').pick(['criativo', 'caro', 'vaidoso'])),
    pessoa42(v, `${s}_tes`, 'a tesoureira', 46, 'feminino', 'cuidadosa'),
    pessoa42(v, `${s}_cabo`, 'o cabo eleitoral do bairro', 55, 'masculino', 'conhece todo mundo'),
    pessoa42(v, `${s}_imp`, ano >= 2012 ? 'a assessora de imprensa e redes' : 'a assessora de imprensa', 34, 'feminino')
  ];
}

/* ------------------------------------------------------------------ as datas e as regras da época */

export const temDebateNaTv43 = (ano: number) => ano >= 1982;
export const leiFalcao43 = (ano: number, pais: string) => pais === 'BR' && ano >= 1976 && ano <= 1984;

export function datasDaCampanha43(v: Vida, cargo: CargoEletivo, ano: number): DataCampanha43[] {
  const tv = temDebateNaTv43(ano);
  const maj = majoritario43(v, cargo);
  return [
    { id: 'convencao', mes: 7, tipo: 'convencao', titulo: 'A convenção do partido', peso: 1 },
    { id: 'debate1', mes: 8, tipo: tv ? 'debate' : 'comicio', titulo: tv ? (maj ? 'O primeiro debate na TV' : 'O debate da rádio do bairro') : 'O comício na praça', peso: 2 },
    { id: 'horario', mes: 9, tipo: 'horario', titulo: 'O horário eleitoral', peso: 1 },
    { id: 'ataque', mes: 9, tipo: 'ataque', titulo: 'O ataque do adversário', peso: 2 },
    { id: 'final', mes: 10, tipo: tv ? 'ultimo_debate' : 'rua', titulo: tv ? 'O último debate' : 'A última semana na rua', peso: 3 }
  ];
}

export function regrasDaCampanha43(ano: number, pais: string): { titulo: string; texto: string }[] {
  if (pais !== 'BR') return [
    { titulo: 'O debate', texto: ano >= 1960 ? 'O debate na televisão decide eleição desde os anos 1960: quem erra ao vivo não tem como apagar.' : 'Antes da TV, o comício e o rádio: a voz de quem fala na praça.' },
    { titulo: 'O dinheiro', texto: 'Cada país tem a sua regra de doação e de teto de gasto: a tesouraria presta contas à justiça eleitoral.' },
    { titulo: 'As redes', texto: ano >= 2008 ? 'A campanha nas redes (desde 2008) fala direto com o eleitor — e espalha o boato na mesma velocidade.' : 'Sem redes: o eleitor sabe de você pelo jornal, pela TV e pelo vizinho.' }
  ];
  const out = [
    { titulo: 'O voto', texto: ano >= 1988 ? 'Obrigatório dos 18 aos 70; facultativo aos 16 e 17, aos analfabetos (desde 1985) e depois dos 70.' : ano >= 1985 ? 'Os analfabetos votam desde 1985.' : 'Analfabeto não vota.' },
    { titulo: 'A urna', texto: ano >= 2000 ? 'Eletrônica no país inteiro (desde 2000): o resultado sai na mesma noite.' : ano >= 1996 ? 'A urna eletrônica estreou em 1996, nas cidades grandes; no resto, a cédula de papel e dias de contagem.' : 'Cédula de papel: a apuração leva dias, e o voto contestado vai para a junta.' },
    { titulo: 'O debate', texto: ano >= 1989 ? 'Debate na TV para todos os cargos majoritários (o primeiro para presidente foi em 1989).' : ano >= 1982 ? 'O debate na TV chegou em 1982, nas eleições para governador.' : 'Sem debate na TV: a campanha é o comício, o rádio e o santinho.' },
    { titulo: 'O horário eleitoral', texto: ano >= 1976 && ano <= 1984 ? 'Lei Falcão (1976–1984): no rádio e na TV, só a foto, o número e o currículo lido por um locutor.' : ano >= 1985 ? 'Gratuito no rádio e na TV: o tempo de cada um é o tamanho da coligação.' : 'Gratuito no rádio e na TV desde 1962: quem fala bem ao vivo leva vantagem.' }
  ];
  if (ano >= 1966 && ano <= 1979) out.push({ titulo: 'Os partidos', texto: 'Bipartidarismo: só ARENA e MDB (1966–1979).' });
  if (ano >= 1997) out.push({ titulo: 'A reeleição', texto: 'Prefeito, governador e presidente podem tentar um segundo mandato seguido (desde 1997).' });
  if (ano >= 2010) out.push({ titulo: 'A Ficha Limpa', texto: 'Condenado por órgão colegiado não pode ser candidato por oito anos (Lei da Ficha Limpa, 2010).' });
  out.push({ titulo: 'O dinheiro', texto: ano >= 2018 ? 'Sem doação de empresas (desde 2015); o grosso vem do fundo eleitoral (2018), dividido pelo partido.' : ano >= 2016 ? 'Doação de empresas proibida (STF, 2015): só pessoas físicas e o fundo partidário.' : 'Empresas podem doar: quem doa espera alguma coisa depois.' });
  if (ano >= 2020) out.push({ titulo: 'As coligações', texto: 'Na eleição de vereador e deputado, acabou a coligação (2020): cada partido monta a própria chapa.' });
  if (ano >= 2010) out.push({ titulo: 'As redes', texto: ano >= 2018 ? 'Impulsionamento pago permitido (2018); a notícia falsa vira caso de justiça eleitoral.' : 'A campanha chegou às redes (2010): o vídeo curto, o grupo da família.' });
  return out;
}

/* ------------------------------------------------------------------ as escolhas */

export interface EscolhaCampanha43 { id: string; rotulo: string; sobre: string; media: number; variancia: number; desgaste?: number; apoio?: number; custo?: number; equipe?: RegExp }

export function escolhasDaData43(v: Vida, x: Pol43, d: DataCampanha43): EscolhaCampanha43[] {
  const ano = x.ano;
  const br = paisDaVida(v) === 'BR';
  const maj = majoritario43(v, x.cargo as CargoEletivo);
  switch (d.tipo) {
    case 'convencao': return [
      { id: 'ampla', rotulo: maj ? 'Uma coligação grande: mais tempo de TV' : br && ano >= 2020 ? 'Puxar votos para a chapa do partido' : 'Entrar numa coligação forte', sobre: 'Mais estrutura; cada aliado cobra depois.', media: 0.8, variancia: 0.8, desgaste: 3 },
      { id: 'pura', rotulo: 'Chapa pura, só o partido', sobre: 'Menos tempo, nenhum compromisso: a base gosta.', media: 0.3, variancia: 0.7, apoio: 3 },
      { id: 'novo', rotulo: maj ? 'Um vice de fora da política' : 'Montar a campanha com gente nova', sobre: 'Uma cara nova chama atenção — e ninguém sabe como ela se sai.', media: 0.6, variancia: 1.6 }
    ];
    case 'debate': case 'comicio': return d.tipo === 'comicio' ? [
      { id: 'discurso', rotulo: 'O discurso inflamado, de cima do caminhão', sobre: 'A praça cheia responde; o jornal do dia seguinte, nem sempre.', media: 0.8, variancia: 1.3 },
      { id: 'show', rotulo: 'Chamar um artista para encher a praça', sobre: 'Gente na praça; parte dela veio pelo show.', media: 0.6, variancia: 0.7, custo: 1 },
      { id: 'conversa', rotulo: 'Descer do palanque e apertar a mão de cada um', sobre: 'Menos gente ouve; quem ouve não esquece.', media: 0.5, variancia: 0.6, apoio: 2 }
    ] : [
      { id: 'propostas', rotulo: 'Falar de proposta, com número na mão', sobre: 'Não viraliza; convence quem ainda não decidiu.', media: 0.6, variancia: 0.6 },
      { id: 'atacar', rotulo: `Partir para cima de ${x.adversario.split(' ')[0]}`, sobre: 'Se o ataque cola, ele passa a semana se explicando; se não, você vira o assunto.', media: 0.7, variancia: 1.7, desgaste: 3 },
      { id: 'historia', rotulo: 'Contar a sua história', sobre: 'Emociona quem está em casa; o adversário diz que você fugiu da pergunta.', media: 0.5, variancia: 1 },
      { id: 'treino', rotulo: 'Ir com o que a equipe treinou na semana', sobre: 'O marqueteiro preparou as respostas: rende o quanto a equipe confia em você.', media: 0.4, variancia: 0.5, equipe: /marqueteiro|redator/ }
    ];
    case 'horario': return leiFalcao43(ano, paisDaVida(v)) ? [
      { id: 'falcao', rotulo: 'Lei Falcão: a foto e o currículo, como manda a lei', sobre: 'Ninguém se destaca no horário eleitoral — a campanha é na rua.', media: 0.1, variancia: 0.3 },
      { id: 'carro_som', rotulo: 'Pôr o carro de som na rua no lugar da TV', sobre: 'O jingle no alto-falante, bairro por bairro.', media: 0.5, variancia: 0.8, custo: 0.5 }
    ] : [
      { id: 'jingle', rotulo: 'O jingle que gruda', sobre: 'Uma música que a cidade inteira canta (e o adversário imita).', media: 0.7, variancia: 1.1, custo: 0.5 },
      { id: 'depoimentos', rotulo: 'Gente comum falando de você', sobre: 'Seguro, verdadeiro, pouco lembrado.', media: 0.4, variancia: 0.5 },
      { id: 'comparar', rotulo: 'Comparar: o que você fez e o que ele não fez', sobre: 'Funciona quando você tem o que mostrar; desgasta.', media: 0.6, variancia: 1.2, desgaste: 2 },
      ...(ano >= 2012 ? [{ id: 'redes', rotulo: 'Apostar no vídeo curto para as redes', sobre: 'Quando pega, alcança quem não vê TV; quando não pega, some.', media: 0.5, variancia: 1.8, equipe: /redes/ }] : [])
    ];
    case 'ataque': return [
      { id: 'documentos', rotulo: 'Responder ponto por ponto, com documento', sobre: 'Se as contas fecharem, a denúncia morre.', media: 0.5, variancia: 1, equipe: /tesoureira/ },
      { id: 'ignorar', rotulo: 'Não responder: seguir a campanha', sobre: 'O assunto esfria no tempo dele — ou cresce sozinho.', media: -0.1, variancia: 0.9 },
      { id: 'devolver', rotulo: 'Devolver com outro ataque', sobre: 'Campanha suja dos dois lados: o eleitor indeciso se afasta.', media: 0.2, variancia: 1.6, desgaste: 5 },
      ...(ano >= 1965 && paisDaVida(v) === 'BR' ? [{ id: 'justica', rotulo: 'Pedir direito de resposta na justiça eleitoral', sobre: 'Demora, mas, se sai, o adversário lê a sua resposta no horário dele.', media: 0.35, variancia: 0.7 }] : [])
    ];
    case 'ultimo_debate': case 'rua': return d.tipo === 'rua' ? [
      { id: 'caminhada', rotulo: 'A grande caminhada pelo centro', sobre: 'A foto do fim de campanha: muita gente, muito cansaço.', media: 0.8, variancia: 1 },
      { id: 'bairros', rotulo: 'Os bairros onde você está mal', sobre: 'Tentar virar onde perde — ou gastar a última semana à toa.', media: 0.6, variancia: 1.4 },
      { id: 'base', rotulo: 'Segurar quem já é seu', sobre: 'Não perder voto na reta final.', media: 0.4, variancia: 0.5, apoio: 2 }
    ] : [
      { id: 'firme', rotulo: 'Ir firme, sem errar', sobre: 'Quem está na frente não precisa de lance de efeito.', media: 0.5, variancia: 0.5 },
      { id: 'virar', rotulo: 'O lance de efeito: a pergunta que ninguém esperava', sobre: 'É assim que se vira eleição — e que se perde uma.', media: 0.7, variancia: 2 },
      { id: 'apelo', rotulo: 'O apelo final, olhando para a câmera', sobre: 'Emoção na hora certa.', media: 0.6, variancia: 1.1 },
      { id: 'treino', rotulo: 'A resposta que a equipe ensaiou a semana inteira', sobre: 'Rende o quanto a equipe acredita em você.', media: 0.5, variancia: 0.6, equipe: /marqueteiro|redator|coordenador/ }
    ];
  }
}

/* ------------------------------------------------------------------ a pesquisa */

/** A pesquisa: a chance da apuração (os mesmos fatores, com a nota da campanha de agora), lida como número de pesquisa. */
export function pesquisa43(v: Vida, x: Pol43): number {
  const ch = chanceDeVitoria(v, x.cargo as CargoEletivo, x.tEleicao);
  if (majoritario43(v, x.cargo as CargoEletivo)) return Math.round(clamp(18 + ch * 44 + (rngDe(v.id, 'pol43_pesq', x.tEleicao, x.pesquisas.length).normal() * 2.5), 3, 75));
  return Math.round(clamp(ch * 100, 1, 99));
}
/** VIDA 55: o que o número quer dizer e do que é feito (os mesmos fatores da apuração), para dar o que planejar. */
export function explicacaoDaPesquisa55(v: Vida, x: Pol43): string {
  const cargo = x.cargo as CargoEletivo;
  const maj = majoritario43(v, cargo);
  const ch = Math.round(chanceDeVitoria(v, cargo, x.tEleicao) * 100);
  const leitura = maj ? `É intenção de voto: com isso, a chance de vencer está perto de ${ch} em 100.` : `É a chance de entrar na lista dos eleitos, não a parte dos votos: com ${ch} em 100, ${ch >= 60 ? 'o provável é entrar, mas dá para ficar de fora' : ch >= 35 ? 'pode dar qualquer coisa' : 'o provável é não entrar, mas acontece'}.`;
  return `${leitura} ${perspectiva(v, cargo, x.tEleicao)} Mexem no número: a base (trabalho no bairro e no partido), o nome, o dinheiro da campanha e o tom. No dia, a maré do ano ainda empurra para um lado ou para o outro.`;
}
export const rotuloDaPesquisa43 = (v: Vida, x: Pol43) => (majoritario43(v, x.cargo as CargoEletivo) ? 'intenção de voto' : 'chance de se eleger, na pesquisa interna');

/* ------------------------------------------------------------------ fazer uma data */

const TETO = 8;

export function fazerData43(v: Vida, id: string, escolha: string, simulado = false): string {
  const x = pol43De(v);
  const c = campanhaAtiva43(v);
  const pol = v.caminhos.politica;
  const d = x?.datas.find(y => y.id === id);
  if (!x || !c || !pol || !d || d.feito) return 'A data passou.';
  const ops = escolhasDaData43(v, x, d);
  const op = ops.find(o => o.id === escolha) ?? ops[0];
  const r = rngDe(v.id, 'pol43_data', x.tEleicao, d.id, op.id);
  // O jeito de falar: a liderança (uma frente que muita gente não tem: é bônus, não desconto), o traço social (assinado) e a reputação.
  const fala = clamp(habilidade(v, 'lideranca') / 150 + v.personalidade.tracos.sociabilidade / 150 + (pol.reputacao - 45) / 120, -0.5, 0.7);
  const eq = op.equipe ? vivos42(x.equipe).filter(p => op.equipe!.test(p.papel)) : [];
  const confianca = eq.length ? (eq.reduce((s, p) => s + p.relacao, 0) / eq.length - 50) / 40 : 0;
  // A nota da data: −3..+4 (o que entra na campanha, pesado pelo tamanho da data).
  // Centrada: a escolha média com a pessoa média soma perto de zero (a campanha de antes da VIDA 43 não mudava a chance).
  const nota = Math.round(clamp(op.media - 0.55 - (simulado ? 0.4 : 0) + fala + confianca + r.normal() * op.variancia, -3, 4) * 10) / 10;
  const soma = clamp(x.somado + nota * (d.peso === 3 ? 1 : d.peso === 2 ? 0.8 : 0.6), -TETO, TETO);
  const delta = Math.round((soma - x.somado) * 10) / 10;
  x.somado = Math.round(soma * 10) / 10;
  c.nota += delta;
  if (op.desgaste) desgastar(pol, op.desgaste, 'campanha');
  if (op.apoio) pol.apoio = Math.round(clamp(pol.apoio + op.apoio));
  if (op.custo) { const k = Math.round(op.custo * (c.cargo === 'vereador' ? 3000 : 20000)); v.financas.conta -= k; c.gasto += k; }
  for (const p of eq) p.relacao = mudar(p.relacao, nota >= 1 ? 4 : nota < 0 ? -4 : 1);
  const texto = textoDaData43(x, op, nota);
  const valor = pesquisa43(v, x);
  d.feito = { escolha: op.id, nota, texto, pesquisa: valor, ...(simulado ? { simulado: true } : {}) };
  x.pesquisas.push({ mes: d.mes, valor, rotulo: d.titulo.toLowerCase() });
  if (!simulado && d.peso >= 2) escrever(v, { texto: `${d.titulo}: ${texto}`, relevancia: d.peso === 3 ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: nota >= 1.5 ? 'bom' : nota <= -1 ? 'ruim' : undefined });
  return `${texto} Na pesquisa seguinte: ${valor}%.`;
}

function textoDaData43(x: Pol43, op: EscolhaCampanha43, nota: number): string {
  const adv = x.adversario.split(' ')[0];
  const bom = nota >= 1.5, ruim = nota <= -0.5;
  switch (op.id) {
    case 'ampla': return bom ? 'A coligação saiu grande: mais tempo de TV, mais santinho, mais gente na rua.' : 'A coligação saiu grande no papel; na rua, cada aliado fez a própria campanha.';
    case 'pura': return 'Chapa pura: a militância gostou de ver o partido sem acordo de última hora.';
    case 'novo': return bom ? 'A cara nova chamou atenção: o jornal fez perfil, a rua comentou.' : ruim ? 'A cara nova tropeçou na primeira entrevista.' : 'A novidade não fez barulho — nem estrago.';
    case 'discurso': return bom ? 'A praça respondeu: você terminou rouco e aplaudido.' : 'O discurso foi longo demais; a praça esvaziou antes do fim.';
    case 'show': return 'O artista encheu a praça. Uma parte ficou para ouvir você.';
    case 'conversa': return 'Você desceu do palanque e foi de mão em mão. Quem apertou, lembra.';
    case 'propostas': return bom ? 'Você explicou como pagar o que promete. O indeciso anotou.' : 'Os números certos, a fala fria: pouca gente lembrou no dia seguinte.';
    case 'atacar': return bom ? `O ataque colou: ${adv} passou o resto do debate se explicando.` : ruim ? `O ataque voltou contra você: ${adv} respondeu com calma, e o recorte viralizou.` : `${adv} desviou; ninguém ganhou a troca.`;
    case 'historia': return bom ? 'A sua história emocionou: o trecho rodou o dia seguinte inteiro.' : 'Você contou a sua história; o mediador lembrou que a pergunta era outra.';
    case 'treino': return bom ? 'As respostas ensaiadas saíram naturais: a equipe comemorou no camarim.' : ruim ? 'Respostas de decoreba: dava para ver a cola.' : 'Correto, sem brilho.';
    case 'falcao': return 'A foto, o número, o currículo lido pelo locutor. Como todo mundo.';
    case 'carro_som': return 'O jingle tocou em todo bairro. As crianças aprenderam primeiro.';
    case 'jingle': return bom ? 'O jingle grudou: tocou até na festa do adversário.' : 'O jingle não pegou. A equipe trocou na segunda semana.';
    case 'depoimentos': return 'Gente comum falando de você: verdadeiro, sem barulho.';
    case 'comparar': return bom ? 'A comparação doeu no adversário: ele não tinha o que mostrar.' : 'A comparação soou como ataque; o seu índice de rejeição subiu.';
    case 'redes': return bom ? 'O vídeo curto explodiu: milhões de visualizações, o assunto do dia.' : 'O vídeo não pegou. Teve mais comentário de robô que de eleitor.';
    case 'documentos': return bom ? 'As contas abertas desmontaram a denúncia em dois dias.' : ruim ? 'As contas abertas mostraram um doador que ninguém sabia explicar.' : 'Você respondeu; metade acreditou.';
    case 'ignorar': return ruim ? 'Sem resposta, a denúncia cresceu sozinha.' : 'Você não respondeu. Em uma semana, o assunto era outro.';
    case 'devolver': return bom ? `O contra-ataque colou: a semana foi de ${adv} se defendendo.` : 'Campanha suja dos dois lados: o indeciso se afastou dos dois.';
    case 'justica': return bom ? 'O direito de resposta saiu: você falou no horário do adversário.' : 'A justiça eleitoral negou o direito de resposta.';
    case 'caminhada': return 'A caminhada parou o centro. A foto saiu em todo jornal.';
    case 'bairros': return bom ? 'Você foi onde perdia — e a pesquisa do bairro virou.' : 'A semana nos bairros difíceis rendeu pouco.';
    case 'base': return 'Você segurou quem já era seu. Ninguém mudou de lado na reta final.';
    case 'firme': return bom ? 'Firme, sem errar: o debate terminou como começou — com você na frente.' : 'Seguro demais: o adversário pareceu mais disposto.';
    case 'virar': return bom ? `A pergunta que ninguém esperava: ${adv} gaguejou ao vivo.` : ruim ? 'O lance de efeito errou o alvo — e virou meme contra você.' : 'O lance de efeito passou em branco.';
    case 'apelo': return bom ? 'O apelo final, olhando para a câmera: na rua, falaram disso no dia seguinte.' : 'O apelo soou ensaiado.';
  }
  return 'A data passou.';
}

/* ------------------------------------------------------------------ a equipe */

export type AcaoEquipe43 = 'aproximar' | 'trocar_mkt' | 'contas';

export function fazerEquipe43(v: Vida, x: Pol43, acao: AcaoEquipe43, alvo?: string): string {
  x.feitas[acao === 'aproximar' ? `aproximar:${alvo}` : acao] = x.ano;
  if (acao === 'aproximar') { const p = x.equipe.find(y => y.id === alvo)!; p.relacao = mudar(p.relacao, 10); return `Um jantar longe do comitê com ${p.nome} (${p.papel}). Voltaram falando a mesma língua.`; }
  if (acao === 'contas') {
    const t = x.equipe.find(y => /tesoureira/.test(y.papel));
    if (t) t.relacao = mudar(t.relacao, 6);
    const pol = v.caminhos.politica!;
    pol.desgaste = Math.round(clamp(pol.desgaste - 2));
    return 'Você sentou com a tesoureira e revisou cada nota: a prestação de contas sai em dia, sem sobra nem buraco.';
  }
  const velho = x.equipe.find(y => /marqueteiro|redator/.test(y.papel) && y.saiu === undefined);
  if (velho) velho.saiu = v.t;
  const novo = pessoa42(v, `pol43_${x.tEleicao}_mkt2`, velho?.papel ?? 'o marqueteiro', 45, undefined, 'caro');
  novo.relacao = 55;
  x.equipe.push(novo);
  const custo = x.cargo === 'vereador' ? 4000 : 30000;
  v.financas.conta -= custo;
  return `${velho ? `${velho.nome} saiu. ` : ''}Entrou ${novo.nome}, mais caro e mais conhecido.`;
}

/* ------------------------------------------------------------------ o fim da campanha */

/** Antes da apuração: as datas que ficaram sem escolha se resolvem pelo caminho mais comum. */
export function simularCampanha43(v: Vida): void {
  const c = campanhaAtiva43(v);
  if (!c || v.t < c.tEleicao) return;
  const x = pol43De(v);
  if (!x) return;
  // O caminho de quem não decide: a escolha mais segura de cada data (a de menor risco).
  for (const d of x.datas) if (!d.feito) fazerData43(v, d.id, [...escolhasDaData43(v, x, d)].sort((p, q) => p.variancia - q.variancia)[0].id, true);
}

/** Depois da apuração: o livro da campanha (as datas, a pesquisa, o resultado). Uma vez. */
export function fecharCampanha43(v: Vida): Livro43 | undefined {
  const x = v.c43?.pol;
  const pol = v.caminhos.politica;
  if (!x || !pol || pol.campanha?.tEleicao === x.tEleicao || x.livro.some(l => l.ano === x.ano && l.linhas.length)) return undefined;
  const h = pol.historico.find(y => y.t === x.tEleicao);
  if (!h) return undefined;
  const ganhou = h.resultado === 'eleito';
  const ult = x.pesquisas[x.pesquisas.length - 1];
  const l: Livro43 = {
    ano: x.ano, soma: x.somado,
    linhas: x.datas.filter(d => d.feito).map(d => ({ titulo: d.titulo, resultado: `${d.feito!.pesquisa}% depois${d.feito!.simulado ? ' (sem você decidir)' : ''}`, nota: d.feito!.nota })),
    resumo: `${ganhou ? flex(v.eu.genero, 'Eleito', 'Eleita', 'Eleite') : flex(v.eu.genero, 'Derrotado', 'Derrotada', 'Derrotade')} para ${nomeCargo(v, x.cargo as CargoEletivo)} contra ${x.adversario}${x.partidoAdv ? ` (${oPartido(x.partidoAdv)})` : ''}. A última pesquisa dava ${ult?.valor ?? '?'}%; as cinco datas somaram ${x.somado >= 0 ? '+' : ''}${x.somado.toFixed(1)} na campanha.`
  };
  x.livro.push(l);
  if (x.livro.length > 20) x.livro.splice(0, x.livro.length - 20);
  if (ganhou && ult && ult.valor < (majoritario43(v, x.cargo as CargoEletivo) ? 40 : 35)) marca43(v, `Virou a eleição de ${x.ano}: a última pesquisa dava ${ult.valor}%.`);
  return l;
}
