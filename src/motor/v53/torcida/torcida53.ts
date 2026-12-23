/**
 * VIDA 53 · Fase 5.2 — A TORCIDA DE TODO DIA. Modelo: Grupo (as alas) + Mesa (a situação do ano).
 *
 * Eram 46 situações, e o integrante comum via de 10 a 14 delas: com três por ano, cada uma voltava a cada três ou quatro
 * anos, com o mesmo texto. Agora são cerca de 100, e mais da metade chega a quem não tem cargo:
 *
 *   O DIA A DIA        o temporal, a revista na entrada, o ingresso que dobrou, a camisa nova, a música que você fez, o
 *                      pênalti roubado, a greve de ônibus, o bolão, o velório do fundador, o camarote que te ofereceram
 *   OS MARCOS          uma vez na vida: a primeira caravana longe, o escudo na pele, levar o pai ao estádio, a despedida
 *                      do ídolo
 *   OS ARCOS           a rixa no bairro que escala em três anos; a intimação depois da briga, que vira audiência; o
 *                      amigo da arquibancada que some — e o que se descobre depois
 *   O CARGO            o ônibus que quebra, a loja que quer patrocinar, a vaga no conselho do clube, a ala das mulheres,
 *                      o cadastro biométrico, o traidor que vaza para o rival, a dissidência
 *
 * Entram na mesma lista da VIDA 51 (o mesmo sorteio, a mesma memória: nada volta antes de seis anos).
 */
import { clamp, type Rng } from '../../rng';
import { escrever, idadePessoa, pais } from '../../nucleo';
import { concordarVoce, ge } from '../../texto';
import { economiaLocal } from '../../dados/lugares';
import { oClube } from '../../dados/clubes';
import { pagar } from '../../sistemas/dinheiro';
import { abrirProcesso } from '../../sistemas/justica';
import { s51De, type TipoAla41, type TipoMarca41 } from '../../v41/torcida/torcida41';
import { SITUACOES51, type Ctx51, type Situacao51 } from '../../v41/torcida/torcida51';

/* ------------------------------------------------------------------ os mesmos verbos da VIDA 51 */

const preco = (c: Ctx51, base: number) => Math.round((base * economiaLocal(c.v.moradia.municipioId).custo) / 10) * 10;
const ala = (c: Ctx51, id: TipoAla41, d: number) => { const a = c.x.alas.find(y => y.id === id && y.saiu === undefined); if (a) a.apoio = clamp(a.apoio + d); };
const rep = (c: Ctx51, d: number) => { c.t.reputacao = clamp(c.t.reputacao + d); };
const diretoria = (c: Ctx51, d: number) => { if (c.t.gestao) c.t.gestao.diretoria = clamp(c.t.gestao.diretoria + d, -100, 100); };
const caixa = (c: Ctx51, d: number) => { if (c.t.gestao) c.t.gestao.caixa += d; };
const odio = (c: Ctx51, d: number) => { if (c.rv) c.rv.odio = clamp(c.rv.odio + d); };
const estresse = (c: Ctx51, d: number) => { c.v.mente.estresse = clamp(c.v.mente.estresse + d); };
const feliz = (c: Ctx51, d: number) => { c.v.mente.felicidade = clamp(c.v.mente.felicidade + d); };
const saude = (c: Ctx51, d: number) => { c.v.corpo.saude = clamp(c.v.corpo.saude + d); };
const flag = (c: Ctx51, k: string) => { s51De(c.x).flags[k] = c.ano; };
const temFlag = (c: Ctx51, k: string, min = 1, max = 4) => { const a = s51De(c.x).flags[k]; return a !== undefined && c.ano - a >= min && c.ano - a <= max; };
const tirar = (c: Ctx51, k: string) => { delete s51De(c.x).flags[k]; };
const marca = (c: Ctx51, tipo: TipoMarca41, texto: string) => { c.x.marcas.push({ tipo, ano: c.ano, texto }); if (c.x.marcas.length > 40) c.x.marcas.splice(0, c.x.marcas.length - 40); };
const marcaRecente = (c: Ctx51, tipos: TipoMarca41[], anos = 2) => c.x.marcas.some(m => tipos.includes(m.tipo) && c.ano - m.ano <= anos && c.ano - m.ano >= 0);
const bio = (c: Ctx51, texto: string, tom: 'bom' | 'ruim' | 'neutro' = 'neutro') => { escrever(c.v, { texto, relevancia: 'biografia', tema: 'escolha', ...(tom !== 'neutro' ? { tom } : {}) }); };
const processo = (c: Ctx51, r: Rng) => { if (c.idade >= 18 && !c.v.justica?.processo && !c.v.justica?.prisao) { abrirProcesso(c.v, r, 'violencia'); return true; } return false; };
const clube = (c: Ctx51) => oClube(c.t.clube);
const Cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const rival = (c: Ctx51) => c.rv?.grupo ?? 'a torcida rival';
const paga = (c: Ctx51, base: number) => { pagar(c.v, preco(c, base)); };
const comum = (c: Ctx51) => c.t.cargo <= 1;
const amigo = (c: Ctx51, k: number) => ['o Tião', 'o Baixinho', 'o Careca', 'o Zé da Bateria', 'o Alemão', 'o Neguinho do Surdo', 'o Galego', 'o Professor'][(c.t.nome.length + k) % 8];

/* ------------------------------------------------------------------ as situações novas */

export const SITUACOES53_TORCIDA: Situacao51[] = [
  /* ================================================== o dia a dia do integrante */
  { id: 't53_temporal', titulo: 'O jogo debaixo do temporal', espera: 6,
    quando: () => true,
    texto: c => `Chove como nunca no jogo de ${clube(c)}. A arquibancada descoberta virou cachoeira; metade do estádio foi embora no intervalo.`,
    opcoes: [
      { id: 'ficar', nome: 'Ficar até o fim, cantando', sobre: 'A organizada fica — é para isso que existe. Gripe garantida.', faz: c => { rep(c, 3); ala(c, 'bateria', 3); saude(c, -2); feliz(c, 2); return 'Noventa minutos encharcado. O time ganhou no fim e os jogadores vieram bater palma para quem ficou.'; } },
      { id: 'abrigo', nome: 'Ir para debaixo da marquise', sobre: 'Seco, longe da bateria.', faz: c => { ala(c, 'radicais', -2); return 'Você viu o segundo tempo de longe, seco. Os da grade nem perceberam — ou fingiram.'; } }
    ] },
  { id: 't53_revista', titulo: 'A revista na entrada', espera: 6,
    quando: c => c.ano >= 1970,
    texto: () => 'Na fila do portão, o policial manda abrir a mochila, tirar o tênis, levantar a camisa. Na sua frente, um garoto da torcida reclama alto.',
    opcoes: [
      { id: 'aceitar', nome: 'Aceitar a revista sem discutir', sobre: 'Entra rápido. Engole o resto.', faz: c => { estresse(c, 2); return 'Revista, tênis de volta, catraca. Você entrou a tempo do hino.'; } },
      { id: 'defender', nome: 'Defender o garoto', sobre: 'A torcida vê; a polícia também.', faz: (c, r) => { rep(c, 3); ala(c, 'pista', 4); if (r.chance(0.2)) { marca(c, 'detido', 'Detido na revista do portão, por defender um garoto da torcida.'); estresse(c, 6); return 'Bate-boca, cassetete, viatura. Você passou o jogo na delegacia do estádio.'; } return 'Você falou firme, sem gritar. O policial liberou o garoto. A pista não esqueceu.'; } },
      { id: 'reclamar', nome: 'Reclamar com o comandante depois do jogo', sobre: 'Pelo canal certo. Pode não dar em nada.', faz: c => { ala(c, 'velha', 2); return 'O comandante anotou o seu nome e o do policial. Ninguém sabe o que fez com a anotação.'; } }
    ] },
  { id: 't53_revista_celular', titulo: 'A revista filmada', espera: 8,
    quando: c => c.ano >= 2010,
    texto: () => 'Na fila do portão, um policial empurra um garoto da torcida contra a grade. Todo mundo olha. Ninguém filma.',
    opcoes: [
      { id: 'filmar', nome: 'Filmar tudo com o celular', sobre: 'Prova — ou provocação.', faz: (c, r) => { rep(c, 3); ala(c, 'pista', 3); if (r.chance(0.3)) { estresse(c, 4); return 'O policial tomou o celular, apagou o vídeo e devolveu. "Próxima vez, fica sem."'; } return 'O vídeo circulou nos grupos da torcida e chegou a um jornal. O garoto foi solto na hora.'; } },
      { id: 'seguir', nome: 'Seguir na fila', sobre: 'Não é com você. Ou é?', faz: c => { estresse(c, 2); return 'Você entrou. O garoto, não.'; } }
    ] },
  { id: 't53_ingresso', titulo: 'O ingresso dobrou', espera: 6,
    quando: c => c.ano >= 1995,
    texto: c => `${Cap(clube(c))} aumentou o ingresso da arquibancada. A torcida fala em boicote.`,
    opcoes: [
      { id: 'boicote', nome: 'Aderir ao boicote', sobre: 'Um jogo de setor vazio: a diretoria do clube sente no bolso.', faz: c => { ala(c, 'radicais', 3); ala(c, 'velha', 2); diretoria(c, -6); return 'O setor da organizada ficou vazio, com uma faixa só: "Futebol não é luxo". O clube voltou atrás no mês seguinte.'; } },
      { id: 'pagar', nome: 'Pagar e ir', sobre: 'O time precisa de você — e o seu bolso, de você também.', preco: c => preco(c, 60), faz: c => { paga(c, 60); ala(c, 'radicais', -3); return 'Você pagou e foi. Alguém da pista chamou de fura-boicote.'; } },
      { id: 'bar', nome: 'Ver no bar do bairro', sobre: 'Barato, perto, sem bateria.', faz: c => { feliz(c, 1); return 'Cerveja, amendoim e o radinho do dono. Não é a mesma coisa.'; } }
    ] },
  { id: 't53_camisa', titulo: 'A camisa nova da torcida', espera: 6,
    quando: () => true,
    texto: c => `Saiu a camisa nova da ${c.t.nome}. A oficial custa caro; na barraca da esquina tem uma igual pela metade.`,
    opcoes: [
      { id: 'oficial', nome: 'Comprar a oficial', sobre: 'O dinheiro fica na torcida.', preco: c => preco(c, 120), faz: c => { paga(c, 120); caixa(c, preco(c, 40)); rep(c, 2); ala(c, 'velha', 2); return 'Camisa nova, a da torcida. Você usou no jogo seguinte e no casamento do primo.'; } },
      { id: 'pirata', nome: 'Comprar a da barraca', sobre: 'Igual de longe. A velha guarda repara de perto.', preco: c => preco(c, 50), faz: c => { paga(c, 50); ala(c, 'velha', -2); return 'Ninguém notou. Até a primeira lavagem, quando o escudo descascou.'; } },
      { id: 'velha', nome: 'Ficar com a velha mesmo', sobre: 'Desbotada e com história.', faz: c => { ala(c, 'velha', 1); return 'A camisa velha, desbotada, com o furo do sinalizador de 2003. Essa ninguém tem.'; } }
    ] },
  { id: 't53_musica', titulo: 'A música que você fez', espera: 8,
    quando: c => comum(c),
    texto: () => 'Voltando do jogo, você inventou uma letra nova num samba antigo. Os amigos do ônibus cantaram três vezes seguidas.',
    opcoes: [
      { id: 'bateria', nome: 'Levar à bateria no próximo ensaio', sobre: 'Se pegar, vira hino. Se não pegar, vira piada.', faz: (c, r) => { if (r.chance(0.5)) { rep(c, 6); ala(c, 'bateria', 6); feliz(c, 4); bio(c, `Uma música que você fez entrou no repertório da ${c.t.nome}.`, 'bom'); return 'A bateria pegou na primeira. No domingo, o estádio inteiro cantou a sua letra — e ninguém sabia que era sua.'; } rep(c, 1); return 'O mestre de bateria ouviu, coçou a cabeça e disse: "guarda para o ano que vem".'; } },
      { id: 'guardar', nome: 'Guardar para o grupo do ônibus', sobre: 'Fica sendo de vocês.', faz: c => { feliz(c, 2); return 'Virou a música do ônibus. Só vocês sabem.'; } }
    ] },
  { id: 't53_penalti', titulo: 'O pênalti roubado', espera: 6,
    quando: () => true,
    texto: c => `Pênalti claro, aos 44 do segundo tempo, e o juiz mandou seguir. ${Cap(clube(c))} perdeu. A arquibancada ferve.`,
    opcoes: [
      { id: 'cantar', nome: 'Cantar mais alto, contra o juiz', sobre: 'A raiva vira canto.', faz: c => { ala(c, 'bateria', 2); return 'O estádio inteiro cantou contra o juiz até ele sair escoltado. Ninguém se machucou.'; } },
      { id: 'objeto', nome: 'Jogar o copo no gramado', sobre: 'Os outros jogam também. A câmera pega quem pega.', faz: (c, r) => { ala(c, 'radicais', 3); if (r.chance(0.3)) { marca(c, 'afastado', 'Identificado pelas câmeras jogando objeto no gramado: afastado dos estádios.'); c.t.banidoAte = c.v.t + 6; return 'A câmera pegou você. Seis meses sem estádio, e o clube multado.'; } return 'Copos, moedas, um radinho. O clube vai pagar a multa — não você, desta vez.'; } },
      { id: 'ouvidoria', nome: 'Mandar uma reclamação formal à federação', sobre: 'Ninguém vai ler. Mas fica registrado.', faz: c => { ala(c, 'velha', 2); return 'A federação respondeu com um formulário. Pelo menos está registrado.'; } }
    ] },
  { id: 't53_greve', titulo: 'A greve de ônibus', espera: 8,
    quando: () => true,
    texto: () => 'Greve de ônibus no dia do jogo. O estádio fica a dezoito quilômetros.',
    opcoes: [
      { id: 'pe', nome: 'Ir a pé com a turma do bairro', sobre: 'Três horas de caminhada, cantando.', faz: c => { rep(c, 3); ala(c, 'bairro', 5); saude(c, 1); return 'Saíram quarenta do bairro, chegaram cem. A caminhada virou foto de jornal.'; } },
      { id: 'carona', nome: 'Rachar um carro com os amigos', sobre: 'Cinco num carro de quatro.', preco: c => preco(c, 20), faz: c => { paga(c, 20); return 'Cinco num carro de quatro, a bandeira para fora da janela.'; } },
      { id: 'casa', nome: 'Ficar em casa', sobre: 'Ninguém vai cobrar. Talvez.', faz: () => 'Você viu pela TV. Seu lugar na grade ficou vazio.' }
    ] },
  { id: 't53_bolao', titulo: 'O bolão do campeonato', espera: 6,
    quando: c => c.idade >= 18,
    texto: () => 'Os amigos da arquibancada montaram um bolão do campeonato. Cota pequena, prêmio para quem acertar o campeão.',
    opcoes: [
      { id: 'entrar', nome: 'Entrar no bolão', sobre: 'Pouco dinheiro, muita resenha.', preco: c => preco(c, 20), faz: (c, r) => { paga(c, 20); if (r.chance(0.12)) { c.v.financas.conta += preco(c, 200); feliz(c, 5); return 'Você acertou o campeão. O bolão inteiro foi seu — e a cerveja do fim do ano também.'; } return 'Você apostou no seu time, claro. Errou, claro.'; } },
      { id: 'nao', nome: 'Ficar de fora', sobre: 'Sem dinheiro em jogo.', faz: () => 'Você ficou de fora. Ouviu a resenha do mesmo jeito.' }
    ] },
  { id: 't53_velorio', titulo: 'O velório do fundador', espera: 10,
    quando: c => c.t.desde < c.v.t - 36,
    texto: c => `Morreu um dos fundadores da ${c.t.nome}. A família não tem como pagar o enterro.`,
    opcoes: [
      { id: 'vaquinha', nome: 'Puxar a vaquinha', sobre: 'Do seu bolso primeiro, para dar exemplo.', preco: c => preco(c, 150), faz: c => { paga(c, 150); rep(c, 5); ala(c, 'velha', 8); bio(c, `Puxou a vaquinha do enterro de um dos fundadores da ${c.t.nome}.`, 'bom'); return 'Em dois dias a vaquinha pagou o enterro. O caixão saiu coberto com a bandeira da torcida.'; } },
      { id: 'ir', nome: 'Ir ao velório', sobre: 'Presença.', faz: c => { ala(c, 'velha', 3); return 'A bateria tocou baixinho na porta do cemitério. Você chorou mais do que esperava.'; } },
      { id: 'nao', nome: 'Não conhecia direito', sobre: 'A velha guarda nota quem vai.', faz: c => { ala(c, 'velha', -3); return 'Você não foi. Na quadra, alguém comentou.'; } }
    ] },
  { id: 't53_camarote', titulo: 'O convite para o camarote', espera: 8,
    quando: c => c.idade >= 20,
    texto: () => 'Um colega do trabalho ganhou convites para o camarote no próximo jogo: comida, ar-condicionado, poltrona. E te chamou.',
    opcoes: [
      { id: 'ir', nome: 'Ir ao camarote', sobre: 'Uma vez na vida, conforto. A grade vai saber.', faz: c => { ala(c, 'radicais', -4); ala(c, 'pista', -2); feliz(c, 3); return 'Você viu o jogo de cima, com salgadinho. Lá embaixo, a sua torcida cantava sem você. Esquisito.'; } },
      { id: 'recusar', nome: 'Recusar: o lugar é na arquibancada', sobre: 'O colega acha exagero.', faz: c => { rep(c, 2); ala(c, 'radicais', 2); return '"Obrigado, mas meu lugar é lá embaixo." O colega riu sem entender.'; } }
    ] },
  { id: 't53_garoto_briga', titulo: 'O garoto na confusão', espera: 6,
    quando: () => true,
    texto: () => 'Na saída do estádio, um garoto de uns quinze anos da torcida está indo atrás de um grupo rival, sozinho.',
    opcoes: [
      { id: 'segurar', nome: 'Segurar o garoto pelo braço', sobre: 'Ele pode xingar. Pode ficar vivo.', faz: c => { ala(c, 'velha', 4); rep(c, 2); return 'Ele xingou, se debateu, e foi embora com você. Três semanas depois, veio agradecer.'; } },
      { id: 'deixar', nome: 'Deixar: cada um sabe de si', sobre: 'Não é seu filho.', faz: (c, r) => { if (r.chance(0.4)) { estresse(c, 6); return 'O garoto apanhou feio. Você viu de longe. Pensa nisso às vezes.'; } return 'O garoto voltou sozinho, com o orgulho ferido e nada mais.'; } }
    ] },
  { id: 't53_desmaio', titulo: 'O mal-estar na arquibancada', espera: 8,
    quando: () => true,
    texto: () => 'Um senhor do seu lado desmaia no meio do segundo tempo. O pessoal em volta continua pulando.',
    opcoes: [
      { id: 'socorrer', nome: 'Parar tudo e chamar o socorro', sobre: 'Você perde o gol. Ele pode ganhar a vida.', faz: c => { rep(c, 3); ala(c, 'velha', 4); feliz(c, 3); return 'Você abriu a roda e levou o senhor até a maca. No jogo seguinte, a filha dele veio te procurar.'; } },
      { id: 'avisar', nome: 'Avisar alguém e voltar a cantar', sobre: 'Alguém vai cuidar.', faz: () => 'Você avisou o segurança. Não soube mais do senhor.' }
    ] },
  { id: 't53_bairro_rival', titulo: 'O muro pichado', espera: 6,
    quando: () => true,
    texto: c => `Amanheceu pichado com o nome de ${rival(c)} o muro da praça do seu bairro, onde a torcida se encontra.`,
    opcoes: [
      { id: 'apagar', nome: 'Juntar a turma e pintar o muro de novo', sobre: 'Tinta, sábado, churrasco depois.', preco: c => preco(c, 40), faz: c => { paga(c, 40); ala(c, 'bairro', 5); return 'O muro ganhou o escudo novo, pintado pela turma inteira.'; } },
      { id: 'responder', nome: 'Pichar o bairro deles de volta', sobre: 'É assim que começa.', faz: c => { ala(c, 'radicais', 4); odio(c, 8); flag(c, 'rixa53'); return 'De madrugada, o muro da praça deles amanheceu com o nome da sua torcida. Eles vão saber quem foi.'; } },
      { id: 'deixar', nome: 'Deixar pra lá', sobre: 'Tinta é só tinta.', faz: c => { ala(c, 'radicais', -2); return 'O muro ficou pichado. A molecada do bairro passou a dizer que a praça é deles.'; } }
    ] },
  { id: 't53_amigo_rival', titulo: 'O amigo do outro lado', espera: 8,
    quando: c => c.idade >= 18,
    texto: c => `Seu melhor amigo do trabalho é de ${rival(c)}. Ele quer ver o clássico junto — num bar neutro.`,
    opcoes: [
      { id: 'ir', nome: 'Ver o clássico juntos', sobre: 'A amizade é maior que a camisa. Os radicais não acham.', faz: c => { ala(c, 'radicais', -4); feliz(c, 3); return 'Cada um com a sua camisa, cerveja na mesa. O perdedor pagou a conta e ninguém brigou.'; } },
      { id: 'nao', nome: 'Clássico é dia de torcida', sobre: 'Ele entende. Ou não.', faz: c => { ala(c, 'radicais', 2); return 'Você foi com a torcida. Na segunda, o amigo veio com o placar pronto para te provocar.'; } }
    ] },
  { id: 't53_chefe', titulo: 'O chefe torce para o rival', espera: 8,
    quando: c => !!c.v.trabalho.atual,
    texto: () => 'Seu chefe é do rival e não perde uma piada. Depois da última derrota, colou uma foto do placar no seu computador.',
    opcoes: [
      { id: 'rir', nome: 'Rir junto', sobre: 'Futebol é brincadeira — até o próximo clássico.', faz: c => { feliz(c, 1); return 'Você riu. No próximo clássico, a foto vai ser outra.'; } },
      { id: 'devolver', nome: 'Guardar para devolver em dobro', sobre: 'O trabalho é dele. A vingança é sua.', faz: c => { flag(c, 'chefe53'); return 'Você guardou a foto numa gaveta. A vez vai chegar.'; } }
    ] },
  { id: 't53_selfie', titulo: 'A selfie com o craque', espera: 8,
    quando: c => c.ano >= 2012,
    texto: c => `O camisa 10 de ${clube(c)} parou no posto de gasolina onde você estava. Ninguém mais reparou.`,
    opcoes: [
      { id: 'foto', nome: 'Pedir uma foto', sobre: 'Ele pode atender. Pode estar com pressa.', faz: (c, r) => { if (r.chance(0.7)) { feliz(c, 4); return 'Ele tirou a foto, perguntou seu nome e mandou um abraço para a torcida. A foto virou papel de parede.'; } return '"Agora não, irmão." Ele entrou no carro. Você ficou com o celular na mão.'; } },
      { id: 'cobrar', nome: 'Cobrar a última derrota', sobre: 'Ele vai lembrar de você — talvez mal.', faz: c => { ala(c, 'radicais', 2); return 'Você falou o que a arquibancada pensa. Ele ouviu calado e foi embora.'; } }
    ] },
  { id: 't53_portoes_vazios', titulo: 'O estádio às moscas', espera: 6,
    quando: c => !!c.m && c.m.rodada >= 6 && c.m.pos > c.m.n / 2,
    texto: c => `${Cap(clube(c))} no meio da tabela, sem chance de nada. No jogo de quarta à noite, o setor da torcida tem cem pessoas.`,
    opcoes: [
      { id: 'ir', nome: 'Ir mesmo assim', sobre: 'Os cem de sempre. São os que contam.', faz: c => { rep(c, 4); ala(c, 'velha', 3); return 'Cem pessoas e uma bateria inteira. O lateral veio agradecer no fim, um por um.'; } },
      { id: 'folga', nome: 'Folgar esse', sobre: 'Ninguém vai notar.', faz: () => 'Você ficou em casa. A torcida notou menos do que você pensa.' }
    ] },
  { id: 't53_ferias', titulo: 'As férias atrás do time', espera: 8,
    quando: c => c.idade >= 18 && c.v.financas.conta >= preco(c, 1500),
    texto: c => `${Cap(clube(c))} vai jogar três partidas fora em dez dias. Dá para emendar as férias e seguir o time.`,
    opcoes: [
      { id: 'ir', nome: 'Usar as férias para seguir o time', sobre: 'Dez dias de estrada. Em casa, alguém vai reclamar.', preco: c => preco(c, 1200), faz: c => { paga(c, 1200); rep(c, 6); c.t.caravanas += 1; feliz(c, 5); bio(c, `Passou as férias seguindo ${clube(c)} em três jogos fora.`, 'bom'); return 'Três cidades, três estádios, um time. A melhor viagem da sua vida, segundo você.'; } },
      { id: 'nao', nome: 'Tirar férias com a família', sobre: 'O time joga sem você.', faz: () => 'Você foi para a praia com a família. Viu os jogos no celular.' }
    ] },
  { id: 't53_lesao', titulo: 'O tornozelo na comemoração', espera: 8,
    quando: () => true,
    texto: () => 'No gol da virada, a arquibancada desceu inteira. Você caiu entre dois degraus e o tornozelo virou para o lado errado.',
    opcoes: [
      { id: 'hospital', nome: 'Ir ao hospital', sobre: 'Perde o fim do jogo. Salva o pé.', faz: c => { saude(c, -2); return 'Entorse feia, três semanas de bota. A torcida mandou uma foto do placar para o hospital.'; } },
      { id: 'ficar', nome: 'Ficar até o apito final', sobre: 'Gol de virada não se perde.', faz: c => { saude(c, -5); rep(c, 2); return 'Você aguentou até o apito, com o pé inchando. Valeu — o médico discordou.'; } }
    ] },
  { id: 't53_bandeira_velha', titulo: 'A bandeira velha', espera: 10,
    quando: () => true,
    texto: c => `A bandeira mais antiga da ${c.t.nome} rasgou no último jogo. Tem trinta anos e o nome dos fundadores bordado.`,
    opcoes: [
      { id: 'restaurar', nome: 'Pagar a restauração', sobre: 'Uma costureira do bairro faz por um preço justo.', preco: c => preco(c, 200), faz: c => { paga(c, 200); ala(c, 'velha', 8); rep(c, 4); return 'A bandeira voltou costurada à mão. A velha guarda chorou na quadra.'; } },
      { id: 'aposentar', nome: 'Aposentar a bandeira na sede', sobre: 'Vira relíquia na parede.', faz: c => { ala(c, 'velha', 3); return 'A bandeira foi para a parede da sede, num quadro. Os novos tiram foto na frente.'; } }
    ] },
  { id: 't53_tv', titulo: 'O jogo que só passa na TV fechada', espera: 6,
    quando: c => c.ano >= 2003,
    texto: c => `O jogo fora de ${clube(c)} só passa na TV fechada. Você não tem.`,
    opcoes: [
      { id: 'bar', nome: 'Ver no bar da torcida', sobre: 'Lotado, quente, perfeito.', preco: c => preco(c, 30), faz: c => { paga(c, 30); ala(c, 'bairro', 3); feliz(c, 2); return 'Bar lotado, o dono pendurou a bandeira na TV. O gol foi comemorado como se fosse no estádio.'; } },
      { id: 'assinar', nome: 'Assinar o pacote', sobre: 'Todo mês, a fatura.', preco: c => preco(c, 80), faz: c => { paga(c, 80); return 'Você assinou. Agora assiste em casa, no sofá. Sozinho.'; } },
      { id: 'radio', nome: 'Ouvir no rádio', sobre: 'Como o seu avô.', faz: c => { feliz(c, 1); return 'O narrador do rádio fez o jogo parecer melhor do que foi. Como sempre.'; } }
    ] },
  { id: 't53_base', titulo: 'O menino da base', espera: 8,
    quando: () => true,
    texto: c => `Um garoto de dezessete anos subiu da base de ${clube(c)} e fez dois gols na estreia. A arquibancada quer uma música para ele.`,
    opcoes: [
      { id: 'musica', nome: 'Fazer a música do garoto', sobre: 'Se ele vingar, vira ídolo. Se for vendido em seis meses…', faz: c => { ala(c, 'bateria', 3); ala(c, 'pista', 3); flag(c, 'base53'); return 'A música pegou. O garoto agradeceu nas redes, chorando.'; } },
      { id: 'esperar', nome: 'Esperar: menino não é ídolo ainda', sobre: 'A velha guarda concorda.', faz: c => { ala(c, 'velha', 3); return '"Ídolo se faz em anos, não em um jogo." A velha guarda tinha razão — ou não.'; } }
    ] },
  { id: 't53_base_vendido', titulo: 'O menino vendido', peso: 4, espera: 20,
    quando: c => temFlag(c, 'base53', 1, 3),
    texto: () => 'O garoto da base, aquele da música, foi vendido para a Europa. Nem se despediu da torcida.',
    opcoes: [
      { id: 'faixa', nome: 'Faixa de agradecimento', sobre: 'O futebol é assim.', faz: c => { tirar(c, 'base53'); ala(c, 'velha', 2); return '"Obrigado, menino. Volta um dia." A faixa saiu nos jornais da Europa também.'; } },
      { id: 'protesto', nome: 'Protestar contra a diretoria que vendeu', sobre: 'Vender a base é vender o futuro.', faz: c => { tirar(c, 'base53'); diretoria(c, -8); ala(c, 'radicais', 3); return 'A faixa "Clube não é balcão" ficou o jogo inteiro na frente do camarote da diretoria.'; } }
    ] },

  /* ================================================== os marcos (uma vez na vida) */
  { id: 't53_primeira_caravana', titulo: 'A primeira caravana longe', unica: true, peso: 3,
    quando: c => c.t.caravanas === 0 && c.idade >= 16,
    texto: c => `${Cap(clube(c))} vai jogar a novecentos quilômetros. É a sua chance de ir de caravana pela primeira vez: dezesseis horas de ônibus.`,
    opcoes: [
      { id: 'ir', nome: 'Ir', sobre: 'A viagem que todo mundo conta.', preco: c => preco(c, 250), faz: c => { paga(c, 250); c.t.caravanas += 1; rep(c, 6); feliz(c, 5); bio(c, `A primeira caravana com a ${c.t.nome}: dezesseis horas de ônibus para ver ${clube(c)} fora.`, 'bom'); return 'Dezesseis horas de ônibus, cantoria, um pneu furado e um estádio estranho. Você voltou outra pessoa.'; } },
      { id: 'nao', nome: 'Fica para a próxima', sobre: 'A próxima nem sempre vem.', faz: () => 'Você viu pela TV. Os que foram voltaram com histórias que você não tem.' }
    ] },
  { id: 't53_tatuagem', titulo: 'O escudo na pele', unica: true,
    quando: c => c.ano >= 1985 && c.idade >= 18 && c.t.desde <= c.v.t - 24,
    texto: c => `O tatuador da torcida está fazendo o escudo da ${c.t.nome} com desconto para os integrantes. Metade da pista já fez.`,
    opcoes: [
      { id: 'fazer', nome: 'Tatuar o escudo', sobre: 'Para sempre. Mesmo se um dia você sair.', preco: c => preco(c, 150), faz: c => { paga(c, 150); rep(c, 4); ala(c, 'pista', 4); bio(c, `Tatuou o escudo da ${c.t.nome}.`); return 'O escudo no braço, ainda vermelho. A pista inteira veio ver.'; } },
      { id: 'nao', nome: 'Não marcar a pele', sobre: 'O amor não precisa de tinta.', faz: () => 'Você não fez. Ninguém cobrou.' }
    ] },
  { id: 't53_pai', titulo: 'Levar o pai ao estádio', unica: true, peso: 2,
    quando: c => pais(c.v).some(p => p.vivo && idadePessoa(c.v, p) >= 60),
    texto: () => 'Seu pai não vai ao estádio há vinte anos. Foi ele quem te levou pela primeira vez.',
    opcoes: [
      { id: 'levar', nome: 'Levar o pai, no melhor lugar que der', sobre: 'Longe da grade, perto da memória.', preco: c => preco(c, 100), faz: c => { paga(c, 100); feliz(c, 8); bio(c, `Levou o pai de volta ao estádio, vinte anos depois.`, 'bom'); return 'Ele cantou o hino inteiro, de olho molhado, e explicou cada lance como se você tivesse oito anos.'; } },
      { id: 'tv', nome: 'Ver o jogo com ele na sala', sobre: 'Mais confortável. Menos inesquecível.', faz: c => { feliz(c, 3); return 'Vocês viram juntos, na sala. Ele dormiu no segundo tempo.'; } }
    ] },
  { id: 't53_despedida', titulo: 'A despedida do ídolo', unica: true, peso: 2,
    quando: c => c.t.desde <= c.v.t - 60,
    texto: c => `O maior ídolo da sua geração em ${clube(c)} vai fazer o último jogo. A torcida prepara a homenagem.`,
    opcoes: [
      { id: 'mosaico', nome: 'Ajudar a montar o mosaico com o rosto dele', sobre: 'Três noites de trabalho, de graça.', faz: c => { rep(c, 5); ala(c, 'bateria', 3); feliz(c, 6); marca(c, 'homenagem', 'O mosaico da despedida do ídolo.'); return 'O rosto dele apareceu na arquibancada inteira. Ele parou no meio do gramado e chorou.'; } },
      { id: 'faixa', nome: 'Levar uma faixa sua', sobre: '"Obrigado por tudo", com o seu nome embaixo.', faz: c => { feliz(c, 4); return 'Ele leu a sua faixa. Pelo menos você acha que leu.'; } }
    ] },

  /* ================================================== os arcos */
  // A rixa no bairro: a provocação, a resposta, o acerto de contas (três anos).
  { id: 't53_rixa_1', titulo: 'A provocação no bairro', espera: 8,
    quando: c => !!c.rv && c.rv.odio >= 30 && !temFlag(c, 'rixa53', 0, 3),
    texto: c => `Uns garotos de ${rival(c)} passaram de moto pela praça do seu bairro, buzinando e mostrando a camisa.`,
    opcoes: [
      { id: 'responder', nome: 'Ir atrás deles', sobre: 'Começa assim. Termina ninguém sabe onde.', faz: c => { ala(c, 'radicais', 5); odio(c, 10); flag(c, 'rixa53'); return 'Vocês foram atrás, eles fugiram. Mas agora sabem onde vocês ficam.'; } },
      { id: 'ignorar', nome: 'Ignorar', sobre: 'Provocação ignorada perde a graça.', faz: c => { ala(c, 'radicais', -3); return 'Ninguém se mexeu. Eles deram mais duas voltas e foram embora.'; } }
    ] },
  { id: 't53_rixa_2', titulo: 'A rixa cresce', peso: 5, espera: 8,
    quando: c => temFlag(c, 'rixa53', 1, 2),
    texto: c => `A briga com ${rival(c)} saiu do estádio: um amigo seu apanhou na porta de casa. No grupo, a palavra é "troco".`,
    ignorar: c => { tirar(c, 'rixa53'); ala(c, 'radicais', -4); return 'Ninguém da torcida respondeu ao ataque contra o amigo. A rixa esfriou — os radicais, não.'; },
    opcoes: [
      { id: 'troco', nome: 'Entrar no troco', sobre: 'Dívida de sangue vira mais sangue.', faz: (c, r) => { ala(c, 'radicais', 6); odio(c, 15); c.t.brigas += 1; flag(c, 'rixa53_2'); tirar(c, 'rixa53'); if (r.chance(0.3)) { marca(c, 'lesao', 'Ferido no troco da rixa com o rival.'); saude(c, -8); return 'O troco foi dado. Você voltou com o supercílio aberto e três pontos.'; } return 'O troco foi dado, numa esquina escura. Agora é a vez deles.'; } },
      { id: 'policia', nome: 'Convencer o amigo a dar queixa', sobre: 'Os radicais vão chamar de dedo-duro.', faz: c => { tirar(c, 'rixa53'); ala(c, 'radicais', -8); ala(c, 'velha', 4); return 'O amigo deu queixa. Os radicais te olham de lado na quadra.'; } },
      { id: 'conversa', nome: 'Procurar alguém de lá para acalmar', sobre: 'Tem gente do outro lado que também está cansada.', faz: (c, r) => { tirar(c, 'rixa53'); if (r.chance(0.5)) { odio(c, -10); return 'Um velho de guerra de lá topou conversar. A rixa do bairro esfriou.'; } odio(c, 5); return 'Mandaram o recado de volta: "Não tem conversa".'; } }
    ] },
  { id: 't53_rixa_3', titulo: 'O acerto de contas', peso: 6, espera: 10,
    quando: c => temFlag(c, 'rixa53_2', 1, 2),
    texto: c => `${Cap(rival(c))} marcou o acerto de contas: o próximo clássico, na saída. Os dois lados vão armados de pau e pedra.`,
    ignorar: c => { tirar(c, 'rixa53_2'); estresse(c, 4); return 'Você não apareceu no acerto de contas. Soube depois: dois foram para o hospital.'; },
    opcoes: [
      { id: 'ir', nome: 'Ir', sobre: 'Não se volta atrás nessa hora — mas se pode voltar sem dente.', faz: (c, r) => { tirar(c, 'rixa53_2'); ala(c, 'radicais', 8); c.t.brigas += 1; const p = processo(c, r); marca(c, 'processo', 'O acerto de contas com o rival.'); saude(c, -6); return `Foi feio. A polícia chegou no meio.${p ? ` ${concordarVoce(ge(c.v), 'Você foi identificado')} e vai responder a processo.` : ' Você saiu antes de chegar a viatura.'}`; } },
      { id: 'nao', nome: 'Avisar que está fora', sobre: 'Os radicais não perdoam. Sua família agradece.', faz: c => { tirar(c, 'rixa53_2'); ala(c, 'radicais', -10); ala(c, 'velha', 3); feliz(c, 2); return 'Você disse que estava fora. Teve gente que parou de te cumprimentar.'; } },
      { id: 'denunciar', nome: 'Avisar a polícia anonimamente', sobre: 'Ninguém pode saber que foi você.', faz: (c, r) => { tirar(c, 'rixa53_2'); odio(c, -5); if (r.chance(0.2)) { ala(c, 'radicais', -15); rep(c, -8); return 'A polícia apareceu antes. Alguém descobriu que foi você. Na torcida, isso tem nome.'; } return 'A polícia cercou a saída do estádio. O acerto de contas não aconteceu. Ninguém sabe por quê.'; } }
    ] },
  // A briga que vira processo: a intimação, a audiência.
  { id: 't53_intimacao', titulo: 'A intimação', peso: 5, espera: 6,
    quando: c => c.idade >= 18 && marcaRecente(c, ['detido', 'processo'], 2) && !temFlag(c, 'intimado53', 0, 3),
    texto: () => 'Chegou uma intimação: você precisa depor na delegacia sobre a confusão do ano passado.',
    ignorar: c => { flag(c, 'intimado53'); flag(c, 'faltou53'); return 'Você não foi depor. O delegado anotou.'; },
    opcoes: [
      { id: 'advogado', nome: 'Ir com advogado', sobre: 'Caro. Mas você sai sabendo o que disse.', preco: c => preco(c, 800), faz: c => { paga(c, 800); flag(c, 'intimado53'); flag(c, 'bemdefendido53'); return 'O advogado falou mais que você. Saíram em uma hora.'; } },
      { id: 'sozinho', nome: 'Ir sozinho e contar a verdade', sobre: 'Sem dinheiro, mas sem mentira.', faz: c => { flag(c, 'intimado53'); estresse(c, 4); return 'Você contou o que viu. O escrivão digitou devagar. Saiu sem saber se ajudou.'; } },
      { id: 'torcida', nome: 'Pedir o advogado da torcida', sobre: 'De graça — e a torcida fica sabendo de tudo.', faz: c => { flag(c, 'intimado53'); ala(c, 'velha', 2); return 'O advogado da torcida te orientou a não dizer nada. Você não disse.'; } }
    ] },
  { id: 't53_audiencia', titulo: 'A audiência', peso: 6, espera: 10,
    quando: c => temFlag(c, 'intimado53', 1, 3),
    texto: () => 'Marcaram a audiência. O promotor oferece um acordo: prestar serviço à comunidade e ficar dois anos longe dos estádios em dia de jogo.',
    ignorar: c => { tirar(c, 'intimado53'); c.t.banidoAte = c.v.t + 24; marca(c, 'afastado', 'Sem resposta ao acordo: a Justiça decidiu sem você — dois anos longe dos estádios.'); return 'Você não respondeu ao acordo. A Justiça decidiu sem você: dois anos longe dos estádios.'; },
    opcoes: [
      { id: 'aceitar', nome: 'Aceitar o acordo', sobre: 'Dois anos sem estádio. Sem ficha suja.', faz: c => { tirar(c, 'intimado53'); c.t.banidoAte = c.v.t + 24; marca(c, 'acordo', 'Aceitou o acordo: serviço comunitário e dois anos longe dos estádios.'); return 'Sábados numa creche e dois anos assistindo pela TV. Na creche, você ensinou as crianças a cantar o hino.'; } },
      { id: 'brigar', nome: 'Recusar e ir a julgamento', sobre: 'Pode ser absolvido. Pode ser condenado — e aí é pior que o acordo.', faz: (c, r) => { const bem = temFlag(c, 'bemdefendido53', 0, 4); tirar(c, 'intimado53'); tirar(c, 'bemdefendido53'); if (r.chance(bem ? 0.6 : 0.35)) { feliz(c, 4); return 'Absolvido por falta de provas. A torcida fez churrasco.'; } const p = processo(c, r); return `Condenado em primeira instância.${p ? ' O processo segue.' : ''} O advogado diz que dá para recorrer.`; } }
    ] },
  // O amigo da arquibancada que some.
  { id: 't53_amigo_sumiu', titulo: 'O amigo que sumiu', espera: 10,
    quando: c => c.t.desde <= c.v.t - 24,
    texto: c => `${Cap(amigo(c, 0))}, que ficava do seu lado na grade há anos, parou de aparecer. Não responde mensagem.`,
    opcoes: [
      { id: 'procurar', nome: 'Ir até a casa dele', sobre: 'Pode ser nada. Pode ser tudo.', faz: c => { flag(c, 'amigo53_procurou'); ala(c, 'velha', 2); return 'A mãe dele abriu a porta. Disse que ele "estava passando por uma fase". Não deixou você entrar.'; } },
      { id: 'esperar', nome: 'Esperar ele voltar', sobre: 'Cada um tem o seu tempo.', faz: c => { flag(c, 'amigo53_sumiu'); return 'O lugar dele na grade ficou vazio. Ninguém ocupou.'; } }
    ] },
  { id: 't53_amigo_volta', titulo: 'O que aconteceu com ele', peso: 5, espera: 20,
    quando: c => temFlag(c, 'amigo53_procurou', 1, 3) || temFlag(c, 'amigo53_sumiu', 1, 3),
    texto: c => temFlag(c, 'amigo53_procurou', 1, 3)
      ? `${Cap(amigo(c, 0))} apareceu na quadra, magro. Disse que estava em tratamento — e que a sua visita foi a única que ele recebeu.`
      : `Você soube por terceiros: ${amigo(c, 0)} passou o último ano internado. Ninguém da torcida foi visitar.`,
    opcoes: [
      { id: 'abracar', nome: 'Abraçar e levar de volta para a grade', sobre: 'O lugar dele estava guardado.', faz: c => { const fui = temFlag(c, 'amigo53_procurou', 1, 3); tirar(c, 'amigo53_procurou'); tirar(c, 'amigo53_sumiu'); ala(c, 'velha', 4); feliz(c, fui ? 6 : 2); if (fui) bio(c, 'Um amigo da arquibancada voltou de um ano difícil — e lembrou que você foi o único a bater na porta.', 'bom'); return fui ? 'No jogo seguinte, ele estava no lugar de sempre. Cantou mais baixo, mas cantou.' : 'Ele voltou. Te cumprimentou como cumprimenta todo mundo.'; } },
      { id: 'visita', nome: 'Juntar a turma para uma visita', sobre: 'Tarde, mas antes tarde.', faz: c => { tirar(c, 'amigo53_procurou'); tirar(c, 'amigo53_sumiu'); ala(c, 'velha', 3); return 'Foram oito da torcida, com bandeira e bolo. Ele riu pela primeira vez em meses.'; } }
    ] },

  /* ================================================== o cargo */
  { id: 't53_onibus_quebrou', titulo: 'O ônibus que quebrou', cargo: 2, espera: 6,
    quando: () => true,
    texto: () => 'O ônibus da caravana quebrou na estrada, a trezentos quilômetros do estádio. Faltam cinco horas para o jogo.',
    opcoes: [
      { id: 'outro', nome: 'Alugar outro ônibus na cidade mais próxima', sobre: 'Caro e em cima da hora. Chegam no segundo tempo.', preco: c => preco(c, 900), faz: c => { paga(c, 900); rep(c, 5); return 'Chegaram aos vinte do segundo tempo. O setor visitante explodiu quando a bandeira entrou.'; } },
      { id: 'carona', nome: 'Dividir a turma em caronas', sobre: 'Ninguém fica para trás. Alguns chegam atrasados.', faz: c => { rep(c, 2); return 'Carros, vans, um caminhão de frutas. Metade chegou a tempo.'; } },
      { id: 'voltar', nome: 'Desistir e voltar', sobre: 'A caravana perdida vai ser cobrada.', faz: c => { rep(c, -4); ala(c, 'pista', -4); return 'Voltaram de guincho. A pista cobrou o dinheiro de volta.'; } }
    ] },
  { id: 't53_patrocinio', titulo: 'A loja que quer aparecer', cargo: 3, espera: 6,
    quando: c => c.ano >= 1980,
    texto: () => 'Uma loja de material de construção do bairro quer patrocinar o bandeirão novo. Em troca, o nome dela no canto.',
    opcoes: [
      { id: 'aceitar', nome: 'Aceitar o patrocínio', sobre: 'Dinheiro no caixa; os radicais acham que vendeu a alma.', faz: c => { caixa(c, preco(c, 1500)); ala(c, 'radicais', -5); return 'O bandeirão novo tem o nome da loja num canto. Ficou bonito. Os radicais pintaram por cima.'; } },
      { id: 'recusar', nome: 'Recusar: bandeira não é outdoor', sobre: 'A vaquinha paga — mais devagar.', faz: c => { ala(c, 'radicais', 4); ala(c, 'velha', 2); return 'O bandeirão saiu três meses depois, pago a vaquinha. Ninguém pode dizer que é de ninguém.'; } }
    ] },
  { id: 't53_conselho', titulo: 'A vaga no conselho do clube', cargo: 3, espera: 10,
    quando: c => c.idade >= 25,
    texto: c => `Um conselheiro de ${clube(c)} ofereceu uma vaga na chapa dele para alguém da torcida. Pensou em você.`,
    opcoes: [
      { id: 'aceitar', nome: 'Entrar na chapa', sobre: 'A torcida ganha uma voz lá dentro — e você vira "da diretoria".', faz: c => { diretoria(c, 10); ala(c, 'radicais', -6); ala(c, 'velha', 4); bio(c, `Entrou numa chapa do conselho de ${clube(c)} como representante da torcida.`); return 'Você está na chapa. Nas reuniões do conselho, é o único sem paletó.'; } },
      { id: 'recusar', nome: 'Recusar: a torcida não se mistura', sobre: 'Independência.', faz: c => { ala(c, 'radicais', 4); return 'Você recusou. O conselheiro achou outro torcedor — de outra organizada.'; } }
    ] },
  { id: 't53_ala_mulheres', titulo: 'A ala das mulheres', cargo: 3, espera: 10,
    quando: c => c.ano >= 2000,
    texto: c => `As mulheres da ${c.t.nome} querem uma ala própria, com voto nas reuniões e lugar na frente da bateria.`,
    opcoes: [
      { id: 'apoiar', nome: 'Apoiar e levar à votação', sobre: 'A torcida cresce; os mais velhos resmungam.', faz: c => { rep(c, 4); ala(c, 'velha', -3); ala(c, 'pista', 5); if (c.t.gestao) c.t.gestao.socios = Math.round(c.t.gestao.socios * 1.05); return 'A ala foi aprovada por pouco. Em um ano, era a que mais filiava gente nova.'; } },
      { id: 'adiar', nome: 'Dizer que não é a hora', sobre: 'Elas vão lembrar na eleição.', faz: c => { ala(c, 'pista', -4); flag(c, 'mulheres53'); return '"Não é a hora." Metade delas saiu e foi para outra torcida.'; } }
    ] },
  { id: 't53_cadastro', titulo: 'O cadastro biométrico', cargo: 4, espera: 12,
    quando: c => c.ano >= 2010 && c.reg.id !== 'nenhum',
    texto: () => 'A lei exige o cadastro de todos os integrantes, com foto e digital. Sem isso, a torcida fica fora do estádio.',
    opcoes: [
      { id: 'cadastrar', nome: 'Cadastrar todo mundo', sobre: 'A torcida entra. Os que têm passagem pela polícia saem.', faz: c => { c.x.cadastro = c.ano; ala(c, 'radicais', -8); ala(c, 'velha', 4); marca(c, 'cadastro', 'A torcida cadastrou os integrantes, como a lei pede.'); return 'Oito mil cadastros em três meses. Duzentos ficaram de fora — e não gostaram.'; } },
      { id: 'resistir', nome: 'Resistir: torcida não é ficha policial', sobre: 'A torcida pode ser impedida de entrar.', faz: (c, r) => { ala(c, 'radicais', 6); if (r.chance(0.5)) { c.x.grupoBanidoAte = c.ano; marca(c, 'grupo_banido', 'Sem cadastro, a torcida ficou fora dos estádios por um ano.'); return 'O Ministério Público pediu, o juiz deu: a torcida inteira ficou fora dos estádios por um ano.'; } return 'A resistência durou o ano. O cadastro ficou para depois.'; } }
    ] },
  { id: 't53_traidor', titulo: 'O traidor', cargo: 3, espera: 10,
    quando: c => !!c.rv,
    texto: c => `Alguém está passando para ${rival(c)} o horário e o caminho das caravanas. Já são duas emboscadas.`,
    opcoes: [
      { id: 'investigar', nome: 'Investigar com calma', sobre: 'Achar quem é sem acusar ninguém.', faz: (c, r) => { if (r.chance(0.6)) { ala(c, 'velha', 4); rep(c, 4); return 'Era um da pista, primo de alguém de lá. Foi expulso sem violência.'; } return 'Ninguém foi achado. As caravanas passaram a mudar de rota em cima da hora.'; } },
      { id: 'mudar', nome: 'Mudar as rotas e não contar a ninguém', sobre: 'Desconfiança vira regra.', faz: c => { ala(c, 'pista', -2); return 'As rotas mudaram, e o grupo da caravana passou a saber o caminho só no ônibus.'; } },
      { id: 'radicais', nome: 'Deixar os radicais resolverem', sobre: 'Do jeito deles.', faz: (c, r) => { ala(c, 'radicais', 6); if (r.chance(0.4)) { const p = processo(c, r); return `Os radicais acharam alguém — talvez o certo. Ele foi parar no hospital.${p ? ' A polícia chegou à torcida, e a você.' : ''}`; } return 'Os radicais apertaram meia torcida. O traidor sumiu sozinho.'; } }
    ] },
  { id: 't53_acao_social', titulo: 'A campanha do agasalho', cargo: 2, espera: 6,
    quando: () => true,
    texto: c => `O inverno chegou forte. A ${c.t.nome} pode recolher agasalhos nos portões do estádio.`,
    opcoes: [
      { id: 'organizar', nome: 'Organizar a campanha', sobre: 'Dá trabalho; dá nome bom.', faz: c => { rep(c, 4); ala(c, 'bairro', 5); diretoria(c, 4); return 'Três toneladas de roupa, entregues num abrigo. A TV filmou — pela primeira vez, sem ser briga.'; } },
      { id: 'sangue', nome: 'Fazer uma campanha de doação de sangue', sobre: 'O hemocentro agradece.', faz: c => { rep(c, 3); ala(c, 'velha', 3); return 'Duzentos integrantes doaram sangue no mesmo sábado. O hemocentro pôs a faixa da torcida na recepção.'; } }
    ] },
  { id: 't53_faixa_vetada', titulo: 'A faixa proibida', cargo: 2, espera: 6,
    quando: c => c.ano >= 2003,
    texto: () => 'A polícia vetou a faixa de protesto contra a diretoria do clube. Disse que é "incitação".',
    opcoes: [
      { id: 'obedecer', nome: 'Deixar a faixa no ônibus', sobre: 'Sem confusão.', faz: c => { ala(c, 'radicais', -3); return 'A faixa ficou no ônibus. O protesto virou canto.'; } },
      { id: 'entrar', nome: 'Entrar com ela escondida', sobre: 'Se abrir, todo mundo vê. A polícia também.', faz: (c, r) => { ala(c, 'radicais', 5); rep(c, 3); if (r.chance(0.3)) { marca(c, 'detido', 'Detido por abrir a faixa vetada.'); return 'A faixa abriu no segundo tempo e durou dois minutos. Você passou o fim do jogo na delegacia.'; } return 'A faixa abriu e ficou. A câmera da TV mostrou.'; } }
    ] },
  { id: 't53_reuniao_pm', titulo: 'A reunião com a polícia', cargo: 4, espera: 6,
    quando: c => c.reg.id !== 'nenhum' && !!c.rv,
    texto: c => `Antes do clássico, a Polícia Militar chamou as diretorias da ${c.t.nome} e de ${rival(c)} para uma reunião. Na mesma mesa.`,
    opcoes: [
      { id: 'ir', nome: 'Ir e combinar trajetos separados', sobre: 'O clássico fica mais seguro; os radicais chamam de "aliança com a polícia".', faz: c => { odio(c, -4); ala(c, 'radicais', -4); ala(c, 'velha', 3); return 'Trajetos separados, horários diferentes. O clássico passou sem uma briga.'; } },
      { id: 'boicotar', nome: 'Não ir', sobre: 'A polícia decide sozinha.', faz: c => { ala(c, 'radicais', 3); return 'A polícia decidiu sem a torcida: escolta, revista dupla, entrada atrasada.'; } }
    ] },
  { id: 't53_dissidencia', titulo: 'A torcida nova', cargo: 5, espera: 12,
    quando: c => c.x.alas.some(a => a.saiu === undefined && a.apoio < 35),
    texto: c => { const a = c.x.alas.find(y => y.saiu === undefined && y.apoio < 35)!; return `${Cap(a.nome)} está registrando uma torcida nova, com outro nome. Querem levar a bateria.`; },
    opcoes: [
      { id: 'negociar', nome: 'Negociar: cargo e voz para a ala', sobre: 'A ala fica, com mais poder.', faz: c => { const a = c.x.alas.find(y => y.saiu === undefined && y.apoio < 35); if (a) a.apoio = clamp(a.apoio + 20); ala(c, 'velha', -3); return 'A ala ficou, com dois cargos na diretoria. A torcida nova não nasceu.'; } },
      { id: 'deixar', nome: 'Deixar ir', sobre: 'Quem fica é fiel. A torcida encolhe.', faz: c => { const a = c.x.alas.find(y => y.saiu === undefined && y.apoio < 35); if (a) a.saiu = c.ano; marca(c, 'racha', 'Uma ala saiu e fundou outra torcida.'); return 'A ala saiu e fundou outra torcida. No primeiro jogo, as duas cantaram em lados opostos.'; } }
    ] },
  { id: 't53_ingresso_falso', titulo: 'Os ingressos falsos', cargo: 2, espera: 8,
    quando: c => c.ano >= 1990,
    texto: () => 'Metade dos ingressos que a torcida comprou para a caravana veio falsa. A catraca não abre.',
    opcoes: [
      { id: 'pagar', nome: 'Comprar ingressos de novo na bilheteria', sobre: 'Ninguém fica de fora; o caixa sangra.', preco: c => preco(c, 600), faz: c => { paga(c, 600); rep(c, 5); return 'Bilheteria, fila, todos dentro aos dez do primeiro tempo.'; } },
      { id: 'cobrar', nome: 'Ir atrás de quem vendeu', sobre: 'Ele sabe que vocês vão.', faz: (c, r) => { ala(c, 'radicais', 4); if (r.chance(0.3)) { marca(c, 'detido', 'A cobrança do cambista dos ingressos falsos terminou na delegacia.'); return 'Acharam o vendedor. A cobrança terminou na delegacia — com vocês de acusados.'; } return 'Acharam o vendedor. Ele devolveu o dinheiro, tremendo.'; } }
    ] },
  { id: 't53_homenagem', titulo: 'A homenagem ao companheiro', cargo: 1, espera: 10,
    quando: c => c.x.marcas.some(m => m.tipo === 'lesao' && c.ano - m.ano <= 3),
    texto: () => 'Um companheiro da torcida ficou paraplégico depois de uma briga. Não pode mais ir à arquibancada.',
    opcoes: [
      { id: 'cadeira', nome: 'Juntar dinheiro para uma cadeira de rodas motorizada', sobre: 'A torcida cuida dos seus.', preco: c => preco(c, 300), faz: c => { paga(c, 300); rep(c, 4); ala(c, 'velha', 5); return 'A cadeira chegou com o escudo pintado. Ele foi ao jogo seguinte, no setor acessível.'; } },
      { id: 'faixa', nome: 'Uma faixa com o nome dele', sobre: 'Ele vai ver pela TV.', faz: c => { ala(c, 'velha', 2); return 'A faixa ficou o ano inteiro na grade. Ele via todo domingo.'; } }
    ] },
  { id: 't53_concurso_bateria', titulo: 'O concurso de baterias', cargo: 1, espera: 6,
    quando: c => c.ano >= 1980,
    texto: () => 'Uma rádio organizou um concurso entre as baterias das torcidas da cidade. A final é no ginásio.',
    opcoes: [
      { id: 'ensaiar', nome: 'Puxar ensaios toda noite', sobre: 'Três semanas de ensaio. O bairro vai reclamar do barulho.', faz: (c, r) => { ala(c, 'bateria', 6); if (r.chance(0.4)) { rep(c, 6); bio(c, `A bateria da ${c.t.nome} ganhou o concurso da cidade.`, 'bom'); return 'Primeiro lugar. O troféu está na sede, ao lado da bandeira velha.'; } rep(c, 2); return 'Segundo lugar, atrás de uma torcida rival. A bateria saiu prometendo revanche.'; } },
      { id: 'nao', nome: 'Não participar', sobre: 'Bateria é para o estádio.', faz: c => { ala(c, 'bateria', -3); return 'A torcida ficou de fora. A rival ganhou.'; } }
    ] },
  { id: 't53_entrevista', titulo: 'A entrevista', cargo: 4, espera: 6,
    quando: c => c.ano >= 1970,
    texto: c => `Um jornalista quer entrevistar alguém da diretoria da ${c.t.nome} para uma reportagem sobre a violência no futebol.`,
    opcoes: [
      { id: 'falar', nome: 'Falar abertamente', sobre: 'A torcida mostra o lado dela. A edição pode cortar o que importa.', faz: (c, r) => { if (r.chance(0.6)) { rep(c, 4); diretoria(c, 3); return 'A reportagem saiu justa: a torcida que faz festa, a que briga, a diferença.'; } rep(c, -3); return 'A edição cortou tudo que você disse de bom. Sobrou uma frase fora de contexto.'; } },
      { id: 'recusar', nome: 'Recusar', sobre: 'A reportagem sai sem vocês.', faz: () => 'A reportagem saiu sem a sua voz. Com as imagens de sempre.' }
    ] },
  { id: 't53_aluguel_sede', titulo: 'O aluguel da sede', cargo: 3, espera: 8,
    quando: () => true,
    texto: () => 'O dono do galpão da sede quer dobrar o aluguel. Ou isso, ou procurem outro lugar.',
    opcoes: [
      { id: 'pagar', nome: 'Pagar e aumentar a mensalidade', sobre: 'A sede fica; os sócios reclamam.', faz: c => { caixa(c, -preco(c, 1000)); ala(c, 'pista', -3); return 'A sede ficou. A mensalidade subiu, e alguns deixaram de pagar.'; } },
      { id: 'mudar', nome: 'Mudar para um lugar menor', sobre: 'Mais barato, mais longe.', faz: c => { ala(c, 'velha', -4); ala(c, 'bairro', -2); return 'A sede nova é menor, a duas conduções do bairro. A quadra das quintas acabou.'; } },
      { id: 'prefeitura', nome: 'Pedir um espaço à prefeitura', sobre: 'Pode vir. Pode vir com um político junto.', faz: (c, r) => { if (r.chance(0.4)) { flag(c, 'politico'); ala(c, 'velha', 3); return 'A prefeitura cedeu um galpão. O vereador que conseguiu quer a faixa dele no próximo jogo.'; } return 'O pedido está na prefeitura há seis meses.'; } }
    ] }
];

/** Entram na mesma lista (o mesmo sorteio da VIDA 51, a mesma memória da VIDA 53). */
for (const s of SITUACOES53_TORCIDA) if (!SITUACOES51.some(x => x.id === s.id)) SITUACOES51.push(s);

/** Quantas chegam ao integrante sem cargo (para os testes e o relatório). */
export const situacoesDoIntegrante53 = () => SITUACOES51.filter(s => !s.cargo || s.cargo <= 0).length;
