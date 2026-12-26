/**
 * VIDA 71 · AS PORTAS PRÓPRIAS. Várias profissões só chegavam por um convite que quase nunca vinha para quem não tinha
 * sido atleta (a comissão técnica, a análise, a mídia do esporte, os e-sports) ou que dependia de um prêmio único na vida
 * (o escritor). Aqui a pessoa bate na porta: cada uma diz o que pede, lido da vida, e a chance antes de tentar.
 *
 * O sim não contrata sozinho: vira um convite nas portas abertas (`oportunidades`), e aceitar passa pela conta de sempre
 * (o trabalho de agora, o curso, a agenda). Uma tentativa por porta por ano. Estado: só fatos (`bater71_*`).
 */
import type { Dominio, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade } from '../nucleo';
import { anoDe } from '../tempo';
import { municipio } from '../dados/lugares';
import { comissaoDe, ocupacao, ocupacaoOuNula, type Ocupacao } from '../dados/ocupacoes';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { elegibilidade, nomeOcupacao } from '../sistemas/trabalho';
import { habilidade } from '../sistemas/frentes';
import { novaOportunidade } from '../sistemas/oportunidades';
import { publicoReal } from '../sistemas/redesBase';
import { DE_CRIADOR } from '../dados/redes';
import { registrarExtra38 } from '../sistemas/extras38';
import { flex, ge } from '../texto';

export type OpBater71 = { o: 'bater71'; acao: 'tentar'; oc: string };
export interface Pedido71 { ok: boolean; texto: string }
export interface Bater71 {
  oc: string;
  /** "Como se entra", numa frase. */
  como: string;
  /** O que o botão diz. */
  rotulo: string;
  /** O que a porta pede: todos os `pede`, e pelo menos um dos `ou` (quando há). */
  pede: Pedido71[]; ou: Pedido71[];
  chance: number;
}

const anosEm = (v: Vida, ...trilhas: string[]) => trilhas.reduce((s, t) => s + (v.trabalho.experiencia[t] ?? 0), 0) / 12;
const anosTxt = (n: number) => { const a = Math.floor(n); return a <= 0 ? 'você ainda não tem' : a === 1 ? 'você tem 1' : `você tem ${a}`; };
const formadoEm = (v: Vida, ...areas: string[]) => v.educacao.concluidos.some(c => areas.includes(c.area) && ['superior', 'pos', 'mestrado', 'doutorado'].includes(c.nivel));
const trabalha = (v: Vida) => (v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId) : undefined);
const anosDe = (v: Vida, texto: string, n: number, ...trilhas: string[]): Pedido71 => { const a = anosEm(v, ...trilhas); return { ok: a >= n, texto: `${texto} por ${n} anos (${anosTxt(a)})` }; };
const tentativas = (v: Vida, id: string) => v.fatos[`bater71n_${id}`] ?? 0;
const cidade = (v: Vida) => municipio(v.moradia.municipioId).nome;
/** O maior público de verdade numa conta que já paga (as redes de quem cria). */
const publicoCriador71 = (v: Vida) => Math.max(0, ...Object.values(v.redes?.contas ?? {}).filter(c => c.monetizada !== undefined && c.apagada === undefined && (DE_CRIADOR as readonly string[]).includes(c.plataforma)).map(publicoReal));
const rep = (v: Vida) => ((v.trabalho.reputacao ?? 50) - 50) / 250;

const NOME_DO_ESPORTE: Partial<Record<Dominio, string>> = { futebol: 'futebol', futsal: 'futsal', basquete: 'basquete', volei: 'vôlei', natacao: 'natação', atletismo: 'atletismo', lutas: 'lutas', tenis: 'tênis' };
/** Quem já ensina o esporte (ou o conhece bem e trabalha com treino) pode pedir lugar na comissão dele. */
const QUEM_ENSINA: Partial<Record<Dominio, string>> = { futebol: 'treinador_escolinha', futsal: 'treinador_escolinha', natacao: 'professor_natacao', atletismo: 'professor_atletismo', lutas: 'instrutor_lutas' };

function comissao(v: Vida, oc: Ocupacao): Bater71 {
  const m = oc.modalidade!, nome = NOME_DO_ESPORTE[m] ?? 'esporte', anos = anosEm(v, 'treino', 'educacao_fisica');
  const ensina = QUEM_ENSINA[m];
  return {
    oc: oc.id, rotulo: `Pedir uma chance na base de um clube de ${nome}`,
    como: `pela base de um clube: quem ensina ou prepara atletas se oferece para ajudar a comissão. Ex-atletas são chamados no fim da carreira.`,
    pede: [{ ok: habilidade(v, m) >= 45 || formadoEm(v, 'educacao_fisica'), texto: `Conhecer ${nome} por dentro (ter treinado de verdade) ou ser formado em educação física` }],
    ou: [
      anosDe(v, `Trabalhar com treino${ensina ? `, como ${nomeOcupacao(v, ocupacao(ensina))} ou preparo físico` : ' ou preparo físico'},`, 3, 'treino', 'educacao_fisica'),
      { ok: anosEm(v, 'analise_esportiva') >= 2, texto: `ou como analista de desempenho por 2 anos (${anosTxt(anosEm(v, 'analise_esportiva'))})` }
    ],
    chance: 0.16 + Math.min(0.24, anos * 0.03) + (formadoEm(v, 'educacao_fisica') ? 0.1 : 0) + rep(v)
  };
}

/** Todas as portas que se pedem, para esta vida (a tela mostra; a ação cobra a mesma conta). */
export function portaPedida71(v: Vida, id: string): Bater71 | undefined {
  const oc = ocupacaoOuNula(id), ano = anoDe(v.t);
  if (!oc || oc.entrada !== 'oportunidade') return undefined;
  if (oc.trilha === 'treino' && oc.nivel === 4 && oc.modalidade && comissaoDe(oc.modalidade).auxiliar === id) return comissao(v, oc);
  switch (id) {
    case 'escritor': {
      const h = Math.round(habilidade(v, 'escrita')), premio = v.fatos['premio_literario'] !== undefined, n = tentativas(v, id);
      return {
        oc: id, rotulo: ano < 1996 ? 'Mandar o original pelo correio às editoras' : 'Mandar o original às editoras',
        como: 'pelo original: você escreve, manda às editoras e ouve alguns nãos antes de um sim. Um prêmio literário ajuda.',
        pede: [{ ok: h >= 72, texto: `Escrever muito bem (técnica 72; a sua é ${h})` }], ou: [
          { ok: v.rotinas.some(x => x.id === 'escrever') || (v.caminhos.frentes.escrita?.meses ?? 0) >= 36, texto: 'Ter um original: escrever toda semana (em Semana), ou três anos de escrita' },
          { ok: trabalha(v)?.trilha === 'comunicacao', texto: 'ou trabalhar escrevendo (jornal, redação, edição)' }],
        chance: 0.16 + (h - 72) / 70 + (premio ? 0.18 : 0) + (anosEm(v, 'comunicacao') >= 2 ? 0.08 : 0) + Math.min(0.15, n * 0.05)
      };
    }
    case 'treinador_tenistas': return {
      oc: id, rotulo: 'Oferecer-se para acompanhar um juvenil no circuito', como: 'pela aula: o professor que forma um juvenil viaja com ele. Quem jogou o circuito é chamado direto.',
      pede: [{ ok: habilidade(v, 'tenis') >= 55, texto: `Jogar bem (técnica 55; a sua é ${Math.round(habilidade(v, 'tenis'))})` }, anosDe(v, 'Dar aula de tênis ou trabalhar com treino', 4, 'treino')], ou: [],
      chance: 0.18 + Math.min(0.24, anosEm(v, 'treino') * 0.03) + rep(v)
    };
    case 'analista_desempenho': return {
      oc: id, rotulo: 'Mandar uma análise pronta a um clube', como: 'pela análise: um jogo destrinchado em vídeo e números, mandado à comissão de um clube. Ex-atletas também são chamados.',
      pede: [], ou: [
        { ok: formadoEm(v, 'educacao_fisica', 'computacao', 'exatas'), texto: 'Ser formado em educação física, computação ou exatas' },
        anosDe(v, 'ou trabalhar com treino ou com dados', 2, 'treino', 'dados')],
      chance: 0.2 + (formadoEm(v, 'educacao_fisica') ? 0.1 : 0) + Math.min(0.15, anosEm(v, 'treino', 'dados', 'educacao_fisica') * 0.03) + rep(v)
    };
    case 'comentarista_esportivo': return {
      oc: id, rotulo: ano < 1950 ? 'Pedir um teste na rádio' : 'Pedir um teste na rádio e na TV da cidade', como: 'pelo microfone: a imprensa testa quem já cobre esporte ou viveu o banco. Ex-atletas de nome são chamados.',
      pede: [], ou: [anosDe(v, 'Trabalhar como jornalista', 4, 'comunicacao'), anosDe(v, 'ou numa comissão técnica ou análise de clube', 5, 'treino', 'analise_esportiva'), anosDe(v, 'ou na arbitragem', 6, 'arbitragem')],
      chance: 0.14 + Math.min(0.2, anosEm(v, 'comunicacao', 'treino', 'arbitragem') * 0.02) + clamp((v.notoriedade?.valor ?? 0) / 250, 0, 0.2) + rep(v)
    };
    case 'gerente_esportivo': return {
      oc: id, rotulo: 'Levar um projeto à diretoria de um clube', como: 'por dentro do clube (a comissão, a análise) ou pela gestão. Ex-atletas de nome são chamados.',
      pede: [], ou: [anosDe(v, 'Trabalhar numa comissão técnica ou na análise de um clube', 6, 'treino', 'analise_esportiva'),
        { ok: anosEm(v, 'administrativo', 'financas') >= 8 && (trabalha(v)?.nivel ?? 0) >= 4, texto: `ou chefiar numa empresa, com 8 anos de administração ou finanças (${anosTxt(anosEm(v, 'administrativo', 'financas'))})` }],
      chance: 0.1 + Math.min(0.2, anosEm(v, 'treino', 'analise_esportiva') * 0.02) + (formadoEm(v, 'administracao') ? 0.08 : 0) + rep(v)
    };
    case 'analista_esports': return {
      oc: id, rotulo: 'Mandar um estudo dos adversários a uma equipe', como: 'pelo estudo: as partidas dos adversários destrinchadas, mandadas a uma equipe. Ex-jogadores também são chamados.',
      pede: [], ou: [anosDe(v, 'Trabalhar com programação ou dados', 2, 'ti', 'dados'), { ok: anosEm(v, 'analise_esportiva') >= 1, texto: 'ou ter sido analista de desempenho' }],
      chance: 0.24 + Math.min(0.15, anosEm(v, 'ti', 'dados') * 0.02) + (idade(v) > 40 ? -0.1 : 0) + rep(v)
    };
    case 'caster_esports': return {
      oc: id, rotulo: 'Narrar um campeonato aberto, de graça, para mostrar a voz', como: 'pela voz: os campeonatos pequenos aceitam quem se oferece, e as ligas ouvem. Ex-jogadores também são chamados.',
      pede: [], ou: [anosDe(v, 'Trabalhar com comunicação, dublagem ou conteúdo', 2, 'comunicacao', 'dublagem', 'conteudo', 'midia_esportiva'), { ok: habilidade(v, 'teatro') >= 55, texto: `ou voz e palco (teatro 55; o seu é ${Math.round(habilidade(v, 'teatro'))})` }],
      chance: 0.2 + Math.min(0.15, anosEm(v, 'comunicacao', 'dublagem', 'conteudo') * 0.02) + rep(v)
    };
    case 'criador_conteudo': { const n = publicoCriador71(v); return {
      oc: id, rotulo: 'Procurar uma agência de criadores', como: 'pelas redes: uma conta que já paga e tem público. Dá para procurar uma agência ou esperar que ela procure.',
      pede: [{ ok: n >= 30000, texto: `Ter uma conta que já paga, com 30 mil pessoas de verdade (${n ? `a sua tem ${n.toLocaleString('pt-BR')}` : 'você ainda não tem conta que paga'})` }], ou: [],
      chance: 0.35 + Math.min(0.35, n / 400000)
    }; }
  }
  return undefined;
}

/** As que não se pedem: a tela diz de onde vem o convite. */
const SO_CONVITE71: Record<string, string> = {
  treinador_goleiros: 'pelo gol: os clubes chamam quem foi goleiro profissional.', instrutor_pilotagem: 'pela pista: pede algumas temporadas de corrida (o kart já conta).', treinador_pilotos: 'pela pista: pede ter corrido nas categorias de fórmula.',
  tecnico_esports: 'como analista de uma equipe, subindo, ou pelo convite a quem jogou nas divisões de cima.', gestor_esports: 'como técnico de uma equipe, subindo, ou pelo convite a quem jogou na elite.',
  produtor_rural: 'pela terra: compre ou arrende (Dinheiro e lugares, Campo) e escolha tocar a propriedade. Um parente do campo também pode chamar.', empresario_atletas: 'abrindo a sua agência: o botão está em Carreira › Trabalho.',
  pesquisador: 'pela seleção de um pós-doutorado, em Carreira › Outros caminhos, depois do doutorado.',
  musico_profissional: 'pela banda: montar uma, juntar público e mostrar o trabalho a um produtor.', bailarino: 'pelo grupo de dança: juntar público e mostrar o trabalho a uma companhia, até os 27 anos.'
};
export const comoEntra71 = (id: string): string | undefined => SO_CONVITE71[id];

const ORDEM71 = ['escritor', 'criador_conteudo', 'comentarista_esportivo', 'analista_desempenho', 'auxiliar_tecnico', 'auxiliar_tecnico_futsal', 'auxiliar_tecnico_basquete', 'auxiliar_tecnico_volei', 'auxiliar_tecnico_natacao', 'auxiliar_tecnico_atletismo', 'auxiliar_tecnico_lutas', 'treinador_tenistas', 'gerente_esportivo', 'analista_esports', 'caster_esports'];
const cumpre = (p: Bater71) => p.pede.every(x => x.ok) && (!p.ou.length || p.ou.some(x => x.ok));
/** As portas em que dá para bater hoje (para a ficha de caminhos). */
export const portasQueAbrem71 = (v: Vida): Bater71[] => ORDEM71.flatMap(id => { const p = portaPedida71(v, id); return p && podeTentar(dispBater71(v, { o: 'bater71', acao: 'tentar', oc: id })) ? [p] : []; });

export function dispBater71(v: Vida, op: OpBater71): Veredito {
  const p = portaPedida71(v, op.oc), oc = ocupacaoOuNula(op.oc);
  if (!p || !oc) return bloqueio('impossivel', 'Essa porta não se pede.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Da prisão, não dá.');
  const el = elegibilidade(v, oc, 'oportunidade');
  if (!cumpre(p)) { const f = [...p.pede.filter(x => !x.ok), ...(p.ou.some(x => x.ok) ? [] : p.ou)]; return bloqueio('requisito', `Falta: ${f.map(x => x.texto.charAt(0).toLowerCase() + x.texto.slice(1)).join('; ')}.`); }
  if (!podeTentar(el)) return el;
  const mesma = trabalha(v);
  if (mesma && mesma.trilha === oc.trilha && mesma.nivel >= oc.nivel && mesma.modalidade === oc.modalidade) return bloqueio('incompativel', 'Você já está nesse degrau, ou acima.');
  if (v.caminhos.oportunidades.some(o => o.ocupacaoId === op.oc)) return bloqueio('incompativel', 'O convite já está nas portas abertas.');
  const t = v.fatos[`bater71_${op.oc}`];
  if (t !== undefined && v.t - t < 12) return bloqueio('incompativel', 'Já foi neste ano. No ano que vem, dá para tentar de novo.');
  return { ...PERMITIDO, chance: clamp(p.chance, 0.05, 0.75) };
}

const roda = <T,>(v: Vida, id: string, l: T[]): T => l[(tentativas(v, id) - 1 + l.length) % l.length];

function resposta(v: Vida, oc: Ocupacao, sim: boolean): string {
  const c = cidade(v), esporte = oc.modalidade ? NOME_DO_ESPORTE[oc.modalidade] ?? 'esporte' : '';
  if (oc.id === 'escritor') return sim ? 'Uma editora pequena leu até o fim e quer publicar. Paga pouco, e o contrato tem seis páginas. Mas é o seu nome na capa.'
    : roda(v, oc.id, ['Duas editoras não responderam. A terceira escreveu que a história só começa no capítulo quatro.', 'Um parecer de duas páginas: gostaram da voz e não acreditaram no final.', 'Uma editora ficou com o original por oito meses e o devolveu com uma carta gentil.', 'Disseram que era bom e que não sabiam em que estante pôr.']);
  if (oc.trilha === 'treino' && oc.nivel === 4) return sim ? `O coordenador da base viu dois treinos seus e perguntou quando você podia começar com a comissão.`
    : roda(v, oc.id, [`O clube de ${esporte} já tinha a comissão fechada para a temporada. Ficaram com o seu telefone.`, 'Você acompanhou uma semana de treinos da base. No fim, a vaga ficou com um ex-jogador da casa.', 'O coordenador gostou da conversa. A diretoria cortou a vaga antes da resposta.']);
  switch (oc.id) {
    case 'treinador_tenistas': return sim ? 'Um juvenil da academia vai jogar o circuito e a família quer você na viagem.' : roda(v, oc.id, ['A família do juvenil escolheu um treinador que já tinha viajado o circuito.', 'O garoto quis levar o treinador antigo. Você ficou com o horário vago na quadra dois.']);
    case 'analista_desempenho': return sim ? 'O time que você analisou era o próximo adversário deles. Ligaram dois dias depois, querendo saber como você tinha visto aquilo.' : roda(v, oc.id, ['O clube agradeceu a análise e não falou em vaga. No jogo seguinte, a marcação do escanteio mudou.', 'O material não passou da recepção.', 'A comissão elogiou os cortes e disse que o orçamento do ano já estava fechado.']);
    case 'comentarista_esportivo': return sim ? 'Puseram você ao vivo num jogo de quarta à noite. No intervalo, o chefe de esportes já falava em contrato.' : roda(v, oc.id, ['No teste, você explicou muito bem o lance anterior enquanto saía o gol.', `A emissora de ${c} preferiu um ex-jogador conhecido.`, 'Gostaram da sua leitura do jogo. Pediram para você falar mais curto e voltar no ano que vem.']);
    case 'gerente_esportivo': return sim ? 'A diretoria leu o projeto inteiro e fez a pergunta que importa: quando você começa.' : roda(v, oc.id, ['A diretoria ouviu, elogiou e entregou o cargo ao cunhado de um conselheiro.', 'O presidente que gostou do projeto perdeu a eleição no mês seguinte.']);
    case 'analista_esports': return sim ? 'A equipe usou o seu estudo num jogo e ganhou os dois mapas. O convite veio na mesma noite.' : roda(v, oc.id, ['A equipe leu, agradeceu e trocou de jogo na semana seguinte.', 'Responderam que já tinham dois analistas e nenhum dinheiro para o terceiro.']);
    case 'criador_conteudo': return sim ? 'A agência olhou os seus números, e depois os seus vídeos, e mandou um contrato. Dá para viver disso.' : roda(v, oc.id, ['A agência já cuidava de três pessoas que falam do mesmo assunto.', 'Pediram para você voltar quando os números dobrassem.', 'A proposta deles ficava com metade de tudo. Você agradeceu e saiu.']);
    case 'caster_esports': return sim ? 'O trecho em que você narrou a virada correu entre os jogadores. A organização da liga pediu o seu contato.' : roda(v, oc.id, ['A transmissão teve quarenta pessoas assistindo, e a sua voz sumiu na segunda partida.', 'Elogiaram a narração e chamaram, para a vaga, um ex-jogador.']);
  }
  return '';
}

export function fazerBater71(v: Vida, op: OpBater71): string {
  const oc = ocupacao(op.oc), d = dispBater71(v, op), k = `bater71_${op.oc}`;
  if (!podeTentar(d)) return d.motivo ?? '';
  v.fatos[k] = v.t; v.fatos[`bater71n_${op.oc}`] = tentativas(v, op.oc) + 1;
  const sim = rngDe(v.id, k, v.t).chance(d.chance ?? 0.2), texto = resposta(v, oc, sim), nome = nomeOcupacao(v, oc);
  if (!sim) return texto;
  const abriu = novaOportunidade(v, { tipo: 'convite', ocupacaoId: oc.id, ...(oc.modalidade ? { dominio: oc.modalidade } : {}), meses: 24, chave: k, titulo: `Convite: ${nome}`, texto });
  if (!abriu) return `${texto} Mas a carreira de agora não deixa espaço para isso.`;
  escrever(v, { texto: `Bateu na porta e ouviu um sim: foi ${flex(ge(v), 'chamado', 'chamada')} para trabalhar como ${nome}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
  return `${texto} O convite está nas portas abertas: dá para aceitar ou recusar.`;
}
registrarExtra38(['bater71'], dispBater71 as never, fazerBater71 as never);
