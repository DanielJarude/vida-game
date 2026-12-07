/**
 * VIDA 47 · A VELHICE como TRAVESSIA (modelo 9), com o LAÇO (o cônjuge, os netos, os filhos) e o CAMPO do legado de
 * apoio: a entrada (o primeiro dia sem trabalhar — ou os 65 anos), o meio (um momento por ano: o corpo que pede, o neto
 * que passa a tarde, os anos a dois, o amigo que vai embora, o testamento, as memórias, a casa, o celular novo, a viagem
 * adiada, um começo novo) e a saída — a aceitação. O que se leva: quem você foi nessa fase, a roda de amigos, as memórias.
 *
 * As escolhas mexem de verdade: a saúde e a forma do corpo, o humor e a cabeça, a proximidade com o cônjuge, os netos e
 * os filhos, o dinheiro, e o que fica dito para depois (o testamento, as histórias contadas).
 */
import type { Pessoa, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { filhos, idade, idadePessoa, parceiro, vinculosVivos } from '../../nucleo';
import { anoTemporada42, mudar } from '../../v42/comum42';
import { sm44 } from '../criacao/criacao44';
import type { Travessia44 } from '../tipos44';
import { emCurso44, membro44, montarAno44, novaTravessia44, registrarTipoTrav44, sair44, type EscolhaTrav44, type ModeloTrav44 } from './travessia44';

const netos = (v: Vida): Pessoa[] => vinculosVivos(v).filter(x => x.vin.parentesco === 'neto' || x.vin.parentesco === 'bisneto').map(x => x.p);
const aposentado = (v: Vida) => !!v.trabalho.aposentadoria;
const corpo = (v: Vida, saude: number, forma = 0) => { v.corpo.saude = Math.round(clamp(v.corpo.saude + saude, 0, 100)); v.corpo.forma = Math.round(clamp(v.corpo.forma + forma, 0, 100)); };
const cabeca = (v: Vida, humor: number, estresse = 0) => { v.mente.felicidade = Math.round(clamp(v.mente.felicidade + humor, 0, 100)); v.mente.estresse = Math.round(clamp(v.mente.estresse + estresse, 0, 100)); };
const doPar = (v: Vida): Pessoa[] => { const x = parceiro(v); return x ? [x.p] : []; };
const nomeDoPar = (v: Vida) => parceiro(v)?.p.nome ?? 'quem divide a vida com você';
const aproximar = (v: Vida, ps: Pessoa[], d: number) => { for (const p of ps) { const vin = v.vinculos[p.id]; if (vin) vin.proximidade = mudar(vin.proximidade, d); } };

export const MODELOS_VELHICE44: ModeloTrav44[] = [
  /* ------------------------------------------------ a entrada */
  { tipo: 'primeiro_dia', ritual: 'entrada', quando: v => aposentado(v),
    titulo: () => 'O primeiro dia sem trabalhar', intro: v => `O despertador tocou na hora de sempre — por costume. Não tem para onde ir. ${parceiro(v) ? `${nomeDoPar(v)} pergunta o que você vai fazer agora.` : 'A casa está quieta.'}`,
    escolhas: v => [
      { id: 'descansar', rotulo: 'Desligar o despertador e dormir', sobre: 'Primeiro, descansar. O resto se vê.', ef: { vigor: 4, sentido: -4 }, efeito: v2 => { cabeca(v2, 4, -8); }, padrao: true },
      { id: 'projeto', rotulo: 'Começar o projeto que esperou anos', sobre: 'A horta, a oficina, o livro, a reforma da casa.', ef: { sentido: 10, vigor: 3 }, efeito: v2 => { cabeca(v2, 5); } },
      { id: 'bico', rotulo: 'Ligar para o antigo trabalho', sobre: 'Uma consultoria, umas horas por semana. Ainda serve.', ef: { sentido: 6, gente: 4 }, efeito: v2 => { v2.financas.conta += sm44(v2, 3); } },
      ...(parceiro(v) ? [{ id: 'casal', rotulo: `Um café longo com ${nomeDoPar(v)}`, sobre: 'Sem pressa, pela primeira vez em décadas.', ef: { gente: 8, sentido: 4 }, efeito: (v2: Vida) => { aproximar(v2, doPar(v2), 6); } }] : [])
    ] },
  { tipo: 'sessenta_cinco', ritual: 'entrada', quando: v => !aposentado(v),
    titulo: () => 'Os 65 anos', intro: () => 'Sessenta e cinco. O documento diz idoso; o espelho discorda — às vezes.',
    escolhas: v => [
      { id: 'festa', rotulo: 'Uma festa com todo mundo', sobre: 'A família, os amigos de sempre, um bolo grande.', custo: sm44(v, 1), ef: { gente: 10, sentido: 4 }, efeito: v2 => { cabeca(v2, 6); aproximar(v2, filhos(v2), 3); } },
      { id: 'quieto', rotulo: 'Passar o dia quieto', sobre: 'Um dia como os outros. Melhor assim.', ef: { sentido: -2 }, padrao: true },
      { id: 'exames', rotulo: 'Marcar os exames que vinha adiando', sobre: 'Presente para o corpo.', ef: { vigor: 10 }, efeito: v2 => { corpo(v2, 3); } }
    ] },
  /* ------------------------------------------------ o meio */
  { tipo: 'corpo',
    titulo: () => 'O corpo que pede', intro: () => 'O joelho reclama na escada, o sono ficou curto, o médico pede exames e uma caminhada por dia.',
    escolhas: () => [
      { id: 'cuidar', rotulo: 'Fazer tudo o que o médico pediu', sobre: 'Os exames, a caminhada, o remédio no horário.', ef: { vigor: 12 }, efeito: v => { corpo(v, 4, 4); } },
      { id: 'hidro', rotulo: 'Entrar na hidroginástica', sobre: 'O corpo agradece — e tem gente lá.', ef: { vigor: 8, gente: 6 }, grupo: { papel: 'grupo', d: 8 }, efeito: v => { corpo(v, 3, 5); cabeca(v, 3); } },
      { id: 'ignorar', rotulo: 'Ignorar: "é a idade"', sobre: 'É. E piora.', ef: { vigor: -10 }, efeito: v => { corpo(v, -4, -3); }, padrao: true }
    ] },
  { tipo: 'neto', quando: v => netos(v).some(n => idadePessoa(v, n) <= 14),
    titulo: () => 'A tarde com o neto', intro: v => { const n = netos(v).sort((a, b) => b.tNasc - a.tNasc)[0]; if (!n) return 'O neto vai passar a tarde com você.'; return `${n.nome} vai passar a tarde com você — os pais têm compromisso. ${idadePessoa(v, n) <= 5 ? 'Corre pela casa inteira.' : 'Chegou de mochila e celular.'}`; },
    escolhas: () => [
      { id: 'historias', rotulo: 'Contar as histórias de quando você era jovem', sobre: 'Os olhos arregalados. Algumas, vão ser recontadas um dia, para outros netos.', ef: { gente: 8, legado: 8 }, efeito: v2 => { aproximar(v2, netos(v2), 6); cabeca(v2, 4); } },
      { id: 'ensinar', rotulo: 'Ensinar uma coisa que você sabe fazer', sobre: 'Pescar, cozinhar, consertar, jogar xadrez.', ef: { legado: 10, sentido: 6 }, efeito: v2 => { aproximar(v2, netos(v2), 5); } },
      { id: 'tela', rotulo: 'Deixar na frente da TV', sobre: 'Tranquilo. Esquecível.', ef: { gente: -4 }, efeito: v2 => { aproximar(v2, netos(v2), 1); }, padrao: true }
    ] },
  { tipo: 'a_dois', quando: v => !!parceiro(v),
    titulo: () => 'Os anos a dois', intro: v => `Os filhos foram, a casa ficou grande. Você e ${nomeDoPar(v)} passam o dia juntos — às vezes, em silêncio demais.`,
    escolhas: v => [
      { id: 'viagem', rotulo: 'Uma viagem que vocês sempre quiseram', sobre: 'O lugar que ficou para depois por trinta anos.', custo: sm44(v, 4), ef: { gente: 10, sentido: 8 }, efeito: v2 => { aproximar(v2, doPar(v2), 8); cabeca(v2, 8, -6); } },
      { id: 'hobby', rotulo: 'Um hobby juntos', sobre: 'Dança de salão, a horta, o coral da igreja.', ef: { gente: 6, sentido: 6, vigor: 3 }, efeito: v2 => { aproximar(v2, doPar(v2), 6); } },
      { id: 'canto', rotulo: 'Cada um no seu canto', sobre: 'Respeitar o espaço. Ou desistir dele.', ef: { gente: -6 }, efeito: v2 => { aproximar(v2, doPar(v2), -3); }, padrao: true }
    ] },
  { tipo: 'testamento', unico: true,
    titulo: () => 'O testamento', intro: v => `${filhos(v).length ? 'Os filhos não tocam no assunto. ' : ''}O advogado diz que é melhor deixar tudo escrito: a casa, as economias, o que tem valor e o que tem história.`,
    escolhas: v => [
      { id: 'fazer', rotulo: 'Fazer o testamento agora', sobre: 'Tudo escrito, sem briga depois.', custo: sm44(v, 2), ef: { legado: 14, sentido: 4 }, efeito: v2 => { v2.fatos.testamento44 = v2.t; cabeca(v2, 2, -6); } },
      { id: 'em_vida', rotulo: 'Dividir parte em vida', sobre: 'Ver os filhos usarem enquanto você está aqui.', ef: { legado: 8, gente: 6 }, efeito: v2 => { const fs = filhos(v2).filter(f => f.vivo); if (fs.length && v2.financas.conta > sm44(v2, 12)) { v2.financas.conta -= sm44(v2, 8); aproximar(v2, fs, 6); } } },
      { id: 'depois', rotulo: 'Deixar para depois', sobre: '"Ainda tenho tempo."', ef: { legado: -10 }, padrao: true }
    ] },
  { tipo: 'memorias', unico: true,
    titulo: () => 'As memórias', intro: () => 'As caixas de fotos no armário, as histórias que só você sabe. Se não contar, ninguém vai saber.',
    escolhas: () => [
      { id: 'escrever', rotulo: 'Escrever as memórias', sobre: 'Um caderno por ano. Para quem vier.', ef: { legado: 14, sentido: 8 }, efeito: v => { v.fatos.memorias44 = v.t; cabeca(v, 4); } },
      { id: 'album', rotulo: 'Organizar as fotos com a família', sobre: 'Um domingo inteiro de "lembra disso?".', ef: { legado: 8, gente: 8 }, efeito: v => { aproximar(v, [...filhos(v), ...netos(v)], 4); } },
      { id: 'guardar', rotulo: 'Deixar nas caixas', sobre: 'Um dia alguém abre.', ef: { legado: -6 }, padrao: true }
    ] },
  { tipo: 'casa', unico: true, quando: v => filhos(v).some(f => f.vivo && idadePessoa(v, f) >= 25) && idade(v) >= 72,
    titulo: () => 'Mais perto dos filhos', intro: v => `${filhos(v).find(f => f.vivo)?.nome ?? 'Um dos filhos'} sugere que você venda a casa e vá morar mais perto — ou junto. "É mais seguro."`,
    escolhas: () => [
      { id: 'perto', rotulo: 'Mudar para perto', sobre: 'Os netos na esquina. A casa de antes, só na lembrança.', ef: { gente: 10, vigor: 4, sentido: -4 }, efeito: v => { aproximar(v, filhos(v), 6); } },
      { id: 'ficar', rotulo: 'Ficar na sua casa', sobre: '"Daqui eu só saio carregado." Autonomia — e a escada.', ef: { sentido: 6, vigor: -2 }, padrao: true },
      { id: 'juntos', rotulo: 'Morar junto', sobre: 'Ajuda dos dois lados, e menos espaço para cada um.', ef: { gente: 12, sentido: -6 }, efeito: v => { const f = filhos(v).find(x => x.vivo); if (f) { const vin = v.vinculos[f.id]; if (vin && !vin.convivio.includes('casa')) vin.convivio.push('casa'); vin.proximidade = mudar(vin.proximidade, 6); vin.tensao = mudar(vin.tensao, 4); } } }
    ] },
  { tipo: 'celular', unico: true, quando: v => anoTemporada42(v) >= 2010,
    titulo: () => 'O grupo da família', intro: () => 'Deram um celular novo e te puseram no grupo da família. Duzentas mensagens por dia, figurinhas, áudios de cinco minutos.',
    escolhas: () => [
      { id: 'aprender', rotulo: 'Aprender direito', sobre: 'Videochamada com os netos, a foto do almoço, o bom-dia com flores.', ef: { gente: 8, sentido: 4 }, efeito: v => { aproximar(v, netos(v), 4); } },
      { id: 'neto', rotulo: 'Pedir para o neto ensinar', sobre: 'Paciência dos dois lados.', ef: { gente: 6, legado: 2 }, efeito: v => { aproximar(v, netos(v), 6); } },
      { id: 'recusar', rotulo: 'Deixar na gaveta', sobre: '"Quem quiser falar comigo, liga."', ef: { gente: -6 }, padrao: true }
    ] },
  { tipo: 'viagem', unico: true, quando: v => v.financas.conta >= sm44(v, 8),
    titulo: () => 'A viagem adiada', intro: () => 'O lugar que você sempre disse que ia conhecer "quando tivesse tempo". Tempo, agora, tem.',
    escolhas: v => [
      { id: 'ir', rotulo: 'Ir', sobre: 'O avião, o hotel, a foto que você sonhou.', custo: sm44(v, 5), ef: { sentido: 12, vigor: 2 }, efeito: v2 => { cabeca(v2, 10, -6); v2.fatos.viagem44 = v2.t; } },
      { id: 'adiar', rotulo: 'Adiar de novo', sobre: 'O joelho, o dinheiro, o medo. Ano que vem.', ef: { sentido: -6 }, padrao: true }
    ] },
  { tipo: 'comecar', unico: true,
    titulo: () => 'Começar uma coisa nova', intro: () => 'Abriu uma turma de pintura (ou de violão, ou de informática) no centro de convivência. Dizem que nunca é tarde.',
    escolhas: () => [
      { id: 'sim', rotulo: 'Se inscrever', sobre: 'Desajeitado no começo. Feliz no fim.', ef: { sentido: 12, gente: 6 }, grupo: { papel: 'grupo', d: 6 }, efeito: v => { cabeca(v, 6); } },
      { id: 'nao', rotulo: '"Isso não é para mim"', sobre: 'A tarde fica como estava.', ef: { sentido: -4 }, padrao: true }
    ] },
  { tipo: 'trabalho', quando: v => aposentado(v) && v.financas.conta < sm44(v, 6),
    titulo: () => 'A aposentadoria não fecha a conta', intro: () => 'O remédio subiu, a conta de luz também. A aposentadoria não chega ao fim do mês.',
    escolhas: (v): EscolhaTrav44[] => [
      { id: 'voltar', rotulo: 'Voltar a trabalhar meio período', sobre: 'Cansa — e devolve um motivo para sair de casa.', ef: { sentido: 4, vigor: -3 }, efeito: (v2: Vida) => { v2.financas.conta += sm44(v2, 5); } },
      { id: 'filhos', rotulo: 'Aceitar ajuda dos filhos', sobre: 'O orgulho dói um pouco.', ef: { gente: 4, sentido: -4 }, efeito: (v2: Vida) => { if (filhos(v2).length) v2.financas.conta += sm44(v2, 3); } },
      { id: 'cortar', rotulo: 'Cortar o que der', sobre: 'Menos remédio de marca, menos saída.', ef: { vigor: -4 }, padrao: true }
    ].filter(e => e.id !== 'filhos' || filhos(v).length > 0) },
  /* ------------------------------------------------ a despedida de um amigo (vem quando alguém da roda se vai) */
  { tipo: 'enterro', quando: () => false,
    titulo: (_v, t) => `A despedida de ${String(t.sobre?.morreu ?? 'um amigo')}`, intro: (_v, t) => `${String(t.sobre?.morreu ?? 'Um amigo')} se foi. A roda fica menor — e o telefone toca menos.`,
    escolhas: (_v, t) => [
      { id: 'ir', rotulo: 'Ir ao velório e ficar até o fim', sobre: 'Rever gente que você não via há anos.', ef: { gente: 6, sentido: 2 }, grupo: { d: 4 }, efeito: v => { cabeca(v, -6); } },
      { id: 'familia', rotulo: 'Visitar a família depois', sobre: `A viúva (ou o viúvo) de ${String(t.sobre?.morreu ?? 'seu amigo').split(' ')[0]} agradece por anos.`, ef: { gente: 8, legado: 2 }, efeito: v => { cabeca(v, -4); } },
      { id: 'nao', rotulo: 'Não ir', sobre: 'Velório é demais para você agora.', ef: { gente: -6 }, efeito: v => { cabeca(v, -8, 4); }, padrao: true }
    ] }
];

/** A saída: a aceitação. */
const ACEITACAO44: ModeloTrav44 = {
  tipo: 'aceitacao', ritual: 'saida',
  titulo: () => 'A aceitação', intro: () => 'Os dias ficaram mais curtos e mais claros. O que passou, passou. O que importa agora cabe numa mão.',
  escolhas: v => [
    { id: 'paz', rotulo: 'Fazer as pazes com o que passou', sobre: 'Ligar para quem ficou mal resolvido. Perdoar — inclusive a si.', ef: { sentido: 10, gente: 4 }, efeito: (v2, t) => { cabeca(v2, 8, -10); aceitar(v2, t, 'paz'); } },
    { id: 'familia', rotulo: 'Juntar a família uma última vez em casa', sobre: 'Todo mundo à mesa, a sua receita, as histórias de sempre.', custo: sm44(v, 1), ef: { gente: 12, legado: 6 }, efeito: (v2, t) => { aproximar(v2, [...filhos(v2), ...netos(v2)], 6); aceitar(v2, t, 'familia'); } },
    { id: 'quieto', rotulo: 'Ficar em silêncio, olhando a janela', sobre: 'Não precisa dizer nada.', ef: {}, padrao: true, efeito: (v2, t) => { aceitar(v2, t, 'quieto'); } }
  ] as EscolhaTrav44[]
};

registrarTipoTrav44('velhice', {
  modelos: [...MODELOS_VELHICE44, ACEITACAO44],
  porAno: 1,
  eixos: {
    vigor: ['cuida do corpo que tem', 'deixou o corpo para lá', 'cuida do corpo quando dá'],
    gente: ['rodeado de gente', 'cada vez mais sozinho', 'com algumas pessoas por perto'],
    sentido: ['cada dia tem um porquê', 'os dias ficaram vazios', 'dias bons e dias compridos'],
    legado: ['deixa as coisas em ordem e as histórias contadas', 'deixa pendências para quem fica', 'deixou parte do que queria']
  }
});

function aceitar(v: Vida, t: Travessia44, como: string) {
  const fim = como === 'paz' ? 'Fez as pazes com o que passou.' : como === 'familia' ? 'Juntou a família uma última vez.' : 'Aceitou, em silêncio.';
  sair44(v, t, 'aceitacao', `A velhice, até aqui: ${fim}`, 'escolha');
}

/* ------------------------------------------------------------------ o ano */

/** A velhice começa na aposentadoria (a partir dos 55) ou aos 65; o ano monta o momento e, às vezes, leva alguém da roda. */
export function velhice44De(v: Vida): Travessia44 | undefined {
  const i = idade(v);
  const ativa = emCurso44(v, 'velhice') ?? Object.values(v.vp44?.trav ?? {}).find(t => t.tipo === 'velhice');
  if (!ativa && !((aposentado(v) && i >= 55) || i >= 65)) return undefined;
  const ano = anoTemporada42(v);
  const novo = !ativa;
  const t = ativa ?? novaTravessia44(v, 'velhice', 'velhice', ['vigor', 'gente', 'sentido', 'legado'], { inicio: i, aposentado: aposentado(v) ? 1 : 0 });
  if (novo) t.grupo = [membro44(v, t, 'domino', i + 2, 0), membro44(v, t, 'vizinha', i - 3, 1), membro44(v, t, 'antigo', i, 2), membro44(v, t, 'grupo', i - 5, 3)];
  if (t.saida || t.ano === ano) return t;
  const n = ano - t.ano0 + 1;
  // A aceitação: depois de alguns anos, com a idade alta ou o corpo pedindo.
  if (n >= 4 && (i >= 85 || v.corpo.saude < 30) && t.vistos.aceitacao === undefined) { montarAno44(v, t, n, ['saida']); return t; }
  montarAno44(v, t, n, novo ? ['entrada'] : []);
  // A roda fica menor: alguém se vai (mais perto dos 80, mais vezes).
  const r = rngDe(v.id, 'velhice44_roda', ano);
  const vivos = t.grupo.filter(g => !g.saiu);
  if (!novo && vivos.length && r.chance(clamp((i - 66) / 100, 0.03, 0.22))) {
    const g = r.pick(vivos);
    g.saiu = ano;
    t.sobre = { ...(t.sobre ?? {}), morreu: g.nome };
    t.momentos.push({ id: `${t.id}_enterro_${ano}`, tipo: 'enterro', n, mes: 9, titulo: `A despedida de ${g.nome}` });
  }
  return t;
}

export const PAPEL_VELHICE44: Record<string, (g: 'masculino' | 'feminino') => string> = {
  domino: g => (g === 'feminino' ? 'a parceira do carteado' : 'o parceiro do dominó'),
  vizinha: g => (g === 'feminino' ? 'a vizinha de porta' : 'o vizinho de porta'),
  antigo: g => (g === 'feminino' ? 'a amiga de longa data' : 'o amigo de longa data'),
  grupo: g => (g === 'feminino' ? 'a do grupo de convivência' : 'o do grupo de convivência')
};
