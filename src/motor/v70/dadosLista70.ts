/**
 * VIDA 70 · A LISTA ANTES DE MORRER: os modelos. `quando` diz se cabe nesta vida, `feito` confere pelo estado, e `ir` leva
 * ao lugar certo do jogo, a uma pessoa ou abre uma cena com duas opções.
 */
import type { Pessoa, Vida } from '../tipos';
import { amigos, filhos, idadePessoa, irmaos, parceiro, vinculosVivos } from '../nucleo';
import { existeMunicipio, municipio, pertoDaAgua } from '../dados/lugares';
import * as V from '../sistemas/verificar70';

/** rótulo, efeito, texto, custo de base, ânimo, estresse, laço com o alvo. */
export interface OpCena70 { rotulo: string; texto: string; custo: number; h: number; s?: number; prox?: number; todos?: boolean }
export interface ItemLista70 { id: string; alvo?: string; texto: string; sobre: string; base: number; feito?: { t: number; como?: string } }
export interface Modelo70 {
  id: string;
  quando: (v: Vida) => boolean;
  /** Com quem: a pessoa certa agora (e o texto fala dela). */
  alvo?: (v: Vida) => Pessoa | undefined;
  texto: (v: Vida, p: Pessoa) => string; sobre: string;
  base?: (v: Vida) => number;
  /** Ausente: só a cena cumpre. */
  feito?: (v: Vida, i: ItemLista70) => boolean;
  /** 'pessoa' abre a ficha do alvo; 'cena' abre as opções; o resto é um lugar do jogo. */
  ir: string;
  cena?: { t: string; ops: [OpCena70, OpCena70] };
}
const op = (rotulo: string, texto: string, custo: number, h: number, mais: Partial<OpCena70> = {}): OpCena70 => ({ rotulo, texto, custo, h, ...mais });
const adultos = (v: Vida) => filhos(v).filter(p => !!p.nome && idadePessoa(v, p) >= 18);
const falecido = (v: Vida) => (['mae', 'pai'] as const).map(k => Object.keys(v.vinculos).find(id => v.vinculos[id].parentesco === k && v.pessoas[id] && !v.pessoas[id].vivo)).map(id => (id ? v.pessoas[id] : undefined)).find(Boolean);
const brigado = (v: Vida) => vinculosVivos(v).filter(x => !x.p.especie && !!x.p.nome && idadePessoa(v, x.p) >= 12 && V.brigados70(v, x.p.id)).sort((a, b) => (b.vin.parentesco ? 1 : 0) - (a.vin.parentesco ? 1 : 0) || b.vin.tensao - a.vin.tensao)[0]?.p;
const daInfancia = (v: Vida) => (v.infancia70?.turma ?? []).map(x => v.pessoas[x.id]).find(p => p?.vivo && v.vinculos[p.id] && !v.vinculos[p.id].ruptura) ?? vinculosVivos(v).filter(x => !x.p.especie && !x.vin.parentesco && !x.vin.romance && !x.vin.ruptura && !!x.p.nome && v.t - x.vin.tInicio >= 360).sort((a, b) => a.vin.tInicio - b.vin.tInicio)[0]?.p;
const ajudou = (v: Vida) => vinculosVivos(v).filter(x => !x.p.especie && !!x.p.nome && !x.vin.ruptura && (x.vin.historia ?? []).some(m => m.tipo === 'apoio')).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p;
const natal = (v: Vida) => (existeMunicipio(v.eu.municipioNatal) ? municipio(v.eu.municipioNatal).nome : 'a sua cidade');
const pratica = (id: string, d: Parameters<typeof V.habilidade70>[1], texto: string, sobre: string, ir = 'atividades'): Modelo70 => ({
  id, texto: () => texto, sobre, ir, quando: v => V.habilidade70(v, d) < 25, base: v => V.habilidade70(v, d), feito: (v, i) => V.habilidade70(v, d) >= Math.max(12, i.base + 8)
});

export const MODELOS70: Modelo70[] = [
  { id: 'pazes', quando: v => !!brigado(v), alvo: brigado, texto: (_v, p) => `Fazer as pazes com ${p.nome}`, sobre: 'Antes que fique tarde', ir: 'pessoa', feito: (v, i) => !!i.alvo && V.emPaz70(v, i.alvo) },
  { id: 'natal', quando: v => !V.moraNaCidadeNatal70(v), texto: v => `Voltar a ${natal(v)}`, sobre: 'A cidade onde você nasceu', ir: 'cena', feito: v => V.moraNaCidadeNatal70(v),
    cena: { t: 'Voltar à cidade onde você nasceu', ops: [op('Ir por três dias', 'A rua ficou menor. A casa tem outra cor e a mesma janela. Alguém reconheceu o seu sobrenome.', 1800, 7, { s: -4 }), op('Ir no aniversário da cidade', 'Tinha banda, barraca e um velho que jurou lembrar de você. Você resolveu acreditar.', 2600, 9, { s: -4 })] } },
  { id: 'pais_novo', quando: () => true, texto: () => 'Conhecer um país novo', sobre: 'Um carimbo que ainda falta', ir: 'viagens', base: v => V.paisesVisitados70(v).length, feito: (v, i) => V.paisesVisitados70(v).length > i.base },
  { id: 'viagem', quando: v => V.viagens70(v) > 0, texto: () => 'Fazer mais uma viagem', sobre: 'Sem pressa de voltar', ir: 'viagens', base: v => V.viagens70(v), feito: (v, i) => V.viagens70(v) > i.base },
  { id: 'mar', quando: v => !pertoDaAgua(v.moradia.municipioId), texto: () => 'Pôr os pés no mar', sobre: 'Você mora longe dele', ir: 'cena',
    cena: { t: 'Ir ver o mar', ops: [op('Ir de ônibus, na janela', 'Você tirou o sapato antes de chegar à areia. A água estava fria e você ficou.', 900, 7, { s: -5 }), op('Ficar uma semana', 'No terceiro dia, o vendedor já sabia o seu nome.', 3200, 10, { s: -8 })] } },
  pratica('idioma', 'idiomas', 'Aprender um pouco de outra língua', 'Para pedir um café sem apontar', 'cursos'),
  pratica('musica', 'musica', 'Tocar uma música inteira', 'Do começo ao fim, sem parar'),
  pratica('desenho', 'desenho', 'Pintar um quadro', 'E pendurar'),
  pratica('nadar', 'natacao', 'Aprender a nadar', 'Nunca é tarde para boiar'),
  pratica('xadrez', 'xadrez', 'Ganhar uma partida de xadrez', 'De alguém que sabe jogar'),
  { id: 'estudo', quando: v => !V.temDiploma70(v, 'superior'), texto: () => 'Terminar um curso', sobre: 'O diploma que ficou para depois', ir: 'cursos', base: v => V.cursosConcluidos70(v), feito: (v, i) => V.cursosConcluidos70(v) > i.base },
  { id: 'livro', quando: () => true, texto: () => 'Escrever a história da sua vida', sobre: 'Hoje · Diário', ir: 'linha', base: v => v.livro70?.livros.length ?? 0, feito: (v, i) => (v.livro70?.livros ?? []).filter(l => l.situacao !== 'recusado').length > i.base },
  { id: 'neto', quando: v => adultos(v).length > 0 && V.nNetos70(v) === 0, texto: () => 'Conhecer um neto', sobre: 'Isso depende dos outros', ir: 'pessoas', base: v => V.nNetos70(v), feito: (v, i) => V.nNetos70(v) > i.base },
  { id: 'dividas', quando: v => !V.dividasZeradas70(v), texto: () => 'Não dever nada a ninguém', sobre: 'Todas as dívidas zeradas', ir: 'dinheiro', feito: V.dividasZeradas70 },
  { id: 'casa', quando: v => !V.casaPropria70(v), texto: () => 'Morar numa casa sua', sobre: 'Com o seu nome na escritura', ir: 'casa', feito: V.casaPropria70 },
  { id: 'quitar', quando: v => V.casaPropria70(v) && !V.casaQuitada70(v), texto: () => 'Terminar de pagar a casa', sobre: 'A última parcela', ir: 'dinheiro', feito: V.casaQuitada70 },
  { id: 'bicho', quando: v => !V.temBicho70(v), texto: () => 'Ter um bicho em casa', sobre: 'Alguém para ouvir a porta abrir', ir: 'pessoas', feito: V.temBicho70 },
  { id: 'fumar', quando: v => !!v.corpo.habitos.fuma, texto: () => 'Largar o cigarro', sobre: 'De uma vez', ir: 'corpo', feito: v => !v.corpo.habitos.fuma },
  { id: 'aposentar', quando: v => !!v.trabalho.atual && !V.aposentado70(v), texto: () => 'Parar de trabalhar', sobre: 'E descobrir a terça-feira', ir: 'trabalho', feito: v => V.aposentado70(v) || !v.trabalho.atual },
  { id: 'negocio', quando: v => !V.temNegocio70(v), texto: () => 'Abrir um negócio seu', sobre: 'Pequeno, com o nome na porta', ir: 'negocio', feito: V.temNegocio70 },
  { id: 'segredo', quando: v => (v.segredos69 ?? []).some(s => s.de === 'eu' && s.estado === 'guardado'), texto: () => 'Contar um segredo a quem devia saber', sobre: 'Ele pesa há anos', ir: 'pessoas', feito: v => !(v.segredos69 ?? []).some(s => s.de === 'eu' && s.estado === 'guardado') },
  { id: 'amigo', quando: v => amigos(v).length < 6, texto: () => 'Fazer um amigo novo', sobre: 'Na sua idade, sim', ir: 'gente', base: v => amigos(v).length, feito: (v, i) => amigos(v).length > i.base },
  { id: 'arvore', quando: () => true, texto: () => 'Plantar uma árvore', sobre: 'Outra pessoa vai usar a sombra', ir: 'cena',
    cena: { t: 'Plantar uma árvore', ops: [op('Numa praça perto de casa', 'O buraco deu mais trabalho do que parecia. Um menino perguntou quando ela ficaria grande. Você fez a conta e riu.', 60, 6, { s: -3 }), op('Chamar a família', 'Cada um jogou um pouco de terra. Alguém tirou foto. A muda ficou no meio, muito séria.', 200, 8, { prox: 3, todos: true })] } },
  { id: 'cartas', quando: v => filhos(v).some(p => !!p.nome), texto: () => 'Escrever uma carta a cada filho', sobre: 'À mão', ir: 'cena',
    cena: { t: 'Uma carta a cada filho', ops: [op('Entregar agora', 'Leram na sua frente. Ninguém soube o que fazer com as mãos.', 0, 7, { prox: 7, todos: true }), op('Guardar para depois', 'Estão na gaveta de cima, cada uma com um nome. Você contou onde fica a gaveta.', 0, 5, { s: -4, prox: 3, todos: true })] } },
  { id: 'dizer', quando: v => adultos(v).length > 0, alvo: v => adultos(v).sort((a, b) => v.vinculos[a.id].proximidade - v.vinculos[b.id].proximidade)[0], texto: (_v, p) => `Dizer a ${p.nome} o que nunca disse`, sobre: 'Sem carta, olhando nos olhos', ir: 'cena',
    cena: { t: 'Dizer o que nunca disse', ops: [op('No carro, sem olhar', 'No carro é mais fácil. Você disse na altura do segundo semáforo.', 0, 6, { prox: 9 }), op('Convidar para jantar', 'Você disse antes da sobremesa. A sobremesa demorou.', 180, 7, { prox: 10 })] } },
  { id: 'reencontro', quando: v => !!daInfancia(v), alvo: daInfancia, texto: (_v, p) => `Reencontrar ${p.nome}`, sobre: 'Vocês se conhecem há uma vida', ir: 'cena',
    cena: { t: 'O reencontro', ops: [op('Marcar um café', 'Reconheceram-se pela risada. Ficaram até fecharem a porta.', 60, 7, { prox: 12 }), op('Aparecer de surpresa', '“Eu sabia que era você pelo jeito de bater.”', 250, 8, { prox: 10 })] } },
  { id: 'agradecer', quando: v => !!ajudou(v), alvo: ajudou, texto: (_v, p) => `Agradecer a ${p.nome}`, sobre: 'Pelo que fez quando você precisou', ir: 'cena',
    cena: { t: 'Agradecer', ops: [op('Ir pessoalmente', 'Foi uma visita curta. A pessoa disse que não tinha sido nada. Tinha sido.', 0, 5, { prox: 8 }), op('Mandar um presente com um bilhete', 'O bilhete foi mais lido que o presente foi usado.', 220, 4, { prox: 7 })] } },
  { id: 'dancar', quando: v => !!parceiro(v), alvo: v => parceiro(v)?.p, texto: (_v, p) => `Dançar com ${p.nome} mais uma vez`, sobre: 'A música vocês sabem qual é', ir: 'cena',
    cena: { t: 'Mais uma dança', ops: [op('Na sala, de meias', 'O disco acabou e vocês continuaram.', 0, 7, { s: -4, prox: 7 }), op('Num baile', 'O salão era grande. Vocês usaram um canto.', 200, 8, { s: -3, prox: 8 })] } },
  { id: 'votos', quando: v => V.anosDeCasamento70(v) >= 20, alvo: v => parceiro(v)?.p, texto: () => 'Renovar os votos', sobre: 'Agora sabendo o que se promete', ir: 'cena',
    cena: { t: 'Renovar os votos', ops: [op('Só vocês dois', 'Desta vez, ninguém chorou de nervoso. Choraram por outro motivo.', 150, 8, { prox: 9 }), op('Com festa', 'A família encheu a mesa. Alguém achou o terno antigo. Não serviu.', 6000, 11, { prox: 10 })] } },
  { id: 'foto', quando: v => vinculosVivos(v).filter(x => !!x.vin.parentesco && !x.p.especie).length >= 3, texto: () => 'Uma foto com a família inteira', sobre: 'Todo mundo no mesmo quadro', ir: 'cena',
    cena: { t: 'A família inteira numa foto', ops: [op('No quintal, com o temporizador', 'Na primeira, alguém piscou. Na sexta, todos riam. Ficou a sexta.', 0, 6, { prox: 3, todos: true }), op('Chamar um fotógrafo', 'Ele pediu seriedade. Não conseguiu.', 700, 7, { prox: 4, todos: true })] } },
  { id: 'tumulo', quando: v => !!falecido(v), texto: v => `Levar flores a ${falecido(v)?.nome ?? 'quem se foi'}`, sobre: 'Faz tempo que você não vai', ir: 'cena',
    cena: { t: 'Levar flores', ops: [op('Ir cedo, sem companhia', 'Você contou as novidades. Demorou mais do que pensava.', 80, 4, { s: -6 }), op('Levar alguém mais novo', 'No caminho de volta, você contou as histórias que não estão na pedra.', 80, 5, { s: -4, prox: 3, todos: true })] } },
  { id: 'receita', quando: v => vinculosVivos(v).some(x => x.vin.parentesco === 'filho' || x.vin.parentesco === 'neto'), texto: () => 'Ensinar a sua receita', sobre: 'Ela nunca foi escrita', ir: 'cena',
    cena: { t: 'Ensinar a receita', ops: [op('Fazer junto', '“Até dar o ponto” não é uma medida, disseram. É, sim.', 90, 6, { prox: 5, todos: true }), op('Escrever num caderno', 'Duas páginas, uma mancha de óleo e um aviso em letras grandes.', 20, 5, { prox: 3, todos: true })] } },
  { id: 'sol', quando: () => true, texto: () => 'Ver o sol nascer do alto', sobre: 'E voltar para o café', ir: 'cena',
    cena: { t: 'Ver o sol nascer', ops: [op('Subir devagar', 'Quatro paradas para descansar. O sol esperou.', 40, 7, { s: -6 }), op('Ir de carro até o mirante', 'Chegaram antes dele. Tinha café na garrafa.', 90, 6, { s: -5 })] } },
  { id: 'escola', quando: v => v.educacao.concluidos.length > 0 || V.idade70(v) >= 60, texto: () => 'Rever a escola da infância', sobre: 'O portão era enorme', ir: 'cena',
    cena: { t: 'A escola da infância', ops: [op('Entrar e pedir para ver a sala', 'As carteiras são outras. O barulho do recreio é o mesmo.', 0, 5, { s: -3 }), op('Contar uma história aos alunos', 'Perguntaram se existia luz elétrica. Você fez suspense.', 0, 7, { s: -2 })] } },
  { id: 'cantar', quando: () => true, texto: () => 'Cantar para uma plateia', sobre: 'Nem que seja de sete pessoas', ir: 'cena',
    cena: { t: 'Cantar para uma plateia', ops: [op('Num aniversário', 'Desafinou no refrão, junto com todos.', 0, 6, { prox: 2, todos: true }), op('Num bar, com banda', 'O baixista piscou para você na entrada. Foi o que bastou.', 120, 9)] } },
  { id: 'balao', quando: v => V.ano70(v) >= 1985, texto: () => 'Voar de balão', sobre: 'Ver tudo pequeno, uma vez', ir: 'cena',
    cena: { t: 'Voar de balão', ops: [op('Ir', 'Lá em cima não tem vento: vocês são o vento. Ninguém falou por dez minutos.', 900, 10, { s: -4 }), op('Ir e levar alguém da família', 'Quem levou medo foi a outra pessoa. Quem levou a foto foi você.', 1800, 11, { prox: 3, todos: true })] } },
  { id: 'doar', quando: () => true, texto: () => 'Dar o que não usa mais', sobre: 'Três armários e uma garagem', ir: 'cena',
    cena: { t: 'Esvaziar os armários', ops: [op('Dar a quem precisa', 'Saíram onze sacolas. Dias depois, você viu o seu casaco passando na rua, muito bem.', 0, 5, { s: -5 }), op('Deixar a família escolher primeiro', 'Brigaram por um relógio parado e ninguém quis o sofá.', 0, 4, { s: -3, prox: 3, todos: true })] } },
  { id: 'leitura', quando: () => true, texto: () => 'Ler aquele livro enorme', sobre: 'Está na estante há trinta anos', ir: 'cena',
    cena: { t: 'O livro enorme', ops: [op('Vinte páginas por noite', 'Acabou em março. Você leu a última página duas vezes.', 0, 5, { s: -5 }), op('Ler em voz alta para alguém', 'Virou o programa das quintas. No fim, ninguém queria saber quem morria.', 0, 6, { s: -4, prox: 2, todos: true })] } },
  { id: 'irmaos', quando: v => irmaos(v).length > 0, alvo: v => irmaos(v).sort((a, b) => v.vinculos[a.id].proximidade - v.vinculos[b.id].proximidade)[0], texto: (_v, p) => `Um dia inteiro com ${p.nome}`, sobre: 'Como quando eram pequenos', ir: 'cena',
    cena: { t: 'Um dia como antigamente', ops: [op('Refazer o caminho da infância', 'Discordaram de quase todas as lembranças e riram de todas.', 120, 7, { prox: 9 }), op('Passar o dia na cozinha', 'Fizeram o prato da infância. Ficou errado do jeito certo.', 90, 6, { prox: 8 })] } }
];
export const modelo70 = (id: string): Modelo70 | undefined => MODELOS70.find(m => m.id === id);
