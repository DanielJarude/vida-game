/**
 * VIDA 71 · o que cada criança sente com a semana que tem (quanto, e por quê, na voz dela) e a conversa difícil entre
 * os dois adultos. Tudo sai de um fato desta vida: sem o fato, a fala não existe.
 */
import type { Pessoa } from '../../tipos';
import { flex } from '../../texto';
import { DIA71, seguidas71 } from '../casasSemana71';
import type { C71 } from '../casasTipos71';

const g = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f);

/** [quanto pesa, a fala]. Bebê não fala: quem conta é a casa. */
export function motivos71(c: C71): [number, string][] {
  const { i, F, X, s, n, f } = c, out: [number, string][] = [];
  const diz = (peso: number, fala: string, bebe?: string) => { if (peso && (i >= 3 || bebe)) out.push([peso, i < 3 ? bebe! : fala]); };
  const irmao = c.irmaos.find(x => c.a.semana[x.id] && [...c.a.semana[x.id]].some((d, k) => d !== s[k]));
  if (c.modo === 'semana') {
    const extra = c.trocas - 2;
    if (extra > 0) diz(-6 * extra * (i >= 13 ? 1.4 : 1), i >= 13 ? 'A minha vida cabe numa mochila. Literalmente.' : i >= 6 ? 'O meu tênis está sempre na outra casa.' : 'Hoje eu durmo onde?', `${F} demora a pegar no sono nas noites de troca.`);
    if (n === 7) diz(-16, `Faz tempo que eu não durmo ${c.naLa}.`, `${F} estranha o colo de ${X}.`);
    if (n === 0) diz(-16, 'Eu ainda tenho cama aí?', `${F} estranha o seu colo.`);
    if (i <= 5 && seguidas71(s, 'c') >= 5 && n < 7) diz(-5, `Cadê ${c.La === X ? X : c.La}?`, undefined);
    if (i <= 6 && seguidas71(s, 'l') >= 4) diz(-7, `Eu quero ${flex(c.v.eu.genero, 'o meu pai', 'a minha mãe')} agora.`, `${F} acorda procurando você nas noites compridas lá.`);
    const sos = c.avoEx || c.parExMora, plLa = c.plantaoEx.find(d => s[d] === 'l'), plCa = c.plantao.find(d => s[d] === 'c');
    if (plLa !== undefined && i <= 15) diz(sos ? -2 : -8, sos ? `${DIA71[plLa]} quem me põe para dormir é ${c.parExMora ? c.parEx!.nome : c.avoEx!.nome}.` : `${DIA71[plLa]} ${c.La} trabalha de noite. Eu janto na vizinha.`, `Nas noites de trabalho de ${X}, ${F} dorme com quem der.`);
    if (plCa !== undefined && i <= 15) { const ajuda = c.avo?.nome ?? c.par?.nome; diz(ajuda ? -1 : -8, ajuda ? `${DIA71[plCa]} você sai e eu fico com ${ajuda}.` : `${DIA71[plCa]} você trabalha de noite. Eu ouço a porta.`, `Nas suas noites de trabalho, ${F} dorme com quem der.`); }
    if (irmao) { const k = [...s].filter((d, j) => d !== c.a.semana[irmao.id][j]).length; diz(-4 * k, i <= 7 ? `Eu não durmo sem ${g(irmao, 'o', 'a')} ${irmao.nome}.` : `Sem ${irmao.nome} a casa fica quieta demais.`, `${F} chama por ${irmao.nome} à noite.`); }
    if (c.trocas <= 2 && n >= 3 && n <= 4) diz(9, i >= 13 ? 'Uma semana aqui, uma parte lá. Dá para viver.' : 'Eu sei de cor onde eu durmo cada dia.', `${F} já não estranha nenhum dos dois berços.`);
    if (n >= 1 && n <= 6 && s[5] === 'l' && s[0] === 'c') diz(4, `Sábado ${c.naLa} é bom. Segunda eu gosto de acordar aqui.`);
    if (c.doenca && c.trocas > 2) diz(-7, 'Tive que voltar para buscar o remédio.', `O remédio de ${F} vive na casa errada.`);
    if (c.pet && !c.a.bicho && n <= 4 && i <= 15) diz(-4, `${c.pet.nome} fica me esperando na porta?`);
    if (c.pet && c.a.bicho) diz(6, `${c.pet.nome} vai comigo. ${g(c.pet, 'Ele', 'Ela')} também tem duas casas.`);
    if (c.perto === 'rua') diz(7, 'Eu vou a pé de uma casa para a outra.', `As duas casas ficam na mesma rua, e ${F} nem percebe a troca.`);
    if (c.perto === 'longe' && n >= 1 && n <= 4 && i >= 6) diz(-3, `Para a escola, ${c.daLa} eu saio com o céu escuro.`);
    if (i >= 13 && c.trocas > 1 && n < 7) diz(-5, 'Eu só queria um quarto, em vez de dois pedaços.');
  } else {
    const v = c.a.visita?.[f.id];
    if (!v || v === 'nada') diz(-15, n >= 4 ? `${c.La} ainda sabe a minha idade?` : 'Você ainda sabe a minha idade?', `${F} não reconhece ${n >= 4 ? X : 'você'} na foto.`);
    else if (c.modo === 'fds') diz(v === 'quinze' ? 2 : v === 'todo' ? (i >= 12 ? -7 : -2) : -5, v === 'todo' ? 'A viagem come o meu sábado inteiro.' : v === 'quinze' ? 'De quinze em quinze dá tempo de ter saudade e de ter amigo.' : 'Um fim de semana por mês passa num dia.', `${F} dorme bem na estrada e mal quando chega.`);
    else diz(v === 'inteiras' ? (i >= 13 ? -6 : 1) : v === 'metade' ? 5 : -3, v === 'inteiras' ? 'Nas férias eu nunca estou aqui com os meus amigos.' : v === 'metade' ? 'Metade das férias lá, metade aqui. É o jeito.' : 'Quinze dias não dá nem para desfazer a mala.');
    if (i >= 5) diz(c.tel ? 3 : -4, c.cel && c.ano >= 2010 ? (i <= 9 ? `Eu mostro o dente que caiu ${n >= 4 ? `para ${c.La}` : 'para você'} na tela.` : `Eu faço a lição com ${n >= 4 ? c.La : 'você'} na tela. Quase não se fala, e é bom.`) : c.tel ? 'No telefone eu nunca sei o que contar primeiro.' : 'Eu guardo as cartas numa caixa de sapato.');
  }
  if (c.mama === 'c' && c.modo === 'semana' && n < 6) diz(-10, '', `${F} ainda mama e passa mal as noites longe de você.`);
  if (c.mama === 'l' && c.modo === 'semana' && n > 1) diz(-10, '', `${F} ainda mama e passa mal as noites longe de ${X}.`);
  if (c.apertado && n >= 2 && i >= 6) diz(-5, 'Aqui eu durmo na sala.');
  if (c.apertadoLa && n <= 5 && i >= 6 && !c.apertado) diz(-4, `${c.naLa.charAt(0).toUpperCase()}${c.naLa.slice(1)} eu durmo num colchão.`);
  if (c.avo && c.avo.vivo && n >= 3 && i <= 12 && c.v.vinculos[c.avo.id]?.convivio.includes('casa')) diz(5, `${g(c.avo, 'O vô', 'A vó')} deixa a luz do corredor acesa para mim.`, `${c.avo.nome} faz ${F} dormir em cinco minutos.`);
  if (c.bebeEx && c.v.t - c.bebeEx.tNasc < 24 && n <= 5 && i >= 4) diz(-4, 'O bebê de lá chora a noite inteira.');
  if (c.enteado && i >= 5) diz(-2, `${c.enteado.nome} usa a minha prateleira.`);
  if (c.tom >= 66) diz(9, c.modo === 'semana' ? 'Vocês riram no portão. Eu vi.' : 'Vocês riram no telefone. Eu ouvi.', `As duas casas usam a mesma canção para ${F} dormir.`);
  else if (c.tom < 36) diz(-12, i >= 10 ? (c.modo === 'semana' ? 'No portão ninguém fala nada. Eu falo pelos dois.' : 'Quando o assunto é a viagem, sobra para mim avisar os dois.') : 'Por que vocês não falam um com o outro?', `${F} chora nas trocas. As trocas são rápidas demais.`);
  if (c.a.origem === 'juiz' && i >= 10 && c.v.t - c.a.tSemana < 24) diz(-5, 'Alguém que eu não conheço decidiu onde eu durmo.');
  if (c.a.origem === 'acordo' && c.v.t - c.a.tSemana < 24) diz(4, 'Vocês me contaram juntos. Achei melhor assim.', `Os dois contaram juntos, e ${F} riu dos dois.`);
  return out;
}
export const comoEsta71 = (f: Pessoa, i: number, n: number): string => (n >= 72 ? 'Está bem' : n >= 55 ? 'Está se ajeitando' : n >= 38 ? (i < 3 ? 'Dorme mal' : `Anda ${g(f, 'calado', 'calada')} e dorme mal`) : i < 3 ? 'Chora muito' : 'Está sofrendo');

/* ------------------------------------------------------------------ a conversa difícil */

export interface Assunto71 { id: string; quando: (c: C71) => boolean; titulo: (c: C71) => string; abre: (c: C71) => string; ouvir: (c: C71) => string; pedir: (c: C71) => string; cobrar: (c: C71) => string }
export const ASSUNTOS71: Assunto71[] = [
  { id: 'atraso', quando: c => (c.a.atraso ?? 0) > 0, titulo: () => 'O dinheiro que não caiu',
    abre: () => 'Eu sei o que você vai dizer. Cortaram o meu serviço pela metade. Eu ia avisar.', ouvir: () => 'Desde quando está assim?', pedir: () => 'A escola vence dia 10. Preciso saber quanto entra este mês.', cobrar: () => 'Você sempre ia avisar.' },
  { id: 'imposta', quando: c => c.a.origem === 'imposta', titulo: () => 'A semana que você decidiu sem acordo',
    abre: () => 'Você resolveu, e eu fiquei sabendo. É assim agora?', ouvir: c => `Qual noite faz mais falta com ${c.F}?`, pedir: () => 'Me dá até o fim do ano. Se não der certo, a gente refaz.', cobrar: () => 'Alguém tinha que resolver.' },
  { id: 'juiz', quando: c => c.a.origem === 'juiz' && c.v.t - c.a.tSemana < 48, titulo: () => 'O que o juiz decidiu',
    abre: () => 'Um papel me diz a hora de buscar a minha criança.', ouvir: () => 'O que você faria diferente?', pedir: () => 'O papel vale quando a gente não se entende. Vamos tentar sem ele.', cobrar: () => 'Foi você que preferiu assim.' },
  { id: 'plantao', quando: c => c.modo === 'semana' && c.plantaoEx.some(d => c.s[d] === 'l') && !c.avoEx && !c.parExMora, titulo: () => 'As noites de trabalho',
    abre: c => (c.i >= 4 ? `${c.F} já contou, não é? Eu não tenho com quem deixar.` : 'Você já soube, não é? Eu não tenho com quem deixar.'), ouvir: () => 'Quais são as noites piores?', pedir: () => 'Nas noites de trabalho, deixa comigo. Eu devolvo outra.', cobrar: () => 'E eu fico sabendo por criança.' },
  { id: 'par', quando: c => !!c.parEx, titulo: c => `${c.parEx!.nome} e as crianças`,
    abre: c => `Vai falar de ${c.parEx!.nome}. Pode falar.`, ouvir: c => `Como ${c.F} se dá com ${g(c.parEx!, 'ele', 'ela')}?`, pedir: () => 'Quero ser a primeira pessoa a saber das coisas grandes, só isso.', cobrar: () => 'Foi rápido, hein.' },
  { id: 'par_meu', quando: c => !!c.par, titulo: c => `${c.par!.nome} e as crianças`,
    abre: c => (c.i >= 4 ? `${c.F} me falou de ${c.par!.nome}. ${c.F}, e não você.` : `Eu soube de ${c.par!.nome} pela vizinha. Pela vizinha, e não por você.`), ouvir: () => 'O que você queria ter ouvido de mim?', pedir: c => `${c.par!.nome} não vai tomar o seu lugar. Queria que vocês se conhecessem.`, cobrar: () => 'Eu não preciso de autorização.' },
  { id: 'escola', quando: c => c.menores.some(f => { const i = Math.floor((c.v.t - f.tNasc) / 12); return i >= 6 && i <= 16; }), titulo: () => 'As reuniões da escola',
    abre: () => 'Ninguém me avisou da reunião. A professora achou que eu não ligava.', ouvir: () => 'O que ela falou para você?', pedir: () => 'Uma reunião de cada um, e quem vai conta para o outro no mesmo dia.', cobrar: () => 'Estava na agenda. A agenda abre.' },
  { id: 'longe', quando: c => c.modo !== 'semana', titulo: () => 'A distância',
    abre: c => `Quando eu vejo ${c.F}, a primeira hora é para a gente se conhecer de novo.`, ouvir: () => 'E a última hora, como é?', pedir: () => 'Me diz as datas com três meses. Eu faço caber.', cobrar: () => 'Quem escolheu a cidade foi você.' },
  { id: 'pequeno', quando: c => c.menores.some(f => c.v.t - f.tNasc < 72), titulo: () => 'A hora de dormir',
    abre: c => { const p = c.menores[c.menores.length - 1]; return `${p.nome} dorme às oito aí e às nove aqui. Eu sei.${c.v.t - p.tNasc >= 36 ? ` ${p.nome} me lembra todo dia.` : ' O dia seguinte me lembra.'}`; }, ouvir: () => 'O que funciona aí?', pedir: () => 'Um horário só. O resto cada casa faz do seu jeito.', cobrar: () => 'Rotina não é castigo.' }
];
/** A segunda parte da conversa sai do que houve entre os dois; a terceira, da criança. */
export function segunda71(c: C71, calor: number): Omit<Assunto71, 'id' | 'quando' | 'titulo'> {
  const t = (x: string) => () => x;
  if (calor >= 4) return { abre: t('Você fala comigo como se eu fosse um funcionário atrasado.'), ouvir: t('Falei assim, sim. Continua.'), pedir: t('Então vamos falar só do combinado.'), cobrar: t('Funcionário atrasado avisa.') };
  if (c.culpa === 'eu') return { abre: t('Eu ainda acho difícil olhar para você e falar de lancheira.'), ouvir: t('Eu sei. Pode falar disso também.'), pedir: t('Eu errei com você. Com as crianças eu quero acertar.'), cobrar: t('Já faz tempo.') };
  if (c.culpa === 'ex') return { abre: t('Eu sei que fui eu que estraguei. Não precisa lembrar toda vez.'), ouvir: t('Eu não ia lembrar. O que mais?'), pedir: t('Então me ajuda com o que sobrou de bom.'), cobrar: t('Alguém precisa lembrar.') };
  if (c.quemTerminou === 'eu') return { abre: t(c.modo === 'semana' ? 'Sabe o que é chegar na porta da sua antiga casa e tocar a campainha?' : 'Você foi embora, e quem ficou com a mudança fui eu.'), ouvir: t('Não. Me conta.'), pedir: t('Eu também acho estranho. Mas o combinado precisa valer nos meses ruins.'), cobrar: t('Eu fui porque não dava mais.') };
  if (c.quemTerminou === 'ex') return { abre: t('Eu fui embora de você. Das crianças, nunca.'), ouvir: t('O que faz parecer que eu acho isso?'), pedir: t('Então aparece também nos dias chatos.'), cobrar: t('De longe, parece a mesma coisa.') };
  return { abre: t('A gente nunca aprendeu a fazer isso sem morar junto.'), ouvir: t('Por onde você começaria?'), pedir: t('Um assunto por vez. Hoje é este.'), cobrar: t('Eu aprendi. Sem ajuda.') };
}
export function terceira71(c: C71, calor: number): Omit<Assunto71, 'id' | 'quando' | 'titulo'> {
  const t = (x: string) => () => x, i = c.i;
  if (i < 4) return { abre: t(`${c.F} deu ${i < 1 ? 'uma risada' : 'um pulo'} hoje, e eu quis contar para você. Aí lembrei.`), ouvir: t('Conta agora.'), pedir: t('Me conta essas coisas. Eu conto as daqui.'), cobrar: t('Eu vejo isso todo dia. Você também veria.') };
  if (i >= 13) return { abre: t(`${c.F} disse que a gente fala igual quando está com raiva.`), ouvir: t('E o que mais disse?'), pedir: t(`Então vamos combinar uma coisa: raiva da gente fica longe do ouvido de ${c.F}.`), cobrar: t('Eu não falo assim.') };
  return calor >= 3
    ? { abre: t(`${c.F} me perguntou se a gente se odeia. O que eu respondo?`), ouvir: t(`O que você quer que ${c.F} ouça?`), pedir: t('Diz que a gente briga por coisa de adulto, e que por criança, nunca.'), cobrar: t('Diz a verdade: que você não cumpre o que fala.') }
    : { abre: t(`${c.F} me perguntou se a gente ainda é amigo. Eu disse que ia perguntar a você.`), ouvir: t('O que você acha?'), pedir: t('Diz que a gente é o time dessa criança. O resto a gente vê.'), cobrar: t('Amigo avisa quando atrasa.') };
}
