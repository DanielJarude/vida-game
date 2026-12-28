/**
 * VIDA 43 · A MESA (modelo Mesa) do técnico, da campanha e do dono: os assuntos que chegam no começo de cada ano, num
 * canal próprio. O técnico: a diretoria, a imprensa, o presidente com o ultimato, o craque vaidoso, o garoto assediado,
 * a organizada, a proposta do rival. A campanha: o marqueteiro ousado, o doador, a pesquisa ruim, a cadeira vazia no
 * debate, o vice que falou demais, a notícia falsa, o partido que cobra. O dono: o banco, a ação trabalhista (uma
 * história de dois anos), o cliente famoso, a crise, o filho que quer entrar, a franquia — e, para o dono de clube, a
 * torcida que pede a cabeça do técnico que você contratou.
 *
 * O que não se respondeu até o fim do ano se resolve pela última resposta (a de deixar para lá).
 */
import { TIPOS_ECO74 } from '../dados/eco74';
import type { Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, filhos, idade } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { desgastar } from '../sistemas/desgastePolitico';
import { naPolitica } from '../sistemas/politica';
import { dinheiro } from '../texto';
import { paisDaVida } from '../mundo/vida';
import { oClube } from '../dados/clubes';
import type { PassagemDeTecnico } from '../tipos';
import { anoQueFecha42, anoTemporada42, mudar, nome42 } from '../v42/comum42';
import type { Opcao42 } from '../v42/tipos42';
import type { Area43, Assunto43, Pol43, Tec43 } from './tipos43';
import { c43De, marca43 } from './comum43';
import { tec43De, tecnicoAtivo43 } from './tecnico/tecnico43';
import { campanhaAtiva43, majoritario43, pol43De } from './politica/campanha43';
import { alvo43, baseDoDinheiro43, degrauAtual43, empresasAtivas43, emp43De, type Alvo43 } from './empresa/empresa43';
import { podeVoltar53, sortearVarios53 } from '../v53/vistos53';

/* ------------------------------------------------------------------ o contexto */

export interface Ctx { v: Vida; tec?: Tec43; p?: PassagemDeTecnico; pol?: Pol43; emps: Alvo43[]; ano: number; br: boolean }
export type Dados = Record<string, string | number>;
export interface Resposta43 { id: string; rotulo: string; efeito: string; fazer: (c: Ctx, d: Dados, r: Rng) => string }
export interface Montado43 { titulo: string; texto: string; opcoes: Resposta43[] }
export interface Modelo43 { id: string; area: Area43; quando: (c: Ctx) => boolean; dados?: (c: Ctx, r: Rng) => Dados; montar: (c: Ctx, d: Dados, fase: number) => Montado43; peso?: number; /** VIDA 53 */ unica?: boolean; espera?: number }

const op = (id: string, rotulo: string, efeito: string, fazer: Resposta43['fazer']): Resposta43 => ({ id, rotulo, efeito, fazer });
const arco = (c: Ctx, id: string, fase: number, daqui: number, dados?: Dados) => { c43De(c.v).arcos[id] = { fase, volta: c.ano + daqui, ...(dados ? { dados } : {}) }; };

/* ------------------------------------------------------------------ efeitos */

const tor = (c: Ctx, d: number) => { if (c.tec) c.tec.torcida = mudar(c.tec.torcida, d); };
const pressao = (c: Ctx, d: number) => { if (c.p) c.p.pressao = Math.round(clamp(c.p.pressao + d)); };
const vest = (c: Ctx, d: number) => { if (c.p) c.p.vestiario = Math.round(clamp(c.p.vestiario + d)); };
const ajuste = (c: Ctx, d: number) => { if (c.p) c.p.ajuste = Math.round(((c.p.ajuste ?? 0) + d) * 100) / 100; };
const rep = (c: Ctx, d: number) => { const t = c.v.caminhos.tecnico; if (t) t.reputacao = clamp(t.reputacao + d); };
const pessoaTec = (c: Ctx, papel: RegExp) => c.tec?.elenco.find(a => a.saiu === undefined && papel.test(a.papel)) ?? c.tec?.staff.find(a => papel.test(a.papel));
const nomeDe = (c: Ctx, papel: RegExp, fb: string) => pessoaTec(c, papel)?.nome ?? fb;

/** A nota da campanha (o mesmo teto das datas). */
const camp = (c: Ctx, d: number) => {
  const cp = campanhaAtiva43(c.v);
  if (!cp || !c.pol) return;
  const novo = clamp(c.pol.somado + d, -8, 8);
  cp.nota += novo - c.pol.somado;
  c.pol.somado = Math.round(novo * 10) / 10;
};
const polv = (c: Ctx) => c.v.caminhos.politica!;
const apoio = (c: Ctx, d: number) => { const p = polv(c); p.apoio = Math.round(clamp(p.apoio + d)); };
const din = (c: Ctx, n: number) => { c.v.financas.conta += n; return Math.abs(n); };

const alvoDe = (c: Ctx, d: Dados) => alvo43(c.v, String(d.chave));
const caixa = (c: Ctx, d: Dados, pct: number) => {
  const a = alvoDe(c, d);
  if (!a) return 0;
  const n = Math.round(baseDoDinheiro43(a) * pct / 100 / 100) * 100;
  if (a.n) a.n.caixa = (a.n.caixa ?? 0) + n; else a.e!.caixa += n;
  return n;
};
const repEmp = (c: Ctx, d: Dados, k: number) => { const a = alvoDe(c, d); if (a?.n) a.n.reputacao = Math.round(clamp((a.n.reputacao ?? 40) + k)); else if (a?.e) a.e.reputacao = Math.round(clamp(a.e.reputacao + k)); };
const movEmp = (c: Ctx, d: Dados, k: number) => { const a = alvoDe(c, d); if (a?.n) a.n.clientela = Math.round(clamp(a.n.clientela + k, 0, 100)); else if (a?.e) a.e.qualidade = Math.round(clamp(a.e.qualidade + k * 0.5)); };

/* ------------------------------------------------------------------ o técnico */

const TECNICO: Modelo43[] = [
  {
    id: 'diretoria_reforco', area: 'tecnico', quando: c => !!c.tec, peso: 3,
    dados: (c, r) => ({ jogador: nome42(c.v, `m43_ref_${c.ano}`, 27, 'masculino'), garoto: c.tec!.elenco.find(a => a.papel === 'garoto da base' && a.saiu === undefined)?.nome ?? '', idade: r.int(26, 31) }),
    montar: (c, d) => ({
      titulo: 'O reforço da diretoria', texto: `${nomeDe(c, /diretor de futebol/, 'O diretor de futebol')} trouxe um nome: ${d.jogador}, ${d.idade} anos, experiente, salário alto. ${d.garoto ? `Ele jogaria no lugar onde ${d.garoto}, da base, está começando.` : 'Ele chegaria para brigar por posição.'}`,
      opcoes: [
        op('contratar', 'Aprovar a contratação', 'Mais força no ano; o garoto perde espaço.', c2 => { ajuste(c2, 0.4); vest(c2, -1); return 'Contratado. A imprensa gostou; o vestiário ficou de olho.'; }),
        op('base', 'Dizer que prefere apostar na base', 'A torcida gosta; o time é o que é.', c2 => { tor(c2, 3); pressao(c2, 2); const g = c2.tec?.elenco.find(a => a.papel === 'garoto da base' && a.saiu === undefined); if (g) { g.relacao = mudar(g.relacao, 10); g.forca = Math.round(clamp((g.forca ?? 55) + 2, 30, 95)); } return 'Você bancou a base. O diretor anotou a resposta.'; }),
        op('depois', 'Pedir para pensar até a janela', 'Nada muda agora.', () => 'A conversa ficou para a janela de transferências — e a janela passou.')
      ]
    })
  },
  {
    id: 'imprensa_polemica', area: 'tecnico', quando: c => !!c.tec, peso: 2,
    montar: c => ({
      titulo: 'A pergunta na coletiva', texto: `Um repórter perguntou, ao vivo, se você "ainda tem o vestiário na mão". ${c.p && c.p.pressao >= 55 ? 'A diretoria assistia da sala ao lado.' : 'Ninguém ali esperava a pergunta.'}`,
      opcoes: [
        op('enfrentar', 'Responder duro, olhando para a câmera', 'A torcida pode gostar — ou achar que você perdeu a calma.', (c2, _d, r) => { const deu = r.chance(0.55); tor(c2, deu ? 4 : -4); vest(c2, deu ? 3 : 0); return deu ? 'A resposta virou vídeo: "aqui ninguém larga ninguém". O vestiário gostou.' : 'A resposta saiu atravessada. O assunto da semana foi o seu tom.'; }),
        op('diplomatico', 'Responder com calma, sem nome', 'Ninguém se ofende; ninguém lembra.', () => 'Uma resposta de manual. A pergunta morreu ali.'),
        op('cortar', 'Encerrar a coletiva', 'A imprensa fica contra; a diretoria estranha.', c2 => { pressao(c2, 3); tor(c2, -2); return 'Você levantou e saiu. A cadeira vazia foi a foto do dia.'; })
      ]
    })
  },
  {
    id: 'presidente_ultimato', area: 'tecnico', quando: c => !!c.p && c.p.pressao >= 55, peso: 3,
    montar: (c, _d, fase) => fase === 0 ? ({
      titulo: 'O ultimato', texto: `${nomeDe(c, /presidente/, 'O presidente')} chamou você na sala dele: "Os próximos jogos decidem." Do lado de fora, os conselheiros esperavam a resposta.`,
      opcoes: [
        op('aceitar', 'Aceitar o prazo', 'A pressão alivia agora; a conta vem no fim do ano.', c2 => { pressao(c2, -8); arco(c2, 'presidente_ultimato', 1, 1); return 'Prazo aceito. O presidente apertou a sua mão — e marcou a data.'; }),
        op('peitar', 'Dizer que trabalho não se mede em três jogos', 'Se o time responder, você sai maior; se não, sai.', (c2, _d, r) => { const deu = (c2.p?.vestiario ?? 50) >= 55 || r.chance(0.35); pressao(c2, deu ? -4 : 8); rep(c2, deu ? 1 : -1); return deu ? 'O presidente recuou: o vestiário estava com você, e ele sabia.' : 'O presidente não gostou do tom. O seu nome foi para a mesa do conselho.'; }),
        op('reforco', 'Pedir reforços em troca do prazo', 'Pede quem tem moral.', c2 => { ajuste(c2, 0.3); pressao(c2, 2); return 'Veio um reforço — e a cobrança dobrou.'; })
      ]
    }) : ({
      titulo: 'O presidente cobra a promessa', texto: `Um ano depois do ultimato, ${nomeDe(c, /presidente/, 'o presidente')} voltou ao assunto: "Prometemos tempo. O tempo passou."`,
      opcoes: [
        op('mostrar', 'Mostrar os números e o que mudou', 'Se o ano foi bom, encerra o assunto.', c2 => { const bom = (c2.p?.pressao ?? 60) < 50; pressao(c2, bom ? -6 : 4); return bom ? 'Os números falaram por você. O assunto morreu.' : 'Os números não ajudaram. A cobrança continua.'; }),
        op('renovar', 'Pedir uma renovação para dar tranquilidade', 'Um ano a mais de contrato — e de cobrança.', c2 => { pressao(c2, 2); if (c2.p) c2.p.contratoAte = Math.max(c2.p.contratoAte, c2.v.t + 24); return 'O contrato ganhou mais um ano. A cobrança também.'; }),
        op('nada', 'Deixar a conversa morrer', 'Nada muda.', () => 'Ninguém voltou ao assunto. Por enquanto.')
      ]
    })
  },
  {
    id: 'craque_vaidoso', area: 'tecnico', quando: c => !!c.tec?.elenco.some(a => a.papel === 'o craque' && a.saiu === undefined), peso: 2,
    montar: c => {
      const cr = nomeDe(c, /craque/, 'O craque');
      return {
        titulo: 'O craque quer mais', texto: `${cr} quer bater todas as faltas e pênaltis — e ser ouvido antes da escalação. O empresário dele já falou com a imprensa.`,
        opcoes: [
          op('ceder', 'Ceder: o craque é o craque', 'Ele joga feliz; o grupo repara.', c2 => { const a = pessoaTec(c2, /craque/); if (a) a.relacao = mudar(a.relacao, 10); vest(c2, -3); ajuste(c2, 0.15); return `${cr} ganhou as bolas paradas. Dois jogadores pararam de cumprimentar você no treino.`; }),
          op('negar', 'Negar: aqui todo mundo é igual', 'O grupo gosta; ele, não.', c2 => { const a = pessoaTec(c2, /craque/); if (a) a.relacao = mudar(a.relacao, -12); vest(c2, 4); return `${cr} saiu da sala sem falar nada. O resto do grupo falou por ele: gostaram.`; }),
          op('conversar', 'Conversar com o empresário dele', 'Negociar fora do campo.', (c2, _d, r) => { const deu = r.chance(0.5); const a = pessoaTec(c2, /craque/); if (a) a.relacao = mudar(a.relacao, deu ? 4 : -4); return deu ? 'O empresário acalmou o jogador. Por um tempo.' : 'O empresário vazou a conversa para um blog.'; })
        ]
      };
    }
  },
  {
    id: 'garoto_assedio', area: 'tecnico', quando: c => !!c.tec?.elenco.some(a => a.papel === 'garoto da base' && a.saiu === undefined && (a.forca ?? 0) >= 55), peso: 2,
    dados: c => ({ garoto: c.tec!.elenco.find(a => a.papel === 'garoto da base' && a.saiu === undefined)!.nome, clube: c.br ? 'um clube europeu' : 'um gigante do continente' }),
    montar: (_c, d) => ({
      titulo: 'Querem levar o garoto', texto: `${d.clube} fez proposta por ${d.garoto}, que ainda nem tem dez jogos no time de cima. A diretoria quer o dinheiro; ele quer saber o que você acha.`,
      opcoes: [
        op('vender', 'Dizer que a venda é boa para todos', 'O clube respira; o garoto vai.', (c2, d2) => { const g = c2.tec?.elenco.find(a => a.nome === d2.garoto); if (g) g.saiu = c2.v.t; pressao(c2, -6); tor(c2, -2); return `${d2.garoto} foi vendido. Mandou mensagem de agradecimento do aeroporto.`; }),
        op('segurar', 'Pedir para ele ficar mais um ano', 'Ele cresce aqui; a diretoria não esquece.', (c2, d2) => { const g = c2.tec?.elenco.find(a => a.nome === d2.garoto); if (g) { g.relacao = mudar(g.relacao, 12); g.forca = Math.round(clamp((g.forca ?? 55) + 2, 30, 95)); } pressao(c2, 3); return `${d2.garoto} ficou. A torcida fez faixa.`; }),
        op('ele_decide', 'Deixar a decisão com ele e a família', 'Ninguém culpa você.', (c2, d2, r) => { const vai = r.chance(0.6); const g = c2.tec?.elenco.find(a => a.nome === d2.garoto); if (g && vai) g.saiu = c2.v.t; return vai ? `${d2.garoto} escolheu ir.` : `${d2.garoto} escolheu ficar.`; })
      ]
    })
  },
  {
    id: 'organizada', area: 'tecnico', quando: c => !!c.tec && c.tec.torcida <= 38, peso: 3,
    montar: c => ({
      titulo: 'A organizada quer conversar', texto: `Depois do último resultado, líderes da organizada ${oClube(c.tec!.clube).replace(/^o /, 'do ')} pediram para entrar no centro de treinamento.`,
      opcoes: [
        op('receber', 'Receber, com o capitão do lado', 'Ouvir pode acalmar — ou expor o grupo.', (c2, _d, r) => { const deu = r.chance(0.55); tor(c2, deu ? 8 : -3); vest(c2, deu ? 0 : -4); return deu ? 'A conversa foi dura e franca. Saíram com um voto de confiança.' : 'A conversa virou cobrança aos gritos. Dois jogadores pediram segurança.'; }),
        op('recusar', 'Recusar: o CT é lugar de trabalho', 'O grupo agradece; a arquibancada, não.', c2 => { vest(c2, 3); tor(c2, -4); return 'Você não recebeu. No jogo seguinte, a faixa tinha o seu nome.'; }),
        op('diretoria', 'Deixar com a diretoria', 'Nada muda para você.', () => 'A diretoria recebeu. Você soube do que se falou pelos jornais.')
      ]
    })
  },
  {
    id: 'proposta_rival', area: 'tecnico', quando: c => !!c.tec && c.tec.torcida >= 65 && (c.v.caminhos.tecnico?.reputacao ?? 0) >= 35, peso: 2,
    dados: (c, r) => ({ rival: r.pick(['um rival direto', 'um clube maior', 'um clube do exterior']), ano: c.ano }),
    montar: (c, d) => ({
      titulo: 'A sondagem', texto: `${String(d.rival).replace(/^./, s => s.toUpperCase())} sondou o seu empresário. A notícia ainda não saiu — mas ${oClube(c.tec!.clube)} vai saber.`,
      opcoes: [
        op('recusar', 'Recusar em público: "Estou feliz aqui"', 'A torcida adora; o mercado esfria.', c2 => { tor(c2, 6); rep(c2, -0.5); return 'A frase virou faixa no jogo seguinte.'; }),
        op('ouvir', 'Ouvir a proposta, em silêncio', 'O nome sobe no mercado; se vazar, a torcida não perdoa.', (c2, _d, r) => { rep(c2, 2); const vazou = r.chance(0.45); if (vazou) tor(c2, -10); return vazou ? 'Vazou. "Mercenário", dizia o primeiro comentário.' : 'Ninguém soube. O seu empresário guardou o número.'; }),
        op('nada', 'Não responder', 'Nada muda.', () => 'A sondagem esfriou sozinha.')
      ]
    })
  },
  {
    id: 'estagio', area: 'tecnico', quando: c => !!c.p, peso: 1,
    montar: c => ({
      titulo: 'O estágio fora', texto: `Na parada do calendário, dá para passar duas semanas acompanhando o trabalho de um técnico de ${c.br ? 'um grande clube europeu' : 'uma liga mais forte'}.`,
      opcoes: [
        op('ir', 'Ir, por conta própria', 'Custa a viagem; volta com ideias para os jogos grandes.', c2 => { const g = din(c2, -Math.round((c2.br ? 18000 : 12000) / 100) * 100); if (c2.p) { c2.p.v32 ??= {}; c2.p.v32.decisivo = Math.round(((c2.p.v32.decisivo ?? 0) + 0.3) * 100) / 100; } rep(c2, 0.5); return `Duas semanas de caderno cheio (${dinheiro(g)} de viagem). Voltou com um jeito novo de ler os jogos grandes.`; }),
        op('auxiliar', 'Mandar o auxiliar no seu lugar', 'Mais barato; ele volta valorizado.', c2 => { const a = pessoaTec(c2, /auxiliar/); if (a) a.relacao = mudar(a.relacao, 10); return 'O auxiliar foi, e voltou com três exercícios novos — e um convite para ser técnico em outro lugar.'; }),
        op('ficar', 'Ficar e descansar', 'Nada muda.', c2 => { c2.v.mente.estresse = clamp(c2.v.mente.estresse - 4); return 'Duas semanas em casa, sem futebol. Você precisava.'; })
      ]
    })
  }
];

/* ------------------------------------------------------------------ a campanha */

const POLITICA: Modelo43[] = [
  {
    id: 'marqueteiro_ousado', area: 'politica', quando: c => !!c.pol && c.ano >= 1985, peso: 3,
    montar: c => {
      const m = c.pol!.equipe.find(p => /marqueteiro|redator/.test(p.papel) && p.saiu === undefined);
      return {
        titulo: 'A peça ousada', texto: `${m?.nome ?? 'O marqueteiro'} quer pôr no ar uma peça que mostra o adversário de um jeito que ele não vai gostar. "É o que vira eleição", diz.`,
        opcoes: [
          op('aprovar', 'Aprovar', 'Pode virar a campanha — ou o jogo.', (c2, _d, r) => { const deu = r.chance(0.5); camp(c2, deu ? 2 : -1.5); desgastar(polv(c2), 3, 'campanha'); if (m) m.relacao = mudar(m.relacao, 8); return deu ? 'A peça grudou: a semana foi do adversário se explicando.' : 'A justiça eleitoral mandou tirar do ar em dois dias.'; }),
          op('suavizar', 'Pedir uma versão mais leve', 'Menos risco, menos efeito.', c2 => { camp(c2, 0.5); return 'Saiu uma versão comparativa, sem nome. Fez pouco barulho.'; }),
          op('vetar', 'Vetar', 'O marqueteiro não gosta.', () => { if (m) m.relacao = mudar(m.relacao, -10); return 'Vetado. O marqueteiro disse que "assim fica difícil".'; })
        ]
      };
    }
  },
  {
    id: 'doador', area: 'politica', quando: c => !!c.pol, peso: 2,
    dados: c => ({ nome: nome42(c.v, `m43_doador_${c.ano}`, 58, 'masculino'), valor: Math.round((c.pol!.cargo === 'vereador' ? 15000 : 120000) / 1000) * 1000 }),
    montar: (c, d, fase) => fase === 0 ? ({
      titulo: 'O empresário quer ajudar', texto: `${d.nome}, dono de uma empreiteira da região, quer contribuir com ${dinheiro(Number(d.valor))}. ${c.ano >= 2016 && c.br ? 'Empresa não pode mais doar: ele daria "como pessoa física", pelos parentes.' : 'É legal — e todo mundo sabe que ele vai pedir alguma coisa depois.'}`,
      opcoes: [
        op('aceitar', 'Aceitar, com recibo e declaração', 'A campanha cresce; ele vai cobrar.', (c2, d2) => { camp(c2, 1.5); desgastar(polv(c2), 2, 'campanha'); arco(c2, 'doador', 1, 2, d2); return 'O dinheiro entrou, declarado. O santinho dobrou de tiragem.'; }),
        op('metade', 'Aceitar só uma parte', 'Menos dinheiro, menos dívida.', c2 => { camp(c2, 0.6); return 'Você aceitou metade. Ele achou estranho — e respeitou.'; }),
        op('recusar', 'Recusar', 'A campanha segue magra.', c2 => { apoio(c2, 1); return 'Você recusou. A tesoureira suspirou; a militância gostou de saber.'; })
      ]
    }) : ({
      titulo: 'O doador volta', texto: `${d.nome}, que ajudou na campanha, marcou um almoço. Quer "só uma conversa" sobre uma licitação.`,
      opcoes: [
        op('ouvir', 'Ouvir, sem prometer nada', 'Ele sai sem resposta — e sem ofensa.', () => 'Você ouviu e não prometeu nada. Ele entendeu o recado — ou fingiu.'),
        op('cortar', 'Dizer que não mistura as coisas', 'Ele vira inimigo.', c2 => { apoio(c2, 1); desgastar(polv(c2), 2, 'partido'); return 'O almoço acabou antes da sobremesa. Na eleição seguinte, ele bancou o seu adversário.'; }),
        op('nada', 'Não ir ao almoço', 'Adia o problema.', () => 'Você mandou dizer que estava sem agenda.')
      ]
    })
  },
  {
    id: 'pesquisa_ruim', area: 'politica', quando: c => !!c.pol && c.pol.pesquisas.length >= 2 && c.pol.pesquisas[c.pol.pesquisas.length - 1].valor < c.pol.pesquisas[0].valor, peso: 3,
    montar: () => ({
      titulo: 'A pesquisa caiu', texto: 'A última pesquisa veio abaixo da primeira. No comitê, cada um tem uma explicação — e uma solução.',
      opcoes: [
        op('mudar', 'Mudar tudo: tom, slogan, marqueteiro', 'Arriscado no meio do caminho.', (c2, _d, r) => { const deu = r.chance(0.45); camp(c2, deu ? 1.8 : -1.2); return deu ? 'A campanha nova pegou: a pesquisa seguinte virou.' : 'A mudança confundiu o eleitor: a campanha parecia de outra pessoa.'; }),
        op('base', 'Voltar para a base: os bairros que são seus', 'Segura o que tem.', c2 => { camp(c2, 0.7); apoio(c2, 2); return 'Você voltou para onde começou. A queda parou.'; }),
        op('manter', 'Manter o plano', 'Pesquisa é retrato do dia.', () => 'Você manteve o plano. O comitê ficou dividido.')
      ]
    })
  },
  {
    id: 'cadeira_vazia', area: 'politica', quando: c => !!c.pol && majoritario43(c.v, c.pol.cargo as never) && c.ano >= 1982, peso: 1,
    montar: () => ({
      titulo: 'Ir ao debate?', texto: 'Você está na frente na pesquisa. A equipe acha que ir ao próximo debate só tem a perder.',
      opcoes: [
        op('ir', 'Ir: quem lidera não foge', 'Arrisca; mostra coragem.', (c2, _d, r) => { const deu = r.chance(0.55); camp(c2, deu ? 1 : -1); return deu ? 'Você foi e saiu maior.' : 'Você foi; o adversário passou o debate inteiro atacando só você.'; }),
        op('faltar', 'Faltar: a cadeira vazia', 'Nada a perder — salvo a foto da cadeira.', (c2, _d, r) => { const pegou = r.chance(0.4); camp(c2, pegou ? -1.5 : 0.3); return pegou ? 'A foto da cadeira vazia rodou o país.' : 'Ninguém sentiu a sua falta.'; }),
        op('nada', 'Deixar a equipe decidir', 'A equipe decide pelo seguro.', c2 => { camp(c2, 0.2); return 'A equipe mandou você ir — e falar pouco.'; })
      ]
    })
  },
  {
    id: 'noticia_falsa', area: 'politica', quando: c => !!c.pol && c.ano >= 2014, peso: 2,
    montar: () => ({
      titulo: 'A notícia falsa', texto: 'Um vídeo editado com uma frase sua fora de contexto está rodando nos grupos de família. A assessoria quer saber o que fazer.',
      opcoes: [
        op('desmentir', 'Desmentir com o vídeo inteiro', 'A verdade anda mais devagar que a mentira.', (c2, _d, r) => { camp(c2, r.chance(0.6) ? 0.8 : -0.5); return 'O vídeo inteiro saiu em uma hora. Parte dos grupos recebeu.'; }),
        op('justica', 'Pedir à justiça eleitoral que derrube', 'Lento; quando sai, sai com força.', c2 => { camp(c2, 0.4); return 'A justiça mandou remover. Uma semana depois.'; }),
        op('ignorar', 'Ignorar', 'Às vezes morre sozinha.', (c2, _d, r) => { camp(c2, r.chance(0.5) ? 0 : -1.5); return 'Você não respondeu. O vídeo seguiu rodando.'; })
      ]
    })
  },
  {
    id: 'partido_cobra', area: 'politica', quando: c => naPolitica(c.v) && !!c.v.caminhos.politica?.partido, peso: 1,
    montar: c => ({
      titulo: 'O partido cobra', texto: `${c.pol ? 'Em plena campanha' : 'Fora de campanha'}, a direção do partido pede que você ${c.pol ? 'divida o seu tempo de TV com os candidatos da chapa' : 'contribua com o caixa e rode o estado com o presidente da sigla'}.`,
      opcoes: [
        op('ajudar', 'Ajudar o partido', 'O lugar dentro do partido cresce; você se gasta.', c2 => { if (c2.pol) camp(c2, -0.5); else din(c2, -3000); c2.v.fatos['pol43_partido'] = (c2.v.fatos['pol43_partido'] ?? 0) + 1; apoio(c2, 1); return 'Você ajudou. Na reunião seguinte, a sua cadeira mudou de lugar: mais perto da cabeceira.'; }),
        op('negar', 'Dizer que agora não dá', 'O partido lembra.', c2 => { desgastar(polv(c2), 2, 'partido'); return 'Você disse não. O presidente do partido sorriu — e anotou.'; })
      ]
    })
  }
];

/* ------------------------------------------------------------------ o dono */

const temEmp = (c: Ctx) => c.emps.length > 0;
const nomeEmp = (c: Ctx, d: Dados) => alvoDe(c, d)?.nome ?? String(d.nome ?? 'a empresa');
const umaEmp = (c: Ctx, r: Rng): Dados => { const a = r.pick(c.emps); return { chave: a.chave, nome: a.nome }; };
const filhoAdulto = (c: Ctx) => filhos(c.v).find(p => p.vivo && (c.v.t - p.tNasc) / 12 >= 20);

const DONO: Modelo43[] = [
  {
    id: 'banco_credito', area: 'dono', quando: temEmp, peso: 2, dados: umaEmp,
    montar: (c, d, fase) => fase === 0 ? ({
      titulo: 'O banco oferece crédito', texto: `O gerente do banco ligou: há uma linha de crédito pré-aprovada para ${nomeEmp(c, d)}. ${c.ano < 1994 && c.br ? 'Com a inflação deste tamanho, os juros são uma aposta.' : 'Juros de mercado, carência de seis meses.'}`,
      opcoes: [
        op('pegar', 'Pegar o crédito para crescer', 'Caixa agora, parcela depois.', (c2, d2) => { const n = caixa(c2, d2, 8); arco(c2, 'banco_credito', 1, 1, { ...d2, valor: n }); return `Entraram ${dinheiro(n)} no caixa de ${nomeEmp(c2, d2)}.`; }),
        op('reserva', 'Pegar só como reserva, sem gastar', 'Custa pouco, dorme melhor.', (c2, d2) => { caixa(c2, d2, -0.3); return 'O limite ficou guardado. A taxa de manutenção veio todo mês.'; }),
        op('recusar', 'Recusar', 'Nada muda.', () => 'Você agradeceu. Dívida, só se precisar.')
      ]
    }) : ({
      titulo: 'A parcela do banco', texto: `O crédito de ${dinheiro(Number(d.valor ?? 0))} começou a vencer. O gerente pergunta se você quer renegociar.`,
      opcoes: [
        op('pagar', 'Pagar em dia', 'Sai do caixa; o nome fica limpo.', (c2, d2) => { const k = caixa(c2, d2, -4.5); return `A primeira leva de parcelas saiu: ${dinheiro(Math.abs(k))}.`; }),
        op('alongar', 'Alongar o prazo', 'Menos por mês, mais no total.', (c2, d2) => { caixa(c2, d2, -2.8); return 'Prazo alongado: a parcela cabe, os juros crescem.'; }),
        op('atrasar', 'Atrasar e ver no que dá', 'O nome vai para o cadastro de devedores.', (c2, d2) => { repEmp(c2, d2, -4); return 'O atraso virou restrição: o fornecedor passou a pedir pagamento à vista.'; })
      ]
    })
  },
  {
    id: 'acao_trabalhista', area: 'dono', quando: c => c.emps.some(a => (a.n?.equipe?.length ?? a.e?.equipe ?? 0) >= 2), peso: 2,
    dados: (c, r) => ({ ...umaEmp(c, r), quem: nome42(c.v, `m43_reclamante_${c.ano}`, 34) }),
    montar: (c, d, fase) => fase === 0 ? ({
      titulo: 'A ação trabalhista', texto: `${d.quem}, que trabalhou em ${nomeEmp(c, d)}, entrou na Justiça do Trabalho: horas extras, FGTS, dano moral.${c.ano >= 2017 && c.br ? ' Depois da reforma de 2017, quem perde paga as custas: o advogado dele também está arriscando.' : ''}`,
      opcoes: [
        op('acordo', 'Fazer acordo na primeira audiência', 'Paga menos; encerra.', (c2, d2) => { const k = caixa(c2, d2, -1.5); return `Acordo fechado na primeira audiência: ${dinheiro(Math.abs(k))}.`; }),
        op('brigar', 'Brigar até o fim', 'Pode não pagar nada — ou pagar muito mais daqui a um ano.', (c2, d2) => { arco(c2, 'acao_trabalhista', 1, 1, d2); return 'O advogado contestou tudo. A sentença sai no ano que vem.'; }),
        op('contador', 'Deixar com o contador e o advogado', 'Eles decidem pelo acordo, se valer.', (c2, d2) => { const k = caixa(c2, d2, -2); return `O advogado fez acordo depois de três audiências: ${dinheiro(Math.abs(k))}.`; })
      ]
    }) : ({
      titulo: 'A sentença', texto: `Saiu a sentença da ação de ${d.quem} contra ${nomeEmp(c, d)}.`,
      opcoes: [
        op('ler', 'Ler a sentença', 'O que tiver de ser, será.', (c2, d2, r) => { const ganhou = r.chance(0.45); if (ganhou) return 'A Justiça deu razão a você. A ação foi julgada improcedente.'; const k = caixa(c2, d2, -4); repEmp(c2, d2, -2); return `Perdeu: ${dinheiro(Math.abs(k))}, com juros e correção.`; })
      ]
    })
  },
  {
    id: 'cliente_famoso', area: 'dono', quando: c => temEmp(c) && c.ano >= 2008, peso: 1, dados: umaEmp,
    montar: (c, d) => ({
      titulo: 'Um famoso postou', texto: `Alguém com milhões de seguidores postou elogiando ${nomeEmp(c, d)}. O telefone não para.`,
      opcoes: [
        op('aproveitar', 'Aproveitar: agradecer, repostar, fazer promoção', 'Muita gente nova — por um tempo.', (c2, d2) => { movEmp(c2, d2, 6); repEmp(c2, d2, 2); return 'A fila dobrou o quarteirão por um mês.'; }),
        op('discreto', 'Agradecer em particular e seguir igual', 'Quem vier, que volte pelo que é.', (c2, d2) => { movEmp(c2, d2, 2); repEmp(c2, d2, 3); return 'Você agradeceu por mensagem. Quem veio, gostou.'; })
      ]
    })
  },
  {
    id: 'crise', area: 'dono', quando: c => temEmp(c) && c.v.economia?.fase === 'crise', peso: 3, dados: umaEmp,
    montar: (c, d) => ({
      titulo: 'A crise chegou', texto: `As vendas de ${nomeEmp(c, d)} caíram junto com o país. O contador mostra a planilha: do jeito que está, o caixa dura poucos meses.`,
      opcoes: [
        op('cortar', 'Cortar custos e gente', 'Sobrevive; quem sai não esquece.', (c2, d2) => { caixa(c2, d2, 2); repEmp(c2, d2, -2); return 'Você cortou. O caixa respirou; a equipe encolheu.'; }),
        op('segurar', 'Segurar a equipe, pôr dinheiro seu', 'Custa do bolso; a equipe lembra.', (c2, d2) => { const k = Math.round(baseDoDinheiro43(alvoDe(c2, d2)!) * 0.03 / 100) * 100; din(c2, -k); caixa(c2, d2, 3); repEmp(c2, d2, 3); return `Você pôs ${dinheiro(k)} do bolso. Ninguém foi demitido.`; }),
        op('esperar', 'Esperar passar', 'Às vezes passa.', (c2, d2) => { movEmp(c2, d2, -3); return 'Você esperou. A crise não.'; })
      ]
    })
  },
  {
    id: 'filho_entra', area: 'dono', quando: c => temEmp(c) && idade(c.v) >= 50 && !!filhoAdulto(c), peso: 1,
    dados: (c, r) => { const f = filhoAdulto(c)!; return { ...umaEmp(c, r), filho: f.id, nomeFilho: f.nome }; },
    montar: (c, d) => ({
      titulo: 'Quer trabalhar com você', texto: `${d.nomeFilho} quer entrar em ${nomeEmp(c, d)} — "para aprender o negócio".`,
      opcoes: [
        op('trazer', 'Trazer, começando de baixo', 'A família dentro da empresa: a sucessão começa aqui.', (c2, d2) => { const vin = c2.v.vinculos[String(d2.filho)]; if (vin) vin.proximidade = Math.round(clamp(vin.proximidade + 8)); c2.v.fatos[`emp43_sucessor_${d2.chave}`] = c2.v.t; return `${d2.nomeFilho} começou no balcão, como qualquer um.`; }),
        op('cargo', 'Trazer já num cargo de chefia', 'A equipe antiga não gosta.', (c2, d2) => { repEmp(c2, d2, -2); const vin = c2.v.vinculos[String(d2.filho)]; if (vin) vin.proximidade = Math.round(clamp(vin.proximidade + 4)); return `${d2.nomeFilho} chegou como gerente. Dois funcionários antigos pediram as contas.`; }),
        op('nao', 'Dizer que é melhor fazer carreira fora antes', 'Pode magoar.', (c2, d2) => { const vin = c2.v.vinculos[String(d2.filho)]; if (vin) vin.proximidade = Math.round(clamp(vin.proximidade - 4)); return `${d2.nomeFilho} entendeu. Ou disse que entendeu.`; })
      ]
    })
  },
  {
    id: 'franquia', area: 'dono', quando: c => c.emps.some(a => degrauAtual43(c.v, a) >= 1 && (a.n?.reputacao ?? a.e?.reputacao ?? 0) >= 60), peso: 1,
    dados: (c, r) => { const l = c.emps.filter(a => degrauAtual43(c.v, a) >= 1 && (a.n?.reputacao ?? a.e?.reputacao ?? 0) >= 60); const a = r.pick(l); return { chave: a.chave, nome: a.nome }; },
    montar: (c, d) => ({
      titulo: 'Querem a sua marca', texto: `Um empresário de outra cidade quer abrir uma unidade com o nome de ${nomeEmp(c, d)}: ele paga, você licencia a marca e o jeito de fazer.`,
      opcoes: [
        op('licenciar', 'Licenciar a marca', 'Dinheiro sem trabalho — e o seu nome na mão de outro.', (c2, d2, r) => { const k = caixa(c2, d2, 3); const deu = r.chance(0.6); repEmp(c2, d2, deu ? 3 : -4); if (deu) marca43(c2.v, `${nomeEmp(c2, d2)} ganhou uma unidade licenciada em outra cidade.`); return deu ? `A unidade nova abriu bem: ${dinheiro(k)} de licença.` : 'A unidade nova atendeu mal — e as reclamações vieram com o seu nome.'; }),
        op('recusar', 'Recusar: o nome é seu', 'Nada muda.', () => 'Você recusou. A marca segue só sua.')
      ]
    })
  },
  {
    id: 'tecnico_cabeca', area: 'dono', quando: c => !!c.v.clube20?.tecnico31 && ((c.v.clube20.humorTecnico31 ?? 60) <= 45 || c.v.clube20.torcida <= 45), peso: 3,
    dados: () => ({ chave: 'clube' }),
    montar: c => {
      const cl = c.v.clube20!;
      const t = cl.tecnico31!;
      return {
        titulo: 'A torcida pede a cabeça do técnico', texto: `"Fora, ${t.nome.split(' ').slice(-1)[0]}!": a faixa apareceu no último jogo ${oClube(cl.nome).replace(/^o /, 'do ')}. O técnico que você contratou espera saber se ainda tem o seu apoio.`,
        opcoes: [
          op('bancar', 'Bancar o técnico em público', 'Ele trabalha tranquilo; a torcida cobra você.', c2 => { const x = c2.v.clube20!; x.humorTecnico31 = Math.round(clamp((x.humorTecnico31 ?? 60) + 15)); x.torcida = Math.round(clamp(x.torcida - 2)); return `Você foi à coletiva e disse que ${t.nome} fica. Ele agradeceu com um abraço no vestiário.`; }),
          op('prazo', 'Dar a ele um prazo, em particular', 'Ele sabe que está por um fio.', c2 => { const x = c2.v.clube20!; x.humorTecnico31 = Math.round(clamp((x.humorTecnico31 ?? 60) - 5)); return `${t.nome} ouviu o prazo calado.`; }),
          op('demitir', 'Demitir e procurar outro', 'A torcida comemora; o banco fica vazio.', c2 => { const x = c2.v.clube20!; x.tecnico31 = undefined; x.humorTecnico31 = 60; x.torcida = Math.round(clamp(x.torcida + 3)); return `${t.nome} foi demitido. O próximo técnico se escolhe na mesa do clube.`; })
        ]
      };
    }
  }
];

export const MODELOS43: Modelo43[] = [...TECNICO, ...POLITICA, ...DONO];

/* ------------------------------------------------------------------ gerar, montar, responder */

function ctxDe(v: Vida): Ctx {
  const p = tecnicoAtivo43(v);
  return { v, p, tec: p ? tec43De(v) : undefined, pol: pol43De(v), emps: empresasAtivas43(v), ano: anoTemporada42(v), br: paisDaVida(v) === 'BR' };
}
const areaAtiva = (c: Ctx, a: Area43) => (a === 'tecnico' ? !!c.tec : a === 'politica' ? naPolitica(c.v) && !!c.v.caminhos.politica : c.emps.length > 0 || !!c.v.clube20);
const algumaArea = (c: Ctx) => areaAtiva(c, 'tecnico') || !!c.pol || areaAtiva(c, 'dono');

export function montarAssunto43(v: Vida, s: Assunto43): Montado43 | undefined {
  const m = MODELOS43.find(x => x.id === s.modelo);
  if (!m) return undefined;
  try { return m.montar(ctxDe(v), s.dados ?? {}, s.fase ?? 0); } catch { return undefined; }
}

export function gerarMesa43(v: Vida): void {
  const c = ctxDe(v);
  if (!algumaArea(c)) return;
  for (const e of c.emps) emp43De(v, e.chave);
  const cc = c43De(v);
  const r = rngDe(v.id, 'mesa43', c.ano);
  const novos: Assunto43[] = [];
  const criar = (m: Modelo43, fase: number, dados: Dados) => {
    try {
      const mt = m.montar(c, dados, fase);
      novos.push({ id: `m43_${c.ano}_${m.id}_${fase}`, modelo: m.id, area: m.area, ano: c.ano, titulo: mt.titulo, texto: mt.texto, opcoes: mt.opcoes.map((o): Opcao42 => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito })), fase, dados });
    } catch { /* o mundo mudou: o assunto não nasce */ }
  };
  for (const [id, a] of Object.entries(cc.arcos)) {
    if (a.volta > c.ano) continue;
    const m = MODELOS43.find(x => x.id === id);
    delete cc.arcos[id];
    if (m && areaAtiva(c, m.area)) criar(m, a.fase, a.dados ?? {});
  }
  // VIDA 74: a empresa com ecossistema próprio só recebe da mesa o que muda a estrutura dela (o herdeiro, a franquia, a crise).
  const DE_TODAS = ['crise', 'filho_entra', 'franquia', 'tecnico_cabeca'], semEco: Ctx = { ...c, emps: c.emps.filter(a => !TIPOS_ECO74.has(String(a.n?.tipo ?? a.e?.tipo))) };
  const ctxDo = (m: Modelo43) => (m.area === 'dono' && !DE_TODAS.includes(m.id) ? semEco : c);
  for (const area of ['tecnico', 'politica', 'dono'] as Area43[]) {
    if (!areaAtiva(c, area)) continue;
    // VIDA 53: a memória única (`v53/vistos53`): nada volta antes de seis anos, e o que já veio pesa menos.
    const cand = MODELOS43.filter(m => m.area === area && !novos.some(n => n.modelo === m.id) && podeVoltar53(v, 'mesa43', m.id, c.ano, { unica: m.unica }) && (() => { try { return m.quando(ctxDo(m)); } catch { return false; } })());
    const n = Math.max(0, r.int(1, 2) - novos.filter(x => x.area === area).length);
    for (const m of sortearVarios53(v, 'mesa43', cand, m => m.id, r, c.ano, n, { peso: m => m.peso ?? 1, regra: m => ({ unica: m.unica }) })) {
      criar(m, 0, m.dados?.(ctxDo(m), rngDe(v.id, 'mesa43_dados', c.ano, m.id)) ?? {});
    }
  }
  for (const s of novos) cc.vistos[s.modelo] = c.ano;
  cc.mesa.push(...novos);
}

export function responderMesa43(v: Vida, id: string, resposta: string, sozinho = false): string {
  const cc = c43De(v);
  const s = cc.mesa.find(x => x.id === id)!;
  const m = MODELOS43.find(x => x.id === s.modelo)!;
  const c = ctxDe(v);
  c.ano = s.ano;
  let texto: string;
  try {
    const mt = m.montar(c, s.dados ?? {}, s.fase ?? 0);
    const o = mt.opcoes.find(y => y.id === resposta) ?? mt.opcoes[mt.opcoes.length - 1];
    texto = o.fazer(c, s.dados ?? {}, rngDe(v.id, 'mesa43_resp', s.id, o.id));
  } catch {
    texto = 'O assunto perdeu o sentido e ficou para trás.';
  }
  cc.mesa = cc.mesa.filter(x => x.id !== id);
  const livro = s.area === 'tecnico' ? c.tec?.livro : s.area === 'politica' ? cc.pol?.livro : s.dados?.chave ? cc.emp[String(s.dados.chave)]?.livro : undefined;
  livro?.push({ ano: s.ano, linhas: [], resumo: `${s.titulo}: ${sozinho ? '(sem resposta) ' : ''}${texto}` });
  if (!sozinho) escrever(v, { texto: `${s.titulo}. ${texto}`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
  return texto;
}

/* ------------------------------------------------------------------ a ação e o ano */

export type OpMesa43 = { o: 'mesa43'; acao: 'responder'; id: string; resposta: string };

export function disponibilidadeMesa43(v: Vida, op: OpMesa43): Veredito {
  garantirMesa43(v);
  const s = v.c43?.mesa.find(x => x.id === op.id);
  if (!s) return bloqueio('impossivel', 'Esse assunto já foi resolvido.');
  if (!s.opcoes.some(o => o.id === op.resposta)) return bloqueio('impossivel', 'Essa resposta não existe.');
  if (!areaAtiva(ctxDe(v), s.area)) return bloqueio('incompativel', 'Esse assunto era de uma carreira que você deixou.');
  return PERMITIDO;
}

export function anoDaMesa43(v: Vida): void {
  const cc = v.c43;
  if (cc) {
    const fecha = anoQueFecha42(v);
    const c = ctxDe(v);
    for (const s of [...cc.mesa]) {
      if (s.ano > fecha) continue;
      if (areaAtiva(c, s.area)) responderMesa43(v, s.id, s.opcoes[s.opcoes.length - 1].id, true);
      else cc.mesa = cc.mesa.filter(x => x.id !== s.id);
    }
  }
  gerarMesa43(v);
}

/** A primeira mesa (quem acabou de chegar não espera um ano). */
export function garantirMesa43(v: Vida): void {
  const c = ctxDe(v);
  if (!algumaArea(c)) return;
  const cc = c43De(v);
  if (!Object.values(cc.vistos).some(a => a === c.ano) && !cc.mesa.length) gerarMesa43(v);
}

registrarExtra38(['mesa43'], disponibilidadeMesa43 as never, ((v: Vida, op: OpMesa43) => { garantirMesa43(v); return responderMesa43(v, op.id, op.resposta); }) as never);
registrarGanchoDoAno39(v => anoDaMesa43(v));

/** VIDA 53 · 5.3: os verbos da mesa, para quem acrescenta assuntos (`v53/mesa/mesa53b`). */
export const VERBOS_MESA43 = { op, arco, tor, pressao, vest, ajuste, rep, nomeDe, camp, apoio, din, caixa, repEmp, movEmp, temEmp, nomeEmp, umaEmp };
