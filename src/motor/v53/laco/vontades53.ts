/**
 * VIDA 53 · Fase 5.1 — OS PEDIDOS DA OUTRA PESSOA. Modelo: Laço.
 *
 * Eram 16 no total (o par casado com filhos ficava com "mais tempo juntos"). Agora são de 15 a 20 por tipo de laço,
 * presos à fase, à idade, à época e ao que existe (a casa, os filhos, os pais vivos, a distância). A memória é a mesma
 * do laço (o mesmo pedido não volta antes de seis anos; os marcados `unica`, nunca).
 */
import type { Pessoa, Vida, Vinculo } from '../../tipos';
import { rngDe } from '../../rng';
import { escrever, filhos, idade, idadePessoa, irmaos, pais, parceiro } from '../../nucleo';
import { lancar } from '../../sistemas/extrato';
import { dinheiro as fmt, flex } from '../../texto';
import { anoDe } from '../../tempo';
import { moraJunto } from '../../sistemas/vinculos';
import { paisDaVida } from '../../mundo/vida';
import { sm44 } from '../../v44/criacao/criacao44';
import { VONTADES44, type ModeloVontade44 } from '../../v44/laco/laco44';

const o = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f, m);
const ele = (p: Pessoa) => o(p, 'ele', 'ela');
const dele = (p: Pessoa) => o(p, 'dele', 'dela');
const ip = (v: Vida, p: Pessoa) => idadePessoa(v, p);
const ano = (v: Vida) => anoDe(v.t);
const br = (v: Vida) => paisDaVida(v) === 'BR';
const longe = (v: Vida, p: Pessoa) => p.municipioId !== v.moradia.municipioId;
const rom = (vin: Vinculo) => vin.romance!;
const casados = (vin: Vinculo) => rom(vin).estagio === 'casamento';
const recente = (v: Vida, vin: Vinculo) => v.t - (rom(vin).tInicio ?? vin.tInicio) < 24;
const comFilhos = (v: Vida) => filhos(v).length > 0;
const filhosPequenos = (v: Vida) => filhos(v).some(f => idadePessoa(v, f) <= 12);
const trabalha = (v: Vida) => !!v.trabalho.atual;
const crise = (vin: Vinculo) => vin.tensao >= 45;
const vivo = (p?: Pessoa) => !!p && p.vivo;
const paisVelhos = (v: Vida) => pais(v).some(x => x.vivo && idadePessoa(v, x) >= 70);
const paiOuMaeMorto = (v: Vida) => Object.values(v.vinculos).some(x => (x.parentesco === 'mae' || x.parentesco === 'pai') && v.pessoas[x.pessoaId] && !v.pessoas[x.pessoaId].vivo);
const pesoCrise = (_v: Vida, _p: Pessoa, vin: Vinculo) => (crise(vin) ? 2.5 : 0.6);

export const VONTADES53: ModeloVontade44[] = [
  /* ================================================================ o par */
  { tipo: 'conhecer_pais', para: ['par'], unica: true,
    quando: (v, _p, vin) => !casados(vin) && !moraJunto(vin) && v.t - (rom(vin).tInicio ?? vin.tInicio) >= 4,
    peso: (v, _p, vin) => (recente(v, vin) ? 3 : 1),
    titulo: () => 'Conhecer a família', intro: (_v, p) => `"Minha mãe quer te conhecer. Domingo, almoço." ${p.nome} disse rindo, mas olhou para ver a sua cara.`,
    respostas: (_v, p) => [
      { id: 'ir', rotulo: 'Ir, com flores e boa vontade', sobre: 'Um domingo inteiro sendo avaliado. Faz parte.', sim: true, ef: { prox: 7, conf: 6 } },
      { id: 'cedo', rotulo: '"Não é cedo demais?"', sobre: `${p.nome} entende o recado — talvez mais do que você quis dizer.`, sim: false, ef: { tensao: 7, conf: -4 } }
    ] },
  { tipo: 'assumir', para: ['par'], unica: true,
    quando: (v, _p, vin) => br(v) && ano(v) >= 2010 && !casados(vin) && idade(v) <= 45,
    peso: (v, _p, vin) => (recente(v, vin) ? 3 : 0.5),
    titulo: () => 'Assumir nas redes', intro: (_v, p) => `${p.nome} quer postar a primeira foto de vocês dois. "A gente namora ou não namora?"`,
    respostas: (_v, p) => [
      { id: 'postar', rotulo: 'Postar e marcar', sobre: 'Os amigos comentam. A tia também.', sim: true, ef: { prox: 6, conf: 5 } },
      { id: 'discreto', rotulo: 'Preferir ser discreto', sobre: `Tem gente que é assim. ${p.nome} tenta não levar para o lado pessoal.`, sim: false, ef: { conf: -3, tensao: 4 } }
    ] },
  { tipo: 'viagem_sonho', para: ['par'], volta: 6,
    quando: (v) => v.financas.conta >= sm44(v, 6),
    titulo: () => 'A viagem de sempre', intro: (_v, p) => `${p.nome} achou as passagens em promoção para o lugar de que vocês falam há anos. "Se não for agora, não vai nunca."`,
    respostas: (v, p) => [
      { id: 'ir', rotulo: 'Comprar as passagens agora', sobre: 'Dez dias que vão virar história.', sim: true, custo: sm44(v, 5), ef: { prox: 10, tensao: -8 } },
      { id: 'menor', rotulo: 'Propor algo mais perto', sobre: 'Um fim de semana na serra. Não é o sonho, mas é alguma coisa.', sim: true, custo: sm44(v, 1.2), ef: { prox: 4 } },
      { id: 'nao', rotulo: 'Dizer que não é hora de gastar', sobre: `${p.nome} fecha a aba do site devagar.`, sim: false, ef: { tensao: 6, prox: -2 } }
    ] },
  { tipo: 'sozinho', para: ['par'], volta: 6,
    quando: (v, p) => ip(v, p) >= 20,
    titulo: p => `Uma viagem só ${dele(p)}`, intro: (_v, p) => `${p.nome} foi chamad${o(p, 'o', 'a')} pelos amigos para uma viagem sem os pares. Quer saber o que você acha — de verdade.`,
    respostas: (_v, p) => [
      { id: 'vai', rotulo: '"Vai e aproveita"', sobre: 'Confiança é isso.', sim: true, ef: { conf: 8, prox: 3 } },
      { id: 'contrariado', rotulo: 'Concordar de cara fechada', sobre: `${p.nome} vai. Mas leva a sua cara junto.`, sim: false, ef: { tensao: 5, conf: -2 } },
      { id: 'nao', rotulo: 'Pedir que não vá', sobre: 'Pode ficar. Pode ficar ressentido.', sim: false, ferida: true, ef: { tensao: 10, conf: -6 } }
    ] },
  { tipo: 'natal', para: ['par'], volta: 6,
    quando: (_v, _p, vin) => moraJunto(vin) || casados(vin),
    titulo: () => 'O Natal na família de quem', intro: (_v, p) => `Todo ano a mesma pergunta: este Natal é na sua família ou na ${dele(p)}? ${p.nome} quer que seja na ${dele(p)}.`,
    respostas: (_v, p) => [
      { id: 'dela', rotulo: `Na família ${dele(p)}`, sobre: 'Sua mãe vai ligar no dia 24, meio chorando.', sim: true, ef: { prox: 6, conf: 3 } },
      { id: 'dividir', rotulo: 'Ceia numa, almoço na outra', sobre: 'Dois perus em vinte e quatro horas.', sim: true, ef: { prox: 3, tensao: -2 } },
      { id: 'minha', rotulo: 'Na sua família, como sempre', sobre: `"Como sempre" é a parte que ${p.nome} ouviu.`, sim: false, ef: { tensao: 7 } }
    ] },
  { tipo: 'menos_trabalho', para: ['par'], volta: 6,
    quando: (v, _p, vin) => trabalha(v) && (moraJunto(vin) || casados(vin)),
    peso: (v) => (v.trabalho.horasExtras ? 3 : 1) * (filhosPequenos(v) ? 2 : 1),
    titulo: () => 'Que você trabalhe menos', intro: (v, p) => `"Você chega e já está pensando no trabalho." ${p.nome} quer você em casa${filhosPequenos(v) ? ' — e as crianças também' : ''}.`,
    respostas: (_v, p) => [
      { id: 'horario', rotulo: 'Sair no horário, de verdade', sobre: 'Menos hora extra, menos chance de promoção — mais jantar em casa.', sim: true, ef: { prox: 8, tensao: -6 }, efeito: (v2) => { v2.trabalho.horasExtras = false; v2.fatos['laco53_menos_trabalho'] = v2.t; } },
      { id: 'fase', rotulo: '"É só uma fase"', sobre: `${p.nome} já ouviu isso na fase anterior.`, sim: false, ef: { tensao: 6, conf: -3 } }
    ] },
  { tipo: 'contas', para: ['par'], volta: 7,
    quando: (_v, _p, vin) => moraJunto(vin),
    titulo: () => 'As contas da casa', intro: (_v, p) => `${p.nome} fez uma planilha. Quer dividir as contas de outro jeito — proporcional ao que cada um ganha.`,
    respostas: (_v, p) => [
      { id: 'proporcional', rotulo: 'Aceitar o proporcional', sobre: 'Quem ganha mais, paga mais. Parece justo.', sim: true, ef: { conf: 6, tensao: -4 } },
      { id: 'conjunta', rotulo: 'Propor uma conta conjunta', sobre: 'Tudo junto. Exige confiança.', sim: true, ef: { conf: 8, prox: 4 } },
      { id: 'meio', rotulo: 'Manter meio a meio', sobre: `${p.nome} fecha a planilha sem dizer nada.`, sim: false, ef: { tensao: 5 } }
    ] },
  { tipo: 'mudar_bairro', para: ['par'], volta: 8,
    quando: (_v, _p, vin) => moraJunto(vin),
    peso: (v) => (filhosPequenos(v) ? 2 : 0.7),
    titulo: () => 'Mudar de bairro', intro: (v, p) => `${p.nome} quer um lugar ${filhosPequenos(v) ? 'com escola perto e praça' : 'mais perto do trabalho ' + dele(p)}. Já até viu dois apartamentos.`,
    respostas: (v, p) => [
      { id: 'visitar', rotulo: 'Ir ver os apartamentos', sobre: 'A mudança custa, mas o bairro é melhor.', sim: true, custo: sm44(v, 2), ef: { prox: 5, conf: 4 } },
      { id: 'ficar', rotulo: 'Defender a casa de agora', sobre: `${p.nome} guarda os anúncios. Por enquanto.`, sim: false, ef: { tensao: 5 } }
    ] },
  { tipo: 'sem_celular', para: ['par'], volta: 6,
    quando: (v) => ano(v) >= 2012,
    titulo: () => 'Sem celular à mesa', intro: (_v, p) => `No jantar, ${p.nome} pôs o celular dentro de uma cesta e empurrou a cesta para você.`,
    respostas: (_v, p) => [
      { id: 'por', rotulo: 'Pôr o seu também', sobre: 'Uma regra nova da casa. Difícil nas primeiras semanas.', sim: true, ef: { prox: 6, tensao: -4 } },
      { id: 'urgente', rotulo: '"Estou esperando uma coisa urgente"', sobre: `${p.nome} pega o celular de volta. Os dois jantam olhando a tela.`, sim: false, ef: { prox: -3, tensao: 4 } }
    ] },
  { tipo: 'terapia', para: ['par'], volta: 6,
    quando: (v, _p, vin) => vin.tensao >= 35 && ano(v) >= 1975,
    peso: pesoCrise,
    titulo: () => 'Terapia de casal', intro: (_v, p) => `${p.nome} mandou o contato de uma terapeuta de casal. "Antes que seja tarde."`,
    respostas: (v, p) => [
      { id: 'ir', rotulo: 'Marcar a primeira sessão', sobre: 'Doze sessões. Algumas vão doer.', sim: true, custo: sm44(v, 1.5), ef: { tensao: -15, conf: 6 } },
      { id: 'sozinhos', rotulo: '"A gente resolve sozinho"', sobre: `${p.nome} já tentou resolver sozinh${o(p, 'o', 'a')}.`, sim: false, ef: { tensao: 6, conf: -4 } }
    ] },
  { tipo: 'espaco', para: ['par'], volta: 6,
    quando: (_v, _p, vin) => moraJunto(vin) && vin.tensao >= 30,
    peso: pesoCrise,
    titulo: () => 'Um canto só seu', intro: (_v, p) => `${p.nome} pede um tempo sozinh${o(p, 'o', 'a')} toda semana. "Não é com você. É comigo."`,
    respostas: (_v, p) => [
      { id: 'dar', rotulo: 'Dar o espaço sem perguntas', sobre: 'Às vezes o que salva é a distância pequena.', sim: true, ef: { tensao: -8, conf: 5 } },
      { id: 'perguntar', rotulo: 'Perguntar o que está acontecendo', sobre: `${p.nome} pode abrir — ou fechar de vez.`, sim: true, ef: { conf: 2 } },
      { id: 'magoar', rotulo: 'Ficar magoado e dizer', sobre: 'A conversa vira briga.', sim: false, ef: { tensao: 8 } }
    ] },
  { tipo: 'cachorro', para: ['par'], volta: 8,
    quando: (_v, _p, vin) => moraJunto(vin) && !Object.values(_v.pessoas).some(x => x.especie && x.vivo),
    titulo: () => 'Um bicho em casa', intro: (_v, p) => `${p.nome} mandou fotos de um cachorro para adoção. Dez fotos. Com nome já escolhido.`,
    respostas: (_v, p) => [
      { id: 'sim', rotulo: '"Vai buscar"', sobre: 'Ainda é preciso ir ao abrigo — mas a decisão está tomada.', sim: true, ef: { prox: 7 }, efeito: (v2) => { v2.fatos['laco53_quer_bicho'] = v2.t; } },
      { id: 'nao', rotulo: 'Dizer que não é hora de mais responsabilidade', sobre: `${p.nome} entende — e salva as fotos.`, sim: false, ef: { tensao: 4 } }
    ] },
  { tipo: 'segundo_lua', para: ['par'], volta: 10,
    quando: (v, _p, vin) => casados(vin) && v.t - rom(vin).tEstagio >= 120,
    titulo: () => 'Uma segunda lua de mel', intro: (_v, p) => `"Dez anos e a gente nunca mais viajou só nós dois." ${p.nome} tem razão.`,
    respostas: (v, p) => [
      { id: 'ir', rotulo: 'Repetir a lua de mel', sobre: 'O mesmo lugar, outras pessoas.', sim: true, custo: sm44(v, 3), ef: { prox: 10, tensao: -8 } },
      { id: 'depois', rotulo: '"Quando as coisas acalmarem"', sobre: `${p.nome} sabe que as coisas nunca acalmam.`, sim: false, ef: { tensao: 4, prox: -2 } }
    ] },
  { tipo: 'aposentar_junto', para: ['par'], volta: 8,
    quando: (v, p) => idade(v) >= 55 && ip(v, p) >= 55 && trabalha(v),
    titulo: () => 'Parar de trabalhar', intro: (_v, p) => `${p.nome} já se aposentou na cabeça. Quer saber quando você vai parar — "para a gente aproveitar enquanto dá".`,
    respostas: (_v, p) => [
      { id: 'planejar', rotulo: 'Marcar uma data', sobre: 'Um plano a dois para os anos que vêm.', sim: true, ef: { prox: 7, conf: 6 } },
      { id: 'gosto', rotulo: '"Eu gosto de trabalhar"', sobre: `${p.nome} vai planejar a viagem com as amigas.`, sim: false, ef: { tensao: 5 } }
    ] },

  /* ================================================================ os pais */
  { tipo: 'aparecer_domingo', para: ['mae', 'pai'], volta: 6,
    quando: (v, p) => !longe(v, p) && comFilhos(v),
    titulo: () => 'O almoço com os netos', intro: (_v, p) => `${p.nome} quer os netos no almoço de domingo. "Eles crescem e eu não vejo."`,
    respostas: (_v, p) => [
      { id: 'sempre', rotulo: 'Domingo sim, domingo não', sobre: `Os netos aprendem a receita ${dele(p)}.`, sim: true, ef: { prox: 8, conf: 4 } },
      { id: 'as_vezes', rotulo: 'Quando der', sobre: 'Quando der quase nunca dá.', sim: false, ef: { tensao: 4 } }
    ] },
  { tipo: 'reforma', para: ['mae', 'pai'], volta: 7,
    quando: (v, p) => ip(v, p) >= 60 && v.financas.conta >= sm44(v, 5),
    titulo: () => 'A casa caindo', intro: (_v, p) => `O telhado da casa ${dele(p)} está pingando na sala. ${p.nome} diz que dá para esperar. Não dá.`,
    respostas: (v) => [
      { id: 'pagar', rotulo: 'Pagar a reforma', sobre: 'Telhado novo, e a sala seca.', sim: true, custo: sm44(v, 4), ef: { prox: 6, conf: 6 } },
      { id: 'pedreiro', rotulo: 'Arrumar um pedreiro e ajudar na obra', sobre: 'Um sábado inteiro em cima do telhado.', sim: true, custo: sm44(v, 1.5), ef: { prox: 8, conf: 4 } },
      { id: 'nao', rotulo: 'Deixar para depois', sobre: 'O balde continua na sala.', sim: false, ef: { tensao: 4, prox: -2 } }
    ] },
  { tipo: 'consulta', para: ['mae', 'pai'], volta: 6,
    quando: (v, p) => ip(v, p) >= 62,
    titulo: () => 'Ir junto ao médico', intro: (_v, p) => `${p.nome} tem consulta com um especialista e não entende metade do que o médico fala. Pede você junto.`,
    respostas: () => [
      { id: 'ir', rotulo: 'Tirar a manhã e ir', sobre: 'Você anota tudo. O médico explica de novo.', sim: true, ef: { prox: 6, conf: 8 }, efeito: (_v2, p2) => { p2.saude = Math.min(100, p2.saude + 2); } },
      { id: 'irmao', rotulo: 'Pedir a outra pessoa da família', sobre: 'Alguém vai. Não é você.', sim: false, ef: { prox: -3 } }
    ] },
  { tipo: 'celular', para: ['mae', 'pai'], volta: 8,
    quando: (v, p) => ano(v) >= 2010 && ip(v, p) >= 58,
    titulo: () => 'O celular novo', intro: (_v, p) => `${p.nome} ganhou um celular e não sabe mandar foto. Nem atender vídeo. Liga para você toda vez.`,
    respostas: (_v, p) => [
      { id: 'ensinar', rotulo: 'Uma tarde inteira ensinando', sobre: `No fim, ${ele(p)} manda bom-dia com flor no grupo da família. Para sempre.`, sim: true, ef: { prox: 7, conf: 3 } },
      { id: 'pressa', rotulo: 'Explicar rápido, por telefone', sobre: `"Aperta o verde." ${p.nome} aperta o vermelho.`, sim: false, ef: { tensao: 3 } }
    ] },
  { tipo: 'terra_natal', para: ['mae', 'pai'], unica: true,
    quando: (v, p) => ip(v, p) >= 65 && v.financas.conta >= sm44(v, 3),
    titulo: () => 'Voltar à terra natal', intro: (_v, p) => `${p.nome} quer ver a cidade onde nasceu uma última vez. "Antes que eu não consiga mais."`,
    respostas: (v, p) => [
      { id: 'levar', rotulo: `Levar ${ele(p)}`, sobre: 'A casa antiga, a praça, um primo que você nunca viu.', sim: true, custo: sm44(v, 2.5), ef: { prox: 12, conf: 6 } },
      { id: 'pagar', rotulo: 'Pagar a passagem, sem ir junto', sobre: `${p.nome} vai com uma vizinha. Volta cheio de histórias que você não ouviu.`, sim: true, custo: sm44(v, 1), ef: { prox: 4 } },
      { id: 'nao', rotulo: '"Outro ano"', sobre: 'Nem sempre tem outro ano.', sim: false, ferida: true, ef: { prox: -4, tensao: 4 } }
    ] },
  { tipo: 'mais_perto', para: ['mae', 'pai'], volta: 8,
    quando: (v, p) => longe(v, p) && ip(v, p) >= 65,
    titulo: () => 'Morar mais perto', intro: (_v, p) => `${p.nome} pergunta, sem pressão nenhuma (com muita pressão), se você não pensa em voltar para perto.`,
    respostas: (_v, p) => [
      { id: 'prometer', rotulo: 'Prometer visitas a cada dois meses', sobre: 'Não é voltar. É aparecer.', sim: true, ef: { prox: 6 } },
      { id: 'trazer', rotulo: `Convidar ${ele(p)} para vir para perto de você`, sobre: 'Uma mudança grande — na vida dos dois.', sim: true, ef: { prox: 8, conf: 4, tensao: 2 } },
      { id: 'nao', rotulo: 'Dizer que sua vida é aqui', sobre: `${p.nome} já sabia. Queria ouvir outra coisa.`, sim: false, ef: { prox: -3, tensao: 4 } }
    ] },
  { tipo: 'festa_70', para: ['mae', 'pai'], unica: true,
    quando: (v, p) => ip(v, p) === 69 || ip(v, p) === 79,
    titulo: () => 'Os anos redondos', intro: (v, p) => `${p.nome} vai fazer ${ip(v, p) + 1} anos e diz que não quer festa. Todo mundo sabe que quer.`,
    respostas: (v, p) => [
      { id: 'festa', rotulo: 'Organizar a festa surpresa', sobre: 'Os primos de longe, o bolo da padaria antiga, o discurso que você vai errar.', sim: true, custo: sm44(v, 2), ef: { prox: 12, conf: 6 } },
      { id: 'jantar', rotulo: 'Um jantar só da família', sobre: 'Pequeno e bonito.', sim: true, custo: sm44(v, 0.5), ef: { prox: 6 } },
      { id: 'nada', rotulo: 'Respeitar o "não quero festa"', sobre: `${p.nome} passa o aniversário vendo televisão.`, sim: false, ef: { prox: -4 } }
    ] },
  { tipo: 'pazes_irmao', para: ['mae', 'pai'], volta: 6,
    quando: (v) => irmaos(v).some(i => i.vivo && (v.vinculos[i.id]?.tensao ?? 0) >= 40),
    titulo: () => 'Que vocês façam as pazes', intro: (v, p) => { const i = irmaos(v).find(x => x.vivo && (v.vinculos[x.id]?.tensao ?? 0) >= 40); return `"Eu não vou morrer vendo meus filhos brigados." ${p.nome} quer você e ${i?.nome ?? 'seu irmão'} na mesma mesa.`; },
    respostas: (_v, p) => [
      { id: 'ir', rotulo: 'Ir ao almoço e tentar', sobre: 'Pela mãe, pelo pai — e talvez por vocês.', sim: true, ef: { prox: 6, conf: 4 }, efeito: (v2) => { const i = irmaos(v2).find(x => x.vivo && (v2.vinculos[x.id]?.tensao ?? 0) >= 40); if (i) v2.vinculos[i.id].tensao = Math.max(0, v2.vinculos[i.id].tensao - 15); } },
      { id: 'nao', rotulo: '"Não é você quem tem que resolver isso"', sobre: `É verdade. ${p.nome} sofre do mesmo jeito.`, sim: false, ef: { tensao: 5, prox: -2 } }
    ] },
  { tipo: 'namorado_novo', para: ['mae', 'pai'], unica: true,
    quando: (v, p) => ip(v, p) >= 55 && !pais(v).some(x => x.id !== p.id && x.vivo),
    titulo: p => `${o(p, 'O pai', 'A mãe')} está namorando`, intro: (_v, p) => `${p.nome} está saindo com alguém. Quer apresentar — e quer a sua bênção, mesmo dizendo que não precisa.`,
    respostas: (_v, p) => [
      { id: 'abencoar', rotulo: 'Conhecer de coração aberto', sobre: `${p.nome} fica com os olhos brilhando a noite inteira.`, sim: true, ef: { prox: 9, conf: 8 } },
      { id: 'frio', rotulo: 'Ir, mas frio', sobre: 'Todo mundo percebe.', sim: false, ef: { tensao: 6, conf: -4 } },
      { id: 'contra', rotulo: 'Dizer que é cedo, que é estranho', sobre: `${p.nome} vai namorar do mesmo jeito. Sem contar para você.`, sim: false, ferida: true, ef: { tensao: 12, conf: -8 } }
    ] },
  { tipo: 'missa', para: ['mae', 'pai'], volta: 7,
    quando: (v, p) => ip(v, p) >= 60 && !longe(v, p),
    titulo: () => 'Ir junto à igreja', intro: (_v, p) => `É o aniversário de casamento ${o(p, 'dele', 'dela')}, e ${p.nome} quer a família na missa — mesmo quem não vai mais.`,
    respostas: (_v, p) => [
      { id: 'ir', rotulo: 'Ir, pela família', sobre: 'Uma hora sentado. O abraço depois vale.', sim: true, ef: { prox: 6, conf: 3 } },
      { id: 'nao', rotulo: 'Dizer que não acredita mais', sobre: `${p.nome} sabia. Ouvir é diferente.`, sim: false, ef: { tensao: 4, prox: -2 } }
    ] },
  { tipo: 'segredo_dinheiro', para: ['mae', 'pai'], volta: 8,
    quando: (v, p) => ip(v, p) >= 55 && v.financas.conta >= sm44(v, 6),
    titulo: () => 'Uma dívida que ninguém sabia', intro: (_v, p) => `${p.nome} confessou, envergonhad${o(p, 'o', 'a')}: tem um empréstimo consignado comendo metade da aposentadoria.`,
    respostas: (v, p) => [
      { id: 'quitar', rotulo: 'Quitar o empréstimo', sobre: 'A aposentadoria volta inteira. A vergonha demora mais.', sim: true, custo: sm44(v, 5), ef: { prox: 6, conf: 8 } },
      { id: 'negociar', rotulo: 'Ir ao banco e renegociar junto', sobre: 'Parcela menor, prazo maior.', sim: true, ef: { conf: 8, prox: 4 } },
      { id: 'bronca', rotulo: 'Dar uma bronca', sobre: `${p.nome} ouve calad${o(p, 'o', 'a')}. Não conta mais nada.`, sim: false, ef: { conf: -10, tensao: 6 } }
    ] },
  { tipo: 'morar_com_voce', para: ['mae', 'pai'], volta: 8,
    quando: (v, p, vin) => ip(v, p) >= 76 && !moraJunto(vin) && !pais(v).some(x => x.id !== p.id && x.vivo),
    titulo: () => 'Não quero mais morar sozinho', intro: (_v, p) => `Desde que ficou sozinh${o(p, 'o', 'a')}, ${p.nome} tem medo da noite. Pergunta se pode morar com você.`,
    respostas: () => [
      { id: 'sim', rotulo: 'Arrumar o quarto', sobre: 'A casa muda, a rotina também.', sim: true, ef: { prox: 10, conf: 8, tensao: 4 }, efeito: (_v2, _p, vin) => { if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); } },
      { id: 'perto', rotulo: 'Procurar um apartamento perto', sobre: 'Perto, cada um no seu canto.', sim: true, ef: { prox: 5, conf: 4 } },
      { id: 'nao', rotulo: 'Dizer que não cabe', sobre: 'Não cabe na casa ou na vida?', sim: false, ferida: true, ef: { prox: -6, conf: -6 } }
    ] },

  /* ================================================================ os irmãos */
  { tipo: 'socio', para: ['irmao'], volta: 8,
    quando: (v, p) => ip(v, p) >= 24 && ip(v, p) <= 55 && v.financas.conta >= sm44(v, 10),
    titulo: () => 'Um negócio entre irmãos', intro: (_v, p) => `${p.nome} tem uma ideia de negócio — "melhor sócio que irmão não tem" — e quer você junto, com dinheiro.`,
    respostas: (v, p) => [
      { id: 'entrar', rotulo: 'Entrar com o dinheiro', sobre: 'Pode dar certo. Se der errado, o almoço de domingo fica pesado.', sim: true, custo: sm44(v, 8), ef: { prox: 6, conf: 6 }, efeito: (v2, p2) => { const deu = rngDe(v2.id, 'laco53_socio', p2.id, v2.t).chance(0.45); const pos = sm44(v2, 8), veio = deu ? sm44(v2, 14) : 0; /* VIDA 55: o resultado do negócio aparece, com os números */ escrever(v2, { texto: deu ? `O negócio com ${p2.nome} deu certo: você pôs ${fmt(pos)} e recebeu ${fmt(veio)}.` : `O negócio com ${p2.nome} não vingou: os ${fmt(pos)} que você pôs não voltaram.`, relevancia: 'biografia', tema: 'dinheiro', tom: deu ? 'bom' : 'ruim', pessoas: [p2.id] }); if (deu) { v2.financas.conta += veio; lancar(v2, `O negócio com ${p2.nome}`, 'acontecimento', veio); } else { const vin = v2.vinculos[p2.id]; if (vin) vin.tensao = Math.min(100, vin.tensao + 10); } } },
      { id: 'conselho', rotulo: 'Ajudar com conselho, sem dinheiro', sobre: 'Negócio é negócio.', sim: true, ef: { conf: 2 } },
      { id: 'nao', rotulo: 'Dizer que a ideia é ruim', sobre: `${p.nome} vai provar que você estava errado.`, sim: false, ef: { tensao: 7, prox: -3 } }
    ] },
  { tipo: 'dividir_pais', para: ['irmao'], volta: 5,
    quando: (v) => paisVelhos(v),
    titulo: () => 'Quem cuida dos pais', intro: (_v, p) => `${p.nome} chamou para conversar: "eu estou fazendo tudo sozinh${o(p, 'o', 'a')} com o pai e a mãe".`,
    respostas: (v, p) => [
      { id: 'escala', rotulo: 'Montar uma escala', sobre: 'Cada um com os seus dias. No papel, funciona.', sim: true, ef: { prox: 6, conf: 6, tensao: -5 } },
      { id: 'pagar', rotulo: 'Entrar com dinheiro em vez de tempo', sobre: 'Ajuda. Não é a mesma coisa.', sim: true, custo: sm44(v, 3), ef: { conf: 3, tensao: -2 } },
      { id: 'negar', rotulo: '"Você mora mais perto"', sobre: `${p.nome} vai repetir essa frase no velório.`, sim: false, ferida: true, ef: { tensao: 12, conf: -6 } }
    ] },
  { tipo: 'madrinha_casamento', para: ['irmao', 'amigo'], unica: true,
    quando: (v, p) => ip(v, p) >= 22 && ip(v, p) <= 50,
    titulo: () => 'O convite do casamento', intro: (v, p) => `${p.nome} vai casar e quer você no altar, de ${flex(v.eu.genero, 'padrinho', 'madrinha', 'padrinho')}.`,
    respostas: (v, p) => [
      { id: 'aceitar', rotulo: 'Aceitar (e pagar o terno ou o vestido)', sobre: 'Um discurso para escrever.', sim: true, custo: sm44(v, 1), ef: { prox: 9, conf: 6 } },
      { id: 'nao', rotulo: 'Recusar', sobre: `${p.nome} escolhe outra pessoa. A foto fica sem você.`, sim: false, ferida: true, ef: { prox: -6, tensao: 6 } }
    ] },
  { tipo: 'segredo', para: ['irmao'], volta: 8,
    quando: (v, p) => ip(v, p) >= 16 && pais(v).some(vivo),
    titulo: () => 'Um segredo dos pais', intro: (_v, p) => `${p.nome} contou uma coisa que não teve coragem de contar para os pais — e pediu que você guardasse.`,
    respostas: (_v, p) => [
      { id: 'guardar', rotulo: 'Guardar o segredo', sobre: `${p.nome} sabe que pode contar com você.`, sim: true, ef: { conf: 12, prox: 5 } },
      { id: 'contar', rotulo: 'Convencer a contar para eles', sobre: 'Pode aliviar. Pode explodir.', sim: true, ef: { conf: 4 } },
      { id: 'pais', rotulo: 'Contar você mesmo', sobre: 'Achando que é para o bem.', sim: false, ferida: true, ef: { conf: -18, tensao: 12 } }
    ] },
  { tipo: 'viagem_irmaos', para: ['irmao'], volta: 8,
    quando: (v, p) => ip(v, p) >= 25 && v.financas.conta >= sm44(v, 3),
    titulo: () => 'Uma viagem dos irmãos', intro: (_v, p) => `"Desde a infância a gente não viaja junto." ${p.nome} quer refazer a viagem da praia daquele ano.`,
    respostas: (v, p) => [
      { id: 'ir', rotulo: 'Ir', sobre: 'As mesmas piadas de trinta anos atrás.', sim: true, custo: sm44(v, 1.5), ef: { prox: 10, conf: 4 } },
      { id: 'nao', rotulo: 'Não dar para ir', sobre: `${p.nome} vai com os amigos.`, sim: false, ef: { prox: -3 } }
    ] },
  { tipo: 'indicacao', para: ['irmao', 'amigo'], volta: 7,
    quando: (v, p) => trabalha(v) && ip(v, p) >= 20 && ip(v, p) <= 60,
    titulo: () => 'Uma indicação no seu trabalho', intro: (_v, p) => `${p.nome} está desempregad${o(p, 'o', 'a')} e soube de uma vaga onde você trabalha.`,
    respostas: (_v, p) => [
      { id: 'indicar', rotulo: 'Indicar com o seu nome', sobre: 'Se der certo, é mérito; se der errado, é seu também.', sim: true, ef: { prox: 6, conf: 8 }, efeito: (v2, p2) => { if (rngDe(v2.id, 'laco53_ind', p2.id, v2.t).chance(0.15)) v2.fatos['laco53_indicacao_deu_ruim'] = v2.t; } },
      { id: 'curriculo', rotulo: 'Passar o currículo sem se comprometer', sobre: 'Ajuda pela metade.', sim: true, ef: { prox: 2 } },
      { id: 'nao', rotulo: 'Dizer que não mistura', sobre: `${p.nome} entende — e não esquece.`, sim: false, ef: { tensao: 6, prox: -3 } }
    ] },
  { tipo: 'fiador', para: ['irmao', 'amigo'], volta: 8,
    quando: (v, p) => ip(v, p) >= 20 && v.moradia.tipo === 'propria',
    titulo: () => 'Ser fiador', intro: (_v, p) => `${p.nome} achou um apartamento para alugar. O dono pede um fiador com imóvel. Só você tem.`,
    respostas: () => [
      { id: 'assinar', rotulo: 'Assinar', sobre: 'Se atrasar o aluguel, a conta vem para você.', sim: true, ef: { prox: 6, conf: 10 }, efeito: (v2, p2) => { if (rngDe(v2.id, 'laco53_fiador', p2.id, v2.t).chance(0.2)) { v2.financas.conta -= sm44(v2, 4); const vin = v2.vinculos[p2.id]; if (vin) vin.tensao = Math.min(100, vin.tensao + 12); } } },
      { id: 'nao', rotulo: 'Explicar que fiança você não dá', sobre: 'Regra é regra — até para irmão.', sim: false, ef: { tensao: 5, prox: -3 } }
    ] },
  { tipo: 'coisas_pais', para: ['irmao'], unica: true,
    quando: (v) => paiOuMaeMorto(v),
    titulo: () => 'As coisas da casa dos pais', intro: (_v, p) => `É preciso esvaziar a casa. ${p.nome} quer o relógio, as fotos e a mesa da cozinha.`,
    respostas: () => [
      { id: 'deixar', rotulo: 'Deixar que fique com o que quiser', sobre: 'Coisa é coisa.', sim: true, ef: { prox: 8, conf: 5 } },
      { id: 'dividir', rotulo: 'Dividir uma por uma, com calma', sobre: 'Um domingo inteiro de lembranças e algumas lágrimas.', sim: true, ef: { prox: 6, conf: 6 } },
      { id: 'brigar', rotulo: 'Brigar pelo relógio', sobre: 'Não é pelo relógio.', sim: false, ferida: true, ef: { tensao: 15, prox: -6 } }
    ] },
  { tipo: 'separacao_irmao', para: ['irmao', 'amigo'], volta: 8,
    quando: (v, p) => ip(v, p) >= 25,
    titulo: () => 'A separação', intro: (_v, p) => `${p.nome} está se separando. Precisa de um lugar para ficar por umas semanas — e de alguém que não pergunte nada.`,
    respostas: (_v, p) => [
      { id: 'sofa', rotulo: 'Oferecer o sofá', sobre: 'Três semanas que viram três meses.', sim: true, ef: { prox: 10, conf: 8, tensao: 2 } },
      { id: 'hotel', rotulo: 'Ajudar a achar um lugar', sobre: 'Perto, mas não em casa.', sim: true, ef: { prox: 4, conf: 3 } },
      { id: 'nao', rotulo: '"Lá em casa não dá"', sobre: `${p.nome} fica num hotel barato.`, sim: false, ef: { prox: -5, tensao: 4 } }
    ] },
  { tipo: 'aniversario_infancia', para: ['irmao'], volta: 8,
    quando: (v, p) => ip(v, p) >= 30,
    titulo: () => 'As fotos de infância', intro: (_v, p) => `${p.nome} digitalizou as fotos antigas da família e quer montar um álbum para os pais. Falta a sua parte.`,
    respostas: () => [
      { id: 'juntar', rotulo: 'Passar uma tarde escolhendo fotos', sobre: 'Vocês riem de cortes de cabelo que ninguém deveria ter tido.', sim: true, ef: { prox: 8 } },
      { id: 'mandar', rotulo: 'Mandar as suas por mensagem', sobre: 'Ajuda. Mas ficou faltando a tarde.', sim: true, ef: { prox: 2 } }
    ] },

  /* ================================================================ o melhor amigo */
  { tipo: 'turma', para: ['amigo'], volta: 6,
    quando: (v) => idade(v) >= 25,
    titulo: () => 'Juntar a turma', intro: (_v, p) => `${p.nome} quer reunir a turma antiga. "Vinte anos de formatura. Ou quase."`,
    respostas: (v, p) => [
      { id: 'organizar', rotulo: 'Organizar junto', sobre: 'Achar telefone de gente sumida dá trabalho. A noite vale.', sim: true, custo: sm44(v, 0.5), ef: { prox: 9, conf: 4 } },
      { id: 'ir', rotulo: 'Só aparecer', sobre: 'Melhor que nada.', sim: true, ef: { prox: 3 } },
      { id: 'nao', rotulo: 'Dizer que não tem paciência para isso', sobre: `${p.nome} posta as fotos depois. Você não está nelas.`, sim: false, ef: { prox: -4 } }
    ] },
  { tipo: 'emprestimo_amigo', para: ['amigo'], volta: 7,
    quando: (v, p) => ip(v, p) >= 20 && v.financas.conta >= sm44(v, 4),
    titulo: () => 'O dinheiro emprestado', intro: (_v, p) => `${p.nome} nunca pediu nada. Agora pede: precisa de dinheiro para pagar o hospital do pai.`,
    respostas: (v, p) => [
      { id: 'emprestar', rotulo: 'Emprestar sem prazo', sobre: 'Amizade de verdade se prova nessas horas — e às vezes se perde nelas.', sim: true, custo: sm44(v, 3), ef: { prox: 8, conf: 10 }, efeito: (v2, p2) => { if (rngDe(v2.id, 'laco53_empamigo', p2.id, v2.t).chance(0.6)) v2.financas.conta += sm44(v2, 3); } },
      { id: 'parte', rotulo: 'Emprestar uma parte', sobre: 'O que você pode, não o que precisa.', sim: true, custo: sm44(v, 1), ef: { prox: 4, conf: 4 } },
      { id: 'nao', rotulo: 'Dizer que está apertado também', sobre: `${p.nome} agradece a sinceridade. Ou finge.`, sim: false, ef: { conf: -6, tensao: 4 } }
    ] },
  { tipo: 'segredo_par_amigo', para: ['amigo'], unica: true,
    quando: (v, p) => ip(v, p) >= 22,
    titulo: () => 'O que você viu', intro: (_v, p) => `Você viu o par de ${p.nome} num bar, de mãos dadas com outra pessoa. ${p.nome} não sabe. Ou sabe e não quer saber.`,
    respostas: (_v, p) => [
      { id: 'contar', rotulo: 'Contar', sobre: 'Amigo conta. Às vezes o amigo culpa o mensageiro.', sim: true, ef: { conf: 10, tensao: 6 } },
      { id: 'calar', rotulo: 'Ficar quieto', sobre: `Se ${p.nome} descobrir que você sabia…`, sim: false, ef: { }, efeito: (v2, p2) => { if (rngDe(v2.id, 'laco53_segpar', p2.id, v2.t).chance(0.3)) { const vin = v2.vinculos[p2.id]; if (vin) { vin.confianca = Math.max(0, vin.confianca - 15); vin.tensao = Math.min(100, vin.tensao + 10); } } } }
    ] },
  { tipo: 'projeto', para: ['amigo'], volta: 7,
    quando: (v, p) => ip(v, p) >= 18 && ip(v, p) <= 60,
    titulo: () => 'Um projeto juntos', intro: (_v, p) => `${p.nome} quer começar alguma coisa com você: uma horta, um podcast, uma banda de garagem. "Só pra ter desculpa para se ver."`,
    respostas: (_v, p) => [
      { id: 'topar', rotulo: 'Topar', sobre: 'Uma noite por semana, sem falta.', sim: true, ef: { prox: 9, conf: 4 } },
      { id: 'nao', rotulo: 'Dizer que não tem tempo', sobre: `${p.nome} entende. A ideia fica no grupo de mensagens.`, sim: false, ef: { prox: -3 } }
    ] },
  { tipo: 'conselho_amigo', para: ['amigo'], volta: 6,
    quando: (v, p) => ip(v, p) >= 18,
    titulo: () => 'Um conselho sincero', intro: (_v, p) => `${p.nome} vai largar um emprego bom para arriscar uma coisa incerta. Pergunta o que você acha — e quer a verdade.`,
    respostas: (_v, p) => [
      { id: 'verdade', rotulo: 'Dizer o que acha de verdade', sobre: 'Pode doer. Amigo é quem diz.', sim: true, ef: { conf: 8 } },
      { id: 'apoiar', rotulo: 'Apoiar, sem ressalvas', sobre: `${p.nome} vai com a sua força — dê no que der.`, sim: true, ef: { prox: 6 } },
      { id: 'desviar', rotulo: '"Você sabe o que faz"', sobre: 'Não é conselho. É fuga.', sim: false, ef: { conf: -4 } }
    ] },
  { tipo: 'cidade_amigo', para: ['amigo'], volta: 8,
    quando: (v, p) => longe(v, p) && v.financas.conta >= sm44(v, 1.5),
    titulo: () => 'Venha me ver', intro: (_v, p) => `"Você nunca veio aqui." ${p.nome} mora em outra cidade há anos. A cama de visita continua arrumada.`,
    respostas: (v, p) => [
      { id: 'ir', rotulo: 'Ir num feriado', sobre: 'Conhecer a vida que ' + ele(p) + ' montou.', sim: true, custo: sm44(v, 1), ef: { prox: 10, conf: 4 } },
      { id: 'convidar', rotulo: 'Convidar para vir', sobre: 'Inverte a viagem. Vale menos.', sim: true, ef: { prox: 3 } },
      { id: 'nao', rotulo: '"Ano que vem"', sobre: 'É o quinto "ano que vem".', sim: false, ef: { prox: -5 } }
    ] },
  { tipo: 'doenca_amigo', para: ['amigo'], volta: 10,
    quando: (v, p) => ip(v, p) >= 35,
    titulo: () => 'O exame', intro: (_v, p) => `${p.nome} tem uma biópsia marcada e não contou para a família. Contou para você.`,
    respostas: (_v, p) => [
      { id: 'junto', rotulo: 'Ir junto buscar o resultado', sobre: 'Sentar na sala de espera e segurar a mão.', sim: true, ef: { prox: 12, conf: 10 } },
      { id: 'ligar', rotulo: 'Ligar no dia', sobre: 'Presente, de longe.', sim: true, ef: { prox: 4, conf: 4 } },
      { id: 'nao', rotulo: 'Não saber o que dizer — e não dizer nada', sobre: `${p.nome} vai sozinh${o(p, 'o', 'a')}.`, sim: false, ferida: true, ef: { prox: -8, conf: -8 } }
    ] },
  { tipo: 'ferias_familias', para: ['amigo'], volta: 8,
    quando: (v) => comFilhos(v) && !!parceiro(v),
    titulo: () => 'As famílias juntas', intro: (_v, p) => `${p.nome} quer alugar uma casa de praia para as duas famílias. "As crianças se dão bem. A gente também."`,
    respostas: (v, p) => [
      { id: 'ir', rotulo: 'Fechar a casa', sobre: 'Dez dias de criança na areia e churrasco.', sim: true, custo: sm44(v, 2), ef: { prox: 9 } },
      { id: 'nao', rotulo: 'Preferir férias só da sua família', sobre: `${p.nome} vai com outra família.`, sim: false, ef: { prox: -4 } }
    ] },
  { tipo: 'briga_turma', para: ['amigo'], volta: 8,
    quando: (v, p) => ip(v, p) >= 18,
    titulo: () => 'De que lado você está', intro: (_v, p) => `${p.nome} brigou com outro amigo da turma e quer saber: você está do lado de quem?`,
    respostas: (_v, p) => [
      { id: 'lado', rotulo: `Ficar do lado de ${p.nome}`, sobre: 'A turma racha. A amizade de vocês fica mais forte.', sim: true, ef: { prox: 6, conf: 6 } },
      { id: 'neutro', rotulo: 'Não tomar lado', sobre: `${p.nome} esperava mais.`, sim: false, ef: { conf: -4 } },
      { id: 'juntar', rotulo: 'Juntar os dois numa mesa de bar', sobre: 'Ou resolve, ou piora.', sim: true, ef: { conf: 4, tensao: 2 } }
    ] },

  /* ================================================================ o filho adulto */
  { tipo: 'faculdade_filho', para: ['filho'], unica: true,
    quando: (v, p) => ip(v, p) >= 18 && ip(v, p) <= 24,
    titulo: () => 'Largar a faculdade', intro: (_v, p) => `${p.nome} quer largar a faculdade no terceiro ano para fazer outra coisa. Veio contar antes de fazer — já é alguma coisa.`,
    respostas: (_v, p) => [
      { id: 'apoiar', rotulo: 'Apoiar a decisão', sobre: 'A vida é ' + dele(p) + '.', sim: true, ef: { prox: 8, conf: 8 } },
      { id: 'terminar', rotulo: 'Pedir para terminar primeiro', sobre: 'Um ano e meio. Faz sentido — para você.', sim: false, ef: { tensao: 6, conf: 2 } },
      { id: 'cortar', rotulo: 'Ameaçar cortar a ajuda', sobre: `${p.nome} larga do mesmo jeito.`, sim: false, ferida: true, ef: { tensao: 14, conf: -10 } }
    ] },
  { tipo: 'apresentar_par_filho', para: ['filho'], unica: true,
    quando: (v, p) => ip(v, p) >= 20,
    titulo: p => `Quem ${p.nome} ama`, intro: (_v, p) => `${p.nome} vai trazer alguém para o jantar. Pediu, por favor, para você não fazer perguntas demais.`,
    respostas: (_v, p) => [
      { id: 'acolher', rotulo: 'Receber de braços abertos', sobre: `${p.nome} manda uma mensagem depois: "obrigad${o(p, 'o', 'a')}".`, sim: true, ef: { prox: 8, conf: 8 } },
      { id: 'interrogar', rotulo: 'Fazer as perguntas mesmo assim', sobre: 'Onde trabalha, quanto ganha, o que os pais fazem.', sim: false, ef: { tensao: 6, conf: -3 } }
    ] },
  { tipo: 'casamento_filho', para: ['filho'], unica: true,
    quando: (v, p) => ip(v, p) >= 24 && ip(v, p) <= 40 && v.financas.conta >= sm44(v, 6),
    titulo: () => 'O casamento', intro: (_v, p) => `${p.nome} vai casar. Pergunta, meio sem jeito, se você ajuda com a festa.`,
    respostas: (v, p) => [
      { id: 'festa', rotulo: 'Pagar a festa', sobre: 'Do jeito que vocês sonharam — você e ' + ele(p) + '.', sim: true, custo: sm44(v, 6), ef: { prox: 10, conf: 6 } },
      { id: 'parte', rotulo: 'Ajudar com uma parte', sobre: 'O bufê é seu; o resto, dos noivos.', sim: true, custo: sm44(v, 2.5), ef: { prox: 6 } },
      { id: 'nao', rotulo: 'Dizer que casamento se paga sozinho', sobre: `${p.nome} casa no cartório.`, sim: false, ef: { tensao: 6, prox: -3 } }
    ] },
  { tipo: 'emprestimo_filho', para: ['filho'], volta: 6,
    quando: (v, p) => ip(v, p) >= 22 && v.financas.conta >= sm44(v, 5),
    titulo: () => 'A dívida do cartão', intro: (_v, p) => `${p.nome} se enrolou no cartão de crédito. Os juros dobram a cada mês. Veio pedir — com vergonha.`,
    respostas: (v) => [
      { id: 'quitar', rotulo: 'Quitar e não falar mais nisso', sobre: 'Alívio. Aprendizado? Talvez.', sim: true, custo: sm44(v, 4), ef: { prox: 6, conf: 4 } },
      { id: 'planilha', rotulo: 'Quitar e sentar junto para fazer as contas', sobre: 'Um sermão útil.', sim: true, custo: sm44(v, 4), ef: { prox: 4, conf: 8 } },
      { id: 'nao', rotulo: '"Você se meteu, você sai"', sobre: 'Pode ensinar. Pode afastar.', sim: false, ef: { tensao: 8, prox: -4 } }
    ] },
  { tipo: 'netos_fds', para: ['filho'], volta: 4,
    quando: (v) => Object.values(v.vinculos).some(x => x.parentesco === 'neto'),
    titulo: () => 'Um fim de semana com os netos', intro: (_v, p) => `${p.nome} e o par precisam de um fim de semana sozinhos. "Fica com as crianças?"`,
    respostas: (_v, p) => [
      { id: 'sim', rotulo: 'Ficar com os netos', sobre: 'Pipoca, desenho e regras que você nunca aplicou com seus filhos.', sim: true, ef: { prox: 8, conf: 4 } },
      { id: 'nao', rotulo: 'Dizer que já tem compromisso', sobre: `${p.nome} adia a viagem.`, sim: false, ef: { prox: -3 } }
    ] },
  { tipo: 'mudanca_pais', para: ['filho'], volta: 10,
    quando: (v, p) => ip(v, p) >= 22 && !longe(v, p),
    titulo: () => 'Morar fora', intro: (v, p) => `${p.nome} recebeu uma proposta em ${br(v) ? 'outro país' : 'outra cidade, longe'}. Ainda não aceitou. Quer saber o que você pensa.`,
    respostas: (_v, p) => [
      { id: 'vai', rotulo: '"Vai. Eu me viro."', sobre: 'Você se vira. Dói do mesmo jeito.', sim: true, ef: { prox: 6, conf: 10 } },
      { id: 'fica', rotulo: 'Pedir que fique', sobre: `${p.nome} pode ficar — e se perguntar para sempre.`, sim: false, ferida: true, ef: { tensao: 10, conf: -6 } }
    ] },
  { tipo: 'cuidar_de_voce', para: ['filho'], volta: 6,
    quando: (v) => idade(v) >= 70 || v.corpo.saude < 45,
    titulo: () => 'Que você se cuide', intro: (_v, p) => `${p.nome} marcou uma consulta para você. Sem perguntar. "Você não vai ao médico há anos."`,
    respostas: (_v, p) => [
      { id: 'ir', rotulo: 'Ir, para ' + ele(p) + ' ficar em paz', sobre: 'Os papéis se invertem.', sim: true, ef: { prox: 6, conf: 6 }, efeito: (v2) => { v2.corpo.saude = Math.min(100, v2.corpo.saude + 2); } },
      { id: 'nao', rotulo: '"Eu estou ótimo"', sobre: `${p.nome} vai ligar todo dia perguntando.`, sim: false, ef: { tensao: 5 } }
    ] },
  { tipo: 'negocio_filho', para: ['filho'], volta: 8,
    quando: (v, p) => ip(v, p) >= 24 && v.financas.conta >= sm44(v, 10),
    titulo: () => 'O negócio próprio', intro: (_v, p) => `${p.nome} quer abrir um negócio e mostrou o plano. Está bom — e precisa de capital.`,
    respostas: (v, p) => [
      { id: 'investir', rotulo: 'Investir como sócio', sobre: 'Seu dinheiro, o trabalho ' + dele(p) + '.', sim: true, custo: sm44(v, 8), ef: { prox: 6, conf: 8 }, efeito: (v2, p2) => { if (rngDe(v2.id, 'laco53_negfilho', p2.id, v2.t).chance(0.5)) v2.financas.conta += sm44(v2, 12); } },
      { id: 'banco', rotulo: 'Ajudar a conseguir no banco', sobre: 'Você assina junto.', sim: true, ef: { conf: 6 } },
      { id: 'nao', rotulo: 'Dizer que é arriscado demais', sobre: `${p.nome} vai fazer do mesmo jeito. Sem você.`, sim: false, ef: { tensao: 6, prox: -3 } }
    ] },
  { tipo: 'fe_filho', para: ['filho'], unica: true,
    quando: (v, p) => ip(v, p) >= 18,
    titulo: () => 'Um caminho diferente', intro: (_v, p) => `${p.nome} mudou de religião — ou deixou de ter uma. Contou num almoço, e o silêncio durou o resto da sobremesa.`,
    respostas: (_v, p) => [
      { id: 'respeitar', rotulo: 'Dizer que respeita', sobre: 'E respeitar de verdade, nos próximos almoços também.', sim: true, ef: { prox: 6, conf: 8 } },
      { id: 'discutir', rotulo: 'Discutir', sobre: `${p.nome} já esperava. Não muda nada — só a distância.`, sim: false, ferida: true, ef: { tensao: 12, prox: -6 } }
    ] },
  { tipo: 'heranca_filho', para: ['filho'], volta: 10,
    quando: (v) => idade(v) >= 65,
    titulo: () => 'Os papéis', intro: (_v, p) => `${p.nome} tocou no assunto com cuidado: testamento, procuração, o que fazer "se um dia". Ninguém gosta dessa conversa.`,
    respostas: (_v, p) => [
      { id: 'organizar', rotulo: 'Sentar e organizar tudo', sobre: 'Um peso a menos para quem fica.', sim: true, ef: { conf: 8, prox: 4 } },
      { id: 'nao', rotulo: '"Ainda não morri"', sobre: `${p.nome} ri sem graça.`, sim: false, ef: { tensao: 4 } }
    ] }
];

/** Os pedidos novos entram na mesma lista (o laço sorteia de uma só). */
for (const m of VONTADES53) if (!VONTADES44.some(x => x.tipo === m.tipo)) VONTADES44.push(m);

export const contarVontades53 = (tipo: string) => VONTADES44.filter(m => m.para.includes(tipo as never)).length;
