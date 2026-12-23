/**
 * VIDA 58 · lote C · A FAMÍLIA ENXERGA A CASA. Três conversas que antes não existiam (modelos Laço e Criação):
 *
 *   fil58_futuro     o filho disse que não quer faculdade. Antes, isso era uma linha ("foi trabalhar") e a vida dele
 *                    seguia por sorteio. Agora é conversa: você oferece pagar o estudo, dar o capital de um começo, ou
 *                    respeita. Ele aceita ou recusa pelo jeito dele, e lembra do que foi oferecido.
 *   par58_trabalho   a casa tem muito, e quem vive com você ainda trabalha por pouco. A conversa de parar, reduzir ou
 *                    abrir o próprio negócio com o dinheiro da casa. A outra pessoa tem vontade própria.
 *   casa58_padrao    a casa ficou rica e ainda vive como antes. O padrão sobe com aviso, e dá para recusar.
 *
 * As três leem `sistemas/posse58` (a renda e o patrimônio juntos). Os valores são escritos para uma casa comum e
 * escalam com a faixa da casa (`escalaDaCasa58`).
 */
import type { Conteudo, Ctx } from './base';
import type { EstiloDeVida, Vida } from '../tipos';
import * as P from './papeis';
import { custa, dinheiro, envolvimento, estresse, feliz, gp, local, prox, tensao } from './efeitos';
import { idadePessoa } from '../nucleo';
import { clamp } from '../rng';
import { dinheiro as moeda, flex } from '../texto';
import { curso } from '../dados/cursos';
import { economiaLocal } from '../dados/lugares';
import { CURSOS_NPC } from '../sistemas/filhos';
import { despesasMensais } from '../sistemas/dinheiro';
import { escalaDaCasa58, faixaDaCasa58 } from '../sistemas/posse58';

/** Um capital dito em número redondo (a dezena de milhar acima de 100 mil; o milhar abaixo). */
const redondo = (x: number) => (x >= 100000 ? Math.round(x / 10000) * 10000 : Math.round(x / 1000) * 1000);
const k = (c: Ctx) => c.p.filho.id;
const jaFoi = (c: Ctx) => c.v.fatos[`fil58_futuro_${k(c)}`] !== undefined;
const fechar = (c: Ctx) => { c.v.fatos[`fil58_futuro_${k(c)}`] = c.v.t; };
/** O curso que ele faria (o mesmo sorteio estável do sistema de família). */
const idxDoCurso = (c: Ctx) => c.v.fatos[`fil_curso_${k(c)}`] ?? Math.abs([...k(c)].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) | 0, 7)) % 30; // VIDA 66: os 30 cursos de antes (o número já mostrado numa vida aberta não muda)
const nomeDoCurso = (c: Ctx) => curso(CURSOS_NPC[idxDoCurso(c)] ?? 'administracao').nome;
const mensalidade = (c: Ctx) => Math.round(curso(CURSOS_NPC[idxDoCurso(c)] ?? 'administracao').mensalidade * economiaLocal(c.v.moradia.municipioId).custo / 10) * 10;
/** O capital de um começo: escrito para uma casa comum, na escala da casa. */
export const capitalDoComeco58 = (c: Ctx) => redondo(local(c, Math.round(40000 * escalaDaCasa58(c.v))));
/** A chance de ele aceitar uma oferta: a proximidade de vocês e o jeito dele para o estudo. */
export const aceitaOferta58 = (c: Ctx, base: number) => clamp(base + ((c.v.vinculos[k(c)]?.proximidade ?? 50) - 50) / 200 + (c.p.filho.vida?.aptidao ?? 0) * 0.3, 0.1, 0.92);
const emDez = (p: number) => `${Math.max(1, Math.min(9, Math.round(p * 10)))} em cada 10`;
const foiTrabalhar = (c: Ctx) => { if (c.p.filho.vida) c.p.filho.vida.parouDeEstudar = true; };

/** O que a casa gasta num mês (a soma das saídas do orçamento), no padrão de hoje ou em outro. */
const gastoDoMes = (v: Vida, estilo?: EstiloDeVida) => Math.round(despesasMensais(v, estilo).reduce((s, l) => s + l.valor, 0));

const par = (c: Ctx) => c.p.pessoa;
const capitalDoPar58 = (c: Ctx) => redondo(local(c, Math.round(60000 * escalaDaCasa58(c.v))));

export const ACONTECIMENTOS_58_FAMILIA: Conteudo[] = [
  {
    id: 'fil58_futuro', tipo: 'decisao', idade: [34, 90], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { filho: P.filho(17, 21) },
    quando: c => { const t = c.v.fatos[`fil58_conversa_${k(c)}`]; return t !== undefined && c.v.t - t < 12 && !jaFoi(c) && !c.p.filho.estudo && !c.p.filho.formacao; },
    titulo: c => `O futuro de ${c.p.filho.nome}`,
    texto: c => `${c.p.filho.nome}, aos ${idadePessoa(c.v, c.p.filho)}, disse à mesa que não quer fazer faculdade: quer trabalhar e ter o próprio dinheiro. ${faixaDaCasa58(c.v) >= 3 ? 'Dinheiro para estudar o que quisesse, a casa tem de sobra.' : 'A casa nunca deixou isso de fora da conversa.'} ${gp(c, 'filho', 'Ele', 'Ela', 'Elu')} espera o que você vai dizer.`,
    opcoes: [
      {
        id: 'pagar', texto: c => `Oferecer pagar ${nomeDoCurso(c)} (${moeda(mensalidade(c))} por mês)`, comportamento: { familia: 2, generosidade: 1 },
        disponivel: c => custa(c, mensalidade(c) * 6, 'A mensalidade não cabe na conta.'),
        consequencia: c => `Pedidos assim são aceitos ${emDez(aceitaOferta58(c, 0.5))} (pesam a proximidade de vocês e o jeito ${gp(c, 'filho', 'dele', 'dela', 'delu')} para o estudo). Aceitando, a mensalidade passa a sair da sua conta por quatro anos.`,
        resolver: c => {
          fechar(c);
          if (c.r.chance(aceitaOferta58(c, 0.5))) return {
            texto: `${c.p.filho.nome} pensou duas noites e aceitou: ${nomeDoCurso(c)}, começando no próximo semestre.`, memoria: `Pagou a faculdade de ${c.p.filho.nome}, que não queria estudar e mudou de ideia.`, tom: 'bom',
            lembrar: ['filho', `Você ofereceu pagar ${nomeDoCurso(c)} quando ${gp(c, 'filho', 'ele', 'ela', 'elu')} não queria estudar.`, 'apoio'],
            efeito: () => { c.v.fatos[`fil_quer_${k(c)}`] = 1; c.v.fatos[`fil_curso_${k(c)}`] = idxDoCurso(c); c.p.filho.estudo = { curso: nomeDoCurso(c), paga: 'familia', tFim: c.v.t + 48, nivel: 'superior' }; c.v.fatos[`paga_faculdade_${k(c)}`] = mensalidade(c); if (c.p.filho.vida) c.p.filho.vida.parouDeEstudar = false; prox(c, 'filho', 8); }
          };
          return {
            texto: `${c.p.filho.nome} agradeceu e disse que não: "não é dinheiro, é que não é para mim agora". Ficou sabendo que a porta está aberta.`, memoria: `Ofereceu pagar a faculdade de ${c.p.filho.nome}, que preferiu trabalhar.`,
            lembrar: ['filho', 'Você ofereceu pagar a faculdade; a escolha de não ir foi sua.', 'apoio'], efeito: () => { foiTrabalhar(c); prox(c, 'filho', 3); }
          };
        }
      },
      {
        id: 'capital', texto: c => `Dar ${moeda(capitalDoComeco58(c))} para ${gp(c, 'filho', 'ele', 'ela', 'elu')} começar um negócio`, comportamento: { generosidade: 2 },
        disponivel: c => (faixaDaCasa58(c.v) >= 2 ? custa(c, capitalDoComeco58(c), 'A casa não tem esse dinheiro para pôr num começo.') : 'A casa não tem folga para bancar um negócio.'),
        consequencia: c => `${moeda(capitalDoComeco58(c))} saem da sua conta. De cada 10 começos assim, 6 se firmam: ${c.p.filho.nome} vira ${gp(c, 'filho', 'dono', 'dona', 'done')} do próprio negócio. Nos outros 4, o dinheiro acaba e ${gp(c, 'filho', 'ele', 'ela', 'elu')} vai procurar emprego.`,
        resolver: c => {
          fechar(c);
          const valor = capitalDoComeco58(c);
          const firmou = c.r.chance(clamp(0.6 + (c.p.filho.vida?.aptidao ?? 0) * 0.2, 0.3, 0.85));
          return {
            texto: firmou ? `${c.p.filho.nome} alugou um ponto, errou no primeiro semestre e acertou no segundo. O negócio se firmou.` : `${c.p.filho.nome} abriu, tentou e fechou em um ano e meio. Disse que aprendeu mais ali do que em qualquer aula.`,
            memoria: firmou ? `Deu a ${c.p.filho.nome} o capital do primeiro negócio, que se firmou.` : `Deu a ${c.p.filho.nome} o capital de um negócio que não vingou.`, tom: firmou ? 'bom' : 'neutro',
            lembrar: ['filho', `Você pôs ${moeda(valor)} no começo ${gp(c, 'filho', 'dele', 'dela', 'delu')}.`, 'apoio'],
            efeito: () => {
              dinheiro(c, -valor); foiTrabalhar(c); prox(c, 'filho', firmou ? 10 : 6);
              if (firmou) { c.v.fatos[`fil58_negocio_${k(c)}`] = c.v.t; c.p.filho.ocupacaoId = undefined; c.p.filho.ocupacao = flex(c.p.filho.genero, 'dono do próprio negócio', 'dona do próprio negócio', 'done do próprio negócio'); c.p.filho.renda = Math.max(c.p.filho.renda, Math.round(valor * 0.035 / 10) * 10); c.p.filho.aperto = undefined; }
            }
          };
        }
      },
      {
        id: 'respeitar', texto: c => `Dizer que a vida é ${gp(c, 'filho', 'dele', 'dela', 'delu')}, e que a porta fica aberta`, comportamento: { empatia: 1 },
        consequencia: c => `Nada sai da conta. A proximidade sobe um pouco, e ${gp(c, 'filho', 'ele', 'ela', 'elu')} segue para o mercado de trabalho com o que estudou até aqui.`,
        resolver: c => { fechar(c); return { texto: `${c.p.filho.nome} respirou aliviad${gp(c, 'filho', 'o', 'a', 'e')}. Na semana seguinte já estava entregando currículo.`, memoria: null, lembrar: ['filho', 'Quando disse que não queria faculdade, você respeitou.', 'apoio'], efeito: () => { foiTrabalhar(c); prox(c, 'filho', 5); } }; }
      },
      {
        id: 'exigir', texto: 'Dizer que sem faculdade não tem conversa', comportamento: { empatia: -1 },
        consequencia: c => `Funciona ${emDez(aceitaOferta58(c, 0.25))}: ${gp(c, 'filho', 'ele', 'ela', 'elu')} presta o vestibular a contragosto. Nas outras, vai trabalhar do mesmo jeito, e a mágoa fica.`,
        resolver: c => {
          fechar(c);
          if (c.r.chance(aceitaOferta58(c, 0.25))) return { texto: `${c.p.filho.nome} bateu a porta do quarto e, um mês depois, se inscreveu no vestibular.`, memoria: null, lembrar: ['filho', 'A faculdade foi exigência sua.', 'conflito'], efeito: () => { c.v.fatos[`fil_quer_${k(c)}`] = 1; tensao(c, 'filho', 14); prox(c, 'filho', -4); } };
          return { texto: `${c.p.filho.nome} ouviu até o fim e disse que ia trabalhar assim mesmo. Passaram uns dias sem se falar.`, memoria: `Exigiu que ${c.p.filho.nome} fizesse faculdade, e não adiantou.`, tom: 'ruim', lembrar: ['filho', 'Você exigiu a faculdade, e a briga ficou.', 'conflito'], efeito: () => { foiTrabalhar(c); tensao(c, 'filho', 20); prox(c, 'filho', -8); } };
        }
      }
    ]
  },
  {
    id: 'par58_trabalho', tipo: 'decisao', idade: [25, 85], tema: 'amor', repetir: 8,
    papeis: { pessoa: P.conjuge },
    // A casa é rica, a outra pessoa ainda trabalha, e o que ela ganha é pouco perto do que a casa tem.
    quando: c => faixaDaCasa58(c.v) >= 3 && par(c).renda > 0 && c.v.fatos[`par58_parou_${par(c).id}`] === undefined && c.v.fatos[`par58_negocio_${par(c).id}`] === undefined && !(par(c).ocupacao ?? '').startsWith('aposentad'),
    titulo: c => `O trabalho de ${par(c).nome}`,
    texto: c => `${par(c).nome} chegou tarde de novo, largou as chaves e perguntou, meio rindo, por que ainda acorda às seis para ganhar ${moeda(par(c).renda)} por mês com o que a casa tem. Não era só piada.`,
    opcoes: [
      {
        id: 'parar', texto: c => `Dizer que ${gp(c, 'pessoa', 'ele', 'ela', 'elu')} pode parar quando quiser`, comportamento: { generosidade: 1 },
        consequencia: c => `${par(c).nome} decide. Parando, a renda ${gp(c, 'pessoa', 'dele', 'dela', 'delu')} sai da conta da casa (${moeda(par(c).renda)} por mês). Seis em cada dez vivem bem a mudança; quatro sentem falta do que faziam, e isso volta como conversa.`,
        resolver: c => {
          const bem = c.r.chance(0.6);
          return {
            texto: bem ? `${par(c).nome} pediu demissão no mês seguinte. Voltou a ter manhãs, e a casa ganhou outra cara.` : `${par(c).nome} parou. Nos primeiros meses foi um alívio; depois, as tardes ficaram compridas demais.`,
            memoria: `${par(c).nome} deixou de trabalhar: a casa não precisava mais.`, tom: bem ? 'bom' : 'neutro', lembrar: ['pessoa', 'Parou de trabalhar quando a casa já não precisava, e a decisão foi de quem parou.', 'apoio'],
            efeito: () => { c.v.fatos[`par58_parou_${par(c).id}`] = c.v.t; par(c).renda = 0; par(c).ocupacaoId = undefined; par(c).ocupacao = 'não trabalha fora, por escolha'; par(c).aperto = undefined; envolvimento(c, 'pessoa', bem ? 8 : 2); tensao(c, 'pessoa', bem ? -8 : 6); feliz(c, bem ? 3 : 0); }
          };
        }
      },
      {
        id: 'negocio', texto: c => `Oferecer ${moeda(capitalDoPar58(c))} para ${gp(c, 'pessoa', 'ele', 'ela', 'elu')} abrir o que sempre quis`, comportamento: { generosidade: 2 },
        disponivel: c => custa(c, capitalDoPar58(c), 'A conta não cobre esse capital.'),
        consequencia: c => `${moeda(capitalDoPar58(c))} saem da sua conta. Sete em cada dez negócios assim se firmam e passam a render para a casa; nos outros três, o capital se perde e ${par(c).nome} volta a procurar o que fazer.`,
        resolver: c => {
          const valor = capitalDoPar58(c);
          const firmou = c.r.chance(0.7);
          return {
            texto: firmou ? `${par(c).nome} largou o emprego e abriu as portas em seis meses. Um ano depois, o negócio se pagava.` : `${par(c).nome} abriu, lutou dois anos e fechou. Disse que precisava ter tentado.`,
            memoria: firmou ? `Pôs o capital no negócio de ${par(c).nome}, que se firmou.` : `Pôs o capital no negócio de ${par(c).nome}, que não vingou.`, tom: firmou ? 'bom' : 'neutro', lembrar: ['pessoa', `Você pôs ${moeda(valor)} no negócio que sempre foi o sonho.`, 'apoio'],
            efeito: () => {
              dinheiro(c, -valor); envolvimento(c, 'pessoa', firmou ? 10 : 6); tensao(c, 'pessoa', -6);
              if (firmou) { c.v.fatos[`par58_negocio_${par(c).id}`] = c.v.t; par(c).ocupacaoId = undefined; par(c).ocupacao = flex(par(c).genero, 'dono do próprio negócio', 'dona do próprio negócio', 'done do próprio negócio'); par(c).renda = Math.round(valor * 0.03 / 10) * 10; }
              else { c.v.fatos[`par58_parou_${par(c).id}`] = c.v.t; par(c).renda = 0; par(c).ocupacaoId = undefined; par(c).ocupacao = 'não trabalha fora, por escolha'; }
            }
          };
        }
      },
      {
        id: 'seguir', texto: c => `Dizer que o trabalho é ${gp(c, 'pessoa', 'dele', 'dela', 'delu')}, e a escolha também`, comportamento: { empatia: 1 },
        consequencia: () => 'Nada muda na conta. O assunto volta daqui a alguns anos.',
        resolver: c => ({ texto: `${par(c).nome} riu, disse que no fundo gosta do que faz, e foi dormir.`, memoria: null, efeito: () => { envolvimento(c, 'pessoa', 2); } })
      },
      {
        id: 'cobrar', texto: 'Dizer que todo mundo em casa trabalha, com dinheiro ou sem', comportamento: { empatia: -1 },
        consequencia: () => 'A tensão sobe (+14). O assunto volta.',
        resolver: c => ({ texto: `${par(c).nome} não respondeu. Pegou as chaves de volta e saiu da sala.`, memoria: null, lembrar: ['pessoa', 'Quis parar de trabalhar; você disse que não era hora.', 'conflito'], efeito: () => { tensao(c, 'pessoa', 14); envolvimento(c, 'pessoa', -4); estresse(c, 2); } })
      }
    ]
  },
  {
    id: 'casa58_padrao', tipo: 'decisao', idade: [18, 95], tema: 'casa', repetir: 10,
    quando: c => faixaDaCasa58(c.v) >= 3 && (c.v.financas.estilo === 'modesto' || c.v.financas.estilo === 'apertado') && c.v.moradia.tipo !== 'pais' && !c.v.justica?.prisao,
    titulo: 'O padrão da casa',
    texto: c => `A casa tem muito mais do que gasta. O mês custa ${moeda(gastoDoMes(c.v))}; no padrão ${faixaDaCasa58(c.v) >= 4 ? 'folgado' : 'confortável'}, custaria ${moeda(gastoDoMes(c.v, faixaDaCasa58(c.v) >= 4 ? 'folgado' : 'confortavel'))}. Dá para viver como quem tem o que você tem.`,
    opcoes: [
      {
        id: 'subir', texto: c => `Subir para o padrão ${faixaDaCasa58(c.v) >= 4 ? 'folgado' : 'confortável'}`,
        consequencia: c => `O mês passa a custar ${moeda(gastoDoMes(c.v, faixaDaCasa58(c.v) >= 4 ? 'folgado' : 'confortavel'))}. Dá para voltar atrás em Dinheiro e lugares › Dinheiro.`,
        resolver: c => { const novo = faixaDaCasa58(c.v) >= 4 ? 'folgado' as const : 'confortavel' as const; return { texto: 'A geladeira mudou, as férias mudaram, e ninguém em casa reclamou.', memoria: 'Passou a viver no padrão que o dinheiro da casa permitia.', efeito: () => { c.v.financas.estilo = novo; feliz(c, 3); } }; }
      },
      {
        id: 'ficar', texto: 'Seguir como está',
        consequencia: () => 'Nada muda. O jogo volta a perguntar daqui a dez anos.',
        resolver: () => ({ texto: 'Dinheiro guardado também é um jeito de viver.', memoria: null })
      }
    ]
  }
];
