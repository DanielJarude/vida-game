/**
 * VIDA 42 · A MESA DA CARREIRA (modelo Mesa): os assuntos que chegam no começo de cada temporada para quem joga ou cria —
 * fora da fila geral do ano. Dois a quatro por ano, cada um com três ou quatro respostas que mexem no que a carreira
 * tem de vivo (a torcida, o vestiário, os fãs, o contrato, o nome, o dinheiro, a próxima temporada). Alguns são
 * histórias de vários anos (o arco): a resposta deste ano decide o assunto que volta no próximo.
 *
 * O que não se respondeu até o fim da temporada se resolve sozinho, pela última resposta (a de deixar para lá).
 */
import { celularNaEpoca } from '../eras/base/contexto';
import type { Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade } from '../nucleo';
import { concordarVoce, ge } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { somarAoNome } from '../sistemas/notoriedade';
import { pagar } from '../sistemas/dinheiro';
import { economiaLocal } from '../dados/lugares';
import { paisDaVida } from '../mundo/vida';
import { lesaoAtiva } from '../sistemas/lesoes';
import type { Art42, Assunto42, Esp42, TipoContrato42 } from './tipos42';
import { ano42, anoQueFecha42, anoTemporada42, c42De, marca42, mudar, nome42, vivos42 } from './comum42';
import { atletaAtivo42, esp42De } from './esporte/temporada42';
import { statusDaTorcida42 } from './esporte/torcida42';
import { art42De, artistaAtivo42, publicoDe42 } from './arte/arte42';
import { type Linguagem42 } from './arte/projeto42';
import { podeVoltar53, sortearVarios53 } from '../v53/vistos53';
import { haNovela, haTV } from '../sistemas/midias71';
import { novaProposta, receberDaCena71 } from '../sistemas/audiovisual';
import { tituloNovo } from '../sistemas/producoes';
import { portaReality70 } from '../sistemas/portas70';

/* ------------------------------------------------------------------ o contexto e os efeitos */

export interface Ctx { v: Vida; esp?: Esp42; art?: Art42; fam?: string; ling?: Linguagem42; nivel: number; ano: number; br: boolean }
export type Dados = Record<string, string | number>;
export interface Resposta42 { id: string; rotulo: string; efeito: string; fazer: (c: Ctx, d: Dados, r: Rng) => string }
export interface Montado42 { titulo: string; texto: string; opcoes: Resposta42[] }
export interface Modelo42 {
  id: string;
  /** VIDA 53: uma vez na vida (`v53/vistos53`). */
  unica?: boolean;
  /** VIDA 53: anos até voltar (o mínimo do jogo é seis). */
  espera?: number;
  area: 'esporte' | 'arte';
  /** Quando pode aparecer (fase 0). */
  quando: (c: Ctx) => boolean;
  /** O que o assunto guarda ao nascer. */
  dados?: (c: Ctx, r: Rng) => Dados;
  montar: (c: Ctx, d: Dados, fase: number) => Montado42;
  peso?: number;
}

const escala = (v: Vida, base: number) => Math.round(base * economiaLocal(v.moradia.municipioId).custo / 100) * 100;
const din = (v: Vida, n: number) => { if (n >= 0) v.financas.conta += n; else pagar(v, -n); return n; };
const R = (n: number) => n.toLocaleString('pt-BR');
const tor = (c: Ctx, d: number) => { if (c.esp) c.esp.torcida = mudar(c.esp.torcida, d); };
const mor = (c: Ctx, d: number) => { if (c.esp) c.esp.moral = mudar(c.esp.moral, d); };
const conf = (c: Ctx, d: number) => { if (c.esp) c.esp.confianca = mudar(c.esp.confianca, d); };
const fas = (c: Ctx, d: number) => { if (c.art) c.art.fas = mudar(c.art.fas, d); };
const grupo = (c: Ctx, d: number, re?: RegExp) => { for (const p of vivos42(c.esp?.grupo ?? c.art?.grupo ?? [])) if (!re || re.test(p.papel)) p.relacao = mudar(p.relacao, d); };
const estresse = (c: Ctx, d: number) => { c.v.mente.estresse = clamp(c.v.mente.estresse + d); };
const bonus = (c: Ctx, k: 'nota' | 'critica' | 'publico', d: number) => {
  const cc = c42De(c.v);
  const b = cc.bonus && cc.bonus.ano === c.ano ? cc.bonus : { ano: c.ano };
  b[k] = Math.round(((b[k] ?? 0) + d) * 100) / 100;
  cc.bonus = b;
};
const arco = (c: Ctx, id: string, fase: number, daqui: number, dados?: Dados) => { c42De(c.v).arcos[id] = { fase, volta: c.ano + daqui, ...(dados ? { dados } : {}) }; };
const op = (id: string, rotulo: string, efeito: string, fazer: Resposta42['fazer']): Resposta42 => ({ id, rotulo, efeito, fazer });

/* ------------------------------------------------------------------ os assuntos do esporte */

const coletivo = (c: Ctx) => c.fam === 'coletivo';
const clube = (c: Ctx) => c.esp?.clube ?? 'o clube';

const ESPORTE: Modelo42[] = [
  {
    id: 'torcida_renovacao', area: 'esporte', quando: c => coletivo(c) && (c.esp?.torcida ?? 0) >= 70, peso: 3,
    montar: c => ({
      titulo: 'A torcida pede a renovação', texto: `Faixa na arquibancada, campanha nas redes: a torcida do ${clube(c)} quer você até o fim da carreira. A diretoria esperava para negociar depois — agora tem pressa.`,
      opcoes: [
        op('renovar_ja', 'Renovar já, sem esticar a corda', 'A torcida vira família; você deixa dinheiro na mesa.', c => { tor(c, 8); mor(c, 4); return 'Você renovou na hora. A torcida cantou o seu nome no jogo seguinte.'; }),
        op('valorizar', 'Usar o apelo para pedir mais', 'Um aumento — e um pouco de desgaste.', (c, _d, r) => { const n = din(c.v, escala(c.v, 9000)); tor(c, r.chance(0.5) ? -4 : 2); return `A diretoria cedeu: luvas de ${R(n)}. Parte da torcida achou que foi ganância.`; }),
        op('esperar', 'Deixar para o fim da temporada', 'Nada muda agora.', () => 'Você disse que o foco é o campo. A conversa ficou para depois.')
      ]
    })
  },
  {
    id: 'torcida_protesto', area: 'esporte', quando: c => coletivo(c) && (c.esp?.torcida ?? 100) <= 32, peso: 3,
    montar: c => ({
      titulo: 'Protesto no CT', texto: `Uma organizada foi ao centro de treinamento do ${clube(c)} cobrar o elenco — e o seu nome estava na faixa.`,
      opcoes: [
        op('conversar', 'Descer e conversar com eles', 'Pode virar o jogo; pode virar briga.', (c, _d, r) => { if (r.chance(0.6)) { tor(c, 12); mor(c, 3); return 'Você desceu, ouviu, falou. Saíram aplaudindo — ainda desconfiados.'; } tor(c, -4); estresse(c, 8); return 'A conversa esquentou; a segurança teve de entrar.'; }),
        op('treinar', 'Responder no treino, calado', 'Mais esforço; a cabeça pesa.', c => { conf(c, 4); estresse(c, 5); bonus(c, 'nota', 0.1); return 'Você treinou dobrado e não disse nada. O vestiário notou.'; }),
        op('reclamar', 'Reclamar publicamente da pressão', 'A imprensa gosta; a torcida não.', c => { tor(c, -8); somarAoNome(c.v, 'esporte', 1); return 'A entrevista rodou o país. A arquibancada respondeu com vaia.'; }),
        op('ignorar', 'Ignorar', 'A pressão fica.', c => { mor(c, -4); return 'Você não apareceu. O protesto acabou sozinho; a desconfiança, não.'; })
      ]
    })
  },
  {
    id: 'torcida_homenagem', area: 'esporte', quando: c => (c.esp?.torcida ?? 0) >= 85 && !!c.esp?.torcidas?.[c.esp.clube ?? '']?.apelido,
    dados: c => ({ apelido: c.esp!.torcidas![c.esp!.clube!].apelido ?? '' }),
    montar: (_c, d) => ({
      titulo: 'A homenagem da torcida', texto: `A torcida quer pintar um mural seu na rua do estádio — "${d.apelido}" em letras enormes.`,
      opcoes: [
        op('ir', 'Ir à inauguração com a família', 'Um dia que fica para sempre.', (c, d) => { tor(c, 3); mor(c, 6); marca42(c.v, `O mural na rua do estádio: "${d.apelido}".`); return 'Você foi. Chorou. Assinou a parede.'; }),
        op('discreto', 'Agradecer de longe', 'A humildade também conta.', c => { tor(c, 1); return 'Um vídeo curto de agradecimento. A torcida entendeu.'; })
      ]
    })
  },
  {
    id: 'imprensa', area: 'esporte', quando: () => true,
    montar: () => ({
      titulo: 'A pergunta que ninguém queria', texto: 'Na coletiva, um repórter pergunta se você está acima do técnico — "dizem que você manda no time".',
      opcoes: [
        op('defender', 'Defender o técnico', 'O vestiário gosta.', c => { grupo(c, 5, /técnico|coach|córner/); return 'Você fechou com o técnico. A pergunta morreu ali.'; }),
        op('ironia', 'Responder com ironia', 'O vídeo viraliza.', c => { somarAoNome(c.v, 'esporte', 1.2); grupo(c, -4, /técnico|coach/); return 'A resposta virou meme. O técnico não riu.'; }),
        op('sair', 'Levantar e sair', 'Polêmica garantida.', c => { tor(c, -3); estresse(c, -2); return 'Você levantou e saiu. Foi a manchete do dia.'; })
      ]
    })
  },
  {
    id: 'patrocinio', area: 'esporte', quando: c => c.nivel >= 3,
    dados: (c, r) => ({ marca: r.pick(c.fam === 'esports' ? ['uma marca de periféricos', 'uma bebida energética', 'uma cadeira gamer'] : ['uma marca de chuteiras', 'uma marca de material esportivo', 'um banco digital', 'uma bebida esportiva']), valor: escala(c.v, 6000 + c.nivel * 4000) }),
    montar: (_c, d) => ({
      titulo: 'Um patrocínio pessoal', texto: `${String(d.marca).charAt(0).toUpperCase()}${String(d.marca).slice(1)} quer o seu rosto. ${R(+d.valor)} por ano — e três dias por mês de campanha.`,
      opcoes: [
        op('aceitar', 'Aceitar', 'Dinheiro e nome; menos descanso.', (c, d) => { din(c.v, +d.valor); somarAoNome(c.v, 'esporte', 1); estresse(c, 4); return `Contrato assinado com ${d.marca}.`; }),
        op('negociar', 'Negociar menos dias de campanha', 'Menos dinheiro, o corpo agradece.', (c, d, r) => { if (r.chance(0.65)) { din(c.v, Math.round(+d.valor * 0.7 / 100) * 100); return 'Aceitaram: menos dinheiro, menos tempo fora do treino.'; } return 'Não aceitaram. Ficou para outra vez.'; }),
        op('recusar', 'Recusar: o foco é o jogo', 'Nada muda.', c => { conf(c, 2); return 'Você recusou. O técnico gostou de ouvir.'; })
      ]
    })
  },
  {
    id: 'exterior', area: 'esporte', quando: c => c.nivel >= 3 && (c.fam === 'coletivo' || c.fam === 'esports') && idade(c.v) <= 30, peso: 2,
    dados: (c, r) => ({ pais: c.fam === 'esports' ? r.pick(['a Europa', 'a Coreia', 'a América do Norte']) : r.pick(['Portugal', 'a Espanha', 'a Itália', 'a Alemanha', 'o Japão', 'a Arábia Saudita', 'os Estados Unidos']) }),
    montar: (c, d, fase) => fase === 0 ? {
      titulo: 'Uma sondagem de fora', texto: `Um empresário liga: um clube de ${d.pais} está de olho. "Ainda não é proposta. Mas pode ser — se você jogar bem este ano."`,
      opcoes: [
        op('interesse', 'Mostrar interesse', 'A sondagem volta no ano que vem — e o clube atual sabe.', (c, d) => { tor(c, -3); arco(c, 'exterior', 1, 1, d); return 'O empresário vai trabalhar. Alguém vazou para a imprensa.'; }),
        op('fechar', 'Dizer que está feliz aqui', 'A torcida gosta.', c => { tor(c, 5); return 'Você disse que fica. A torcida guardou a frase.'; }),
        op('silencio', 'Não responder', 'Nada muda.', () => 'Você deixou o telefone tocar.')
      ]
    } : {
      titulo: `A proposta de ${d.pais}`, texto: `A sondagem virou proposta: o clube de ${d.pais} oferece um contrato grande. ${clube(c)} quer você — mas aceita vender.`,
      opcoes: [
        op('ir', 'Pedir para ir', 'Dinheiro e vitrine; a torcida pode não perdoar.', (c, d) => { const n = din(c.v, escala(c.v, 30000)); tor(c, (c.esp?.torcida ?? 0) >= 70 ? -6 : -2); marca42(c.v, `A proposta de ${d.pais}: você pediu para ir.`); return `Você pediu para sair. Luvas de ${R(n)} — e a mudança começa na janela.`; }),
        op('ficar', 'Ficar e ser ídolo', 'A torcida nunca esquece quem ficou.', c => { tor(c, 12); mor(c, 4); return 'Você recusou. No jogo seguinte, a arquibancada inteira de pé.'; }),
        op('aumento', 'Usar a proposta para renovar melhor', 'Um aumento; o clube não esquece.', c => { const n = din(c.v, escala(c.v, 12000)); grupo(c, -2, /técnico/); return `Renovou com aumento (${R(n)} de luvas).`; })
      ]
    }
  },
  {
    id: 'selecao', area: 'esporte', quando: c => c.nivel >= 4 && c.fam !== 'esports' && idade(c.v) <= 34,
    montar: () => ({
      titulo: 'A convocação', texto: 'O seu nome saiu na lista da seleção para os amistosos. Viagem longa, no meio da temporada do clube.',
      opcoes: [
        op('ir', 'Ir com tudo', 'O nome no país; o corpo cansa.', (c, _d, r) => { somarAoNome(c.v, 'esporte', 2.5); estresse(c, 5); if (r.chance(0.3)) bonus(c, 'nota', -0.1); marca42(c.v, 'Convocado para a seleção.'); return 'Você vestiu a camisa da seleção. A família assistiu de pé.'; }),
        op('dispensa', 'Pedir dispensa pelo clube', 'O clube agradece; a imprensa estranha.', c => { tor(c, 4); somarAoNome(c.v, 'esporte', -0.5); return 'Você pediu dispensa. O clube agradeceu em nota oficial.'; })
      ]
    })
  },
  {
    id: 'infiltracao', area: 'esporte', quando: c => !!lesaoAtiva(c.v) && c.fam !== 'esports', peso: 3,
    montar: () => ({
      titulo: 'Jogar no sacrifício?', texto: 'O departamento médico diz que dá para jogar com uma infiltração. O técnico pergunta. A decisão é sua.',
      opcoes: [
        op('infiltrar', 'Infiltrar e jogar', 'Ajuda agora; o corpo cobra depois.', (c, _d, r) => { bonus(c, 'nota', 0.15); tor(c, 4); if (c.v.corpo) c.v.corpo.forma = clamp(c.v.corpo.forma - (r.chance(0.4) ? 8 : 3)); return 'Você jogou com a infiltração. A torcida viu a raça; o joelho vai lembrar.'; }),
        op('parar', 'Parar e tratar direito', 'Perde jogos; ganha anos.', c => { bonus(c, 'nota', -0.1); conf(c, -2); return 'Você parou. O corpo agradece; a vaga, não.'; })
      ]
    })
  },
  {
    id: 'festa', area: 'esporte', quando: c => idade(c.v) <= 32,
    montar: () => ({
      titulo: 'O vídeo da festa', texto: 'Um vídeo seu numa festa, de madrugada, na véspera de treino, está rodando nos grupos.',
      opcoes: [
        op('desculpas', 'Pedir desculpas', 'Passa logo.', c => { tor(c, -1); grupo(c, 2, /técnico|coach/); return 'Desculpas públicas. Em uma semana ninguém lembrava.'; }),
        op('vida', 'Dizer que é vida pessoal', 'Parte apoia, parte não.', (c, _d, r) => { tor(c, r.chance(0.5) ? -5 : 1); return 'Você disse que a sua folga é sua. Dividiu opiniões.'; }),
        op('nada', 'Não falar nada', 'A multa vem do clube.', c => { const n = din(c.v, -escala(c.v, 2000)); grupo(c, -4, /técnico|coach|capitã/); return `O clube multou (${R(-n)}).`; })
      ]
    })
  },
  {
    id: 'rival', area: 'esporte', quando: c => !!c.esp?.rival,
    dados: c => ({ nome: c.esp!.rival!.nome }),
    montar: (_c, d) => ({
      titulo: 'A provocação do rival', texto: `${d.nome} disse numa entrevista que você "ainda não ganhou nada de verdade".`,
      opcoes: [
        op('responder', 'Responder à altura', 'O próximo confronto vira guerra.', c => { somarAoNome(c.v, 'esporte', 1); bonus(c, 'nota', 0.05); estresse(c, 4); return 'Você respondeu. O próximo encontro já tem trailer.'; }),
        op('elogiar', 'Elogiar o rival', 'Classe; a imprensa adora.', c => { somarAoNome(c.v, 'esporte', 0.5); conf(c, 2); return 'Você elogiou. A frase desarmou a polêmica.'; }),
        op('ignorar', 'Ignorar', 'Nada muda.', () => 'Você não respondeu.')
      ]
    })
  },
  {
    id: 'jovem', area: 'esporte', quando: c => c.fam === 'coletivo' && idade(c.v) >= 27,
    montar: () => ({
      titulo: 'O garoto da base', texto: 'Um garoto que acabou de subir pede conselho: tem proposta de um empresário que quer 20% de tudo.',
      opcoes: [
        op('orientar', 'Orientar e indicar o seu advogado', 'O vestiário vê o líder.', c => { grupo(c, 5); conf(c, 2); return 'Você sentou com ele e explicou cada cláusula.'; }),
        op('empresario', 'Apresentar o seu empresário', 'Ele ganha um agente; você, uma comissão.', c => { din(c.v, escala(c.v, 1500)); return 'O seu empresário assinou com ele. Pingou uma comissão.'; }),
        op('nada', 'Dizer que não se mete', 'Nada muda.', c => { grupo(c, -2, /jovem/); return 'Ele assinou sozinho.'; })
      ]
    })
  },
  {
    id: 'manipulacao', area: 'esporte', quando: c => c.nivel <= 3, peso: 0.6,
    dados: c => ({ valor: escala(c.v, 15000) }),
    montar: (_c, d) => ({
      titulo: 'Uma oferta estranha', texto: `Alguém que você mal conhece oferece ${R(+d.valor)} para um "detalhe" num jogo: um cartão, um escanteio, um set perdido.`,
      opcoes: [
        op('denunciar', 'Denunciar ao clube e à federação', 'O certo; e um susto.', c => { somarAoNome(c.v, 'esporte', 1.5); estresse(c, 6); marca42(c.v, 'Você denunciou uma tentativa de manipulação de resultado.'); return 'Você denunciou. A investigação começou — e o seu nome saiu como quem disse não.'; }),
        op('recusar', 'Recusar e ficar quieto', 'Ninguém fica sabendo.', () => 'Você disse não e bloqueou o número.'),
        op('aceitar', 'Aceitar', 'Dinheiro — e um risco que não acaba.', (c, d, r) => { din(c.v, +d.valor); c.v.fatos['manipulacao42'] = c.v.t; if (r.chance(0.3)) { tor(c, -30); somarAoNome(c.v, 'esporte', -4); escrever(c.v, { texto: 'A manipulação veio à tona. O seu nome está no inquérito.', relevancia: 'marco', tema: 'trabalho', tom: 'ruim' }); return 'Veio à tona. O seu nome está no inquérito.'; } return 'Você fez o "detalhe". Ninguém percebeu — por enquanto.'; })
      ]
    })
  },
  {
    // VIDA 66: quem usa a braçadeira cobra pelo caminho do capitão (`v66/esporte/capitao66`), com o dinheiro de verdade.
    id: 'salario_atrasado', area: 'esporte', quando: c => c.fam === 'coletivo' && c.nivel <= 3 && !c.v.caminhos.esporte?.capitao,
    montar: () => ({
      titulo: 'Três meses sem salário', texto: 'O clube atrasou de novo. O elenco quer fazer greve no próximo treino.',
      opcoes: [
        op('greve', 'Aderir à greve', 'O grupo fica junto; a torcida divide.', (c, _d, r) => { grupo(c, 6); tor(c, -3); if (r.chance(0.6)) { din(c.v, escala(c.v, 3000)); return 'Funcionou: o clube pagou parte do atrasado.'; } return 'O clube não pagou — e ainda ameaçou punir.'; }),
        op('liderar', 'Negociar em nome do grupo', 'O líder do vestiário.', c => { grupo(c, 8); grupo(c, -5, /técnico/); return 'Você foi à diretoria em nome de todos.'; }),
        op('treinar', 'Treinar normalmente', 'Fica bem com a diretoria.', c => { grupo(c, -6); return 'Você treinou. O grupo anotou.'; })
      ]
    })
  },
  {
    id: 'documentario', area: 'esporte', quando: c => c.nivel >= 3, peso: 0.8,
    montar: (_c, _d, fase) => fase === 0 ? {
      titulo: 'Um documentário sobre você', texto: 'Uma plataforma quer acompanhar a sua temporada inteira — câmeras no vestiário, em casa, no hospital se precisar.',
      opcoes: [
        op('aceitar', 'Aceitar', 'Estreia no ano que vem; a temporada fica exposta.', c => { estresse(c, 6); grupo(c, -2); arco(c, 'documentario', 1, 1); return 'As câmeras chegaram. O vestiário estranhou no começo.'; }),
        op('recusar', 'Recusar', 'Nada muda.', () => 'Você preferiu a privacidade.')
      ]
    } : {
      titulo: 'A estreia do documentário', texto: 'O documentário estreia. Você pode ver antes — e pedir cortes.',
      opcoes: [
        op('cortes', 'Pedir para cortar as cenas difíceis', 'Sai mais bonito; menos verdadeiro.', c => { somarAoNome(c.v, 'esporte', 1.5); return 'Saiu bonito. A crítica achou chapa-branca.'; }),
        op('verdade', 'Deixar como está', 'O público conhece você de verdade.', c => { somarAoNome(c.v, 'esporte', 3); tor(c, 4); marca42(c.v, 'O documentário da sua temporada estreou — sem cortes.'); return 'Saiu inteiro, com as lágrimas e as brigas. Muita gente passou a torcer por você.'; })
      ]
    }
  },
  {
    id: 'luta_ultima_hora', area: 'esporte', quando: c => c.fam === 'luta',
    dados: (c, r) => ({ nome: nome42(c.v, `substituto_${c.ano}_${r.int(0, 99)}`, 28, 'masculino'), valor: escala(c.v, 7000 + c.nivel * 3000) }),
    montar: (_c, d) => ({
      titulo: 'Uma luta de última hora', texto: `O adversário de ${d.nome} se machucou: a promotora oferece a luta a você, em duas semanas, com bolsa de ${R(+d.valor)}.`,
      opcoes: [
        op('aceitar', 'Aceitar sem camp completo', 'A promotora lembra quem salvou o card.', (c, d, r) => { din(c.v, +d.valor); if (c.esp?.cartel) c.esp.cartel.ranking = Math.max(1, c.esp.cartel.ranking - (r.chance(0.5) ? 3 : -2)); return 'Você aceitou. A promotora anotou o favor.'; }),
        op('recusar', 'Recusar: luta sem camp é loteria', 'Nada muda.', () => 'Você recusou. Outro aceitou.')
      ]
    })
  },
  {
    id: 'circuito_tecnico', area: 'esporte', quando: c => c.fam === 'circuito',
    dados: (c, r) => ({ nome: nome42(c.v, `tecnico_estrangeiro_${c.ano}_${r.int(0, 99)}`, 50) }),
    montar: (_c, d) => ({
      titulo: 'Um técnico de fora', texto: `${d.nome}, que treinou medalhistas, aceita trabalhar com você — se você treinar fora do país metade do ano.`,
      opcoes: [
        op('ir', 'Ir treinar fora', 'Mais nível; longe de casa.', c => { bonus(c, 'nota', 0.2); estresse(c, 6); grupo(c, -5, /técnico/); return 'Você fez as malas. O técnico antigo ficou magoado.'; }),
        op('ficar', 'Ficar com o seu técnico', 'A equipe agradece.', c => { grupo(c, 8, /técnico/); return 'Você ficou com quem começou com você.'; })
      ]
    })
  },
  {
    id: 'esports_stream', area: 'esporte', quando: c => c.fam === 'esports',
    dados: c => ({ valor: escala(c.v, 5000) }),
    montar: (_c, d) => ({
      titulo: 'Uma proposta de streaming', texto: `Uma plataforma oferece ${R(+d.valor)} por ano para você abrir live quatro noites por semana.`,
      opcoes: [
        op('aceitar', 'Aceitar', 'A comunidade cresce; o treino diminui.', (c, d) => { din(c.v, +d.valor); tor(c, 6); bonus(c, 'nota', -0.1); return 'As lives começaram. O chat lota.'; }),
        op('pouco', 'Fazer live só nos fins de semana', 'Um meio-termo.', (c, d) => { din(c.v, Math.round(+d.valor * 0.4 / 100) * 100); tor(c, 2); return 'Live de sábado e domingo.'; }),
        op('recusar', 'Recusar: o foco é o campeonato', 'O coach gosta.', c => { grupo(c, 4, /coach/); return 'Você recusou.'; })
      ]
    })
  },
  {
    id: 'esports_burnout', area: 'esporte', quando: c => c.fam === 'esports' && c.v.mente.estresse >= 55, peso: 2,
    montar: () => ({
      titulo: 'Doze horas por dia', texto: 'O bootcamp chegou a doze horas por dia. Você dorme mal, as mãos doem, o humor sumiu.',
      opcoes: [
        op('pausa', 'Pedir uma pausa de duas semanas', 'O corpo volta; a vaga balança.', c => { estresse(c, -15); bonus(c, 'nota', -0.05); return 'Duas semanas fora. Voltou outra pessoa.'; }),
        op('psicologo', 'Pedir um psicólogo para a org', 'Todo o time ganha.', c => { estresse(c, -8); grupo(c, 5); return 'A org contratou um psicólogo. O time inteiro agradeceu.'; }),
        op('aguentar', 'Aguentar', 'Até quando?', c => { estresse(c, 6); bonus(c, 'nota', 0.05); return 'Você aguentou.'; })
      ]
    })
  },
  {
    id: 'redes', area: 'esporte', quando: c => c.ano >= 2010,
    montar: () => ({
      titulo: 'A onda de ataques nas redes', texto: 'Depois de um erro, milhares de mensagens de ódio — algumas contra a sua família.',
      opcoes: [
        op('policia', 'Registrar boletim e expor', 'Gente se solidariza.', c => { tor(c, 4); somarAoNome(c.v, 'esporte', 0.8); return 'Você expôs as mensagens. A onda de apoio foi maior que a de ódio.'; }),
        op('sair', 'Sair das redes por um tempo', 'A cabeça agradece.', c => { estresse(c, -6); return 'Você apagou o aplicativo do celular.'; }),
        op('responder', 'Responder um por um', 'Não acaba bem.', c => { estresse(c, 8); tor(c, -2); return 'Você respondeu. Virou outra briga.'; })
      ]
    })
  },
  {
    id: 'projeto_social', area: 'esporte', quando: c => c.nivel >= 3 && idade(c.v) >= 24,
    montar: () => ({
      titulo: 'Um projeto no bairro onde você cresceu', texto: 'Uma ONG pede o seu nome (e algum dinheiro) para uma escolinha no seu bairro de infância.',
      opcoes: [
        op('bancar', 'Bancar o projeto', 'Custa; fica.', c => { const n = din(c.v, -escala(c.v, 6000)); tor(c, 5); somarAoNome(c.v, 'esporte', 1); marca42(c.v, 'A escolinha no bairro onde você cresceu.'); return `Você bancou (${R(-n)}). A placa tem o seu nome.`; }),
        op('nome', 'Emprestar só o nome e ir à inauguração', 'Ajuda pouco; aparece.', c => { tor(c, 2); return 'Você foi, tirou fotos, prometeu voltar.'; }),
        op('nao', 'Não agora', 'Nada muda.', () => 'Você disse que não era o momento.')
      ]
    })
  }
];

/* ------------------------------------------------------------------ os assuntos da arte */

const casasDeContrato = (ling: Linguagem42): { tipo: TipoContrato42; nome: string; royalties: number; controle: number; adiantamento: number; anos: number }[] =>
  ling === 'musica' ? [
    { tipo: 'selo', nome: 'um selo independente', royalties: 0.45, controle: 0.15, adiantamento: 4000, anos: 2 },
    { tipo: 'gravadora', nome: 'uma gravadora multinacional', royalties: 0.18, controle: 0.6, adiantamento: 25000, anos: 4 }
  ] : ling === 'escrita' ? [
    { tipo: 'editora_pequena', nome: 'uma editora pequena', royalties: 0.1, controle: 0.1, adiantamento: 2000, anos: 3 },
    { tipo: 'editora_grande', nome: 'uma editora grande', royalties: 0.12, controle: 0.4, adiantamento: 15000, anos: 3 }
  ] : ling === 'cena' ? [
    { tipo: 'companhia', nome: 'uma companhia de teatro', royalties: 0.4, controle: 0.2, adiantamento: 3000, anos: 2 },
    { tipo: 'emissora', nome: 'uma emissora de TV (contrato fixo de elenco)', royalties: 0.3, controle: 0.5, adiantamento: 20000, anos: 3 }
  ] : [
    { tipo: 'companhia', nome: 'uma companhia de dança estável', royalties: 0.4, controle: 0.3, adiantamento: 6000, anos: 3 }
  ];

const assinar = (c: Ctx, k: number, mais = 0): string => {
  const o = casasDeContrato(c.ling!)[k];
  const adiant = escala(c.v, o.adiantamento * (1 + mais));
  // VIDA 71: o contrato fixo de elenco é salário (dizia "% do que a obra render" e não pagava nada depois da assinatura).
  const fixo = o.tipo === 'emissora' ? escala(c.v, 26000 * (1 + mais)) : undefined;
  c.art!.contrato = { tipo: o.tipo, nome: o.nome, desde: c.ano, ate: c.ano + o.anos, royalties: o.royalties, controle: o.controle, adiantamento: adiant, ...(fixo ? { fixo } : {}) };
  if (c.ling === 'cena') { c.v.financas.conta += adiant; receberDaCena71(c.v, adiant, 0, `Contrato com ${o.nome}`); } else din(c.v, adiant);
  marca42(c.v, `Contrato com ${o.nome}.`);
  if (fixo) return `Assinado com ${o.nome}: ${R(adiant)} na assinatura e ${R(fixo)} por ano, até ${c.ano + o.anos}. Eles escolhem os papéis.`;
  return `Assinado com ${o.nome}: ${R(adiant)} de adiantamento, ${Math.round(o.royalties * 100)}% do que a obra render, até ${c.ano + o.anos}.`;
};

const VILAO71 = (v: Vida) => `${ge(v) === 'feminino' ? 'uma vilã cruel' : 'um vilão cruel'} ${haNovela(v) ? 'numa novela' : haTV(v) ? 'numa série' : 'num filme'}`;

const ARTE: Modelo42[] = [
  {
    id: 'contrato', area: 'arte', quando: c => !c.art?.contrato && publicoDe42(c.v) >= 20, peso: 3,
    montar: c => {
      const casas = casasDeContrato(c.ling!);
      const grande = publicoDe42(c.v) >= 45 && casas.length > 1 && (c.ling !== 'cena' || haTV(c.v));
      const o = casas[grande ? 1 : 0];
      return {
        titulo: `Uma proposta de ${o.nome}`, texto: `${o.nome.charAt(0).toUpperCase()}${o.nome.slice(1)} quer você: ${R(escala(c.v, o.adiantamento))} ${o.tipo === 'emissora' ? `na assinatura e ${R(escala(c.v, 26000))} por ano, por ${o.anos} anos` : `de adiantamento, ${Math.round(o.royalties * 100)}% do que a obra render`}${o.controle >= 0.4 ? ' — e eles opinam (muito) no trabalho' : ''}.`,
        opcoes: [
          op('assinar', 'Assinar', 'Alcance e dinheiro; menos liberdade.', c => assinar(c, grande ? 1 : 0)),
          op('negociar', 'Negociar o adiantamento', 'Pode subir; pode esfriar.', (c, _d, r) => r.chance(0.55) ? assinar(c, grande ? 1 : 0, 0.3) : 'Esfriaram. "Voltamos a conversar."'),
          op('independente', 'Seguir independente', 'Tudo seu — o risco também.', c => { fas(c, 2); return 'Você seguiu por conta própria.'; })
        ]
      };
    }
  },
  {
    id: 'censura', area: 'arte', quando: c => c.br && c.ano >= 1968 && c.ano <= 1985 && c.ling !== 'danca', peso: 3,
    montar: c => ({
      titulo: 'O carimbo do censor', texto: `O trabalho voltou da Censura Federal com um trecho vetado. "${c.ling === 'musica' ? 'A letra' : c.ling === 'escrita' ? 'O capítulo' : 'A cena'} atenta contra a moral e os bons costumes."`,
      opcoes: [
        op('metafora', 'Reescrever em metáfora', 'Passa; quem entende, entende.', c => { bonus(c, 'critica', 0.04); fas(c, 3); return 'Você reescreveu. O censor não entendeu; o público, sim.'; }),
        op('cortar', 'Cortar o trecho', 'Sai mutilado.', c => { bonus(c, 'critica', -0.03); return 'O trecho caiu.'; }),
        op('enfrentar', 'Manter e apresentar assim mesmo', 'Coragem — e risco real.', (c, _d, r) => { somarAoNome(c.v, 'arte', 2); if (r.chance(0.45)) { c.v.mente.estresse = clamp(c.v.mente.estresse + 20); escrever(c.v, { texto: concordarVoce(ge(c.v), 'Você foi levado para "prestar esclarecimentos".') + ' Voltou para casa dois dias depois.', relevancia: 'marco', tema: 'trabalho', tom: 'ruim' }); return 'Vieram buscar você para "prestar esclarecimentos".'; } marca42(c.v, 'Você enfrentou a censura — e o trabalho saiu inteiro.'); return 'Saiu inteiro. Virou símbolo.'; })
      ]
    })
  },
  {
    id: 'rouanet', area: 'arte', quando: c => c.br && c.ano >= 1991 && !!c.art?.projeto,
    dados: c => ({ titulo: c.art!.projeto!.titulo }),
    montar: (_c, d) => ({
      titulo: 'Inscrever o projeto na Lei Rouanet?', texto: `"${d.titulo ?? 'O projeto'}" pode ser inscrito na lei de incentivo: uma empresa patrocina e abate do imposto. Dá trabalho — e a prestação de contas é rigorosa.`,
      opcoes: [
        op('inscrever', 'Inscrever e captar', 'Dinheiro para o projeto; burocracia.', (c, _d, r) => { if (r.chance(0.55)) { const n = din(c.v, escala(c.v, 8000)); estresse(c, 4); return `Aprovado e captado: ${R(n)} para o projeto.`; } estresse(c, 3); return 'Aprovado — mas nenhuma empresa quis patrocinar.'; }),
        op('nao', 'Fazer com o próprio dinheiro', 'Nada muda.', () => 'Você seguiu sem a lei.')
      ]
    })
  },
  {
    id: 'jaba', area: 'arte', quando: c => c.ling === 'musica' && c.ano >= 1960 && c.ano < 2015,
    dados: c => ({ valor: escala(c.v, 5000) }),
    montar: (_c, d) => ({
      titulo: 'O jabá', texto: `Um programador de rádio sugere: com ${R(+d.valor)} "por fora", a sua música entra na programação de manhã.`,
      opcoes: [
        op('pagar', 'Pagar', 'A música toca. E se alguém descobrir?', (c, d, r) => { din(c.v, -(+d.valor)); bonus(c, 'publico', 0.05); if (r.chance(0.15)) { somarAoNome(c.v, 'arte', -1.5); return 'Tocou — e um jornal descobriu o esquema.'; } return 'A música começou a tocar de manhã.'; }),
        op('recusar', 'Recusar', 'A música não toca.', c => { fas(c, 1); return 'Você recusou.'; })
      ]
    })
  },
  {
    id: 'trilha', area: 'arte', quando: c => c.ling === 'musica' && c.br && c.ano >= 1970, peso: 1.2,
    montar: () => ({
      titulo: 'Uma música na trilha da novela', texto: 'A produção de uma novela quer uma música sua no tema de um casal.',
      opcoes: [
        op('ceder', 'Ceder a música', 'O país inteiro vai cantar.', c => { bonus(c, 'publico', 0.08); somarAoNome(c.v, 'arte', 2); din(c.v, escala(c.v, 3000)); marca42(c.v, 'Uma música sua virou tema de novela.'); return 'A música virou tema de novela. Toca em todo lugar.'; }),
        op('nova', 'Compor uma nova sob encomenda', 'Paga mais; é deles.', c => { din(c.v, escala(c.v, 8000)); bonus(c, 'critica', -0.02); return 'Você compôs sob encomenda. Pagou bem.'; }),
        op('nao', 'Recusar', 'Nada muda.', () => 'Você recusou.')
      ]
    })
  },
  {
    id: 'parceria', area: 'arte', quando: c => c.ling === 'musica' && publicoDe42(c.v) >= 30,
    dados: (c, r) => ({ nome: nome42(c.v, `astro_${c.ano}_${r.int(0, 99)}`, 35) }),
    montar: (_c, d) => ({
      titulo: 'Um dueto', texto: `${d.nome}, que está no topo, quer gravar com você.`,
      opcoes: [
        op('gravar', 'Gravar', 'Gente nova conhece você.', c => { bonus(c, 'publico', 0.06); fas(c, 5); return 'O dueto saiu. Os fãs dele viraram seus.'; }),
        op('impor', 'Gravar, mas do seu jeito', 'A crítica gosta; ele, nem tanto.', c => { bonus(c, 'critica', 0.05); bonus(c, 'publico', 0.02); return 'Ficou com a sua cara.'; }),
        op('nao', 'Recusar', 'Nada muda.', () => 'Você recusou.')
      ]
    })
  },
  {
    id: 'banda_solo', area: 'arte', quando: c => c.ling === 'musica' && vivos42(c.art?.grupo ?? []).some(p => p.relacao < 40 && /guitarra|baixo|bateria/.test(p.papel)), peso: 2,
    dados: c => { const p = vivos42(c.art!.grupo).filter(y => /guitarra|baixo|bateria/.test(y.papel)).sort((a, b) => a.relacao - b.relacao)[0]; return { id: p.id, nome: p.nome, papel: p.papel }; },
    montar: (c, d) => {
      // A pessoa guardada ao nascer o assunto (se já saiu, a resposta só conta a história).
      const p = c.art?.grupo.find(y => y.id === d.id) ?? { id: String(d.id), nome: String(d.nome), papel: String(d.papel), relacao: 0, desde: 0, saiu: c.v.t };
      return {
        titulo: `${p.nome} quer sair`, texto: `${p.nome} (${p.papel}) diz que quer seguir carreira própria — e que você "não deixa ninguém crescer".`,
        opcoes: [
          op('espaco', 'Dar mais espaço (uma música dele no disco)', 'Fica — e fica feliz.', c => { p.relacao = mudar(p.relacao, 18); bonus(c, 'critica', 0.01); return `${p.nome} ficou. A música dele entrou no disco.`; }),
          op('deixar', 'Deixar sair, com festa', 'Sai em paz.', c => { p.saiu = c.v.t; return `${p.nome} saiu. Teve show de despedida.`; }),
          op('brigar', 'Brigar', 'Sai brigado — e fala mal.', c => { p.saiu = c.v.t; fas(c, -4); return `${p.nome} saiu brigado e deu entrevista contra você.`; })
        ]
      };
    }
  },
  {
    id: 'critica', area: 'arte', quando: c => (c.art?.projetos.length ?? 0) > 0,
    montar: () => ({
      titulo: 'A crítica feroz', texto: 'O crítico mais lido do país escreveu que o seu último trabalho é "vazio, oportunista e mal-acabado".',
      opcoes: [
        op('responder', 'Responder em carta aberta', 'Polêmica; mais gente lê o texto.', c => { somarAoNome(c.v, 'arte', 1); bonus(c, 'critica', -0.02); return 'A carta rodou. O crítico respondeu. Virou novela.'; }),
        op('trabalho', 'Responder com o próximo trabalho', 'Mais cuidado no próximo.', c => { bonus(c, 'critica', 0.04); estresse(c, 3); return 'Você leu, guardou, e voltou a trabalhar.'; }),
        op('ignorar', 'Não ler mais crítica', 'Paz.', c => { estresse(c, -3); return 'Você parou de ler os jornais.'; })
      ]
    })
  },
  {
    id: 'comercial', area: 'arte', quando: c => publicoDe42(c.v) >= 35,
    dados: (c, r) => ({ marca: r.pick(['um banco', 'uma cerveja', celularNaEpoca(c.v) ? 'uma operadora de celular' : 'uma companhia telefônica', 'uma marca de cosméticos', 'uma rede de supermercados']), valor: escala(c.v, 12000) }),
    montar: (_c, d) => ({
      titulo: 'Uma campanha publicitária', texto: `${String(d.marca).charAt(0).toUpperCase()}${String(d.marca).slice(1)} oferece ${R(+d.valor)} pela sua imagem numa campanha nacional.`,
      opcoes: [
        op('aceitar', 'Aceitar', 'Dinheiro; parte do público torce o nariz.', (c, d) => { din(c.v, +d.valor); fas(c, -2); somarAoNome(c.v, 'arte', 1); return `Você virou o rosto de ${d.marca}.`; }),
        op('recusar', 'Recusar', 'A arte primeiro.', c => { fas(c, 2); return 'Você recusou.'; })
      ]
    })
  },
  {
    id: 'reality', area: 'arte', peso: 0.7,
    // VIDA 70: o sim não sorteia mais o fim do programa: abre o convite, e a temporada se joga (`v70/reality70`, que lê `convite`).
    quando: c => portaReality70(c.v) && publicoDe42(c.v) >= 25 && publicoDe42(c.v) < 70 && !c.v.reality70?.convite && !c.v.reality70?.passado?.length && (c.v.reality71 ? !!c.v.reality71.fim : true) && (c.v.reality70?.temporada?.fase ?? 'fim') === 'fim',
    montar: () => ({
      titulo: 'O convite do reality show', texto: 'Um reality show de confinamento quer você no elenco de famosos.',
      opcoes: [
        op('entrar', 'Ouvir a proposta', 'O convite fica em Carreira, na parte de Arte, até o fim do ano.', c => { (c.v.reality70 ??= { passado: [], propostas: [] }).convite = { t: c.v.t, famoso: true }; return 'A produção mandou o contrato. O convite está em Carreira, na parte de Arte.'; }),
        op('recusar', 'Recusar', 'A carreira segue o seu ritmo.', () => 'Você recusou.')
      ]
    })
  },
  {
    id: 'aulas', area: 'arte', quando: c => idade(c.v) >= 28,
    montar: c => ({
      titulo: 'Dar aulas', texto: c.ling === 'escrita' ? 'Uma universidade convida você para uma oficina de escrita criativa.' : c.ling === 'danca' ? 'Uma escola de dança quer você como professor convidado.' : c.ling === 'cena' ? 'Uma escola de teatro quer você como professor.' : 'Um conservatório quer você para um curso.',
      opcoes: [
        op('aceitar', 'Aceitar', 'Renda certa; menos tempo para criar.', c => { din(c.v, escala(c.v, 6000)); bonus(c, 'critica', -0.01); return 'Você deu as aulas. Alguns alunos são muito bons.'; }),
        op('pouco', 'Uma oficina curta só', 'Um pouco de tudo.', c => { din(c.v, escala(c.v, 1500)); grupo(c, 2); return 'Uma oficina de um mês.'; }),
        op('nao', 'Recusar', 'Nada muda.', () => 'Você recusou.')
      ]
    })
  },
  {
    id: 'adaptacao', area: 'arte', quando: c => c.ling === 'escrita' && (c.art?.projetos.some(p => (p.comercial ?? 0) >= 2) ?? false), peso: 2,
    montar: (_c, _d, fase) => fase === 0 ? {
      titulo: 'Os direitos para o cinema', texto: 'Uma produtora quer comprar os direitos de adaptação do seu livro.',
      opcoes: [
        op('vender', 'Vender os direitos', 'Dinheiro agora; o filme é deles.', c => { din(c.v, escala(c.v, 20000)); arco(c, 'adaptacao', 1, 2); return 'Direitos vendidos. Agora é esperar.'; }),
        op('roteiro', 'Vender e exigir escrever o roteiro', 'Menos dinheiro, mais controle.', c => { din(c.v, escala(c.v, 10000)); arco(c, 'adaptacao', 1, 2, { roteiro: 1 }); return 'Você vai escrever o roteiro.'; }),
        op('nao', 'Não vender', 'O livro fica só livro.', () => 'Você não vendeu.')
      ]
    } : {
      titulo: 'O filme do seu livro', texto: 'O filme baseado no seu livro estreou.',
      opcoes: [
        op('estreia', 'Ir à estreia', 'O livro volta às listas.', (c, d) => { somarAoNome(c.v, 'arte', d.roteiro ? 3 : 2); fas(c, 8); din(c.v, escala(c.v, 6000)); marca42(c.v, 'O seu livro virou filme.'); return 'O filme estreou e o livro voltou às listas dos mais vendidos.'; })
      ]
    }
  },
  {
    id: 'traducao', area: 'arte', quando: c => c.ling === 'escrita' && (c.art?.projetos.length ?? 0) > 0,
    montar: () => ({
      titulo: 'Uma tradução', texto: 'Uma editora estrangeira quer traduzir o seu livro — com adiantamento pequeno.',
      opcoes: [
        op('aceitar', 'Aceitar', 'O nome lá fora.', c => { din(c.v, escala(c.v, 2000)); somarAoNome(c.v, 'arte', 1.2); return 'O livro vai sair em outra língua.'; }),
        op('agente', 'Pedir ao agente que leiloe', 'Pode render mais; pode sumir.', (c, _d, r) => r.chance(0.5) ? (din(c.v, escala(c.v, 7000)), 'O leilão rendeu bem.') : 'As editoras desistiram.')
      ]
    })
  },
  {
    id: 'vilao', area: 'arte', quando: c => c.ling === 'cena' && publicoDe42(c.v) >= 20,
    montar: c => ({
      titulo: ge(c.v) === 'feminino' ? 'O papel de vilã' : 'O papel de vilão', texto: `Oferecem a você ${VILAO71(c.v)}: papel grande, e o público vai odiar você na rua.`,
      opcoes: [
        op('aceitar', 'Aceitar', 'Um papel para a carreira; xingamentos no mercado.', c => { estresse(c, 4); const tipo = haNovela(c.v) ? 'novela' : haTV(c.v) ? 'serie' : 'filme'; const p = novaProposta(c.v, { tipo, porte: 2, papel: 'papel de destaque', casa: tipo === 'filme' ? 'uma produtora de cinema' : 'uma emissora de TV aberta', titulo: tituloNovo(c.v, tipo, 'vilao'), convite: true }); return `Você disse sim. A proposta de "${p.titulo}" está na mesa do trabalho: falta assinar.`; }),
        op('recusar', 'Recusar', 'Medo de ficar marcado.', () => 'Você recusou.')
      ]
    })
  },
  {
    id: 'cena_intima', area: 'arte', quando: c => c.ling === 'cena' && idade(c.v) >= 18,
    montar: () => ({
      titulo: 'Uma cena íntima', texto: 'O roteiro tem uma cena íntima que não estava na proposta original.',
      opcoes: [
        op('coordenacao', 'Pedir coordenação de intimidade e cláusula no contrato', 'O jeito profissional.', c => { grupo(c, 2); return 'A cena foi feita com coordenação e combinada por escrito.'; }),
        op('recusar', 'Recusar a cena', 'O diretor reclama; você fica tranquilo.', c => { grupo(c, -4, /diretor/); return 'A cena foi reescrita.'; })
      ]
    })
  },
  {
    id: 'lesao_danca', area: 'arte', quando: c => c.ling === 'danca' && idade(c.v) >= 22, peso: 1.3,
    montar: () => ({
      titulo: 'A dor no tornozelo', texto: 'Um tornozelo que dói há semanas. A estreia é em dez dias.',
      opcoes: [
        op('dancar', 'Dançar assim mesmo', 'A estreia é sua; o corpo cobra.', (c, _d, r) => { bonus(c, 'publico', 0.02); if (r.chance(0.35)) c.v.corpo.forma = clamp(c.v.corpo.forma - 10); return 'Você dançou. Ninguém notou — só você.'; }),
        op('parar', 'Parar e deixar o papel para a substituta', 'A rival dança.', c => { bonus(c, 'publico', -0.02); return 'A substituta dançou — e bem.'; })
      ]
    })
  },
  {
    id: 'audicao_fora', area: 'arte', quando: c => c.ling === 'danca' && idade(c.v) <= 30 && publicoDe42(c.v) >= 25,
    montar: () => ({
      titulo: 'Uma audição numa companhia estrangeira', texto: 'Uma grande companhia de fora abriu audição.',
      opcoes: [
        op('ir', 'Ir à audição', 'Pode mudar tudo.', (c, _d, r) => { if (r.chance(0.35)) { somarAoNome(c.v, 'arte', 3); marca42(c.v, 'Aprovado numa companhia estrangeira.'); return 'Aprovado. A companhia quer você na próxima temporada.'; } return 'Não passou. Mas aprendeu muito.'; }),
        op('ficar', 'Ficar na sua companhia', 'A diretora agradece.', c => { grupo(c, 5, /diretor/); return 'Você ficou.'; })
      ]
    })
  },
  {
    id: 'turne_fora', area: 'arte', quando: c => (c.ling === 'musica' || c.ling === 'danca') && publicoDe42(c.v) >= 50, peso: 0.9,
    montar: (_c, _d, fase) => fase === 0 ? {
      titulo: 'Uma turnê lá fora', texto: 'Um produtor propõe uma turnê pela Europa e pelos Estados Unidos no ano que vem — casas menores, público novo.',
      opcoes: [
        op('topar', 'Topar', 'Ano que vem, a estrada.', c => { arco(c, 'turne_fora', 1, 1); return 'A turnê está marcada para o ano que vem.'; }),
        op('nao', 'Recusar', 'Nada muda.', () => 'Você recusou.')
      ]
    } : {
      titulo: 'A turnê internacional', texto: 'A turnê começa. As casas estão vendidas pela metade.',
      opcoes: [
        op('investir', 'Investir em divulgação local', 'Custa; pode lotar.', (c, _d, r) => { din(c.v, -escala(c.v, 6000)); const ok = r.chance(0.6); somarAoNome(c.v, 'arte', ok ? 3 : 1); if (ok) marca42(c.v, 'A turnê internacional lotou.'); return ok ? 'Lotou. Gente cantando em português em outra língua.' : 'Encheu um pouco mais. Valeu a experiência.'; }),
        op('seguir', 'Seguir como está', 'Uma turnê honesta.', c => { somarAoNome(c.v, 'arte', 1); fas(c, 3); return 'Casas pequenas, gente nova.'; })
      ]
    }
  },
  {
    id: 'fa_obsessivo', area: 'arte', quando: c => (c.art?.fas ?? 0) >= 60, peso: 0.6,
    montar: () => ({
      titulo: 'Um fã que passou do limite', texto: 'Alguém aparece em todo show, manda cartas para a sua casa e já foi visto na sua rua.',
      opcoes: [
        op('policia', 'Registrar ocorrência e pedir medida protetiva', 'Seguro.', c => { estresse(c, 4); return 'A medida saiu. Ele não voltou.'; }),
        op('seguranca', 'Contratar segurança', 'Custa; tranquiliza.', c => { din(c.v, -escala(c.v, 3000)); estresse(c, -3); return 'Um segurança passou a andar com você.'; })
      ]
    })
  },
  {
    id: 'premio_campanha', area: 'arte', quando: c => (c.art?.projetos.some(p => (p.recepcao ?? 0) >= 2) ?? false),
    montar: () => ({
      titulo: 'A campanha do prêmio', texto: 'O seu trabalho pode concorrer ao principal prêmio da área. Uma campanha (festas, viagens, imprensa) ajuda.',
      opcoes: [
        op('campanha', 'Fazer campanha', 'Custa; aumenta a chance.', c => { din(c.v, -escala(c.v, 4000)); bonus(c, 'critica', 0.03); return 'Você fez campanha.'; }),
        op('nada', 'Deixar o trabalho falar', 'Nada muda.', () => 'O trabalho que fale.')
      ]
    })
  }
];

export const MODELOS42: Modelo42[] = [...ESPORTE, ...ARTE];

/* ------------------------------------------------------------------ montar o contexto, gerar, responder */

function ctxDe(v: Vida): Ctx {
  const a = atletaAtivo42(v);
  const b = artistaAtivo42(v);
  return { v, esp: a ? esp42De(v) : undefined, art: b ? art42De(v) : undefined, fam: a?.familia, ling: b?.ling, nivel: a ? (a.e?.nivel ?? Math.min(4, a.es?.nivel ?? 1)) : 0, ano: anoTemporada42(v), br: paisDaVida(v) === 'BR' };
}

export function montarAssunto42(v: Vida, s: Assunto42): Montado42 | undefined {
  const m = MODELOS42.find(x => x.id === s.modelo);
  if (!m) return undefined;
  try { return m.montar(ctxDe(v), s.dados ?? {}, s.fase ?? 0); } catch { return undefined; }
}

/** Os assuntos do ano: primeiro as histórias que voltam; depois dois a quatro novos, sorteados pelo peso. */
export function gerarMesa42(v: Vida): void {
  const c = ctxDe(v);
  if (!c.esp && !c.art) return;
  const cc = c42De(v);
  const r = rngDe(v.id, 'mesa42', c.ano);
  const novos: Assunto42[] = [];
  const criar = (m: Modelo42, fase: number, dados: Dados) => {
    const mt = m.montar(c, dados, fase);
    novos.push({ id: `m42_${c.ano}_${m.id}_${fase}`, modelo: m.id, area: m.area, ano: c.ano, titulo: mt.titulo, texto: mt.texto, opcoes: mt.opcoes.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito })), fase, dados });
  };
  for (const [id, a] of Object.entries(cc.arcos)) {
    if (a.volta > c.ano) continue;
    const m = MODELOS42.find(x => x.id === id);
    delete cc.arcos[id];
    if (m && (m.area === 'esporte' ? c.esp : c.art)) criar(m, a.fase, a.dados ?? {});
  }
  // VIDA 53: a memória única (`v53/vistos53`): nada volta antes de seis anos, e o que já veio pesa menos.
  const cand = MODELOS42.filter(m => (m.area === 'esporte' ? c.esp : c.art) && !novos.some(n => n.modelo === m.id) && podeVoltar53(v, 'mesa42', m.id, c.ano, { unica: m.unica, espera: m.espera }) && m.quando(c));
  const n = Math.max(0, r.int(2, 4) - novos.length);
  for (const m of sortearVarios53(v, 'mesa42', cand, m => m.id, r, c.ano, n, { peso: m => m.peso ?? 1, regra: m => ({ unica: m.unica, espera: m.espera }) })) {
    criar(m, 0, m.dados?.(c, rngDe(v.id, 'mesa42_dados', c.ano, m.id)) ?? {});
  }
  for (const s of novos) cc.vistos[s.modelo] = c.ano;
  cc.mesa.push(...novos);
}

export function responderMesa42(v: Vida, id: string, resposta: string, sozinho = false): string {
  const cc = c42De(v);
  const s = cc.mesa.find(x => x.id === id)!;
  const m = MODELOS42.find(x => x.id === s.modelo)!;
  const c = ctxDe(v);
  c.ano = s.ano;
  let texto: string;
  try {
    const mt = m.montar(c, s.dados ?? {}, s.fase ?? 0);
    const o = mt.opcoes.find(y => y.id === resposta) ?? mt.opcoes[mt.opcoes.length - 1];
    texto = o.fazer(c, s.dados ?? {}, rngDe(v.id, 'mesa42_resp', s.id, o.id));
  } catch {
    // O mundo mudou e o assunto perdeu o sentido (a carreira, o grupo): ele sai da mesa sem efeito.
    texto = 'O assunto perdeu o sentido e ficou para trás.';
  }
  texto = concordarVoce(ge(v), texto);
  cc.mesa = cc.mesa.filter(x => x.id !== id);
  const livro = (s.area === 'esporte' ? c.esp : c.art)?.livro;
  livro?.push({ ano: s.ano, linhas: [], resumo: `${s.titulo}: ${sozinho ? '(sem resposta) ' : ''}${texto}` });
  if (!sozinho) escrever(v, { texto: `${s.titulo}. ${texto}`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
  return texto;
}

/* ------------------------------------------------------------------ a ação e o ano */

export type OpMesa42 = { o: 'mesa42'; acao: 'responder'; id: string; resposta: string };

export function disponibilidadeMesa42(v: Vida, op: OpMesa42): Veredito {
  if (atletaAtivo42(v) || artistaAtivo42(v)) garantirMesa42(v);
  const s = v.c42?.mesa.find(x => x.id === op.id);
  if (!s) return bloqueio('impossivel', 'Esse assunto já foi resolvido.');
  if (!s.opcoes.some(o => o.id === op.resposta)) return bloqueio('impossivel', 'Essa resposta não existe.');
  if (s.area === 'esporte' ? !atletaAtivo42(v) : !artistaAtivo42(v)) return bloqueio('incompativel', 'Esse assunto era da carreira que você deixou.');
  return PERMITIDO;
}

/** O fim da temporada: o que ficou sem resposta se resolve pela última opção; os novos assuntos chegam. */
export function anoDaMesa42(v: Vida): void {
  const cc = v.c42;
  if (cc) {
    const fecha = anoQueFecha42(v);
    for (const s of [...cc.mesa]) {
      if (s.ano > fecha) continue;
      const ativo = s.area === 'esporte' ? atletaAtivo42(v) : artistaAtivo42(v);
      if (ativo) responderMesa42(v, s.id, s.opcoes[s.opcoes.length - 1].id, true);
      else cc.mesa = cc.mesa.filter(x => x.id !== s.id);
    }
    if (cc.bonus && cc.bonus.ano < anoTemporada42(v)) cc.bonus = undefined;
  }
  gerarMesa42(v);
}

/** A primeira mesa (quem acabou de entrar na carreira não espera um ano). */
export function garantirMesa42(v: Vida): void {
  if (!atletaAtivo42(v) && !artistaAtivo42(v)) return;
  const cc = c42De(v);
  const ano = anoTemporada42(v);
  if (!Object.values(cc.vistos).some(a => a === ano) && !cc.mesa.length) gerarMesa42(v);
}

export const statusDaMesa42 = (v: Vida) => ({ abertos: v.c42?.mesa.length ?? 0, ano: ano42(v), torcida: v.c42?.esp ? statusDaTorcida42(v.c42.esp.torcida) : undefined });

registrarExtra38(['mesa42'], disponibilidadeMesa42 as never, ((v: Vida, op: OpMesa42) => { garantirMesa42(v); return responderMesa42(v, op.id, op.resposta); }) as never);
registrarGanchoDoAno39(v => anoDaMesa42(v));

/** VIDA 53 · 5.3: os verbos da mesa, para quem acrescenta assuntos (`v53/mesa/mesa53`). */
export const VERBOS_MESA42 = { escala, din, R, tor, mor, conf, fas, grupo, estresse, bonus, arco, op };
