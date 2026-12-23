/**
 * VIDA 54 · A CRIAÇÃO, mais funda (completa a VIDA 44; manual, seção 9, modelo 8).
 *
 *   o que não é temperamento   o GOSTO (o brinquedo, aos 2), o MEDO (aos 3; passa, com ajuda ou com a idade) e o TALENTO
 *                              (entre os 5 e os 8; o desenho, a música, a bola, os números, as palavras, as mãos, os
 *                              bichos, cuidar, o palco) — puxado pelo jeito da criança, cultivado (ou não) pelas escolhas;
 *   os marcos do jeito         o elétrico e o tímido não vivem os mesmos anos: cada grau de cada eixo tem as suas
 *                              situações (o bilhete da professora, o recreio sozinho, o oito que faz chorar, o rádio
 *                              desmontado, a porta batida), e a casa também (a separação, o aperto, o avô doente, o irmão
 *                              comparado, o bicho que morreu). Esses vêm antes dos marcos de qualquer criança;
 *   o que fica                 o talento cultivado vira o curso que ele escolhe aos 17 (a trajetória do filho lê o fato); o
 *                              medo enfrentado some do desenho; o que ficou sem resposta segue o jeito da casa.
 */
import { paisDaVida } from '../../mundo/vida';
import type { Pessoa, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { filhos, idadePessoa } from '../../nucleo';
import { flex } from '../../texto';
import { moraJunto } from '../../sistemas/vinculos';
import { CURSOS_NPC } from '../../sistemas/filhos';
import { AO_ANO_CRIA44, grauDoJeito44, MODELOS44, sm44, type Escolha44, type Modelo44 } from '../../v44/criacao/criacao44';
import type { Cria44, Estilo44, Rumo44 } from '../../v44/tipos44';

/* ------------------------------------------------------------------ as palavras */

/** Troca as marcas do texto pelo nome e pelo gênero da criança: {n} {ele} {Ele} {dele} {o} {um} {lo} {filho}. */
export function frase54(p: Pessoa, s: string): string {
  const f = (m: string, w: string) => flex(p.genero, m, w, m);
  return s.replace(/\{n\}/g, p.nome).replace(/\{Ele\}/g, f('Ele', 'Ela')).replace(/\{ele\}/g, f('ele', 'ela')).replace(/\{dele\}/g, f('dele', 'dela')).replace(/\{nele\}/g, f('nele', 'nela'))
    .replace(/\{o\}/g, f('o', 'a')).replace(/\{um\}/g, f('um', 'uma')).replace(/\{lo\}/g, f('lo', 'la')).replace(/\{filho\}/g, f('filho', 'filha'));
}

/* ------------------------------------------------------------------ o gosto, o medo, o talento */

export interface Talento54 { id: string; nome: string; aparece: string; aula: (ano: number) => string; competicao: string; vida: string; cursos: string[]; puxa: (t: Pessoa['temperamento']) => number }
export const TALENTOS54: Talento54[] = [
  { id: 'desenho', nome: 'o desenho', aparece: '{n} desenha em tudo: no caderno, na parede, no guardanapo. E desenha bem — a professora mandou um bilhete dizendo isso.', aula: () => 'Uma aula de desenho', competicao: 'O desenho de {n} foi escolhido para a exposição da escola — e para um concurso da cidade.', vida: '{n} quer ser artista — ou trabalhar com isso: design, arquitetura, quadrinhos.', cursos: ['design', 'arquitetura', 'publicidade'], puxa: t => t.abertura * 1.2 - t.extroversao * 0.3 },
  { id: 'musica', nome: 'a música', aparece: '{n} batuca em tudo e canta afinado. Tirou de ouvido a música da novela no teclado de brinquedo.', aula: ano => (ano < 1990 ? 'Aula de piano com a vizinha' : 'Aula de música (violão ou teclado)'), competicao: '{n} vai tocar sozinh{o} na apresentação de fim de ano.', vida: '{n} quer viver de música.', cursos: ['licenciatura', 'publicidade', 'letras'], puxa: t => t.abertura * 0.8 + t.extroversao * 0.3 },
  { id: 'bola', nome: 'o esporte', aparece: '{n} corre mais que todo mundo da turma. O professor de educação física perguntou se já pensaram em escolinha.', aula: () => 'A escolinha (futebol, vôlei, natação, o que tiver perto)', competicao: 'O time de {n} chegou na final do campeonato da cidade.', vida: '{n} quer ser atleta — ou trabalhar com esporte.', cursos: ['ed_fisica', 'fisioterapia', 'nutricao'], puxa: t => t.extroversao * 1.0 + t.estabilidade * 0.3 },
  { id: 'contas', nome: 'os números', aparece: '{n} faz conta de cabeça mais rápido que você. Conta os carros, as escadas, o troco.', aula: ano => (ano < 1995 ? 'Um curso de matemática por correspondência' : 'A olimpíada de matemática e o reforço puxado'), competicao: '{n} passou para a segunda fase da olimpíada de matemática.', vida: '{n} quer fazer exatas: engenharia, computação, economia.', cursos: ['computacao', 'eng_civil', 'economia', 'contabeis', 'eng_producao'], puxa: t => t.responsabilidade * 0.9 + t.abertura * 0.4 - t.extroversao * 0.2 },
  { id: 'palavras', nome: 'as palavras', aparece: '{n} lê tudo o que encontra, até bula de remédio. Escreve histórias no caderno e lê para quem quiser ouvir.', aula: () => 'A biblioteca toda semana e uma oficina de escrita', competicao: 'A redação de {n} ganhou o concurso da escola e vai para o jornal da cidade.', vida: '{n} quer trabalhar com as palavras: jornalismo, direito, letras.', cursos: ['jornalismo', 'direito', 'letras'], puxa: t => t.abertura * 0.7 + t.responsabilidade * 0.4 - t.extroversao * 0.4 },
  { id: 'maos', nome: 'as mãos', aparece: '{n} monta e desmonta tudo, conserta o carrinho do primo, ajuda no que tiver ferramenta.', aula: () => 'Um curso de robótica (ou a oficina do tio, no sábado)', competicao: 'O projeto de {n} foi para a feira de ciências da região.', vida: '{n} quer trabalhar com as mãos: engenharia, mecânica, um ofício.', cursos: ['eng_mecanica', 'eng_producao', 'eng_civil'], puxa: t => t.abertura * 0.6 + t.responsabilidade * 0.3 - t.afabilidade * 0.2 },
  { id: 'bichos', nome: 'os bichos', aparece: '{n} sabe o nome de todos os bichos e não passa por um cachorro sem parar. Já trouxe passarinho machucado para casa.', aula: () => 'Visitas ao zoológico e um voluntariado num abrigo de animais', competicao: '{n} cuidou do filhote abandonado da rua até ele ser adotado. Saiu no jornalzinho do bairro.', vida: '{n} quer cuidar de bichos: veterinária, biologia, o campo.', cursos: ['veterinaria', 'agronomia', 'ciencias_biologicas'], puxa: t => t.afabilidade * 0.9 + t.abertura * 0.3 },
  { id: 'cuidar', nome: 'cuidar dos outros', aparece: '{n} é quem percebe quando alguém está mal. Cuida do irmão, da avó, do colega que caiu.', aula: () => 'Um curso de primeiros socorros para crianças', competicao: '{n} socorreu um colega que se machucou no recreio. A escola fez uma homenagem.', vida: '{n} quer cuidar de gente: medicina, enfermagem, psicologia.', cursos: ['enfermagem', 'medicina', 'psicologia', 'fisioterapia', 'servico_social'], puxa: t => t.afabilidade * 1.0 + t.estabilidade * 0.3 },
  { id: 'palco', nome: 'o palco', aparece: '{n} imita todo mundo, inventa peça com os primos e cobra ingresso. Faz a família inteira rir.', aula: () => 'Aula de teatro', competicao: '{n} ganhou o papel principal na peça da escola.', vida: '{n} quer ser ator — ou trabalhar com comunicação.', cursos: ['publicidade', 'jornalismo'], puxa: t => t.extroversao * 1.1 + t.abertura * 0.4 }
];

export interface Medo54 { id: string; nome: string; aparece: string; enfrentar: string; passou: string }
export const MEDOS54: Medo54[] = [
  { id: 'escuro', nome: 'o escuro', aparece: '', enfrentar: '', passou: 'O monstro do armário foi embora.' },
  { id: 'agua', nome: 'a água', aparece: '{n} grita quando a água chega no rosto. Na praia, não passa da areia.', enfrentar: 'A escola tem aula de natação. {n} chorou só de ver a piscina.', passou: '{n} já mergulha — e não quer sair da água.' },
  { id: 'cachorro', nome: 'os cachorros', aparece: 'Um cachorro latiu perto e {n} nunca mais passou por aquela calçada. Atravessa a rua por qualquer latido.', enfrentar: 'O vizinho tem um cachorro manso, velho, que adora criança. Ele convidou {n} para conhecer.', passou: '{n} faz carinho em cachorro na rua — e pede um.' },
  { id: 'altura', nome: 'a altura', aparece: '{n} trava no escorregador alto e não sobe nem a escada do prédio olhando para baixo.', enfrentar: 'A turma vai fazer arvorismo no passeio da escola. {n} quer ir com os amigos e tem medo.', passou: '{n} subiu no brinquedo mais alto do parque. E foi duas vezes.' },
  { id: 'medico', nome: 'o médico', aparece: 'Na última vacina, foram três pessoas para segurar {n}. Agora o choro começa no portão do posto.', enfrentar: 'A vacina do reforço é na semana que vem. {n} já sabe.', passou: '{n} tomou a vacina sem chorar e ganhou o adesivo.' },
  { id: 'trovao', nome: 'o trovão', aparece: 'Toda chuva forte, {n} corre para debaixo da mesa e tapa os ouvidos.', enfrentar: 'A tempestade chegou de noite, forte, e a luz acabou.', passou: '{n} conta os segundos entre o raio e o trovão — sabe a distância.' },
  { id: 'sozinho', nome: 'ficar sozinh{o}', aparece: '{n} não fica num cômodo sem ninguém. Segue você até o banheiro.', enfrentar: 'A turma vai acampar uma noite com a escola. A primeira noite longe de casa.', passou: '{n} já dorme na casa dos amigos — e volta contando tudo.' },
  { id: 'palco_medo', nome: 'falar em público', aparece: '{n} trava quando todo mundo olha. Na roda de apresentação, fica muda de vermelh{o}.', enfrentar: 'Vai ter apresentação na frente da escola inteira, com os pais na plateia.', passou: '{n} apresentou o trabalho em pé, olhando para a turma.' }
];

export interface Gosto54 { id: string; nome: string; desde?: number }
export const GOSTOS54: Gosto54[] = [
  { id: 'bola', nome: 'a bola' }, { id: 'bonecos', nome: 'os bonecos' }, { id: 'carrinhos', nome: 'os carrinhos' }, { id: 'blocos', nome: 'os blocos de montar' },
  { id: 'livros', nome: 'os livros de figura' }, { id: 'videogame', nome: 'o videogame', desde: 1985 }, { id: 'bicicleta', nome: 'a bicicleta' }, { id: 'pipa', nome: 'a pipa' }, { id: 'tablet', nome: 'o tablet', desde: 2011 }
];

const talento54 = (id?: string) => TALENTOS54.find(t => t.id === id);
const medo54 = (id?: string) => MEDOS54.find(t => t.id === id);
export const gosto54 = (id?: string) => GOSTOS54.find(t => t.id === id);
export const x54De = (c: Cria44) => (c.x54 ??= {});

/** O ano da criança: o gosto aparece aos 2, o medo aos 3, o talento entre os 5 e os 8 (puxado pelo jeito). */
function revelar54(v: Vida, p: Pessoa, c: Cria44, idade: number, ano: number): void {
  const x = x54De(c);
  const r = rngDe(v.id, 'cria54', p.id);
  const t = p.temperamento ?? { extroversao: 0, afabilidade: 0, responsabilidade: 0, abertura: 0, estabilidade: 0 };
  if (!x.gosto && idade >= 2) {
    const ok = GOSTOS54.filter(g => !g.desde || ano >= g.desde);
    x.gosto = ok[Math.floor(r.next() * ok.length)].id;
  }
  if (!x.medo && idade >= 3) {
    // Quem é sensível ou tímido tem mais medo de gente (a plateia, ficar sozinho); os outros, de coisas.
    const timido = t.extroversao <= -0.25 || t.estabilidade <= -0.25;
    const pool = MEDOS54.filter(m => m.id !== 'palco_medo' || timido);
    x.medo = pool[Math.floor(r.next() * pool.length)].id;
    if (x.medo === 'escuro' && c.vistos.escuro !== undefined) x.medoFim = v.t;
  }
  // O medo de criança costuma passar sozinho com a idade (o enfrentado passa antes).
  if (x.medo && x.medoFim === undefined && idade >= 9 && r.chance(0.12 * (idade - 8))) x.medoFim = v.t;
  const quando = 5 + Math.floor(rngDe(v.id, 'cria54_t', p.id).next() * 4);
  if (!x.talento && idade >= quando) {
    const notas = TALENTOS54.map(tal => ({ id: tal.id, n: tal.puxa(t) + rngDe(v.id, 'cria54_tal', p.id, tal.id).next() * 1.1 }));
    x.talento = notas.sort((a, b) => b.n - a.n)[0].id;
    x.cultivo = 0;
  }
  // Aos 16, o talento cultivado vira caminho: o curso que ele escolhe (a trajetória do filho lê o fato).
  if (idade >= 16 && x.talento && (x.cultivo ?? 0) >= 3 && x.futuro !== 'nao') {
    const tal = talento54(x.talento)!;
    const curso = tal.cursos[Math.floor(r.next() * tal.cursos.length)];
    const idx = CURSOS_NPC.indexOf(curso);
    if (idx >= 0 && v.fatos[`fil_curso_talento_${p.id}`] === undefined) v.fatos[`fil_curso_talento_${p.id}`] = idx;
  }
}
AO_ANO_CRIA44.push(revelar54);

/* ------------------------------------------------------------------ as condições */

const ficha = (v: Vida, p: Pessoa) => v.vp44?.cria[p.id];
/** O grau de um eixo, se ele já apareceu (−2..2); antes de aparecer, 0. */
export function grau54(v: Vida, p: Pessoa, id: string): number {
  const c = ficha(v, p);
  if (!c?.jeito.some(j => j.id === id)) return 0;
  return grauDoJeito44((p.temperamento as unknown as Record<string, number> | undefined)?.[id] ?? 0);
}
const tal = (v: Vida, p: Pessoa) => ficha(v, p)?.x54?.talento;
const cultivo = (v: Vida, p: Pessoa) => ficha(v, p)?.x54?.cultivo ?? 0;
const medoAtivo = (v: Vida, p: Pessoa) => { const x = ficha(v, p)?.x54; return x?.medo && x.medoFim === undefined ? x.medo : undefined; };
const irmaos = (v: Vida, p: Pessoa) => filhos(v).filter(x => x.id !== p.id && !x.especie && x.vivo);
const irmaoMenor = (v: Vida, p: Pessoa) => irmaos(v, p).some(x => x.tNasc > p.tNasc);
const separados = (v: Vida, p: Pessoa) => !!v.vinculos[p.id] && !moraJunto(v.vinculos[p.id]);
const aperto = (v: Vida) => v.financas.conta < sm44(v, 1.5);
const avoIdoso = (v: Vida) => Object.values(v.vinculos).some(w => (w.parentesco === 'mae' || w.parentesco === 'pai') && v.pessoas[w.pessoaId]?.vivo && idadePessoa(v, v.pessoas[w.pessoaId]) >= 72);
const bichoVelho = (v: Vida) => Object.values(v.pessoas).some(x => x.especie && x.vivo && v.vinculos[x.id] && idadePessoa(v, x) >= 10);
const pouca = (v: Vida, p: Pessoa) => (v.vinculos[p.id]?.presenca ?? 40) < 35;

/* ------------------------------------------------------------------ o jeito de escrever um marco */

type E = [id: string, rotulo: string, sobre: string, estilo: Estilo44, ef: Partial<Rumo44>, extra?: Partial<Escolha44>];
interface Def { tipo: string; de: number; ate: number; quando: (v: Vida, p: Pessoa, ano: number) => boolean; titulo: string | ((p: Pessoa, ano: number) => string); intro: string | ((v: Vida, p: Pessoa, ano: number) => string); escolhas: (v: Vida, p: Pessoa, ano: number) => E[]; unico?: boolean; dele?: boolean }
function M(d: Def): Modelo44 {
  return {
    tipo: d.tipo, de: d.de, ate: d.ate, doJeito: true, ...(d.unico ? { unico: true } : {}), ...(d.dele ? { dele: true } : {}),
    quando: d.quando,
    titulo: (p, ano) => frase54(p, typeof d.titulo === 'string' ? d.titulo : d.titulo(p, ano)),
    intro: (v, p, ano) => frase54(p, typeof d.intro === 'string' ? d.intro : d.intro(v, p, ano)),
    escolhas: (v, p, ano) => d.escolhas(v, p, ano).map(([id, rotulo, sobre, estilo, ef, extra]) => ({ id, rotulo: frase54(p, rotulo), sobre: frase54(p, sobre), estilo, ef, ...extra }))
  };
}
/** Cultivar o talento (n pontos; negativo desanima). */
const cultiva = (n: number): Partial<Escolha44> => ({
  depois: (v, p) => {
    const c = ficha(v, p); if (!c) return;
    const x = x54De(c);
    x.cultivo = clamp((x.cultivo ?? 0) + n, -3, 10);
    if (n >= 2 && x.cultivo >= 3) return frase54(p, `${talento54(x.talento)?.nome.replace(/^./, m => m.toUpperCase())} virou parte de quem {ele} é.`);
    if (n < 0) return frase54(p, '{n} foi deixando de lado.');
  }
});
/** Enfrentar o medo: com apoio, costuma passar; à força, às vezes piora. */
const enfrenta = (chance: number): Partial<Escolha44> => ({
  depois: (v, p) => {
    const c = ficha(v, p); if (!c) return;
    const x = x54De(c);
    if (!x.medo || x.medoFim !== undefined) return;
    if (rngDe(v.id, 'medo54', p.id, v.t).chance(chance)) { x.medoFim = v.t; return frase54(p, medo54(x.medo)!.passou); }
    return frase54(p, 'O medo continuou — menor, talvez.');
  }
});
const custa = (v: Vida, n: number): Partial<Escolha44> => ({ custo: sm44(v, n) });
const tem = (v: Vida, n: number) => v.financas.conta > sm44(v, n * 3);

/* ------------------------------------------------------------------ os marcos do jeito */

export const MODELOS54: Modelo44[] = [
  /* ---- extroversão alta: o agitado, o elétrico */
  M({ tipo: 'agitado_festa', de: 2, ate: 6, quando: (v, p) => grau54(v, p, 'extroversao') >= 1, titulo: 'A festa dos outros',
    intro: (v, p) => (grau54(v, p, 'extroversao') === 2 ? 'No aniversário do priminho, {n} subiu na mesa do bolo, soltou os balões e saiu correndo com o presente de outra criança.' : 'No aniversário do priminho, {n} não parou um minuto: pulou, gritou, derrubou o refrigerante.'),
    escolhas: () => [['tirar', 'Tirar da festa um pouco, até acalmar', 'Cinco minutos no carro. A festa espera.', 'firme', { limite: 5 }, { tensao: 2 }], ['canalizar', 'Arrumar uma tarefa: distribuir os docinhos', 'Toda aquela energia com um trabalho para fazer.', 'conversar', { limite: 2, autoestima: 3 }], ['deixar', 'Deixar: é criança, é festa', 'Os outros pais olham torto.', 'deixar', { autonomia: 2, limite: -4 }]] }),
  M({ tipo: 'agitado_bilhete', de: 6, ate: 10, quando: (v, p) => grau54(v, p, 'extroversao') >= 1, titulo: 'O bilhete da professora',
    intro: '"{n} não para sentad{o}, conversa durante a explicação e atrapalha os colegas." É o terceiro bilhete do mês.',
    escolhas: () => [['castigo', 'Castigo: sem desenho a semana inteira', 'O recado é claro. A energia continua lá.', 'firme', { limite: 4, autoestima: -2 }, { tensao: 3 }], ['esporte', 'Botar num esporte para gastar a energia', 'Duas tardes por semana correndo. Chega cansad{o}.', 'conversar', { limite: 3, autoestima: 3 }], ['professora', 'Conversar com a professora sobre o que funciona', 'Sentar na frente, ter tarefa de ajudante.', 'conversar', { limite: 2, confianca: 2 }, { presenca: 2 }], ['passa', 'Achar exagero da escola', '{n} ouve você dizer isso.', 'deixar', { limite: -5, autonomia: 2 }]] }),
  M({ tipo: 'eletrico_avaliacao', de: 6, ate: 10, unico: true, quando: (v, p) => grau54(v, p, 'extroversao') === 2, titulo: (_p, ano) => (ano >= 1995 ? 'A escola fala em TDAH' : 'A escola chama de "criança-problema"'),
    intro: (_v, _p, ano) => (ano >= 1995 ? 'A coordenadora sugere uma avaliação: pode ser déficit de atenção, pode ser só o jeito. {n} esquece tudo e não para.' : 'A coordenadora diz que {n} é uma "criança-problema" e que talvez a escola não dê conta.'),
    escolhas: (v, _p, ano) => [
      ...(ano >= 1995 ? [['avaliar', 'Fazer a avaliação com especialista', 'Se for, tem tratamento; se não for, vocês sabem lidar melhor.', 'conversar', { limite: 4, autoestima: 3, confianca: 2 }, tem(v, 2) ? custa(v, 2) : {}] as E] : []),
      ['rotina', 'Montar uma rotina firme em casa', 'Horário para tudo, tela contada, quadro na geladeira.', 'firme', { limite: 6, autonomia: -1 }],
      ['defender', 'Defender {n} na escola: é o jeito {dele}', 'A escola recua. O problema fica.', 'acolher', { autoestima: 4, limite: -3 }],
      ['trocar', 'Trocar de escola', 'Começar de novo, longe do rótulo.', 'deixar', { autoestima: 2, confianca: -1 }]] }),
  M({ tipo: 'agitado_plateia', de: 8, ate: 13, quando: (v, p) => grau54(v, p, 'extroversao') >= 1, titulo: 'O show de talentos',
    intro: '{n} se inscreveu no show de talentos da escola sem avisar ninguém. Vai ser sexta, e ainda não sabe o que vai apresentar.',
    escolhas: (v, p) => [['ensaiar', 'Ensaiar junto a semana inteira', 'Toda noite na sala, até ficar bom.', 'acolher', { autoestima: 5, confianca: 3 }, { presenca: 4, ...(tal(v, p) === 'palco' || tal(v, p) === 'musica' ? cultiva(1) : {}) }], ['improvisar', 'Deixar improvisar', '{n} gosta de plateia; vai dar um jeito.', 'deixar', { autonomia: 4, autoestima: 1 }], ['avisar', 'Exigir que avise antes da próxima vez', 'Combinado é combinado.', 'firme', { limite: 3, autoestima: -1 }]] }),
  M({ tipo: 'agitado_casa_cheia', de: 12, ate: 16, quando: (v, p) => grau54(v, p, 'extroversao') >= 1, titulo: 'A casa cheia',
    intro: 'Toda tarde tem cinco amigos de {n} na sala. Comem tudo, falam alto, ficam até a noite.',
    escolhas: (v) => [['receber', 'Receber: melhor aqui do que na rua', 'Você conhece os amigos. A despensa sofre.', 'acolher', { confianca: 5, autonomia: 1 }, aperto(v) ? {} : custa(v, 0.3)], ['dias', 'Combinar dias e horário', 'Terça e quinta, até as oito.', 'conversar', { limite: 4, confianca: 2 }], ['proibir', 'Acabar com a festa: casa não é clube', '{n} passa a sumir à tarde.', 'firme', { limite: 3, confianca: -4 }, { tensao: 4 }]] }),

  /* ---- extroversão baixa: o quieto, o tímido */
  M({ tipo: 'timido_porta', de: 3, ate: 7, quando: (v, p) => grau54(v, p, 'extroversao') <= -1, titulo: 'Na porta da festa',
    intro: '{n} agarrou a sua perna na porta da festa e não quer entrar. Lá dentro, a criançada no pula-pula.',
    escolhas: () => [['junto', 'Entrar junto e ficar até {ele} se soltar', 'Meia hora do seu lado; depois, um pé no pula-pula.', 'acolher', { confianca: 4, autoestima: 3 }, { presenca: 3 }], ['empurrar', 'Levar até o brinquedo e sair de perto', 'Às vezes funciona. Às vezes vira choro.', 'firme', { autonomia: 4, autoestima: -2 }], ['ir', 'Ir embora: não precisa', 'Alívio. A próxima festa vai ser igual.', 'deixar', { confianca: 2, autonomia: -3 }]] }),
  M({ tipo: 'timido_recreio', de: 6, ate: 10, quando: (v, p) => grau54(v, p, 'extroversao') <= -1, titulo: 'O recreio sozinh{o}',
    intro: 'A professora contou: no recreio, {n} fica num canto, lendo ou olhando os outros. Não tem ninguém com quem brincar.',
    escolhas: () => [['convidar', 'Convidar um colega para brincar em casa', 'Um amigo de cada vez, no terreno de {n}.', 'conversar', { autoestima: 4, confianca: 2 }, { presenca: 2 }], ['perguntar', 'Perguntar se {ele} se importa', 'Talvez goste do canto. Talvez não saiba dizer.', 'conversar', { confianca: 4 }], ['forcar', 'Dizer que precisa se enturmar', '{n} ouve que tem algo errado com {ele}.', 'firme', { autoestima: -4, autonomia: 2 }], ['respeitar', 'Respeitar: cada um tem o seu jeito', 'O canto continua sendo dele.', 'deixar', { autonomia: 2 }]] }),
  M({ tipo: 'timido_mudo', de: 4, ate: 7, unico: true, quando: (v, p) => grau54(v, p, 'extroversao') === -2, titulo: 'Não fala na escola',
    intro: 'Em casa, {n} fala pelos cotovelos. Na escola, a professora nunca ouviu a voz {dele}. Já faz um semestre.',
    escolhas: (v) => [['psicologo', 'Procurar uma psicóloga infantil', 'Sem pressa, com brincadeira. Leva meses.', 'conversar', { autoestima: 5, confianca: 3 }, tem(v, 2) ? custa(v, 1.5) : {}], ['ponte', 'Levar um amigo de casa para a mesma turma', 'Uma ponte entre os dois mundos.', 'acolher', { autoestima: 3, confianca: 2 }], ['cobrar', 'Cobrar: "Você sabe falar"', '{Ele} sabe. O nó aperta.', 'firme', { autoestima: -5, confianca: -3 }, { tensao: 3 }]] }),
  M({ tipo: 'timido_apresentacao', de: 8, ate: 12, quando: (v, p) => grau54(v, p, 'extroversao') <= -1, titulo: 'O trabalho oral',
    intro: 'Na semana que vem, {n} tem que apresentar um trabalho na frente da turma. Já está com dor de barriga.',
    escolhas: () => [['treinar', 'Treinar na sala, com a família de plateia', 'Cinco vezes, até sair sem papel.', 'acolher', { autoestima: 5, confianca: 2 }, { presenca: 3 }], ['bilhete', 'Pedir à professora que apresente só para ela', 'Escapa desta. A próxima vem.', 'acolher', { confianca: 3, autonomia: -3 }], ['vai', 'Dizer que todo mundo passa por isso', 'E vai. Com a voz tremendo.', 'firme', { autonomia: 4, autoestima: 1 }]] }),
  M({ tipo: 'timido_quarto', de: 11, ate: 15, quando: (v, p) => grau54(v, p, 'extroversao') <= -1, titulo: 'O mundo dentro do quarto',
    intro: (_v, _p, ano) => `{n} passa o fim de semana inteiro no quarto, ${ano < 1995 ? 'com os livros e o rádio' : ano < 2010 ? 'no computador' : 'no celular e no jogo on-line'}. Diz que tem amigos "lá".`,
    escolhas: (_v, _p, ano) => [['entrar', `Pedir para conhecer ${ano < 1995 ? 'o que {ele} lê' : 'o jogo e os amigos de lá'}`, 'Entrar no mundo {dele} em vez de tirar {ele} de lá.', 'conversar', { confianca: 6, autoestima: 2 }, { presenca: 3 }], ['programa', 'Um programa de família por fim de semana', 'Obrigatório. Reclama, vai, às vezes gosta.', 'firme', { limite: 3, confianca: -1 }], ['deixar', 'Deixar: está em casa, está seguro', 'A porta fica fechada.', 'deixar', { autonomia: 3, confianca: -2 }]] }),

  /* ---- afabilidade alta: o carinhoso, o grudado */
  M({ tipo: 'carinhoso_lanche', de: 5, ate: 9, quando: (v, p) => grau54(v, p, 'afabilidade') >= 1, titulo: 'O lanche que some',
    intro: 'Você descobriu: {n} dá o lanche inteiro para um colega todo dia. E o colega pediu também o estojo novo.',
    escolhas: () => [['dois', 'Mandar dois lanches', 'Generosidade com garantia.', 'acolher', { autoestima: 3, confianca: 3 }], ['limite', 'Ensinar que também pode dizer não', 'Ser bom não é ser usado.', 'conversar', { autoestima: 4, limite: 3 }], ['proibir', 'Proibir de dar as coisas', '{n} não entende o que fez de errado.', 'firme', { limite: 3, autoestima: -3, confianca: -2 }]] }),
  M({ tipo: 'carinhoso_bicho', de: 5, ate: 11, unico: true, quando: (v, p) => grau54(v, p, 'afabilidade') >= 1 || tal(v, p) === 'bichos', titulo: 'O bicho da rua',
    intro: '{n} chegou com um filhote magro no colo, achado na calçada da escola. Já deu nome.',
    escolhas: (v, p) => [['ficar', 'Ficar com ele', 'Um bicho em casa: vacina, ração, responsabilidade.', 'acolher', { confianca: 5, autoestima: 4, limite: 2 }, { ...custa(v, 0.5), ...(tal(v, p) === 'bichos' ? cultiva(2) : {}) }], ['adocao', 'Cuidar até achar quem adote', 'Uma semana de cuidado; depois, a despedida.', 'conversar', { autoestima: 3, autonomia: 2 }, tal(v, p) === 'bichos' ? cultiva(1) : {}], ['nao', 'Devolver para a rua', '{n} chora a noite inteira.', 'firme', { confianca: -4, autoestima: -2 }, { tensao: 3 }]] }),
  M({ tipo: 'grudado_briga', de: 5, ate: 12, quando: (v, p) => grau54(v, p, 'afabilidade') >= 1 && !separados(v, p) && Object.values(v.vinculos).some(w => !!w.romance && moraJunto(w)), titulo: 'Quando vocês brigam',
    intro: 'Vocês discutiram alto na cozinha. Depois, {n} apareceu com um desenho de vocês três de mãos dadas e pediu para fazerem as pazes.',
    escolhas: () => [['explicar', 'Explicar que adulto briga e faz as pazes', 'E fazer as pazes na frente {dele}.', 'conversar', { confianca: 5, autoestima: 4 }], ['esconder', 'Prometer não brigar mais na frente {dele}', 'Promessa difícil. {Ele} vai estar de olho.', 'acolher', { confianca: 2, autoestima: 1 }], ['ignorar', 'Dizer que não é assunto de criança', 'O desenho fica na gaveta.', 'firme', { confianca: -4, autoestima: -3 }]] }),
  M({ tipo: 'carinhoso_amigo', de: 12, ate: 16, quando: (v, p) => grau54(v, p, 'afabilidade') >= 1, titulo: 'O amigo que precisa',
    intro: 'O melhor amigo de {n} está passando por uma barra em casa — os pais se separando, briga feia. {n} pergunta se ele pode dormir aqui uns dias.',
    escolhas: (v) => [['acolher', 'Acolher o amigo', 'Mais um prato na mesa, por uma semana.', 'acolher', { confianca: 5, autoestima: 4 }, aperto(v) ? {} : custa(v, 0.2)], ['pais', 'Falar com os pais do amigo primeiro', 'Ajuda, sem atropelar a família dele.', 'conversar', { confianca: 3, limite: 2 }], ['nao', 'Dizer que não é problema de vocês', '{n} acha você frio.', 'firme', { confianca: -5 }, { tensao: 3 }]] }),

  /* ---- afabilidade baixa: o genioso, o brigão */
  M({ tipo: 'genioso_mordida', de: 2, ate: 5, quando: (v, p) => grau54(v, p, 'afabilidade') <= -1 || grau54(v, p, 'extroversao') === 2, titulo: 'A mordida',
    intro: (_v, _p, ano) => `A ${ano < 1980 ? 'escolinha' : 'creche'} ligou: {n} mordeu um colega que pegou o brinquedo {dele}. A mãe do colega quer conversar.`,
    escolhas: () => [['desculpa', 'Levar {n} para pedir desculpas', 'Constrangedor para todo mundo. Ensina.', 'firme', { limite: 5, autoestima: -1 }], ['palavras', 'Ensinar a usar palavras para a raiva', '"Eu fiquei bravo" no lugar da mordida. Treino longo.', 'conversar', { limite: 3, confianca: 3 }], ['fase', 'Dizer à outra mãe que é fase', 'É, quase sempre. A outra mãe não acha.', 'deixar', { limite: -3, autonomia: 1 }]] }),
  M({ tipo: 'genioso_primo', de: 4, ate: 8, quando: (v, p) => grau54(v, p, 'afabilidade') <= -1, titulo: 'Não empresta',
    intro: 'O primo veio passar o domingo. {n} escondeu todos os brinquedos e não deixa ele tocar em nada.',
    escolhas: () => [['escolher', 'Combinar: escolhe três para emprestar', 'O resto é dele. O primo brinca.', 'conversar', { limite: 3, autoestima: 2, confianca: 2 }], ['obrigar', 'Obrigar a emprestar tudo', 'Empresta, chorando, e o domingo azeda.', 'firme', { limite: 4, confianca: -3 }, { tensao: 2 }], ['deixar', 'Deixar: os brinquedos são {dele}', 'O primo vai embora cedo.', 'deixar', { autonomia: 3, limite: -2 }]] }),
  M({ tipo: 'brigao_suspensao', de: 9, ate: 14, quando: (v, p) => grau54(v, p, 'afabilidade') === -2, titulo: 'A suspensão',
    intro: 'Terceira briga no semestre. Desta vez a escola suspendeu {n} por três dias. Diz que o outro começou.',
    escolhas: (v) => [['ouvir', 'Ouvir a versão {dele} antes de tudo', 'Às vezes o outro começou mesmo. Às vezes não.', 'conversar', { confianca: 5, limite: 2 }, { presenca: 2 }], ['castigo', 'Castigo pesado: sem nada por um mês', 'A raiva fica guardada em casa.', 'firme', { limite: 5, confianca: -3, autoestima: -2 }, { tensao: 5 }], ['luta', 'Botar numa arte marcial (com disciplina)', 'A raiva com regra, tatame e professor.', 'conversar', { limite: 4, autoestima: 4 }, tem(v, 1) ? custa(v, 0.8) : {}], ['escola', 'Brigar com a escola', '{n} aprende que a culpa é sempre dos outros.', 'deixar', { limite: -5, confianca: 2 }]] }),
  M({ tipo: 'genioso_responde', de: 10, ate: 15, quando: (v, p) => grau54(v, p, 'afabilidade') <= -1, titulo: 'A resposta atravessada',
    intro: 'Na frente da família inteira, no almoço de domingo, {n} respondeu atravessado para a avó. Silêncio na mesa.',
    escolhas: () => [['depois', 'Conversar depois, a sós', 'Sem plateia, dá para ouvir.', 'conversar', { limite: 3, confianca: 3 }], ['ali', 'Chamar a atenção ali mesmo', 'Na frente de todos. {n} se fecha.', 'firme', { limite: 4, autoestima: -3 }, { tensao: 3 }], ['desculpas', 'Exigir que peça desculpas à avó', 'Pede, de má vontade. A avó entende.', 'firme', { limite: 5 }, { tensao: 2 }]] }),
  M({ tipo: 'genioso_irmao', de: 4, ate: 12, quando: (v, p) => grau54(v, p, 'afabilidade') <= -1 && irmaos(v, p).length > 0, titulo: 'A guerra dos irmãos',
    intro: '{n} e o irmão brigam do café ao jantar: pelo controle, pelo banco da frente, pelo pedaço maior.',
    escolhas: () => [['juiz', 'Ser juiz de cada briga', 'Cansativo, e alguém sempre sai injustiçado.', 'firme', { limite: 3, confianca: -1 }], ['resolver', 'Deixar que resolvam sozinhos (sem sangue)', 'Aprendem a negociar — ou o mais forte ganha.', 'deixar', { autonomia: 4, limite: -1 }], ['regras', 'Regras claras e iguais para os dois', 'Revezamento no controle, no banco, na escolha.', 'conversar', { limite: 4, confianca: 2 }]] }),

  /* ---- responsabilidade alta: o caprichoso, o perfeccionista */
  M({ tipo: 'perfeccionista_oito', de: 7, ate: 12, quando: (v, p) => grau54(v, p, 'responsabilidade') === 2, titulo: 'O oito',
    intro: '{n} tirou oito em matemática e chorou a tarde inteira. Diz que é burr{o}. Os amigos tiraram cinco.',
    escolhas: () => [['erro', 'Contar dos seus próprios erros', 'Quem a gente admira também erra.', 'acolher', { autoestima: 5, confianca: 4 }], ['parabens', 'Comemorar o oito como uma nota boa', '{n} desconfia: "Você só está dizendo isso."', 'acolher', { autoestima: 2 }], ['estudar', 'Ajudar a estudar para o dez', 'O recado sem querer: oito não basta.', 'firme', { limite: 3, autoestima: -4 }]] }),
  M({ tipo: 'caprichoso_mais', de: 8, ate: 13, quando: (v, p) => grau54(v, p, 'responsabilidade') >= 1, titulo: 'Quer mais',
    intro: (_v, _p, ano) => `{n} pediu para fazer ${ano < 1990 ? 'datilografia e inglês' : 'inglês e mais um curso'} — além da escola. Diz que os colegas que vão ser alguém fazem.`,
    escolhas: (v) => [['pagar', 'Pagar o curso', 'Agenda cheia aos dez anos.', 'deixar', { autonomia: 3, autoestima: 3, limite: 2 }, tem(v, 2) ? custa(v, 1.2) : {}], ['um', 'Um curso, e tempo livre garantido', 'Brincar também é coisa séria.', 'conversar', { autoestima: 3, confianca: 3 }], ['nao', 'Dizer que a escola basta', '{n} acha que você não acredita {nele}.', 'firme', { autoestima: -3 }]] }),
  M({ tipo: 'caprichoso_irmao', de: 9, ate: 15, quando: (v, p) => grau54(v, p, 'responsabilidade') >= 1 && irmaoMenor(v, p), titulo: 'Cuida do irmão',
    intro: '{n} assumiu: leva o irmão à escola, ajuda na lição, dá o jantar quando vocês chegam tarde. Ninguém pediu.',
    escolhas: () => [['agradecer', 'Agradecer e dividir o peso', 'Uma ajuda, não uma obrigação.', 'conversar', { autoestima: 4, confianca: 4 }], ['contar', 'Contar com {ele} de vez', 'A casa fica mais leve. {n} fica mais velh{o} cedo.', 'deixar', { autonomia: 5, autoestima: -2 }], ['tirar', 'Tirar a tarefa: é coisa de adulto', '{n} se sente inútil.', 'firme', { autoestima: -2, confianca: 1 }]] }),
  M({ tipo: 'perfeccionista_madrugada', de: 13, ate: 17, quando: (v, p) => grau54(v, p, 'responsabilidade') === 2 || (grau54(v, p, 'responsabilidade') >= 1 && grau54(v, p, 'estabilidade') <= -1), titulo: 'Duas da manhã',
    intro: 'A luz do quarto de {n} está acesa às duas da manhã de novo. A prova é amanhã; {ele} diz que ainda não sabe nada. Sabe tudo.',
    escolhas: (v) => [['dormir', 'Mandar dormir: descansado rende mais', 'Vai, irritad{o}. Dorme mal.', 'firme', { limite: 2, autoestima: -1 }], ['sentar', 'Sentar junto e perguntar o que {ele} sabe', '{Ele} responde tudo. E percebe.', 'acolher', { autoestima: 5, confianca: 4 }, { presenca: 3 }], ['ajuda', 'Falar de ansiedade e, se for preciso, de ajuda', 'Uma psicóloga, se continuar.', 'conversar', { autoestima: 4, confianca: 3 }, tem(v, 2) ? custa(v, 1) : {}], ['deixar', 'Deixar: é a responsabilidade {dele}', 'O café da manhã de olheira.', 'deixar', { autonomia: 2, autoestima: -2 }]] }),

  /* ---- responsabilidade baixa: o desligado, o avoado */
  M({ tipo: 'desligado_ligacao', de: 7, ate: 11, quando: (v, p) => grau54(v, p, 'responsabilidade') <= -1, titulo: 'A ligação da escola',
    intro: (_v, _p, ano) => `${ano < 2000 ? 'A secretaria ligou' : '{n} ligou do celular da professora'}: esqueceu em casa o trabalho que vale metade da nota. Pede para você levar. Você está no trabalho.`,
    escolhas: () => [['levar', 'Largar tudo e levar', 'Salva a nota. Ensina que você salva.', 'acolher', { confianca: 3, limite: -3 }], ['nao', 'Não levar: que aprenda', 'Tira zero. Na próxima, olha a mochila.', 'firme', { limite: 6, autoestima: -2, confianca: -2 }], ['lista', 'Levar desta vez e montar uma lista na porta', 'A mochila conferida toda noite, juntos.', 'conversar', { limite: 4, confianca: 2 }, { presenca: 2 }]] }),
  M({ tipo: 'desligado_quarto', de: 9, ate: 15, quando: (v, p) => grau54(v, p, 'responsabilidade') <= -1, titulo: 'O quarto',
    intro: 'Não dá para ver o chão do quarto de {n}. Tem prato embaixo da cama, roupa limpa misturada com suja, e o uniforme sumiu.',
    escolhas: () => [['mutirao', 'Um mutirão juntos no sábado', 'E um lugar para cada coisa.', 'conversar', { limite: 3, confianca: 2 }, { presenca: 2 }], ['regra', 'Sem arrumar, sem saída', 'Arruma empurrando tudo para o armário.', 'firme', { limite: 4 }, { tensao: 2 }], ['porta', 'Fechar a porta e não ver', 'O quarto é {dele}. A bagunça também.', 'deixar', { autonomia: 3, limite: -3 }], ['voce', 'Arrumar você mesmo', 'Fica arrumado por dois dias.', 'acolher', { limite: -4 }]] }),
  M({ tipo: 'avoado_recuperacao', de: 10, ate: 15, quando: (v, p) => grau54(v, p, 'responsabilidade') === -2, titulo: 'Três recuperações',
    intro: 'O boletim chegou: {n} ficou de recuperação em três matérias. Inteligência não falta, dizem os professores — falta entregar.',
    escolhas: (v) => [['professor', 'Um professor particular nas férias', 'As férias viram aula. Passa.', 'firme', { limite: 4, autoestima: 1 }, tem(v, 1) ? custa(v, 0.8) : {}], ['metodo', 'Montar um método: agenda, horário, alarme', 'O que falta é a organização, não a cabeça.', 'conversar', { limite: 5, autoestima: 3 }, { presenca: 3 }], ['avaliacao', 'Investigar se é atenção (TDAH)', 'Pode ser o jeito, pode ser mais.', 'conversar', { autoestima: 3, confianca: 3 }], ['castigo', 'Tirar tudo até passar', 'Passa raspando. Odiando a escola.', 'firme', { limite: 3, autoestima: -4 }, { tensao: 4 }]] }),
  M({ tipo: 'desligado_perdeu', de: 11, ate: 16, quando: (v, p) => grau54(v, p, 'responsabilidade') <= -1, titulo: (_p, ano) => (ano < 2005 ? 'A bicicleta nova' : 'O celular novo'),
    intro: (_v, _p, ano) => `${ano < 2005 ? 'A bicicleta nova, de aniversário, ficou sem cadeado na porta da padaria' : 'O celular novo ficou esquecido no ônibus'}. Foi-se. {n} chegou em casa sem coragem de contar.`,
    escolhas: (v) => [['trabalho', 'Ajudar a pagar outro com tarefas e mesada', 'Seis meses de mesada. Aprende o valor.', 'firme', { limite: 5, autonomia: 3 }], ['comprar', 'Comprar outro', 'Acidente acontece. Mas de novo?', 'acolher', { confianca: 2, limite: -4 }, tem(v, 2) ? custa(v, 1) : {}], ['sem', 'Ficar sem', 'Vai a pé (ou sem celular) por um bom tempo.', 'firme', { limite: 4, confianca: -2 }], ['abraco', 'Dizer que bom que contou', 'Contar a verdade vale mais que o aparelho.', 'conversar', { confianca: 6 }]] }),

  /* ---- abertura alta: o curioso, o inventor */
  M({ tipo: 'curioso_desmontou', de: 8, ate: 12, quando: (v, p) => grau54(v, p, 'abertura') >= 1 || tal(v, p) === 'maos', titulo: (_p, ano) => (ano < 1995 ? 'O rádio desmontado' : 'O controle remoto desmontado'),
    intro: (_v, _p, ano) => `${ano < 1995 ? 'O rádio da cozinha' : 'O controle da TV'} está em vinte pedaços na mesa. {n} queria ver como funcionava. Não sabe montar de volta.`,
    escolhas: (v, p) => [['montar', 'Montar juntos (com a ajuda de quem souber)', 'Uma tarde de parafusos. Às vezes até volta a funcionar.', 'conversar', { autoestima: 4, confianca: 4 }, { presenca: 3, ...(tal(v, p) === 'maos' ? cultiva(1) : {}) }], ['velhos', 'Dar aparelhos velhos para desmontar à vontade', 'Uma caixa de sucata é um laboratório.', 'deixar', { autonomia: 4, autoestima: 3 }, tal(v, p) === 'maos' ? cultiva(2) : {}], ['bronca', 'Bronca: não se mexe no que não é seu', 'Aprende a não perguntar.', 'firme', { limite: 4, autoestima: -2 }, tal(v, p) === 'maos' ? cultiva(-1) : {}]] }),
  M({ tipo: 'curioso_perguntas', de: 8, ate: 12, unico: true, quando: (v, p) => grau54(v, p, 'abertura') >= 1, titulo: 'As perguntas difíceis',
    intro: 'No carro, do nada: "Para onde a gente vai quando morre? Por que tem gente que dorme na rua? De onde vêm os bebês, de verdade?"',
    escolhas: () => [['verdade', 'Responder com a verdade, no tamanho {dele}', 'Uma por uma, sem pressa.', 'conversar', { confianca: 6, autoestima: 2 }], ['livro', 'Procurar as respostas juntos num livro', 'Aprende onde achar respostas.', 'conversar', { confianca: 3, autonomia: 3 }], ['depois', '"Quando você for mais velh{o}"', '{Ele} vai perguntar a outra pessoa.', 'firme', { confianca: -4 }]] }),
  M({ tipo: 'inventor_larga', de: 10, ate: 15, quando: (v, p) => grau54(v, p, 'abertura') === 2, titulo: 'Começa tudo, termina nada',
    intro: 'Violão em março, xadrez em maio, judô em agosto. {n} larga tudo no segundo mês. Agora quer fazer astronomia.',
    escolhas: (v) => [['terminar', 'Pagar só se terminar o semestre', 'Experimentar, sim; desistir no primeiro tédio, não.', 'firme', { limite: 5, autonomia: 1 }, tem(v, 1) ? custa(v, 0.5) : {}], ['deixar', 'Deixar experimentar: é assim que se acha', 'Uma hora alguma coisa fica.', 'deixar', { autonomia: 4, autoestima: 3, limite: -2 }, tem(v, 1) ? custa(v, 0.5) : {}], ['conversar', 'Perguntar o que fez largar cada uma', 'Às vezes o tédio, às vezes o professor, às vezes o medo.', 'conversar', { confianca: 4, limite: 2 }]] }),
  M({ tipo: 'curioso_viagem', de: 13, ate: 17, unico: true, quando: (v, p) => grau54(v, p, 'abertura') >= 1, titulo: 'A viagem da escola',
    intro: (_v, _p, ano) => `A escola organizou ${ano < 1995 ? 'uma excursão de uma semana para outro estado' : 'um intercâmbio de um mês'}. {n} já decorou o roteiro.`,
    escolhas: (v) => [['pagar', 'Pagar a viagem', 'Uma semana (ou um mês) que vai mudar a cabeça {dele}.', 'deixar', { autonomia: 6, autoestima: 4 }, custa(v, tem(v, 4) ? 4 : 2)], ['juntar', 'Topar, se {ele} juntar parte do dinheiro', 'Meses vendendo brigadeiro. Vale mais.', 'conversar', { autonomia: 5, limite: 4 }, custa(v, 1)], ['nao', 'Não dá', '{Ele} vê as fotos dos outros.', 'firme', { autoestima: -3, confianca: -2 }]] }),
  M({ tipo: 'curioso_ideias', de: 14, ate: 17, quando: (v, p) => grau54(v, p, 'abertura') >= 1, titulo: 'As ideias novas',
    intro: '{n} chegou da escola com ideias que não são as suas — sobre política, sobre religião, sobre como você vive. Discute no jantar.',
    escolhas: () => [['debate', 'Discutir de igual para igual', 'Você aprende uma coisa ou outra também.', 'conversar', { confianca: 5, autoestima: 4, autonomia: 3 }], ['respeito', 'Ouvir e dizer que respeita', 'Sem briga — e sem conversa.', 'deixar', { autonomia: 4 }], ['autoridade', 'Dizer que na sua casa as ideias são as suas', '{Ele} guarda as ideias para fora de casa.', 'firme', { confianca: -5, limite: 2 }, { tensao: 5 }]] }),

  /* ---- abertura baixa: o de rotina */
  M({ tipo: 'rotina_comida', de: 10, ate: 13, quando: (v, p) => grau54(v, p, 'abertura') <= -1, titulo: 'Arroz, feijão e batata',
    intro: '{n} só come quatro coisas. No aniversário da tia, ficou sem comer porque não tinha nenhuma delas.',
    escolhas: () => [['prato', 'Uma coisa nova por semana, sem obrigar a comer', 'Só colocar no prato. Um dia prova.', 'conversar', { autonomia: 2, limite: 2, confianca: 2 }], ['obrigar', 'Só sai da mesa depois de comer', 'Engole chorando.', 'firme', { limite: 4, confianca: -3 }, { tensao: 3 }], ['fazer', 'Fazer as quatro coisas sempre', 'Paz na mesa. Mundo pequeno.', 'acolher', { confianca: 2, autonomia: -3 }]] }),
  M({ tipo: 'rotina_escola_nova', de: 10, ate: 14, unico: true, quando: (v, p) => grau54(v, p, 'abertura') <= -1, titulo: 'A escola nova',
    intro: 'Mudar de escola no fim do fundamental é um sofrimento para {n}: outro caminho, outros professores, a turma espalhada. Passou a semana com dor de barriga.',
    escolhas: () => [['visitar', 'Visitar a escola nova antes, várias vezes', 'O desconhecido vira conhecido aos poucos.', 'acolher', { autoestima: 4, confianca: 3 }, { presenca: 2 }], ['amigo', 'Combinar com a família de um amigo de irem juntos', 'Um rosto conhecido no primeiro dia.', 'conversar', { autoestima: 3, autonomia: 2 }], ['vai', 'Dizer que todo mundo se acostuma', '{Ele} se acostuma. Leva um semestre.', 'firme', { autonomia: 3, autoestima: -2 }]] }),
  M({ tipo: 'rotina_viagem', de: 9, ate: 15, quando: (v, p) => grau54(v, p, 'abertura') <= -1, titulo: 'Não quer viajar',
    intro: 'As férias que vocês planejaram o ano inteiro: {n} não quer ir. Quer ficar em casa, no quarto, com as coisas {dele}.',
    escolhas: () => [['escolher', 'Deixar {n} escolher uma parte do roteiro', 'Quem escolhe vai com outra cara.', 'conversar', { autonomia: 3, confianca: 3 }], ['vai', 'Vai e pronto', 'Reclama a viagem inteira. Uma foto sorrindo, escondida.', 'firme', { limite: 3, confianca: -2 }], ['avos', 'Deixar na casa dos avós', 'Feliz da vida. A viagem fica sem {ele}.', 'deixar', { autonomia: 2, confianca: -1 }]] }),

  /* ---- estabilidade: o tranquilo, o sensível */
  M({ tipo: 'tranquilo_relaxa', de: 13, ate: 17, quando: (v, p) => grau54(v, p, 'estabilidade') >= 1 && grau54(v, p, 'responsabilidade') <= 0, titulo: '"Relaxa"',
    intro: '{n} tirou três numa prova importante e chegou assobiando. "Relaxa, a próxima eu recupero."',
    escolhas: () => [['plano', 'Pedir um plano de como vai recuperar', 'A calma é boa; o plano também.', 'conversar', { limite: 4, autonomia: 2 }], ['bronca', 'Uma bronca para acordar', 'Escuta, calmo. Não muda muito.', 'firme', { limite: 2 }], ['confiar', 'Confiar: {ele} sabe o que faz', 'Às vezes sabe.', 'deixar', { autonomia: 4, limite: -3 }]] }),
  M({ tipo: 'inabalavel_avo', de: 12, ate: 17, unico: true, quando: (v, p) => grau54(v, p, 'estabilidade') === 2 && avoIdoso(v), titulo: 'Não demonstra',
    intro: 'O avô de {n} foi internado. {n} ouviu a notícia, disse "tá" e voltou para o jogo. Você não sabe se não sente ou se não mostra.',
    escolhas: () => [['visita', 'Levar para visitar o avô', 'No quarto do hospital, {n} segura a mão dele por muito tempo.', 'acolher', { confianca: 4, autoestima: 2 }, { presenca: 2 }], ['perguntar', 'Perguntar como {ele} está, sem pressionar', '"Tô bem." Mais tarde, uma pergunta sobre o avô.', 'conversar', { confianca: 4 }], ['deixar', 'Cada um sente do seu jeito', 'É verdade. E ninguém pergunta.', 'deixar', { autonomia: 2, confianca: -1 }]] }),
  M({ tipo: 'sensivel_choro', de: 12, ate: 16, quando: (v, p) => grau54(v, p, 'estabilidade') <= -1, titulo: 'O choro atrás da porta',
    intro: 'Você ouviu {n} chorando no quarto. Bateu, e {ele} disse que não era nada.',
    escolhas: () => [['ficar', 'Sentar do lado de fora da porta e esperar', 'Sem perguntar. Uma hora a porta abre.', 'acolher', { confianca: 6, autoestima: 3 }, { presenca: 3 }], ['bilhete', 'Deixar um bilhete: "Estou aqui"', 'O bilhete fica guardado na gaveta por anos.', 'acolher', { confianca: 4, autoestima: 2 }], ['respeitar', 'Respeitar o espaço {dele}', 'Às vezes é o que {ele} quer. Às vezes não.', 'deixar', { autonomia: 2, confianca: -1 }], ['insistir', 'Entrar e insistir até contar', 'Conta alguma coisa. Não a verdade.', 'firme', { confianca: -3 }, { tensao: 2 }]] }),
  M({ tipo: 'sensivel_turma', de: 12, ate: 17, quando: (v, p) => grau54(v, p, 'estabilidade') <= -1, titulo: (_p, ano) => (ano >= 2008 ? 'O print' : 'O bilhete que circulou'),
    intro: (_v, _p, ano) => `${ano >= 2008 ? 'Uma foto de {n} circulou no grupo da turma, com comentários' : 'Um bilhete com uma piada sobre {n} circulou na sala'}. {n} não quer mais ir à escola.`,
    escolhas: () => [['escola', 'Ir à escola com {n} e cobrar providência', 'A escola age — ou promete agir.', 'firme', { confianca: 4, autoestima: 3 }, { presenca: 3 }], ['ouvir', 'Ouvir e decidir juntos o que fazer', 'O controle é {dele}; você do lado.', 'conversar', { confianca: 6, autonomia: 3, autoestima: 2 }], ['ignorar', '"Ignora, que passa"', 'Não passa. {n} para de contar.', 'deixar', { confianca: -4, autoestima: -4 }]] }),
  M({ tipo: 'flor_porta', de: 13, ate: 17, quando: (v, p) => grau54(v, p, 'estabilidade') === -2, titulo: 'A porta batida',
    intro: 'Por um "não" à festa, {n} gritou, chorou, bateu a porta tão forte que o quadro do corredor caiu. Uma hora depois, veio pedir desculpas, arrasad{o}.',
    escolhas: (v) => [['abraco', 'Aceitar as desculpas e falar do que sentiu', 'A raiva tem nome; dá para conversar sobre ela.', 'acolher', { confianca: 5, autoestima: 3 }], ['consequencia', 'Aceitar, mas o quadro sai da mesada', 'Desculpa aceita, conta paga.', 'firme', { limite: 5, confianca: 1 }], ['terapia', 'Propor uma psicóloga, sem ser castigo', 'Um lugar só {dele} para pôr isso.', 'conversar', { autoestima: 4, confianca: 3 }, tem(v, 2) ? custa(v, 1) : {}]] }),
  M({ tipo: 'sensivel_pede_ajuda', de: 14, ate: 17, unico: true, quando: (v, p) => grau54(v, p, 'estabilidade') <= -1, titulo: 'Pediu para ir à psicóloga',
    intro: '{n} pediu, envergonhad{o}: queria conversar com uma psicóloga. Disse que anda muito triste e não sabe por quê.',
    escolhas: (v) => [['sim', 'Levar na mesma semana', 'Pedir ajuda funcionou. {n} vai lembrar disso.', 'acolher', { confianca: 7, autoestima: 5 }, tem(v, 2) ? custa(v, 1.5) : {}], ['publico', v.t >= 2002 * 12 && paisDaVida(v) === 'BR' ? 'Procurar o atendimento público (a UBS, o CAPS infantil)' : 'Procurar o atendimento público (o posto de saúde)', 'A fila é longa; a ajuda vem.', 'conversar', { confianca: 5, autoestima: 3 }], ['fase', 'Dizer que é coisa da idade', '{n} não pede de novo.', 'firme', { confianca: -6, autoestima: -5 }, { tensao: 3 }]] }),

  /* ---- o talento */
  M({ tipo: 'talento_aparece', de: 5, ate: 9, unico: true, quando: (v, p) => !!tal(v, p), titulo: 'Um talento aparece',
    intro: (v, p) => talento54(tal(v, p))!.aparece,
    escolhas: (v, p, ano) => [['aula', talento54(tal(v, p))!.aula(ano), 'Toda semana, com quem sabe ensinar. Custa.', 'deixar', { autoestima: 5, autonomia: 2 }, { ...custa(v, 0.6), ...cultiva(2) }], ['casa', 'Incentivar em casa: material, tempo, elogio', 'Sem professor; com você olhando.', 'acolher', { autoestima: 4, confianca: 3 }, cultiva(1)], ['passatempo', 'Achar bonito, mas estudo vem primeiro', 'Fica como passatempo — ou some.', 'firme', { limite: 2, autoestima: -1 }, cultiva(-1)]] }),
  M({ tipo: 'talento_competicao', de: 9, ate: 14, unico: true, quando: (v, p) => !!tal(v, p) && cultivo(v, p) >= 1, titulo: 'A primeira vez na frente de todo mundo',
    intro: (v, p) => talento54(tal(v, p))!.competicao,
    escolhas: () => [['ir', 'Ir, na primeira fila', 'Você no meio da plateia, filmando.', 'acolher', { autoestima: 6, confianca: 4 }, { presenca: 4, ...cultiva(1) }], ['treino', 'Ajudar a se preparar sem pressão', 'Ganhar não é o ponto.', 'conversar', { autoestima: 4, limite: 2 }, cultiva(1)], ['cobrar', 'Cobrar o primeiro lugar', 'Se não ganhar, vai achar que decepcionou.', 'firme', { limite: 3, autoestima: -3 }, { tensao: 3, ...cultiva(1) }], ['trabalho', 'Não dá para ir: trabalho', '{Ele} olha para a plateia procurando você.', 'ausente', { autoestima: -3, confianca: -3 }]] }),
  M({ tipo: 'talento_largar', de: 11, ate: 15, unico: true, quando: (v, p) => !!tal(v, p) && cultivo(v, p) >= 2, titulo: 'Quer largar',
    intro: (v, p) => `{n} quer largar ${talento54(tal(v, p))!.nome}. Diz que cansou, que os amigos não fazem, que é chato.`,
    escolhas: () => [['pausa', 'Uma pausa, sem fechar a porta', 'Se fizer falta, volta.', 'conversar', { autonomia: 4, confianca: 3 }, cultiva(-1)], ['insistir', 'Insistir até o fim do ano', 'Talento sem disciplina não vai longe.', 'firme', { limite: 4, autoestima: -1 }, { tensao: 3, ...cultiva(1) }], ['entender', 'Descobrir o que está por trás', 'Às vezes é o professor; às vezes, um colega que zomba.', 'conversar', { confianca: 5, autoestima: 2 }, cultiva(1)], ['deixar', 'Deixar largar', 'A decisão é {dele}.', 'deixar', { autonomia: 4 }, cultiva(-2)]] }),
  M({ tipo: 'talento_futuro', de: 15, ate: 17, unico: true, dele: true, quando: (v, p) => !!tal(v, p) && cultivo(v, p) >= 3, titulo: 'Viver disso',
    intro: (v, p) => talento54(tal(v, p))!.vida,
    escolhas: () => [['apoiar', 'Apoiar sem condição', 'Você acredita. {n} sente.', 'acolher', { autoestima: 6, confianca: 5, autonomia: 3 }, { conversa: true, depois: (v, p) => { const c = ficha(v, p); if (c) x54De(c).futuro = 'sim'; return frase54(p, 'O que começou na infância virou plano de vida.'); } }], ['plano_b', 'Apoiar, com um plano B', 'Faz o que ama; tem por onde voltar.', 'conversar', { autonomia: 4, limite: 3, confianca: 3 }, { conversa: true, depois: (v, p) => { const c = ficha(v, p); if (c) x54De(c).futuro = 'sim'; } }], ['proibir', 'Dizer que disso não se vive', '{Ele} escolhe outra coisa. Ou escolhe isso longe de você.', 'firme', { confianca: -6, autoestima: -4 }, { proibe: true, tensao: 6, depois: (v, p) => { const c = ficha(v, p); if (c) x54De(c).futuro = 'nao'; } }]] }),

  /* ---- o medo */
  M({ tipo: 'medo_aparece', de: 3, ate: 6, unico: true, quando: (v, p) => !!medoAtivo(v, p) && medoAtivo(v, p) !== 'escuro', titulo: 'O medo de criança',
    intro: (v, p) => medo54(ficha(v, p)?.x54?.medo)!.aparece,
    escolhas: () => [['respeitar', 'Respeitar o medo e ficar perto', 'Medo de criança não é manha.', 'acolher', { confianca: 5, autoestima: 2 }], ['aos_poucos', 'Chegar perto do medo aos poucos, junto', 'Um passo por semana.', 'conversar', { autoestima: 4, autonomia: 3 }, enfrenta(0.35)], ['forcar', 'Mostrar que não tem nada de mais, à força', 'Às vezes passa. Às vezes vira pavor.', 'firme', { autonomia: 2, confianca: -4, autoestima: -2 }, enfrenta(0.2)], ['evitar', 'Evitar o que dá medo', 'Ninguém sofre. O medo cresce quieto.', 'deixar', { autonomia: -2 }]] }),
  M({ tipo: 'medo_enfrentar', de: 6, ate: 11, unico: true, quando: (v, p) => !!medoAtivo(v, p) && medoAtivo(v, p) !== 'escuro', titulo: 'A chance de enfrentar',
    intro: (v, p) => medo54(ficha(v, p)?.x54?.medo)!.enfrentar,
    escolhas: (v, p) => [['junto', 'Ir junto, de mãos dadas, até onde der', 'Hoje, um pouco mais longe que ontem.', 'acolher', { autoestima: 5, confianca: 4 }, { presenca: 3, ...enfrenta(0.6) }], ['coragem', 'Combinar um prêmio pela coragem', 'Funciona — o prêmio ajuda o medo a perder.', 'conversar', { autoestima: 3, limite: 2 }, enfrenta(0.45)], ['sozinho', 'Deixar {n} decidir se vai', 'Se for, a vitória é toda {dele}.', 'deixar', { autonomia: 4 }, enfrenta(grau54(v, p, 'extroversao') >= 1 ? 0.4 : 0.2)], ['poupar', 'Poupar: ainda não é hora', 'Fica para depois.', 'acolher', { confianca: 2, autonomia: -2 }]] }),

  /* ---- o gosto */
  M({ tipo: 'gosto_presente', de: 3, ate: 9, unico: true, quando: (v, p) => !!ficha(v, p)?.x54?.gosto, titulo: 'O presente de aniversário',
    intro: (v, p) => `{n} só fala n${gosto54(ficha(v, p)!.x54!.gosto)!.nome} — e quer o mais caro da vitrine de aniversário.`,
    escolhas: (v) => [['comprar', 'Dar o da vitrine', 'O olho {dele} brilha. A conta também.', 'acolher', { autoestima: 3, limite: -2 }, custa(v, tem(v, 2) ? 1 : 0.5)], ['simples', 'Dar um mais simples, com uma festa em casa', 'O que fica é a festa.', 'conversar', { confianca: 3, limite: 2 }], ['juntar', 'Ajudar a juntar para comprar', 'Um cofrinho e seis meses de espera.', 'firme', { limite: 4, autonomia: 3 }]] }),
  M({ tipo: 'gosto_quebrou', de: 4, ate: 9, unico: true, quando: (v, p) => !!ficha(v, p)?.x54?.gosto, titulo: 'O brinquedo favorito',
    intro: (v, p) => `${gosto54(ficha(v, p)!.x54!.gosto)!.nome.replace(/^./, m => m.toUpperCase())} de {n} quebrou (ou sumiu). {n} está inconsolável — e acha que o irmão ou o primo tem culpa.`,
    escolhas: (v) => [['consertar', 'Tentar consertar juntos', 'Fica torto. Fica mais {dele} ainda.', 'conversar', { confianca: 4, autoestima: 2 }, { presenca: 2 }], ['outro', 'Comprar outro igual', 'A tristeza passa no mesmo dia.', 'acolher', { autoestima: 1, limite: -2 }, custa(v, 0.3)], ['luto', 'Deixar sentir a perda', 'A primeira perda pequena ensina sobre as grandes.', 'acolher', { autoestima: 2, autonomia: 2 }]] }),

  /* ---- a casa */
  M({ tipo: 'casa_fins_semana', de: 4, ate: 15, quando: (v, p) => separados(v, p), titulo: 'Os fins de semana',
    intro: '{n} mora na outra casa. Os fins de semana com você são poucos, e {ele} chega com regras que não são as suas — e com saudade das de lá.',
    escolhas: () => [['rotina', 'Ter uma rotina de vocês (o mesmo lanche, o mesmo passeio)', 'Um lugar fixo no mundo {dele}.', 'acolher', { confianca: 5, autoestima: 3 }, { presenca: 4 }], ['regras', 'Combinar com a outra casa as mesmas regras', 'Difícil. Quando dá, ajuda muito.', 'conversar', { limite: 4, confianca: 2 }], ['festa', 'Fazer de todo fim de semana uma festa', 'Tudo pode na sua casa. A volta é dura.', 'deixar', { limite: -4, confianca: 2 }]] }),
  M({ tipo: 'casa_aperto', de: 7, ate: 15, quando: v => aperto(v), titulo: 'Não dá este mês',
    intro: (_v, _p, ano) => `{n} precisa ${ano < 2000 ? 'do tênis que todo mundo tem' : 'do tênis da moda'} e da excursão da escola. O dinheiro não dá para os dois — nem para um, direito.`,
    escolhas: () => [['verdade', 'Explicar a situação, sem drama', '{n} entende mais do que você imagina.', 'conversar', { confianca: 5, autonomia: 3 }], ['dar_jeito', 'Dar um jeito: hora extra, fiado', 'A excursão sai. O mês aperta mais.', 'acolher', { autoestima: 3 }, { presenca: -2 }], ['nao', 'Dizer só que não', 'Sem explicação. {n} acha que é castigo.', 'firme', { confianca: -3, autoestima: -2 }]] }),
  M({ tipo: 'casa_avo', de: 6, ate: 15, unico: true, quando: v => avoIdoso(v), titulo: 'O avô doente',
    intro: 'O avô de {n} está cada vez mais frágil. {n} pergunta se ele vai morrer.',
    escolhas: () => [['verdade', 'Dizer a verdade: está velho e doente', 'E levar para passar tempo com ele, enquanto dá.', 'conversar', { confianca: 5, autoestima: 2 }, { presenca: 2 }], ['proteger', 'Dizer que vai ficar tudo bem', 'Protege hoje. A notícia, quando vier, vai doer de surpresa.', 'acolher', { confianca: -1, autoestima: 1 }], ['longe', 'Manter {n} longe do hospital', 'Não vê o avô assim. Também não se despede.', 'firme', { confianca: -2 }]] }),
  M({ tipo: 'casa_comparar', de: 8, ate: 14, unico: true, quando: (v, p) => irmaos(v, p).length > 0, titulo: '"Você gosta mais dele"',
    intro: 'No meio de uma bronca, {n} gritou: "Você sempre gostou mais do meu irmão!" E saiu.',
    escolhas: () => [['tempo', 'Um tempo só de vocês dois, toda semana', 'Ninguém mais. Só vocês.', 'acolher', { confianca: 6, autoestima: 5 }, { presenca: 5 }], ['ouvir', 'Perguntar o que faz {ele} sentir isso', 'Às vezes há um motivo que você não via.', 'conversar', { confianca: 5, autoestima: 3 }], ['negar', '"Isso não é verdade" e encerrar', '{Ele} não acredita.', 'firme', { confianca: -3, autoestima: -3 }]] }),
  M({ tipo: 'casa_apresentacao', de: 5, ate: 12, quando: (v, p) => pouca(v, p) && !separados(v, p), titulo: 'A cadeira vazia',
    intro: 'Mais uma apresentação na escola, e você não foi. {n} não reclamou — só parou de avisar quando tem.',
    escolhas: () => [['proxima', 'Prometer e ir na próxima, custe o que custar', 'Promessa cumprida vale ouro.', 'acolher', { confianca: 5, autoestima: 4 }, { presenca: 6 }], ['explicar', 'Explicar o trabalho', '{n} entende. Não deixa de doer.', 'conversar', { confianca: 1 }], ['nada', 'Não falar disso', 'O silêncio também é uma resposta.', 'ausente', { confianca: -4, autoestima: -3 }]] }),
  M({ tipo: 'casa_bicho', de: 5, ate: 13, unico: true, quando: v => bichoVelho(v), titulo: 'O bicho de casa está velho',
    intro: 'O bicho da família está velho e doente. {n} cresceu com ele.',
    escolhas: () => [['despedir', 'Preparar {n} para a despedida', 'Os últimos dias com carinho; a perda com explicação.', 'conversar', { confianca: 4, autoestima: 3 }], ['esconder', 'Dizer que ele foi morar num sítio', 'A mentira dura até {n} descobrir.', 'acolher', { confianca: -3 }], ['junto', 'Deixar {n} cuidar dele até o fim', 'Dar o remédio, fazer companhia. Cresce.', 'acolher', { confianca: 4, autonomia: 3, autoestima: 2 }]] })
];

MODELOS44.push(...MODELOS54);

/* ------------------------------------------------------------------ o que a tela lê */

export interface Quarto54 { gosto?: Gosto54; medo?: { m: Medo54; passou: boolean }; talento?: { t: Talento54; cultivo: number }; idade: number }
export function quarto54(v: Vida, p: Pessoa): Quarto54 {
  const c = v.vp44?.cria[p.id];
  const x = c?.x54 ?? {};
  return {
    idade: idadePessoa(v, p),
    ...(x.gosto ? { gosto: gosto54(x.gosto) } : {}),
    ...(x.medo && medo54(x.medo) ? { medo: { m: medo54(x.medo)!, passou: x.medoFim !== undefined } } : {}),
    ...(x.talento && talento54(x.talento) ? { talento: { t: talento54(x.talento)!, cultivo: x.cultivo ?? 0 } } : {})
  };
}
export const nomeDoMedo54 = (p: Pessoa, m: Medo54) => frase54(p, m.nome);
