/**
 * VIDA 66 · O TRATAMENTO LONGO, EM ETAPAS. O câncer tratado era um diagnóstico e, um dia, "remissão": os anos do meio
 * passavam sem nada a decidir. Agora, uma conversa por etapa, e cada escolha soma (ou tira) um pouco da chance anual:
 *
 *   trat66_comeco      os primeiros ciclos e o trabalho: parar, diminuir o ritmo ou seguir.
 *   trat66_companhia   quem vai junto às sessões (uma pessoa de verdade da vida), ou ninguém.
 *   trat66_meio        o cansaço do meio do caminho: o grupo, a pausa, aguentar calado.
 *   trat66_avaliacao   depois de vinte meses sem remissão: mudar o esquema, ouvir outro médico, seguir igual.
 *   trat66_retorno     depois da remissão: o acompanhamento (que descobre cedo uma volta) ou não querer mais ver hospital.
 *   trat66_cinco       cinco anos depois.
 *   trat66_cronica     a pressão e o diabetes: o remédio de todo dia, os hábitos, ou esticar a receita.
 *
 * As chances e os pontos são regra de jogo, não dado médico. Estado em `Condicao.jornada66`.
 */
import type { Conteudo, Ctx } from './base';
import type { Condicao, Pessoa, Vida } from '../tipos';
import * as P from './papeis';
import { custa, dinheiro, estresse, feliz, forma, local, saude } from './efeitos';
import { dinheiro as moeda } from '../texto';
import { lembrarCom } from '../nucleo';
import { clamp, rngDe } from '../rng';

const cancer = (v: Vida): Condicao | undefined => v.corpo.condicoes.find(x => x.id === 'cancer' && x.tratando && x.diagnosticada !== false);
const cronica = (v: Vida): Condicao | undefined => v.corpo.condicoes.find(x => (x.id === 'hipertensao' || x.id === 'diabetes') && x.tratando && x.diagnosticada !== false && !x.jornada66);
const jornada = (c: Ctx) => { const x = cancer(c.v)!; return (x.jornada66 ??= { ajuda: 0 }); };
const meses = (v: Vida, x: Condicao) => v.t - (x.tTratamento ?? x.tDiagnostico ?? x.tInicio);
const ajuda = (c: Ctx, pontos: number) => { const j = jornada(c); j.ajuda = Math.round((j.ajuda + pontos / 100) * 100) / 100; };
const perto = (v: Vida, p: Pessoa) => p.municipioId === v.moradia.municipioId;
const aproximar = (c: Ctx, p: Pessoa, n: number) => { const vin = c.v.vinculos[p.id]; if (vin) vin.proximidade = clamp(vin.proximidade + n); };

/** Quem poderia ir junto: o par, o filho adulto, o irmão ou a mãe, o amigo mais próximo (da mesma cidade). */
const par = (v: Vida) => P.parceiro(v)[0];
const filho = (v: Vida) => P.filho(18)(v).find(p => perto(v, p));
const parente = (v: Vida) => [...P.irmao(v), ...P.genitor(v)].find(p => perto(v, p));
const amigo = (v: Vida) => P.amigoProximo(v).find(p => perto(v, p));
const companhia = (id: string, quem: (v: Vida) => Pessoa | undefined) => ({
  id, texto: (c: Ctx) => `Pedir a ${quem(c.v)?.nome ?? ''} que vá junto`,
  disponivel: (c: Ctx): boolean => !!quem(c.v),
  consequencia: (c: Ctx) => `${quem(c.v)!.nome} passa a acompanhar as sessões. A relação de vocês sobe 6, o estresse cai 3 e a chance de remissão no ano sobe 3 pontos.`,
  resolver: (c: Ctx) => {
    const p = quem(c.v)!;
    const frases = [
      `${p.nome} respondeu "que dia e que horas?" antes de você terminar a frase. Na primeira sessão, levou um baralho.`,
      `${p.nome} foi, sentou ao lado e não disse que ia dar tudo certo. Só ficou. Era disso que você precisava.`,
      `Na sala de espera, ${p.nome} decorou o nome das enfermeiras e a senha da internet. Na terceira ida, já guardavam a cadeira de vocês.`.replace(' e a senha da internet', c.v.t >= 2010 * 12 ? ' e a senha da internet' : ' e o horário do café')
    ];
    return { texto: frases[Math.floor(rngDe(c.v.id, 'trat66c', c.v.t).next() * 3)], memoria: `${p.nome} passou a ir junto às sessões do tratamento.`, efeito: () => {
      jornada(c).quem = p.id; ajuda(c, 3); aproximar(c, p, 6); estresse(c, -3); lembrarCom(c.v, p.id, 'Foi junto às sessões do seu tratamento.', 'apoio', 3);
    } };
  }
});

export const ACONTECIMENTOS_66_SAUDE: Conteudo[] = [
  {
    id: 'trat66_comeco', tipo: 'decisao', idade: [18, 110], tema: 'saude', prioritario: true, repetir: 0,
    quando: c => { const x = cancer(c.v); return !!x && !!c.v.trabalho.atual && meses(c.v, x) <= 14 && !x.jornada66?.trabalho; },
    titulo: () => 'O tratamento e o trabalho',
    texto: () => `O médico desenhou o calendário do tratamento numa folha: cirurgia, ciclos, exames, tudo de novo. São meses. Você olhou para a folha e pensou no trabalho: segunda-feira tem reunião, e ninguém lá sabe.`,
    opcoes: [
      { id: 'parar', texto: 'Contar no trabalho e parar o que der para se tratar',
        consequencia: () => 'O desempenho no trabalho cai 10. O estresse cai 5 e a chance de remissão no ano sobe 6 pontos.',
        resolver: c => ({ texto: 'Você contou. Houve um silêncio, depois um abraço meio sem jeito e um "vai se cuidar". A mesa ficou com outra pessoa por um tempo.', memoria: 'Diminuiu tudo no trabalho para fazer o tratamento do câncer.', efeito: () => { jornada(c).trabalho = 'parou'; ajuda(c, 6); estresse(c, -5); const e = c.v.trabalho.atual; if (e) e.desempenho = clamp(e.desempenho - 10); } }) },
      { id: 'meio', texto: 'Combinar um ritmo menor nas semanas de sessão',
        consequencia: () => 'O desempenho cai 4. O estresse sobe 1 e a chance de remissão no ano sobe 3 pontos.',
        resolver: c => ({ texto: 'Nas semanas de sessão, você sai mais cedo e ninguém pergunta. Nas outras, tenta ser quem era.', memoria: 'Combinou um ritmo menor no trabalho durante o tratamento.', efeito: () => { jornada(c).trabalho = 'meio'; ajuda(c, 3); estresse(c, 1); const e = c.v.trabalho.atual; if (e) e.desempenho = clamp(e.desempenho - 4); } }) },
      { id: 'seguir', texto: 'Não contar e seguir no mesmo ritmo',
        consequencia: () => 'O desempenho não muda. O estresse sobe 7, a forma cai 4 e a chance de remissão no ano não sobe.',
        resolver: c => ({ texto: 'Você marcou as sessões para as sextas, no fim do dia, e disse que era dentista. Foi muito dentista naquele ano.', memoria: null, efeito: () => { jornada(c).trabalho = 'seguiu'; estresse(c, 7); forma(c, -4); } }) }
    ]
  },
  {
    id: 'trat66_companhia', tipo: 'decisao', idade: [18, 110], tema: 'saude', prioritario: true, repetir: 0,
    quando: c => { const x = cancer(c.v); return !!x && meses(c.v, x) >= 1 && meses(c.v, x) <= 20 && !x.jornada66?.quem && !x.jornada66?.sozinho && !!(par(c.v) ?? filho(c.v) ?? parente(c.v) ?? amigo(c.v)); },
    titulo: () => 'Quem vai junto',
    texto: () => 'As sessões duram uma manhã inteira. Na ficha do hospital há uma linha que você deixou em branco duas vezes: "acompanhante".',
    opcoes: [
      companhia('par', par), companhia('filho', filho), companhia('parente', parente), companhia('amigo', amigo),
      { id: 'so', texto: c => c.g('Ir sozinho', 'Ir sozinha', 'Ir sem ninguém'),
        consequencia: () => 'Ninguém se preocupa mais do que já está. O estresse sobe 4, e a chance de remissão no ano não muda.',
        resolver: c => ({ texto: 'Você leva um livro. Lê a mesma página três vezes e volta de ônibus, olhando a cidade.', memoria: null, efeito: () => { jornada(c).sozinho = true; estresse(c, 4); } }) }
    ]
  },
  {
    id: 'trat66_meio', tipo: 'decisao', idade: [18, 110], tema: 'saude', prioritario: true, repetir: 0,
    quando: c => { const x = cancer(c.v); return !!x && meses(c.v, x) >= 6 && meses(c.v, x) <= 40 && !x.jornada66?.meio; },
    titulo: () => 'O meio do caminho',
    texto: c => `O pior não foi o começo, quando todo mundo ligava. É agora: o enjoo que não avisa, a comida sem gosto, o cansaço que o sono não resolve.${cancer(c.v)?.jornada66?.quem && c.v.pessoas[cancer(c.v)!.jornada66!.quem!]?.vivo ? ` ${c.v.pessoas[cancer(c.v)!.jornada66!.quem!].nome} percebeu e não disse nada.` : ''} Falta metade.`,
    opcoes: [
      { id: 'grupo', texto: 'Ir ao grupo de quem passa pelo mesmo',
        consequencia: () => 'É de graça. O ânimo sobe 6, o estresse cai 6 e a chance de remissão no ano sobe 2 pontos.',
        resolver: c => ({ texto: 'Eram nove pessoas em cadeiras de plástico. Uma delas contou uma piada de hospital tão ruim que você riu até doer. Voltou na semana seguinte.', memoria: 'Encontrou num grupo de pacientes gente que entendia sem explicação.', efeito: () => { jornada(c).meio = 'grupo'; ajuda(c, 2); feliz(c, 6); estresse(c, -6); } }) },
      { id: 'pausa', texto: 'Pedir ao médico uma pausa de algumas semanas',
        consequencia: () => 'O ânimo sobe 5, a forma sobe 4 e a saúde sobe 2. O tratamento se alonga: a chance de remissão no ano cai 4 pontos.',
        resolver: c => ({ texto: 'O médico pensou, mudou duas datas a lápis e disse: "três semanas". A comida voltou a ter gosto no décimo dia.', memoria: 'Fez uma pausa no tratamento, combinada com o médico.', efeito: () => { jornada(c).meio = 'pausa'; ajuda(c, -4); feliz(c, 5); forma(c, 4); saude(c, 2); } }) },
      { id: 'calado', texto: 'Aguentar, sem falar disso com ninguém',
        consequencia: () => 'Nada muda no tratamento. O ânimo cai 5 e o estresse sobe 6.',
        resolver: c => ({ texto: 'Quando perguntavam, você dizia "indo". Foi indo.', memoria: null, efeito: () => { jornada(c).meio = 'calado'; feliz(c, -5); estresse(c, 6); } }) }
    ]
  },
  {
    id: 'trat66_avaliacao', tipo: 'decisao', idade: [18, 110], tema: 'saude', prioritario: true, repetir: 0,
    quando: c => { const x = cancer(c.v); return !!x && meses(c.v, x) >= 20 && x.jornada66?.aval === undefined; },
    titulo: () => 'O exame de reavaliação',
    texto: () => 'O exame não piorou. Também não sumiu. O médico virou a tela para você e disse que há mais de um caminho daqui para a frente, e que nenhum é errado.',
    opcoes: [
      { id: 'mudar', texto: 'Mudar para um esquema mais forte',
        consequencia: () => 'A saúde cai 4, a forma cai 5 e o estresse sobe 4. A chance de remissão no ano sobe 10 pontos.',
        resolver: c => ({ texto: 'O remédio novo tem um nome que ninguém acerta de primeira. O corpo sentiu na mesma noite.', memoria: 'Trocou o tratamento do câncer por um mais forte.', efeito: () => { jornada(c).aval = c.v.t; ajuda(c, 10); saude(c, -4); forma(c, -5); estresse(c, 4); } }) },
      { id: 'segunda', texto: c => `Ouvir outro especialista (${moeda(local(c, 1800))})`, disponivel: c => custa(c, local(c, 1800), 'Não há dinheiro para a consulta.'),
        consequencia: c => `${moeda(local(c, 1800))} saem da conta. Metade das vezes surge um ajuste que sobe a chance em 8 pontos, sem castigar o corpo; na outra metade, ele confirma o que já se faz, e o estresse cai 3.`,
        resolver: c => { const ok = rngDe(c.v.id, 'trat66s', c.v.t).chance(0.5); return { texto: ok ? 'A segunda médica leu tudo duas vezes, grifou um exame e ligou para o seu médico na sua frente. Mudaram uma coisa só.' : 'O segundo médico leu a pasta inteira e disse: "eu faria igual". Você pagou para ouvir isso, e valeu.', memoria: ok ? 'Uma segunda opinião mudou o rumo do tratamento.' : null, efeito: () => { jornada(c).aval = c.v.t; dinheiro(c, -local(c, 1800)); if (ok) ajuda(c, 8); else estresse(c, -3); } }; } },
      { id: 'igual', texto: 'Seguir como está',
        consequencia: () => 'Nada muda no corpo nem na chance.',
        resolver: c => ({ texto: 'Mais um ano no mesmo corredor, com as mesmas enfermeiras. Elas já sabem qual braço.', memoria: null, efeito: () => { jornada(c).aval = c.v.t; } }) }
    ]
  },
  {
    id: 'trat66_retorno', tipo: 'decisao', idade: [18, 110], tema: 'saude', prioritario: true, repetir: 0,
    quando: c => { const t = c.v.fatos['remissao66_t']; return t !== undefined && c.v.t - t >= 3 && c.v.t - t <= 24 && c.v.fatos['retorno66'] !== t && !c.v.corpo.condicoes.some(x => x.id === 'cancer'); },
    titulo: () => 'O primeiro retorno',
    texto: () => 'O tratamento acabou, e com ele a rotina de alguém olhar por você toda semana. Chegou o pedido do exame de controle. Você sabe o caminho do hospital de olhos fechados, e a mão sua do mesmo jeito.',
    opcoes: [
      { id: 'cumprir', texto: 'Fazer os exames, todos, na data',
        consequencia: () => 'O estresse sobe 2 a cada lembrança do assunto. Se a doença voltar um dia, a chance de ser descoberta cedo é grande (8 em 10), e o tratamento recomeça na hora.',
        resolver: c => ({ texto: 'O resultado saiu numa quinta: limpo. Você leu na calçada, dobrou o papel e comprou um pastel.', memoria: 'Manteve o acompanhamento depois da remissão.', efeito: () => { c.v.fatos['retorno66'] = c.v.fatos['remissao66_t']; c.v.fatos['acompanha66'] = c.v.t; estresse(c, 2); } }) },
      { id: 'chega', texto: 'Chega de hospital: viver',
        consequencia: () => 'O ânimo sobe 6 e o estresse cai 4. Se a doença voltar um dia, só os sinais vão avisar.',
        resolver: c => ({ texto: 'O pedido do exame ficou embaixo de um ímã na geladeira. Na primavera, caiu atrás dela.', memoria: null, efeito: () => { c.v.fatos['retorno66'] = c.v.fatos['remissao66_t']; feliz(c, 6); estresse(c, -4); } }) }
    ]
  },
  {
    id: 'trat66_cinco', tipo: 'decisao', idade: [18, 115], tema: 'saude', prioritario: true, repetir: 0,
    quando: c => { const t = c.v.fatos['remissao66_t']; return t !== undefined && c.v.t - t >= 60 && c.v.t - t <= 84 && c.v.fatos['cinco66'] !== t && !c.v.corpo.condicoes.some(x => x.id === 'cancer'); },
    titulo: () => 'Cinco anos',
    texto: () => 'Cinco anos sem a doença. É só uma data no calendário, e você sabia o dia de cor.',
    opcoes: [
      { id: 'festa', texto: c => `Juntar quem esteve por perto (${moeda(local(c, 900))})`, disponivel: c => custa(c, local(c, 900), 'Não há dinheiro para o jantar.'),
        consequencia: c => `${moeda(local(c, 900))} saem da conta. O ânimo sobe 8 e as pessoas mais próximas ficam um pouco mais perto (+3).`,
        resolver: c => ({ texto: 'Ninguém fez discurso. Alguém pôs a mão no seu ombro ao passar, e outro alguém, e ficou por isso mesmo.', memoria: 'Comemorou cinco anos sem a doença com quem esteve por perto.', efeito: () => { c.v.fatos['cinco66'] = c.v.fatos['remissao66_t']; dinheiro(c, -local(c, 900)); feliz(c, 8); for (const p of [par(c.v), filho(c.v), parente(c.v), amigo(c.v)]) if (p) aproximar(c, p, 3); } }) },
      { id: 'grupo', texto: 'Voltar ao hospital, agora para conversar com quem está começando',
        consequencia: () => 'O ânimo sobe 5 e o estresse cai 3.',
        resolver: c => ({ texto: `Uma moça com a folha do calendário na mão perguntou se o cabelo volta. "Volta. O meu voltou diferente." E a conversa durou a manhã.`, memoria: 'Cinco anos depois, voltou ao hospital para ouvir quem estava começando.', efeito: () => { c.v.fatos['cinco66'] = c.v.fatos['remissao66_t']; feliz(c, 5); estresse(c, -3); } }) },
      { id: 'dia', texto: 'Deixar ser um dia comum',
        consequencia: () => 'O ânimo sobe 3.',
        resolver: c => ({ texto: 'Você acordou, fez café, reclamou do barulho da rua. Um dia comum: era exatamente isso que queria de volta.', memoria: null, efeito: () => { c.v.fatos['cinco66'] = c.v.fatos['remissao66_t']; feliz(c, 3); } }) }
    ]
  },
  {
    id: 'trat66_cronica', tipo: 'decisao', idade: [25, 105], tema: 'saude', repetir: 0,
    quando: c => { const x = cronica(c.v); return !!x && meses(c.v, x) >= 12; },
    titulo: c => (cronica(c.v)?.id === 'diabetes' ? 'O diabetes de todo dia' : 'A pressão de todo dia'),
    texto: c => `Um ano de remédio. ${cronica(c.v)?.id === 'diabetes' ? 'O diabetes' : 'A pressão alta'} não dói, e é esse o problema: é fácil esquecer. O médico perguntou como vai a rotina, com a caneta parada no ar.`,
    opcoes: [
      { id: 'habitos', texto: 'Mudar a comida e andar todo dia, além do remédio',
        consequencia: () => 'A saúde sobe 4, a forma sobe 5 e o sedentarismo acaba. O estresse sobe 2: dá trabalho.',
        resolver: c => ({ texto: 'O saleiro saiu da mesa e o tênis foi para a porta. No terceiro mês, a volta no quarteirão virou duas.', memoria: 'Mudou os hábitos por causa da saúde, e manteve.', efeito: () => { cronica(c.v)!.jornada66 = { ajuda: 0, rotina: 'habitos' }; saude(c, 4); forma(c, 5); estresse(c, 2); c.v.corpo.habitos.sedentario = false; } }) },
      { id: 'rotina', texto: 'Só o remédio, na hora certa',
        consequencia: () => 'A saúde sobe 1. Nada mais muda.',
        resolver: c => ({ texto: 'Uma caixinha com os dias da semana, ao lado da escova de dentes. Funciona.', memoria: null, efeito: () => { cronica(c.v)!.jornada66 = { ajuda: 0, rotina: 'remedio' }; saude(c, 1); } }) },
      { id: 'esticar', texto: 'Dizer que está tudo bem e tomar quando lembrar',
        consequencia: () => 'O ânimo sobe 1. A saúde cai 5.',
        resolver: c => ({ texto: `Você disse "tudo certinho". Em casa, a cartela de um mês durou três.`, memoria: null, efeito: () => { cronica(c.v)!.jornada66 = { ajuda: 0, rotina: 'esticou' }; saude(c, -5); feliz(c, 1); } }) }
    ]
  }
];
