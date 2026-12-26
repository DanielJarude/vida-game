/**
 * VIDA 71 · o que se conta no parque: de onde ele veio, as semanas da temporada e o que acontece com os portões abertos.
 * Cada situação lê a vida e o parque (`CtxP71`): o céu, os brinquedos que existem no mapa, a época, o país, quem trabalha
 * lá e a família do dono. O botão diz o efeito que a resposta aplica (`v71/parque71`); aqui não se escreve efeito à mão.
 * Os valores são de base e acompanham o movimento do parque.
 */
import type { Empresa, Pessoa, Vida } from '../../tipos';
import type { Clima71, EvParque71, Parque71, Tipo71, Zona71 } from '../../sistemas/parqueConta71';
import type { Caso71, Retrato71 } from '../retrato71';
import { filhos, idadePessoa, irmaos, mae, moraCom, pai, parceiro, parentes, vinculosVivos } from '../../nucleo';
import { flex } from '../../texto';
import { municipio, pertoDaAgua } from '../../dados/lugares';
import { ocupacao } from '../../dados/ocupacoes';
import { quem71 } from './restauro71';

export interface Gente71 { n: string; f: boolean }
export interface CtxP71 {
  v: Vida; r: Retrato71; e: Empresa; p: Parque71; ano: number; clima: Clima71; zona: Zona71; pais: string; k: number;
  vis: number; filaMax: number; falta: number; caixa: number;
  /** Brinquedos deste tipo que abrem nesta semana. */
  tem: (t: Tipo71) => boolean; cobertos: number; abertos: number; gasto?: Tipo71; peca: (t: Tipo71) => string;
  ger?: Gente71; mec: Gente71; bil: Gente71; ani: Gente71; q?: Pessoa;
}
export interface EfeitoP71 extends Partial<EvParque71> { /** O desgaste de todos os brinquedos abertos. */ d?: number; laco?: number; feliz?: number; estresse?: number }
export interface OpP71 { id: string; r: string; e: EfeitoP71; diz: string; /** Por que não dá, se não der. */ nao?: string }
export interface SituacaoP71 extends Caso71<CtxP71> {
  /** Quem da vida puxa a situação. Sem ninguém, ela não acontece. */
  quem?: (c: CtxP71) => Pessoa | undefined; t: (c: CtxP71) => string; ops: (c: CtxP71) => OpP71[];
}
const el = (p?: Pessoa) => (p ? flex(p.genero, 'ele', 'ela', 'elu') : 'ele');
const oa = (g: Gente71 | undefined, o: string, a: string) => (g?.f ? a : o);
const Cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const i = (c: CtxP71, p: Pessoa) => idadePessoa(c.v, p);
const perto = (c: CtxP71, p: Pessoa) => p.vivo && !p.especie && (p.municipioId === c.e.municipioId || moraCom(c.v).includes(p)) && !c.v.vinculos[p.id]?.ruptura;
const filho = (a: number, b: number) => (c: CtxP71) => filhos(c.v).find(p => perto(c, p) && i(c, p) >= a && i(c, p) <= b);
const neto = (a: number, b: number) => (c: CtxP71) => parentes(c.v, 'neto').find(p => perto(c, p) && i(c, p) >= a && i(c, p) <= b);
const par = (c: CtxP71) => { const p = parceiro(c.v)?.p; return p && perto(c, p) ? p : undefined; };
const velho = (c: CtxP71) => [mae(c.v), pai(c.v)].find((p): p is Pessoa => !!p && perto(c, p) && i(c, p) >= 60);
const avo = (c: CtxP71) => parentes(c.v, 'avo').find(p => perto(c, p));
const irmao = (c: CtxP71) => irmaos(c.v).find(p => perto(c, p) && i(c, p) >= 18);
const amigo = (c: CtxP71) => vinculosVivos(c.v).filter(x => !x.vin.parentesco && !x.vin.romance && !x.p.especie && x.vin.proximidade >= 45 && i(c, x.p) >= 18 && perto(c, x.p)).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p;
const setor = (c: CtxP71) => (c.v.trabalho.atual ? ocupacao(c.v.trabalho.atual.ocupacaoId).setor : undefined);
const q = (c: CtxP71) => quem71(c.v, c.q!);
const cheio = (c: CtxP71) => c.clima === 'feriado' || c.filaMax > 45;
const cidade = (c: CtxP71) => municipio(c.e.municipioId);
const maior = (c: CtxP71): Tipo71 | undefined => (['russa', 'torre', 'troncos', 'roda', 'barco', 'trem', 'bate', 'toboga', 'xicara', 'carrossel', 'barcas', 'espelhos'] as Tipo71[]).find(c.tem);

/* ------------------------------------------------------------------ de onde o parque veio */

export interface OrigemP71 { id: string; quem?: (v: Vida) => Pessoa | undefined; cabe?: (v: Vida, m: string, ano: number) => boolean; peso: number; t: (v: Vida, velho: string, q?: Pessoa) => string }
const dali = (v: Vida, p?: Pessoa) => (p && p.vivo && p.municipioId === v.moradia.municipioId ? p : undefined);
export const ORIGENS_P71: OrigemP71[] = [
  // A Vida Desafio "O parque enferrujado": nunca sorteada.
  { id: 'irmao71', cabe: () => false, peso: 0, t: (_v, b, p) => `${p ? `${p.nome}, seu irmão, deixou` : 'Seu irmão deixou'} o parque fechado há nove anos. No dia em que você achou a chave, só um brinquedo ainda girava: ${b}.` },
  { id: 'infancia', cabe: (v, m) => v.eu.municipioNatal === m, peso: 4, t: (_v, b) => `Você veio aqui em criança, quando o parque era de outra gente. Fechou, e o mato cresceu. No meio dele ficou um brinquedo: ${b}.` },
  { id: 'pais', quem: v => [mae(v), pai(v)].find((p): p is Pessoa => !!p?.vivo), cabe: (v, m) => v.eu.municipioNatal === m, peso: 4, t: (v, b, p) => `${Cap(quem71(v, p!))} conta que ganhou um prêmio neste terreno, na barraca de argolas. A barraca sumiu. Sobrou um brinquedo: ${b}.` },
  { id: 'par', quem: v => dali(v, parceiro(v)?.p), peso: 4, t: (_v, b, p) => `Quem viu a placa de venda foi ${p!.nome}, da janela da condução. No terreno tinha um brinquedo coberto por uma lona: ${b}.` },
  { id: 'filho', quem: v => filhos(v).find(p => p.vivo && idadePessoa(v, p) >= 4 && idadePessoa(v, p) <= 12), peso: 5, t: (_v, b, p) => `${p!.nome} achou o brinquedo antes de você achar o terreno. Voltou para casa dizendo que era seu. Agora é: ${b}.` },
  { id: 'feira', cabe: (_v, m) => ['pequena', 'polo'].includes(municipio(m).perfil), peso: 2, t: (_v, b) => `Era o terreno das feiras de ${'{cidade}'}. Um dono de parque de estrada parou ali um inverno, não conseguiu sair e deixou um brinquedo para pagar o aluguel: ${b}.` },
  { id: 'fabrica', cabe: (_v, m, ano) => ano >= 1930 && ['metropole', 'capital', 'metropolitana'].includes(municipio(m).perfil), peso: 2, t: (_v, b) => `Era o pátio de uma fábrica que fechou. Nas festas de fim de ano, os operários montavam ali um parque de um dia só. Um brinquedo nunca foi desmontado: ${b}.` },
  { id: 'agua', cabe: (_v, m) => pertoDaAgua(m), peso: 3, t: (_v, b) => `O terreno fica perto da água, e o vento chega antes dos visitantes. O dono antigo cansou de pintar tudo de novo a cada ano. Deixou um brinquedo: ${b}.` },
  { id: 'sozinho', peso: 1, t: (_v, b) => `O anúncio dizia só "terreno plano, com cerca". Não dizia nada do brinquedo que estava no meio dele: ${b}.` }
];

/* ------------------------------------------------------------------ as semanas */

export interface TemaP71 { id: string; c: Clima71; n: string; t: string; quando?: (z: Zona71, ano: number, k: number) => boolean }
const abre = (_z: Zona71, _a: number, k: number) => k === 0, fecha = (_z: Zona71, _a: number, k: number) => k === 4, meio = (_z: Zona71, _a: number, k: number) => k > 0 && k < 4;
export const TEMAS_P71: TemaP71[] = [
  { id: 'abre_sol', c: 'sol', n: 'Abertura dos portões', t: 'Sol e brisa. Todo mundo quer ser o primeiro', quando: abre },
  { id: 'abre_sol2', c: 'sol', n: 'Primeiro fim de semana', t: 'Céu limpo. A tinta ainda cheira', quando: abre },
  { id: 'abre_calor', c: 'calor', n: 'Abertura debaixo de sol forte', t: 'Fila no sol cansa em dobro', quando: abre },
  { id: 'abre_vento', c: 'vento', n: 'Abertura com vento', t: 'As bandeirinhas estalam. Os altos não sobem', quando: abre },
  { id: 'abre_frio', c: 'frio', n: 'Abertura de casaco', t: 'Frio fora de hora. A água fica parada', quando: abre },
  { id: 'abre_noite', c: 'noite', n: 'Abertura à noite', t: 'De dia ninguém aguenta. As luzes acendem às seis', quando: abre },
  { id: 'abre_feriado', c: 'feriado', n: 'Abertura no feriado', t: 'Quase o dobro de gente, já no primeiro dia', quando: abre },
  { id: 'sol_escola', c: 'sol', n: 'Férias da escola', t: 'Tempo bom e criança sem hora', quando: meio },
  { id: 'sol_domingo', c: 'sol', n: 'Semana de domingos bons', t: 'Família inteira, toalha e marmita', quando: meio },
  { id: 'sol_excursao', c: 'sol', n: 'Semana das excursões', t: 'Gente das cidades vizinhas, com hora para voltar', quando: (z, a, k) => meio(z, a, k) && a >= 1920 },
  { id: 'calor_onda', c: 'calor', n: 'Onda de calor', t: 'O chão queima. Quem tem sombra tem público', quando: meio },
  { id: 'calor_seco', c: 'calor', n: 'Calor sem vento', t: 'Nem as bandeirinhas mexem. A água acaba cedo', quando: meio },
  { id: 'calor_abafado', c: 'calor', n: 'Semana abafada', t: 'Promete chuva todo dia e não cumpre', quando: z => z !== 'seco' && z !== 'frio' },
  { id: 'chuva_semana', c: 'chuva', n: 'Semana de chuva', t: 'Só os cobertos funcionam', quando: z => z !== 'seco' },
  { id: 'chuva_tarde', c: 'chuva', n: 'Temporal todo fim de tarde', t: 'Às três o céu fecha. Só os cobertos funcionam', quando: z => ['sul', 'quente'].includes(z) },
  { id: 'chuva_moncao', c: 'chuva', n: 'A chuva da monção', t: 'Vem deitada e não tem pressa. Só os cobertos funcionam', quando: z => z === 'moncao' },
  { id: 'chuva_fina', c: 'chuva', n: 'Garoa sem fim', t: 'Não molha, mas ninguém tira o capuz. Só os cobertos funcionam', quando: z => ['norte', 'frio', 'sul'].includes(z) },
  { id: 'feriado_meio', c: 'feriado', n: 'Feriado emendado', t: 'Quase o dobro de gente', quando: meio },
  { id: 'feriado_cidade', c: 'feriado', n: 'Semana da festa da cidade', t: 'As ruas cheias, e o parque também', quando: meio },
  { id: 'feriado_grande', c: 'feriado', n: 'A semana mais cheia do ano', t: 'Quase o dobro de gente. Todos ao mesmo tempo', quando: (_z, _a, k) => k >= 2 },
  { id: 'vento_forte', c: 'vento', n: 'Semana de ventania', t: 'Os brinquedos altos ficam no chão', quando: (z, a, k) => meio(z, a, k) && z !== 'seco' },
  { id: 'vento_areia', c: 'vento', n: 'Vento de areia', t: 'O ar fica cor de barro. Os altos não sobem', quando: z => z === 'seco' },
  { id: 'frio_meio', c: 'frio', n: 'Noites geladas', t: 'De dia, sol fraco. A água fica parada', quando: (z, a, k) => meio(z, a, k) },
  { id: 'noite_meio', c: 'noite', n: 'Semana de portões abertos à noite', t: 'As luzes acesas trazem os casais', quando: meio },
  { id: 'noite_fim', c: 'noite', n: 'Última semana', t: 'Aberto à noite, com as luzes', quando: fecha },
  { id: 'noite_despedida', c: 'noite', n: 'Noites de despedida', t: 'Quem deixou para o fim veio todo junto', quando: fecha },
  { id: 'feriado_fim', c: 'feriado', n: 'Feriado de encerramento', t: 'Quase o dobro de gente para fechar', quando: fecha },
  { id: 'frio_fim', c: 'frio', n: 'O fim chegou de casaco', t: 'As folhas entram pela bilheteria. A água fica parada', quando: fecha }
];
export const NOME_CEU71: Record<Clima71, string> = { sol: 'Semana de sol', calor: 'Semana de calor', chuva: 'Semana de chuva', feriado: 'Semana de feriado', noite: 'Semana de noites abertas', vento: 'Semana de vento', frio: 'Semana de frio' };

/* ------------------------------------------------------------------ com os portões abertos */

export const SITUACOES_P71: SituacaoP71[] = [
  /* ---- a família de quem é dono */
  { id: 'filho_regua', quem: filho(4, 10), quando: c => ['russa', 'torre', 'barco', 'roda', 'toboga'].some(t => c.tem(t as Tipo71)), peso: 5,
    t: c => `${c.q!.nome} bateu na régua do brinquedo mais alto: faltam dois dedos. A fila toda sabe que é da família de quem manda aqui, e olha para você.`,
    ops: c => [
      { id: 'nao', r: 'A régua vale para todo mundo', e: { rep: 4, laco: -2 }, diz: `${c.q!.nome} disse que ia abrir um parque só ${flex(c.q!.genero, 'dele', 'dela', 'delu')}, sem régua. A mãe da fila riu e contou para outra.` },
      { id: 'cartao', r: 'Dar um cartão de "volte quando crescer"', e: { caixa: -300, laco: 4, ale: 2 }, diz: `O cartão dizia "reserva garantida". Até a noite, trinta crianças quiseram um igual ao de ${c.q!.nome}.` },
      { id: 'sim', r: 'Deixar ir com você do lado', e: { rep: -7, laco: 3 }, diz: `Correu tudo bem. Na segunda, metade da cidade sabia que a régua tinha exceção.` }] },
  { id: 'filho_turma', quem: filho(8, 14), peso: 4, t: c => `${c.q!.nome} convidou a turma inteira da escola, de graça, sem avisar. São trinta e uma crianças no portão, e a professora com a lista na mão.`,
    ops: c => [
      { id: 'todos', r: 'Deixar entrar todo mundo', e: { caixa: -1500, laco: 6, ale: 2 }, diz: `Na segunda-feira, ${c.q!.nome} não precisou procurar com quem sentar.` },
      { id: 'metade', r: 'Meio ingresso, e um sorteio para uma volta grátis', e: { caixa: 700, laco: 1, rep: 2 }, diz: 'A professora disse que era justo. Metade da turma disse que não.' },
      { id: 'nao', r: 'Hoje não. Marcar um dia certo', e: { laco: -5 }, diz: `${c.q!.nome} explicou tudo sozinh${flex(c.q!.genero, 'o', 'a', 'e')}, no portão. Voltou sem falar.` }] },
  { id: 'filho_emprego', quem: filho(15, 19), peso: 5, t: c => `${c.q!.nome} quer trabalhar no parque na temporada. ${Cap(c.bil.n)}, da bilheteria, já separou uma camisa do tamanho certo.`,
    ops: c => [
      { id: 'bilheteria', r: 'Na bilheteria, com salário igual ao dos outros', e: { caixa: -1300, laco: 6, ale: 2 }, diz: `No primeiro dia, ${c.q!.nome} deu troco a mais para três pessoas. No quinto, sabia o nome de metade da fila.` },
      { id: 'mascote', r: 'Na fantasia do mascote', e: { laco: 3, ale: 5, caixa: -600 }, diz: `Ninguém da escola descobriu quem era. ${c.q!.nome} dançou como nunca dançaria sem a cabeça de pano.` },
      { id: 'estudo', r: 'Melhor usar as férias para outra coisa', e: { laco: -4 }, diz: 'A camisa ficou dobrada no balcão a temporada toda.' }] },
  { id: 'filho_colo', quem: filho(0, 3), quando: c => c.clima !== 'chuva', peso: 4, t: c => `${c.q!.nome} dormiu no seu colo no meio do barulho todo. Do outro lado do parque, ${c.mec.n} acena: precisa de você agora.`,
    ops: c => [
      { id: 'ir', r: 'Ir com a criança no colo', e: { laco: 3, ale: 1 }, diz: `${c.q!.nome} dormiu durante uma conversa sobre rolamentos. Você quase dormiu também.` },
      { id: 'fica', r: 'Ficar no banco e mandar alguém', e: { laco: 4, estresse: -3, d: 3 }, diz: 'Foram os vinte minutos mais calmos da temporada. O brinquedo esperou, rangendo.' },
      ...(c.r.mora.some(m => m.idade >= 18 && m.p.id !== c.q!.id) ? [{ id: 'casa', r: 'Pedir para alguém de casa vir buscar', e: { d: -4, estresse: 2 }, diz: 'Você resolveu o brinquedo e chegou em casa depois do banho.' }] : [])] },
  { id: 'neto_primeira', quem: neto(3, 10), peso: 5, t: c => `É a primeira vez de ${c.q!.nome} no seu parque. ${Cap(el(c.q))} olhou tudo, segurou a sua mão e perguntou qual brinquedo é o melhor.`,
    ops: c => [
      { id: 'velho', r: 'O mais antigo do parque', e: { laco: 6, ale: 1 }, diz: `Foram cinco voltas. Na quinta, ${c.q!.nome} ensinou uma menina desconhecida a segurar firme.` },
      { id: 'escolhe', r: 'Deixar escolher e ir junto', e: { laco: 7, estresse: 2 }, diz: 'Escolheu o que mais gira. Você passou o resto da tarde num banco, de olhos fechados.' },
      { id: 'grande', r: 'O maior, de uma vez', e: { laco: 2, feliz: 2 }, diz: `${c.q!.nome} gritou do começo ao fim. Depois disse que não gritou.` }] },
  { id: 'par_noite', quem: par, quando: c => c.clima === 'noite', peso: 5, t: c => `${c.q!.nome} veio no fim do turno, com o seu casaco. Diz que nesta temporada vocês só se viram de costas.`,
    ops: c => [
      { id: 'volta', r: c.tem('roda') ? 'Parar a roda-gigante com vocês dois no alto' : 'Uma volta só de vocês, depois de fechar', e: { laco: 9, estresse: -4, ale: c.tem('roda') ? -2 : 0 }, diz: 'Lá embaixo alguém contava o dinheiro do dia. Vocês não perguntaram quanto deu.' },
      { id: 'pipoca', r: 'Dez minutos no banco, com pipoca', e: { laco: 4, caixa: -50 }, diz: `Foram quarenta. ${Cap(c.bil.n)} fechou o portão no seu lugar e não disse nada.` },
      { id: 'depois', r: 'Depois da temporada a gente conversa', e: { laco: -6, ale: 2 }, diz: `${c.q!.nome} deixou o casaco na bilheteria.` }] },
  { id: 'par_conta', quem: par, quando: c => c.caixa < 60000, peso: 5, t: c => `${c.q!.nome} fez as contas do parque na mesa da cozinha, com lápis de cor. O vermelho acabou antes da folha.`,
    ops: c => [
      { id: 'ouvir', r: 'Sentar e cortar gasto por gasto, em dupla', e: { caixa: 3500, laco: 5, ale: -2 }, diz: 'Cortaram o jornal, a segunda faixa e as flores do portão. Sobrou uma margarida, por votação.' },
      { id: 'fe', r: 'Pedir mais uma temporada de confiança', e: { laco: -3, estresse: 4 }, diz: `${c.q!.nome} guardou os lápis. Disse "uma", com o dedo levantado.` }] },
  { id: 'mae_doce', quem: velho, quando: c => c.tem('lanche'), peso: 5, t: c => `${Cap(q(c))} provou o doce da lanchonete, pôs de lado e perguntou quem foi. Amanhã traz ${flex(c.q!.genero, 'o dele', 'a receita dela', 'o delu')}.`,
    ops: c => [
      { id: 'vende', r: 'Vender o de casa, com plaquinha e nome', e: { laco: 7, caixa: 2200, ale: 3 }, diz: `Acabou antes das três. ${c.q!.nome} disse que é porque fez pouco.` },
      { id: 'familia', r: 'Aceitar, mas só para a equipe', e: { laco: 3, ale: 1 }, diz: 'A equipe nunca chegou tão cedo.' },
      { id: 'nao', r: 'Explicar que a cozinha tem regra', e: { laco: -5, rep: 1 }, diz: `${c.q!.nome} entendeu. Entendeu durante duas semanas, sem telefonar.` }] },
  { id: 'pai_portao', quem: velho, quando: c => cheio(c), peso: 4, t: c => `${Cap(q(c))} chegou cedo e ficou no portão, dizendo "seja bem-vindo" a cada um. A fila anda mais devagar, e ninguém reclama.`,
    ops: c => [
      { id: 'cracha', r: 'Dar um crachá e uma cadeira', e: { laco: 7, ale: 4 }, diz: `No crachá ficou escrito "Boas-vindas". ${c.q!.nome} usou no almoço de domingo também.` },
      { id: 'sombra', r: 'Levar para a sombra, com água', e: { laco: 2, vis: 1.04 }, diz: 'De lá, continuou acenando para quem entrava.' }] },
  { id: 'avo_antigo', quem: avo, peso: 4, t: c => `${Cap(q(c))} conta, para quem estiver perto, como eram os parques de antes: lona, fogareiro e um homem que engolia fogo.`,
    ops: () => [
      { id: 'banco', r: 'Pôr um banco e uma placa: "Histórias, às quatro"', e: { laco: 7, ale: 5, caixa: -200 }, diz: 'Na quinta já havia gente sentada no chão às três e meia.' },
      { id: 'anotar', r: 'Ouvir com um caderno', e: { laco: 6, feliz: 2 }, diz: 'Você descobriu que o engolidor de fogo era um primo. Ninguém da família tinha contado.' }] },
  { id: 'irmao_socio', quem: irmao, quando: c => c.p.n >= 1, peso: 4, t: c => `${Cap(q(c))} passou o dia no parque com um bloquinho. No fim, tinha onze ideias para melhorar tudo. Nove custam caro.`,
    ops: c => [
      { id: 'duas', r: 'Pôr em prática as duas baratas', e: { laco: 5, caixa: -500, ale: 4 }, diz: 'Eram boas, e isso foi o pior. O bloquinho voltou no dia seguinte.' },
      { id: 'uma', r: 'Escolher uma das caras', e: { laco: 7, caixa: -6000, vis: 1.12, rep: 2 }, diz: `${c.q!.nome} pediu para cortar a fita. Não havia fita. Arrumaram uma.` },
      { id: 'nao', r: 'Agradecer e guardar o bloquinho', e: { laco: -4 }, diz: `"Tudo bem, o parque é seu", disse ${c.q!.nome}, em voz de quem não achou tudo bem.` }] },
  { id: 'amigo_ingresso', quem: amigo, peso: 3, t: c => `${c.q!.nome} trouxe a família toda e parou na bilheteria com um sorriso. Está esperando você dizer a frase.`,
    ops: c => [
      { id: 'gratis', r: '"Vocês não pagam"', e: { laco: 5, caixa: -350 }, diz: 'Eram nove. Você só conhecia quatro.' },
      { id: 'lanche', r: 'Cobrar a entrada e pagar o lanche', e: { laco: 2, caixa: -120 }, diz: `${c.q!.nome} riu, pagou e pediu o lanche maior.` },
      { id: 'paga', r: 'Fingir que não entendeu', e: { laco: -4 }, diz: 'O sorriso durou até o troco.' }] },
  { id: 'amigo_banda', quem: amigo, quando: c => c.clima === 'noite' || c.clima === 'feriado', peso: 3, t: c => `${c.q!.nome} montou um conjunto e quer tocar no parque. São quatro pessoas, sete músicas e nenhum ensaio com público.`,
    ops: c => [
      { id: 'palco', r: 'Um palco pequeno perto da saída', e: { laco: 6, caixa: -900, ale: 3 }, diz: 'Tocaram as sete. Pediram mais uma. Tocaram a primeira de novo.' },
      { id: 'fila', r: 'Tocar andando, ao lado das filas', e: { laco: 4, ale: 5 }, diz: 'O tocador de pandeiro perdeu a turma no meio da multidão. O som achou todo mundo.' },
      { id: 'nao', r: 'Pedir para voltar com mais ensaio', e: { laco: -3 }, diz: `${c.q!.nome} disse que artista nenhum começou no seu parque. É verdade.` }] },
  { id: 'saudade', quem: c => [mae(c.v), pai(c.v), ...parentes(c.v, 'avo')].find((p): p is Pessoa => !!p && !p.vivo && p.tMorte !== undefined && c.v.t - p.tMorte > 6), quando: c => c.clima === 'sol' || c.clima === 'noite', peso: 3, t: c => `Um senhor parou você perto da saída. Conheceu ${q(c)} e veio dizer que ${el(c.q)} ia gostar disto aqui.`,
    ops: c => [
      { id: 'conta', r: 'Sentar e pedir para ele contar', e: { feliz: 4, estresse: -3 }, diz: `Era uma história de ${c.q!.nome} que ninguém da família conhecia. Tinha uma bicicleta e um cachorro.` },
      { id: 'nome', r: 'Pôr o nome num dos bancos', e: { caixa: -250, feliz: 5, rep: 1 }, diz: 'A plaquinha é pequena. Quem precisa ver, vê.' }] },
  { id: 'bicho_solto', quando: c => c.r.bichos.length > 0 && c.clima !== 'chuva', peso: 3, t: c => `${c.r.bichos[0].nome} veio com você, escapou do escritório e está sentad${flex(c.r.bichos[0].genero, 'o', 'a', 'e')} na fila. Na vez certa, inclusive.`,
    ops: c => [
      { id: 'foto', r: 'Pôr um boné e deixar cumprimentar as crianças', e: { ale: 6, caixa: -40 }, diz: `Teve gente que esperou para ver ${c.r.bichos[0].nome} e esqueceu do brinquedo.` },
      { id: 'volta', r: 'Levar de volta para o escritório', e: { ale: -1, rep: 1 }, diz: `Voltou para a fila em vinte minutos. ${c.mec.n} acha que a porta não é o problema.` }] },
  /* ---- a profissão de quem é dono */
  { id: 'trab_escola', quando: c => setor(c) === 'educacao', peso: 6, t: () => 'A escola onde você trabalha quer trazer todas as turmas num dia só. A direção pede desconto, e os seus colegas pedem para não serem os responsáveis.',
    ops: () => [
      { id: 'dia', r: 'Fechar uma manhã só para a escola', e: { vis: 0.92, caixa: 3800, rep: 5 }, diz: 'Quatrocentas crianças e um só chinelo perdido. Um recorde, segundo a secretaria.' },
      { id: 'misto', r: 'Desconto, misturados com o público', e: { vis: 1.15, ale: -4, rep: 3 }, diz: 'Os seus colegas passaram o dia contando cabeças. Contaram bem.' }] },
  { id: 'trab_saude', quando: c => setor(c) === 'saude', peso: 6, t: () => 'Crianças da ala onde você trabalha vão ter alta e pediram para comemorar no parque. São doze, e cada uma com o seu cuidado.',
    ops: () => [
      { id: 'cedo', r: 'Abrir uma hora antes, só para elas', e: { caixa: -900, rep: 6, feliz: 4 }, diz: 'Uma delas quis ir seis vezes no mesmo brinquedo. Foi oito.' },
      { id: 'tarde', r: 'Entrada livre no dia mais calmo', e: { caixa: -300, rep: 3, feliz: 2 }, diz: 'Você passou o dia entre os dois trabalhos. Pareciam o mesmo.' }] },
  { id: 'trab_obra', quando: c => ['construcao', 'engenharia', 'transporte'].includes(setor(c) ?? ''), peso: 5, t: c => `Pelo seu trabalho, você ouviu antes dos outros: vão abrir um buraco na rua do portão, bem nesta temporada. ${c.bil.n} já imagina a fila em volta dele.`,
    ops: () => [
      { id: 'acesso', r: 'Abrir um portão pelos fundos', e: { caixa: -3200, vis: 1.02 }, diz: 'Pela primeira vez, a entrada dos fundos teve fila e a da frente teve sossego.' },
      { id: 'placa', r: 'Pôr placas engraçadas no desvio', e: { caixa: -500, vis: 0.94, ale: 4 }, diz: '"O buraco não é nosso. O parque é." Teve gente que veio só pelas placas.' }] },
  { id: 'trab_comida', quando: c => setor(c) === 'alimentacao' && c.tem('lanche'), peso: 6, t: c => `Quem é do ramo não consegue olhar: você passou pela lanchonete e viu a fritura. ${c.bil.n} percebeu a sua cara.`,
    ops: () => [
      { id: 'entrar', r: 'Pôr o avental e passar a tarde ensinando', e: { ale: 6, caixa: 1800, estresse: 4 }, diz: 'Saiu um lanche que a cidade ainda não conhecia. Saiu também uma queimadura pequena, de nada, na luva.' },
      { id: 'trocar', r: 'Trocar o fornecedor', e: { caixa: -1200, ale: 4 }, diz: 'O óleo novo custa mais. O silêncio de quem mastiga compensa.' }] },
  { id: 'trab_musica', quando: c => ['criativo', 'artes', 'esporte'].includes(setor(c) ?? ''), peso: 5, t: () => 'Reconheceram você na fila do banheiro. Agora são quarenta pessoas, e uma delas quer que você faça "aquilo que você faz".',
    ops: () => [
      { id: 'faz', r: 'Fazer, em cima de um caixote', e: { ale: 7, vis: 1.08, estresse: 3 }, diz: 'O caixote aguentou. No dia seguinte alguém perguntou o horário da apresentação.' },
      { id: 'autografa', r: 'Assinar os ingressos e seguir', e: { ale: 3, rep: 2 }, diz: 'Um menino pediu para assinar a boia dele. A caneta não pegou em borracha.' }] },
  /* ---- o céu */
  { id: 'calor_agua', quando: c => c.clima === 'calor', peso: 3, t: () => 'São duas da tarde e a água gelada está acabando. A fila do bebedouro passa pela bilheteria.',
    ops: () => [
      { id: 'gratis', r: 'Dar água para todo mundo', e: { caixa: -3500, ale: 9, rep: 4 }, diz: 'Um senhor voltou três vezes e pediu para falar com quem manda. Era para agradecer.' },
      { id: 'dobro', r: 'Dobrar o preço da água', e: { caixa: 6000, ale: -10, rep: -7 }, diz: 'Vendeu tudo. A placa com o preço também ficou conhecida.' },
      { id: 'mangueira', r: 'Ligar a mangueira no pátio', e: { caixa: -600, ale: 5 }, diz: 'Virou o brinquedo mais disputado do dia. A equipe foi embora ensopada.' }] },
  { id: 'calor_mascote', quando: c => c.clima === 'calor' && c.p.equipe >= 6, peso: 3, t: c => `${c.ani.n} saiu da fantasia do mascote com cara de quem atravessou um deserto. Lá dentro faz mais de quarenta e cinco graus.`,
    ops: c => [
      { id: 'revezar', r: 'Revezar de vinte em vinte minutos', e: { caixa: -1400, ale: 3 }, diz: 'O mascote mudou de altura quatro vezes no mesmo dia. Só um menino reparou.' },
      { id: 'ferias', r: 'Mandar o mascote de férias', e: { ale: -3, rep: 1 }, diz: `Uma placa avisa que ele foi à praia. ${c.ani.n} foi também.` },
      { id: 'noite', r: 'Só depois que o sol baixar', e: { ale: 1, caixa: -400 }, diz: 'Às seis, trinta crianças esperavam na porta do vestiário.' }] },
  { id: 'calor_asfalto', quando: c => c.clima === 'calor' && !c.p.itens.some(x => x.t === 'sombra' && x.id !== 2), peso: 3, t: () => 'Não há onde encostar. As famílias se espremem na única sombra: a da caixa-d\'água.',
    ops: () => [
      { id: 'lona', r: 'Esticar lonas entre os postes', e: { caixa: -1800, ale: 6 }, diz: 'Listradas, uma de cada cor, porque era o que tinha. Ficou bonito sem querer.' },
      { id: 'sombrinha', r: 'Emprestar sombrinhas no portão', e: { caixa: -900, ale: 4, rep: 1 }, diz: 'Saíram sessenta. Voltaram setenta e uma.' }] },
  { id: 'chuva_trovao', quando: c => c.clima === 'chuva', peso: 3, t: () => 'Trovoada perto. Tem gente de capa na bilheteria perguntando se vai abrir.',
    ops: c => [
      { id: 'trocar', r: 'Trocar os ingressos para outro dia', e: { vis: 0.8, ale: 6, rep: 6 }, diz: 'Metade guardou o ingresso na carteira. A outra metade ficou no coberto, comendo.' },
      { id: 'festa', r: 'Fazer festa debaixo dos cobertos', e: { caixa: -2500, vis: 1.2, ale: 10 }, diz: 'Música, chocolate quente e gente sem lugar para dançar. Dançaram.', nao: c.cobertos >= 2 ? undefined : 'Precisa de dois brinquedos cobertos funcionando' },
      { id: 'abrir', r: 'Abrir e fingir que é garoa', e: { vis: 1.12, ale: -12, rep: -6 }, diz: 'Não era garoa. Teve quem torcesse a meia na bilheteria, em protesto.' }] },
  { id: 'chuva_lama', quando: c => c.clima === 'chuva' && c.p.n < 6, peso: 2, t: () => 'O caminho do meio virou lama. Um carrinho de bebê afundou até o eixo, e o bebê achou ótimo.',
    ops: () => [
      { id: 'tabuas', r: 'Pôr tábuas em cima', e: { caixa: -500, ale: 2 }, diz: 'Rangem como navio. As crianças pagariam por elas.' },
      { id: 'brita', r: 'Mandar vir um caminhão de brita', e: { caixa: -3800, ale: 5, rep: 2 }, diz: 'O caminhão atolou. Depois, a brita resolveu tudo, inclusive o caminhão.' },
      { id: 'botas', r: 'Alugar galochas no portão', e: { caixa: 1300, ale: -2 }, diz: 'Só havia pé esquerdo no tamanho 34. Alguém alugou dois.' }] },
  { id: 'chuva_luz', quando: c => c.clima === 'chuva' && c.ano >= 1925 && c.cobertos > 0, peso: 3, t: () => 'A luz caiu às quatro da tarde. Debaixo de cada telhado tem gente no escuro, e um bebê começou a rir sozinho.',
    ops: c => [
      { id: 'gerador', r: 'Alugar um gerador', e: { caixa: -4500, ale: 5, rep: 3 }, diz: 'Fazia mais barulho que o parque. A volta da luz ganhou aplauso.' },
      { id: 'lanterna', r: 'Lanterna, violão e pipoca de graça', e: { caixa: -900, vis: 0.9, ale: 9, rep: 3 }, diz: `${c.bil.n} sabia três músicas. Tocou as três, quatro vezes cada.` },
      { id: 'devolver', r: 'Devolver o dinheiro e fechar', e: { vis: 0.55, rep: 6 }, diz: 'Saíram com o dinheiro na mão e a promessa de voltar com sol.' }] },
  { id: 'chuva_circular', quando: c => c.clima === 'chuva' && c.tem('espelhos'), peso: 4, t: () => 'Com a chuva, todo mundo entrou na casa dos espelhos. Ninguém consegue sair. Alguns desistiram e estão se penteando.',
    ops: c => [
      { id: 'fita', r: 'Marcar a saída com fita no chão', e: { ale: 3 }, diz: 'Um casal seguiu a fita três vezes. Era a volta que eles queriam.' },
      { id: 'guia', r: `Mandar ${c.ani.n} buscar todo mundo`, e: { ale: 6, caixa: -150 }, diz: `${c.ani.n} entrou para buscar vinte e sete. Saíram vinte e sete. ${c.ani.n} saiu na hora do jantar.` }] },
  { id: 'vento_barraca', quando: c => c.clima === 'vento', peso: 3, t: () => 'Uma rajada levou a faixa da entrada. Ela está dando a volta na cidade com o nome do parque.',
    ops: () => [
      { id: 'premio', r: 'Dar um ingresso a quem trouxer de volta', e: { caixa: -200, vis: 1.08, rep: 2 }, diz: 'Apareceram três faixas. Duas eram de uma farmácia.' },
      { id: 'pintar', r: 'Pintar o nome direto no muro', e: { caixa: -1100, rep: 3 }, diz: 'O pintor errou uma letra e corrigiu com um balão. Ficou melhor.' }] },
  { id: 'vento_altos', quando: c => c.clima === 'vento' && c.p.itens.some(x => ['roda', 'torre', 'barco', 'toboga'].includes(x.t)), peso: 4, t: c => `Os altos estão parados por causa do vento, e a fila deles não vai embora. ${c.mec.n} mostra a birutinha no telhado, deitada.`,
    ops: c => [
      { id: 'explicar', r: `Deixar ${c.mec.n} explicar a birutinha`, e: { ale: 4, rep: 3 }, diz: `Virou aula. Um menino quer ser ${oa(c.mec, 'mecânico', 'mecânica')}. A mãe perguntou se paga bem.` },
      { id: 'vale', r: 'Dar uma segunda volta em outro brinquedo', e: { ale: 6, d: 3 }, diz: 'A fila se dividiu em quatro, cada uma jurando ter escolhido a melhor.' }] },
  { id: 'vento_pipa', quando: c => c.clima === 'vento' && c.zona !== 'seco', peso: 2, t: () => 'O gramado do fundo encheu de pipas. Quem veio com pipa não veio pagar brinquedo.',
    ops: () => [
      { id: 'concurso', r: 'Fazer um concurso com hora marcada', e: { caixa: -700, vis: 1.1, ale: 6 }, diz: 'Ganhou uma senhora de setenta anos, com uma pipa feita de saco de pão.' },
      { id: 'vender', r: 'Vender linha e papel na bilheteria', e: { caixa: 1500, ale: 2 }, diz: 'Acabou o papel de seda. Passaram a usar o mapa do parque.' }] },
  { id: 'areia', quando: c => c.zona === 'seco' && c.clima === 'vento', peso: 4, t: c => `A areia entrou em tudo: na pipoca, no bolso e no eixo dos brinquedos. ${c.mec.n} passa o dedo e balança a cabeça.`,
    ops: () => [
      { id: 'limpar', r: 'Fechar um dia e limpar eixo por eixo', e: { vis: 0.86, d: -8 }, diz: 'Saiu areia para um castelo. As crianças da fila fizeram o castelo.' },
      { id: 'tocar', r: 'Tapar com pano e seguir', e: { d: 8, ale: -2 }, diz: 'Os brinquedos fizeram a temporada mastigando.' }] },
  { id: 'frio_choc', quando: c => c.clima === 'frio', peso: 3, t: () => 'O público veio de luva. Ninguém quer sorvete, e o sorvete já está todo feito.',
    ops: () => [
      { id: 'quente', r: 'Trocar por chocolate quente e castanha', e: { caixa: 1600, ale: 5 }, diz: 'Teve quem comprasse só para segurar o copo.' },
      { id: 'desafio', r: 'Sorvete de graça para quem tirar o casaco', e: { caixa: -300, ale: 6, vis: 1.04 }, diz: 'Venceu um homem de camiseta que ninguém viu tremer. Tremeu no carro.' }] },
  { id: 'frio_graxa', quando: c => c.clima === 'frio' && c.abertos >= 2, peso: 3, t: c => `A graxa endureceu à noite. ${c.mec.n} aquece os eixos com um ferro de passar emprestado de casa.`,
    ops: c => [
      { id: 'manta', r: 'Comprar graxa de inverno e mantas', e: { caixa: -2200, d: -6 }, diz: `Os brinquedos dormem cobertos. ${c.mec.n} deu boa-noite a um deles e negou.` },
      { id: 'tarde', r: 'Só abrir depois das onze, com sol', e: { vis: 0.9, ale: 2 }, diz: 'Quem chegou às nove ganhou um café e a melhor vaga na fila.' }] },
  { id: 'noite_lampada', quando: c => c.clima === 'noite', peso: 2, t: c => `Queimaram as lâmpadas de uma letra. De longe, o parque agora se chama outra coisa. ${c.bil.n} acha que melhorou.`,
    ops: () => [
      { id: 'trocar', r: 'Trocar já, com escada e plateia', e: { caixa: -400, rep: 2 }, diz: 'A letra acendeu e a fila aplaudiu. Foi o número mais curto da noite.' },
      { id: 'deixar', r: 'Deixar assim até o fim', e: { ale: 3, rep: -1 }, diz: 'O nome errado pegou. Já chegou até carta endereçada a ele.' }] },
  { id: 'noite_pedido', quando: c => c.clima === 'noite' && ['roda', 'barco', 'russa', 'carrossel'].some(t => c.tem(t as Tipo71)), peso: 3, t: c => `Um rapaz quer pedir a namorada em casamento em cima do brinquedo: ${c.peca(maior(c)!)}. Pede que tudo pare um minuto.`,
    ops: () => [
      { id: 'parar', r: 'Parar o parque inteiro por um minuto', e: { ale: 8, rep: 4, vis: 0.97 }, diz: 'Ela disse sim. O aplauso cobriu até a música.' },
      { id: 'volta', r: 'Oferecer a volta, sem parar nada', e: { ale: 2, caixa: -20 }, diz: 'Ela disse sim no meio do barulho. Ninguém ouviu, mas dava para ver.' }] },
  { id: 'noite_vizinho', quando: c => c.clima === 'noite' && ['metropole', 'capital', 'metropolitana'].includes(cidade(c).perfil), peso: 3, t: () => 'O prédio da frente tem um bebê que dorme às oito. O avô do bebê atravessou a rua de pijama para avisar.',
    ops: () => [
      { id: 'baixar', r: 'Baixar a música às oito', e: { ale: -2, rep: 4 }, diz: 'Às oito em ponto o parque sussurra. O bebê, agora, acorda com o silêncio.' },
      { id: 'convidar', r: 'Dar entrada livre ao prédio todo', e: { caixa: -800, rep: 3, ale: 1 }, diz: 'O avô veio todas as noites. De pijama.' },
      { id: 'deixar', r: 'Som é som', e: { ale: 3, rep: -6 }, diz: 'A carta do prédio tinha quarenta assinaturas e uma mãozinha carimbada.' }] },
  { id: 'noite_vagalume', quando: c => c.clima === 'noite' && ['pequena', 'polo'].includes(cidade(c).perfil), peso: 3, t: () => 'O terreno do lado encheu de vaga-lumes. Metade do público está na cerca, de costas para os seus brinquedos.',
    ops: () => [
      { id: 'apagar', r: 'Apagar as luzes por dez minutos', e: { ale: 9, rep: 3, vis: 0.96 }, diz: 'Oitocentas pessoas caladas. Você não sabia que cabia tanto silêncio ali.' },
      { id: 'banco', r: 'Pôr bancos virados para a cerca', e: { caixa: -500, ale: 5 }, diz: 'A lanchonete vendeu mais nesse canto do que em qualquer fila.' }] },
  { id: 'cheio_estrada', quando: c => c.clima === 'feriado' && c.ano >= 1955, peso: 3, t: () => 'O estacionamento lotou às dez. Ainda há oitenta carros na estrada.',
    ops: () => [
      { id: 'limitar', r: 'Limitar a entrada', e: { vis: 0.78, ale: 9, rep: 4 }, diz: 'Quem entrou, brincou. Quem ficou de fora ganhou desconto para outra semana.' },
      { id: 'todos', r: 'Deixar entrar todo mundo', e: { vis: 1.14, ale: -8 }, diz: 'Às quatro da tarde não havia lugar nem na sombra da bilheteria.' },
      { id: 'passe', r: 'Vender um passe para furar a fila', e: { caixa: 9000, ale: -8, rep: -3 }, diz: 'Funcionou até a primeira avó da fila comum perguntar quanto custava a educação.' }] },
  { id: 'cheio_trem', quando: c => c.clima === 'feriado' && c.ano < 1955, peso: 4, t: c => `O trem das nove despejou trezentas pessoas de uma vez. ${c.bil.n} tem um rolo de ingressos e duas mãos.`,
    ops: c => [
      { id: 'mesas', r: 'Montar três mesas na calçada', e: { caixa: -600, vis: 1.12 }, diz: `${c.mec.n} vendeu ingresso com a mão suja de graxa. Dá para saber quais foram.` },
      { id: 'senha', r: 'Distribuir senha e banda de música', e: { caixa: -900, ale: 7 }, diz: 'A espera virou baile. Quando chamaram o número 40, o 40 estava dançando.' }] },
  { id: 'cheio_crianca', quando: c => cheio(c), peso: 3, t: c => `Um menino perdeu os pais e não está preocupado. Está na sala de ${c.bil.n}, comendo o segundo pastel e dando opinião sobre a decoração.`,
    ops: c => [
      { id: 'alto', r: c.ano >= 1930 ? 'Chamar os pais no alto-falante' : 'Chamar os pais com o sino', e: { ale: 3, rep: 2 }, diz: 'Vieram três famílias. Uma delas tinha perdido outro menino e nem sabia.' },
      { id: 'passear', r: 'Dar a volta no parque com ele nos ombros', e: { ale: 6, estresse: 2 }, diz: 'Lá de cima ele achou a mãe, o pai e um chapéu que ninguém procurava.' }] },
  { id: 'cheio_cambista', quando: c => c.clima === 'feriado' && c.e.reputacao >= 60, peso: 3, t: () => 'Tem um homem na esquina vendendo os seus ingressos pelo dobro. E ele tem fila.',
    ops: () => [
      { id: 'nome', r: 'Escrever o nome de quem compra no ingresso', e: { rep: 4, vis: 0.96 }, diz: 'O homem passou o dia tentando se parecer com "Dona Lourdes".' },
      { id: 'mais', r: 'Abrir mais uma hora e vender você', e: { caixa: 3500, d: 4, estresse: 3 }, diz: 'Ele ficou com vinte ingressos na mão. Usou um. Gostou.' }] },
  /* ---- os brinquedos */
  { id: 'carrossel_cavalo', quando: c => c.tem('carrossel'), peso: 3, t: () => 'Todas as crianças querem o cavalo branco. Os outros onze giram vazios.',
    ops: () => [
      { id: 'nomes', r: 'Dar nome e história a cada cavalo', e: { ale: 6, caixa: -150 }, diz: 'O marrom, que morde, virou o favorito. Ele não morde.' },
      { id: 'pintar', r: 'Pintar todos de branco', e: { caixa: -1600, ale: 2 }, diz: 'Agora todas querem o que "era branco antes".' },
      { id: 'sorteio', r: 'Sortear no palitinho', e: { ale: -2, rep: 1 }, diz: 'Justiça completa, e doze crianças chorando em ordem.' }] },
  { id: 'carrossel_musica', quando: c => c.tem('carrossel') && c.p.n >= 1, peso: 3, t: c => `A música do carrossel tem quarenta segundos. ${c.bil.n} fez a conta de quantas vezes já ouviu e parou no meio, por saúde.`,
    ops: c => [
      { id: 'nova', r: 'Comprar mais seis músicas', e: { caixa: -1200, ale: 4 }, diz: `${c.bil.n} chorou na terceira. Era de alívio.` },
      { id: 'realejo', r: 'Chamar um tocador de realejo', e: { caixa: -700, ale: 5, rep: 1 }, diz: 'Ele também só sabe uma. Mas erra diferente a cada volta.' }] },
  { id: 'roda_alto', quando: c => c.tem('roda'), peso: 3, t: () => 'Um senhor subiu na roda-gigante e não quer descer. Diz que de lá vê a casa onde nasceu.',
    ops: () => [
      { id: 'mais', r: 'Mais uma volta, por conta da casa', e: { ale: 5, rep: 2 }, diz: 'Foram quatro. Ele desceu, tirou o chapéu para a roda e foi embora a pé.' },
      { id: 'luneta', r: 'Pôr uma luneta na cabine mais alta', e: { caixa: -900, ale: 4, vis: 1.04 }, diz: 'Descobriram três telhados precisando de conserto e um namoro escondido.' }] },
  { id: 'trem_medo', quando: c => c.tem('trem'), peso: 3, t: c => `O fantasma do trem está com soluço. ${c.ani.n} se assusta sozinh${oa(c.ani, 'o', 'a')}, e quem entra sai rindo.`,
    ops: c => [
      { id: 'comico', r: 'Trocar a placa: "O trem do fantasma com soluço"', e: { caixa: -200, ale: 7, vis: 1.05 }, diz: 'A fila dobrou. Uma menina levou um copo d\'água para ele.' },
      { id: 'substituir', r: 'Trocar o fantasma por uma noiva', e: { caixa: -800, ale: 3 }, diz: `${c.mec.n} pôs o vestido porque era o único que servia. Ninguém riu.` }] },
  { id: 'bate_fila', quando: c => c.tem('bate'), peso: 3, t: () => 'Dois senhores de terno estão no bate-bate há uma hora. São os donos de duas lojas que não se falam desde o Natal.',
    ops: () => [
      { id: 'deixar', r: 'Deixar os dois resolverem', e: { ale: 5, caixa: 300 }, diz: 'Saíram amassados e foram tomar um café. Os carrinhos ficaram um pouco pior.' },
      { id: 'torneio', r: 'Anunciar um torneio', e: { vis: 1.09, d: 5, ale: 3 }, diz: 'Perderam os dois para uma professora de piano.' }] },
  { id: 'espelho_noivos', quando: c => c.tem('espelhos'), peso: 2, t: () => 'Uma senhora saiu da casa dos espelhos e pediu para comprar um. O que emagrece.',
    ops: () => [
      { id: 'vender', r: 'Vender e mandar fazer outro', e: { caixa: 700, ale: 1 }, diz: 'O espelho novo saiu errado e deixa todo mundo com cara de peixe. Virou o preferido.' },
      { id: 'convite', r: 'Dar um passe para ela se ver quando quiser', e: { caixa: -60, ale: 3, rep: 1 }, diz: 'Vem toda quinta. Arruma o cabelo e vai embora sem olhar para o resto.' }] },
  { id: 'russa_madeira', quando: c => c.tem('russa'), peso: 3, t: () => 'O carrinho da montanha-russa volta com coisas: dois chapéus, uma dentadura e uma carta de amor sem nome.',
    ops: c => [
      { id: 'mural', r: 'Montar um mural de achados', e: { ale: 6, caixa: -100 }, diz: 'A dentadura foi buscada em silêncio. A carta, por duas pessoas.' },
      { id: 'cesto', r: 'Guardar tudo num cesto antes de subir', e: { ale: 1, rep: 3 }, diz: `${c.bil.n} hoje tem trinta e dois óculos sob responsabilidade.` }] },
  { id: 'russa_ronca', quando: c => c.tem('russa') && c.p.n >= 2, peso: 2, t: () => 'Um clube de fãs chegou com camisa igual e caderneta. Já andaram em quarenta montanhas-russas. Querem dar nota à sua.',
    ops: c => [
      { id: 'primeira', r: 'Oferecer o primeiro carrinho, o dia todo', e: { ale: 2, rep: 5, vis: 0.97 }, diz: '"Curta, honesta, com um bom tranco no fim." Você emoldurou.' },
      { id: 'bastidor', r: `Mostrar a casa de máquinas com ${c.mec.n}`, e: { rep: 4, d: -3 }, diz: 'Acharam um parafuso cansado antes de vocês. Pediram para ficar com ele.' }] },
  { id: 'xicara_tonto', quando: c => c.tem('xicara'), peso: 3, t: () => 'Um avô rodou a xícara mais rápido do que a neta pediu. Agora os dois andam em curva.',
    ops: () => [
      { id: 'banco', r: 'Pôr um banco com a placa "Espere o mundo parar"', e: { caixa: -200, ale: 5 }, diz: 'É o lugar mais fotografado do parque. Todo mundo sai torto.' },
      { id: 'limite', r: 'Travar a velocidade', e: { ale: -2, rep: 3, d: -2 }, diz: 'As mães aprovaram. Os avós pediram a chave.' }] },
  { id: 'troncos_molha', quando: c => c.tem('troncos') && c.clima !== 'frio', peso: 3, t: () => 'Quem desce o rio de troncos sai molhado e senta em todos os bancos do parque. Já não há banco seco.',
    ops: () => [
      { id: 'secador', r: 'Montar uma cabine de vento quente', e: { caixa: -2600, ale: 5 }, diz: 'Cabe uma família. Saem todos com o mesmo penteado.' },
      { id: 'capa', r: 'Vender capa na fila', e: { caixa: 2400, ale: -1 }, diz: 'Descobriram que a capa segura a água do lado de dentro.' }] },
  { id: 'torre_grito', quando: c => c.tem('torre'), peso: 3, t: c => `Do alto da torre de queda, o grito de todo mundo é parecido. ${c.ani.n} começou a dar notas, de zero a dez, com plaquinha.`,
    ops: c => [
      { id: 'oficial', r: 'Tornar oficial, com pódio', e: { caixa: -400, ale: 6, vis: 1.05 }, diz: 'O campeão da semana é um contador. Ninguém no escritório acreditou.' },
      { id: 'parar', r: 'Pedir para parar', e: { ale: -1, rep: 1 }, diz: `${c.ani.n} parou. A fila continuou, sozinha, com os dedos.` }] },
  { id: 'barcas_corda', quando: c => c.tem('barcas') || c.tem('barco'), peso: 2, t: () => 'Dois irmãos querem saber qual dos dois faz o barco ir mais alto. Já estão na sexta tentativa, e a fila também quer saber.',
    ops: () => [
      { id: 'risco', r: 'Fazer uma marca no poste e medir', e: { ale: 6 }, diz: 'Empate. A mãe já sabia.' },
      { id: 'proximo', r: 'Agradecer e chamar o próximo', e: { ale: -1, vis: 1.02 }, diz: 'Continuaram a discussão na fila, para tentar de novo.' }] },
  { id: 'toboga_tapete', quando: c => c.tem('toboga'), peso: 2, t: () => 'Sumiu metade dos tapetes do tobogã. Uma família está fazendo piquenique em cima de quatro.',
    ops: () => [
      { id: 'toalha', r: 'Emprestar toalhas de mesa em troca', e: { caixa: -250, ale: 4 }, diz: 'Xadrez. Ficou tão bonito que outras famílias foram buscar tapete para trocar.' },
      { id: 'comprar', r: 'Comprar mais vinte tapetes', e: { caixa: -700, vis: 1.03 }, diz: 'Agora o piquenique tem sala e quarto.' }] },
  { id: 'gasto_range', quando: c => !!c.gasto, peso: 5, t: c => `${c.mec.n} chamou você num canto e pôs a sua mão na estrutura: ${c.peca(c.gasto!)}. Dá para sentir tremendo.`,
    ops: () => [
      { id: 'devagar', r: 'Rodar mais devagar e com metade dos lugares', e: { vis: 0.92, d: -7 }, diz: 'A fila bufou. O brinquedo, não.' },
      { id: 'noite', r: 'Pagar a noite para reapertar tudo', e: { caixa: -2800, d: -14, estresse: 2 }, diz: 'Às quatro da manhã vocês comeram pão com ovo sentados na plataforma. Parou de tremer.' },
      { id: 'seguir', r: 'Aguenta até o fim da semana', e: { d: 6, estresse: 3 }, diz: 'Aguentou. Você não dormiu para conferir, mas não dormiu.' }] },
  { id: 'fila_longa', quando: c => c.filaMax > 50, peso: 3, t: c => `A fila mais comprida chegou à rua. Um rapaz está nela sem saber para que é. ${c.falta > 0 ? 'E falta gente na equipe.' : ''}`.trim(),
    ops: c => [
      { id: 'numero', r: 'Distribuir número com hora marcada', e: { ale: 8, caixa: -400 }, diz: 'Enquanto esperavam a hora, gastaram na lanchonete. Funcionou por dois motivos.' },
      { id: 'magico', r: `Mandar ${c.ani.n} divertir quem espera`, e: { ale: 5, caixa: -200 }, diz: 'O truque da moeda deu errado e a moeda sumiu mesmo. Foi o que mais agradou.' }] },
  /* ---- a equipe */
  { id: 'eq_mec_filho', quando: c => c.p.n >= 1, peso: 3, t: c => `Vai nascer ${oa(c.mec, 'a criança', 'a primeira sobrinha')} de ${c.mec.n}, talvez hoje. ${oa(c.mec, 'Ele', 'Ela')} insiste que dá para terminar o turno. As mãos dizem que não.`,
    ops: c => [
      { id: 'vai', r: 'Mandar para casa, com o dia pago', e: { caixa: -700, d: 4, rep: 2, feliz: 2 }, diz: `Nasceu às onze da noite. ${c.mec.n} trouxe charuto de chocolate para todo mundo.` },
      { id: 'metade', r: 'Ficar só até revisar os principais', e: { d: -3, estresse: 2 }, diz: 'Chegou a tempo, com graxa na certidão.' }] },
  { id: 'eq_bil_erro', quando: c => c.vis > 700, peso: 3, t: c => `O caixa de ${c.bil.n} fechou com dinheiro a mais. Não é a menos: é a mais. ${oa(c.bil, 'Ele', 'Ela')} está mais nervos${oa(c.bil, 'o', 'a')} do que se faltasse.`,
    ops: () => [
      { id: 'devolver', r: 'Pôr um aviso no portão', e: { rep: 6 }, diz: 'Veio um menino com a mãe. Tinha pago com a nota errada. Lembrava até do número dela.' },
      { id: 'festa', r: 'Virar a caixinha da equipe', e: { ale: 4, rep: 1 }, diz: 'Comeram uma torta com o nome do parque escrito errado.' },
      { id: 'caixa', r: 'Deixar no caixa do parque', e: { caixa: 900 }, diz: 'Era o dinheiro de duas senhoras. Elas não voltaram para reclamar. Nem voltaram.' }] },
  { id: 'eq_falta', quando: c => c.falta >= 2, peso: 5, t: c => `Faltam ${c.falta} pessoas para dar conta. ${c.bil.n} vende ingresso com uma mão e segura a corda da fila com a outra.`,
    ops: () => [
      { id: 'diaria', r: 'Chamar gente por dia', e: { caixa: -3000, ale: 8 }, diz: 'Um dos diaristas era o antigo diretor da escola. Fila nenhuma teve tanta disciplina.' },
      { id: 'voce', r: 'Você mesmo assume um brinquedo', e: { ale: 4, estresse: 5 }, diz: 'Descobriu que apertar o botão verde cansa. Que respeito pelo botão verde.' },
      { id: 'aguentar', r: 'Pedir um esforço a todos', e: { ale: -5, d: 3 }, diz: 'Fizeram. Também fizeram um bolão de quem pedia demissão primeiro.' }] },
  { id: 'eq_aumento', quando: c => c.p.n >= 2 && c.caixa > 150000, peso: 3, t: () => `A equipe mandou um bilhete assinado por todos, em ordem alfabética para ninguém ser o primeiro. Pedem um extra pela temporada boa.`,
    ops: c => [
      { id: 'extra', r: 'Pagar um extra igual para todos', e: { caixa: -c.p.equipe * 500, ale: 6, d: -3 }, diz: 'O parque amanheceu varrido até o lado de fora.' },
      { id: 'folga', r: 'Oferecer dias de folga depois', e: { ale: 2 }, diz: 'Aceitaram, com data. Também em ordem alfabética.' },
      { id: 'nao', r: 'Dizer que o ano ainda não fechou', e: { ale: -6, rep: -2 }, diz: 'O bilhete seguinte não tinha ordem nenhuma.' }] },
  { id: 'eq_ani_circo', quando: c => c.p.n >= 1, peso: 2, t: c => `Um circo passou na cidade e chamou ${c.ani.n} para seguir com eles. ${oa(c.ani, 'Ele', 'Ela')} veio contar com o mascote debaixo do braço.`,
    ops: c => [
      { id: 'fica', r: 'Oferecer um número só seu, com cartaz', e: { caixa: -1800, ale: 6 }, diz: `Ficou. O cartaz tem o nome de ${c.ani.n} maior que o do parque.` },
      { id: 'vai', r: 'Desejar boa estrada e pedir um substituto', e: { ale: -3, feliz: 1 }, diz: 'Mandou um cartão da cidade seguinte, com a tromba do elefante carimbada.' }] },
  { id: 'eq_gerente', quando: c => !!c.ger && c.p.n >= 1, peso: 3, t: c => `${c.ger!.n}, que gerencia o parque, quer trocar todas as placas. As de agora dizem "PROIBIDO" onze vezes.`,
    ops: c => [
      { id: 'gentil', r: 'Aceitar as placas novas', e: { caixa: -900, ale: 4 }, diz: '"A grama está dormindo." Ninguém mais pisou nela.' },
      { id: 'uma', r: 'Trocar só a do portão', e: { caixa: -100, ale: 1 }, diz: `Agora diz "Entre". ${c.ger!.n} achou um começo.` }] },
  { id: 'eq_uniforme', quando: c => c.p.equipe >= 8, peso: 2, t: () => 'Os uniformes novos chegaram todos do mesmo tamanho. Um tamanho que não é de ninguém.',
    ops: c => [
      { id: 'costura', r: 'Chamar uma costureira', e: { caixa: -800, ale: 2 }, diz: 'Ela terminou em dois dias e deixou um bolso secreto em cada um. Só contou para alguns.' },
      { id: 'pintar', r: 'Cada um corta e pinta o seu', e: { ale: 5, rep: -1 }, diz: `O de ${c.ani.n} tem mangas de outra cor e uma capa.` }] },
  /* ---- a cidade e a época */
  { id: 'escola_visita', quando: c => c.clima === 'sol' || c.clima === 'calor', peso: 2, t: c => `${c.ano >= 1935 ? 'Quatro ônibus' : 'Seis carroças'} de escola chegaram sem avisar. Duzentas crianças e seis professoras cansadas.`,
    ops: c => [
      { id: 'meia', r: 'Metade do preço para todos', e: { vis: 1.12, caixa: -1500, rep: 6 }, diz: 'Uma professora sentou no banco da sombra e dormiu onze minutos. Foi o melhor passeio dela.' },
      { id: 'inteira', r: 'Preço cheio', e: { caixa: 2500, rep: -5 }, diz: `Metade ficou na grade, comendo o lanche de casa. ${c.bil.n} vendeu em silêncio.` }] },
  { id: 'radio', quando: c => c.ano >= 1932 && c.ano <= 1965, peso: 4, t: () => 'O rádio da cidade quer transmitir uma tarde do parque. O locutor nunca descreveu um brinquedo e está suando.',
    ops: c => [
      { id: 'andar', r: 'Pôr o locutor para andar em tudo', e: { rep: 7, vis: 1.06, ale: 1 }, diz: 'Transmitiu nove minutos de grito. Foi a maior audiência do ano.' },
      { id: 'historia', r: `Dar o microfone a ${c.mec.n}`, e: { rep: 5 }, diz: 'Explicou o parafuso de aperto duplo por vinte minutos. Ligaram pedindo a segunda parte.' }] },
  { id: 'tv', quando: c => c.ano >= 1962, peso: 3, t: () => 'Uma emissora quer gravar no parque lotado. Pede a manhã inteira do brinquedo mais cheio.',
    ops: () => [
      { id: 'manha', r: 'Emprestar a manhã', e: { ale: -5, rep: 9 }, diz: 'Apareceram quatro segundos do parque. Bastou.' },
      { id: 'cedo', r: 'Só antes de abrir', e: { rep: 4, estresse: 1 }, diz: 'Gravaram às seis, com sono e uma luz linda.' },
      { id: 'nao', r: 'Esta semana não', e: { ale: 2 }, diz: 'Foram gravar no mercado. Uma melancia roubou a cena.' }] },
  { id: 'video', quando: c => c.ano >= 2012, peso: 3, t: () => 'Uma menina filmou o parque com o celular, e o vídeo já passou de um milhão. No fundo, dá para ver você tropeçando num balde.',
    ops: c => [
      { id: 'balde', r: 'Pôr o balde em exposição', e: { caixa: -100, vis: 1.14, ale: 3 }, diz: 'Tem fila para tropeçar. O balde tem um cordão de isolamento.' },
      { id: 'chamar', r: 'Chamar a menina para filmar o resto', e: { caixa: -400, rep: 7 }, diz: `Ela fez de ${c.mec.n} uma celebridade. ${oa(c.mec, 'Ele', 'Ela')} agora penteia o cabelo.` }] },
  { id: 'avaliacao', quando: c => c.ano >= 2010, peso: 2, t: () => 'Uma avaliação na internet deu uma estrela ao parque: "Meu filho não quis ir embora. Horrível."',
    ops: () => [
      { id: 'faixa', r: 'Imprimir numa faixa e pôr no portão', e: { caixa: -300, vis: 1.08, rep: 3 }, diz: 'O autor veio reclamar da faixa. O filho veio junto. Ficaram até fechar.' },
      { id: 'responder', r: 'Responder com um convite', e: { caixa: -80, rep: 4 }, diz: 'Mudou para cinco estrelas e a mesma frase.' }] },
  { id: 'fila_celular', quando: c => c.ano >= 2014 && c.filaMax > 25, peso: 2, t: () => 'Na fila, ninguém olha para os lados: todos no celular. O mascote passou três vezes e foi ignorado três vezes.',
    ops: c => [
      { id: 'caca', r: 'Esconder dez pistas pelo parque', e: { caixa: -300, ale: 6 }, diz: 'A última estava nas costas do mascote. Ninguém nunca olhou tanto para ele.' },
      { id: 'tomada', r: 'Pôr tomadas nos bancos', e: { caixa: -1100, ale: 3 }, diz: `${c.bil.n} descobriu uma família que vem só pela tomada. Compram pipoca.` }] },
  { id: 'fotografo', quando: c => c.ano < 1970, peso: 3, t: c => `Um fotógrafo ${c.pais === 'BR' ? 'lambe-lambe' : c.pais === 'PT' ? 'à la minute' : 'de praça, com câmera de caixote,'} pediu um canto perto da saída. O cavalinho de madeira dele é mais bonito que os seus.`,
    ops: () => [
      { id: 'parte', r: 'Dar o canto por uma parte das fotos', e: { caixa: 1100, ale: 3 }, diz: 'Em todas as casas da cidade há agora uma foto séria tirada no lugar mais alegre dela.' },
      { id: 'equipe', r: 'Trocar o canto por um retrato da equipe', e: { ale: 4, feliz: 2 }, diz: 'Quarenta segundos sem piscar. Só o mascote conseguiu.' }] },
  { id: 'guerra', quando: c => c.ano >= 1940 && c.ano <= 1944 && c.pais === 'GB', peso: 6, t: () => 'De noite, nenhuma luz pode aparecer. De dia, vêm crianças e muitos avós. Quase não há homens na fila.',
    ops: () => [
      { id: 'dia', r: 'Fechar cedo e baixar o ingresso', e: { vis: 1.06, caixa: -1200, rep: 6 }, diz: 'Uma mulher disse que ali foi a primeira vez, em meses, que ouviu alguém gritar de alegria.' },
      { id: 'soldado', r: 'Entrada livre para quem está de licença', e: { caixa: -900, rep: 7 }, diz: 'Um rapaz de farda andou no carrossel, sozinho, três vezes. Ninguém riu.' }] },
  { id: 'crise', quando: c => ['crise', 'desaceleracao'].includes(c.v.economia?.fase ?? ''), peso: 4, t: () => 'O dinheiro anda curto na cidade. As famílias chegam, leem a tabela de preços e dão a volta no quarteirão, conversando baixo.',
    ops: () => [
      { id: 'troca', r: 'Aceitar comida para doação como ingresso', e: { caixa: -2200, vis: 1.15, rep: 8 }, diz: 'Encheram duas salas. Metade voltou para as próprias famílias da fila, sem ninguém comentar.' },
      { id: 'quarta', r: 'Fazer da quarta-feira o dia da metade', e: { vis: 1.1, caixa: -1000, rep: 3 }, diz: 'A quarta virou domingo.' },
      { id: 'manter', r: 'Manter a tabela', e: { rep: -4 }, diz: 'A volta no quarteirão ficou mais comprida.' }] },
  { id: 'rival', quando: c => c.e.concorrente53 !== undefined && c.v.t - c.e.concorrente53 <= 24, peso: 5, t: () => 'A atração nova da cidade pôs um cartaz bem em frente ao seu portão. Com uma seta apontando para o outro lado.',
    ops: () => [
      { id: 'seta', r: 'Pôr outra seta, maior, apontando para cá', e: { caixa: -500, vis: 1.07, ale: 2 }, diz: 'Eles puseram uma terceira. A rua hoje parece um relógio.' },
      { id: 'juntos', r: 'Propor um ingresso para os dois lugares', e: { caixa: 1500, vis: 1.05, rep: 2 }, diz: 'Sentaram para negociar e descobriram que os dois compram pipoca do mesmo homem.' }] },
  { id: 'gemeos', quando: c => c.vis > 500, peso: 2, t: c => `${c.bil.n} jura que o mesmo casal já entrou quatro vezes hoje. São dois casais de gêmeos, e eles estão adorando.`,
    ops: () => [
      { id: 'dia', r: 'Inventar o dia dos gêmeos', e: { vis: 1.09, ale: 3, caixa: -200 }, diz: 'Vieram vinte e três pares e um senhor com um espelho.' },
      { id: 'pagar', r: 'Dar a quarta entrada de brinde', e: { ale: 3 }, diz: 'Discutiram para saber qual deles era a quarta.' }] },
  { id: 'inspetora', quando: c => c.ano >= 1945 && c.p.itens.some(x => x.d >= 60), peso: 4, t: c => `A fiscal chegou sem avisar, comprou ingresso e está ouvindo os brinquedos de olhos fechados. ${c.mec.n} parou de respirar.`,
    ops: c => [
      { id: 'mostrar', r: 'Abrir o caderno de manutenção', e: { rep: 3, caixa: -1500, d: -6 }, diz: 'Ela marcou três coisas para já. Fizeram na hora, com ela segurando a lanterna.' },
      { id: 'cafe', r: `Oferecer um café e deixar ${c.mec.n} correr na frente`, e: { rep: -3, d: -3, estresse: 4 }, diz: 'Ela tomou o café, agradeceu e perguntou por que havia alguém correndo com uma chave inglesa.' }] },
  { id: 'aniversario', quando: c => c.vis > 300, peso: 2, t: () => 'Uma menina quer o aniversário no parque. O convite dela já foi entregue. Diz "todo mundo" e o seu endereço.',
    ops: () => [
      { id: 'pacote', r: 'Montar uma festa e cobrar um pacote', e: { caixa: 2600, ale: 2 }, diz: 'O bolo tinha a forma do parque. Ninguém quis comer o banheiro.' },
      { id: 'canto', r: 'Ceder um canto e cantar parabéns com a fila', e: { ale: 7, rep: 2, caixa: -150 }, diz: 'Trezentas pessoas cantaram para alguém que não conheciam. Ela agradeceu uma por uma.' }] },
  { id: 'idosos', quando: c => c.clima === 'sol' || c.clima === 'frio', peso: 2, t: c => `${c.ano >= 1980 ? 'O grupo da terceira idade' : 'Um grupo de aposentados'} reservou a terça. Pediram os mais altos, sem espera, e café forte.`,
    ops: () => [
      { id: 'tudo', r: 'Abrir tudo, só para eles, por uma hora', e: { caixa: 900, ale: 5, rep: 4 }, diz: 'Uma senhora de oitenta e um pediu para sentar na frente. Pediu de novo.' },
      { id: 'baile', r: 'Montar um baile ao lado do café', e: { caixa: -300, ale: 6, rep: 3 }, diz: 'Dois viúvos dançaram a tarde inteira. Voltaram na outra terça, sem o grupo.' }] },
  { id: 'poeta', quando: c => c.p.n >= 3, peso: 2, t: () => 'Alguém escreve um verso por semana na porta do banheiro. São bons. A faxineira tem pena de apagar.',
    ops: () => [
      { id: 'quadro', r: 'Pendurar um quadro-negro ao lado', e: { caixa: -80, ale: 4, rep: 2 }, diz: 'Encheu no primeiro dia. Tinha verso, conta de vezes e um pedido de desculpas.' },
      { id: 'pintar', r: 'Pintar a porta', e: { caixa: -120, ale: -1 }, diz: 'Na semana seguinte: "Porta nova, a mesma saudade."' }] },
  { id: 'volta_adulto', quando: c => c.p.n >= 8, peso: 4, t: () => 'Uma moça trouxe o filho e mostrou a régua: "Aqui me barraram". Era você na régua, no primeiro ano.',
    ops: () => [
      { id: 'medir', r: 'Medir os dois de novo', e: { ale: 4, feliz: 4 }, diz: 'Ela passou. Ele não, por um dedo. Os dois acharam justíssimo.' },
      { id: 'foto', r: 'Procurar a foto daquele verão', e: { ale: 3, feliz: 3, caixa: -30 }, diz: 'Está ela lá, de braços cruzados, atrás do carrossel. Levou uma cópia.' }] },
  { id: 'gato', quando: c => c.p.n >= 1 && c.p.n <= 12 && c.r.bichos.length === 0, peso: 2, t: c => `Uma gata teve quatro filhotes dentro da casa de máquinas. ${c.mec.n} já deu nome de ferramenta a todos.`,
    ops: c => [
      { id: 'doar', r: 'Fazer uma tarde de adoção no portão', e: { ale: 5, vis: 1.03, rep: 2 }, diz: 'Alicate foi com uma família de cinco. Porca ficou com a bilheteria.' },
      { id: 'ficar', r: 'Deixar morarem ali, com casinha', e: { caixa: -200, ale: 3, d: -2 }, diz: `Não há mais rato na fiação. ${c.mec.n} pôs a gata na folha de pagamento, por brincadeira.` }] },
  { id: 'casamento', quando: c => c.p.n >= 2 && c.e.reputacao >= 55, peso: 3, t: () => 'Um casal que se conheceu na sua fila quer se casar no parque. Só têm uma data, e é no dia mais cheio.',
    ops: () => [
      { id: 'cheio', r: 'Casar no meio de todo mundo', e: { ale: 8, vis: 1.04, rep: 3 }, diz: 'A fila jogou pipoca em vez de arroz. A noiva entrou de mãos dadas com o mascote.' },
      { id: 'cedo', r: 'Às sete da manhã, antes de abrir', e: { caixa: 1900, estresse: 2 }, diz: 'Oitenta convidados com sono e um padre que quis dar uma volta depois.' }] },
  { id: 'moeda_fonte', quando: c => c.p.itens.some(x => x.t === 'praca'), peso: 3, t: () => 'A fonte está cheia de moedas e desejos. Um menino pergunta para onde vão os que já se realizaram.',
    ops: () => [
      { id: 'escola', r: 'Juntar tudo para a biblioteca da escola', e: { rep: 6 }, diz: 'Deu para sete livros. O menino escolheu um sobre fontes.' },
      { id: 'caixa', r: 'Para o conserto da própria fonte', e: { caixa: 350, ale: 1 }, diz: 'Ela agora jorra mais alto. Talvez fosse o desejo de alguém.' }] },
  { id: 'primeira_vez', quando: c => c.p.n === 0 && c.k === 0, peso: 8, t: c => `Dez minutos para abrir. Há gente no portão, ${c.bil.n} conta o troco pela quarta vez e você ainda está com a etiqueta na camisa.`,
    ops: c => [
      { id: 'discurso', r: 'Fazer um discurso no portão', e: { ale: 3, rep: 3, estresse: 3 }, diz: 'Durou onze segundos, porque uma criança gritou "abre!". Foi o melhor pedaço.' },
      { id: 'fila', r: 'Entrar na fila e comprar o primeiro ingresso', e: { ale: 4, feliz: 4 }, diz: `O número 0001 está na sua carteira. ${c.bil.n} cobrou o preço cheio.` },
      { id: 'gratis', r: 'Primeira hora de graça', e: { caixa: -1500, vis: 1.15, rep: 5 }, diz: 'A cidade inteira conheceu o parque em sessenta minutos. Alguns voltaram com dinheiro.' }] }
];

/* ------------------------------------------------------------------ o relato de quem gerenciou o ano */

export const RELATO71: { id: string; quando?: (c: { ano: number; zona: Zona71; res: number; rep: number }) => boolean; t: string }[] = [
  { id: 'chinelo', t: 'Acharam dezenove chinelos. Nenhum par.' },
  { id: 'mascote', t: 'O mascote ganhou uma carta de fã, com desenho.' },
  { id: 'guarda', quando: c => c.zona !== 'seco', t: 'Um guarda-chuva dormiu quatro semanas na bilheteria. O dono veio e pediu outro emprestado.' },
  { id: 'dente', t: 'Uma criança perdeu um dente no meio da volta. Pararam tudo para procurar, e acharam.' },
  { id: 'escolha', t: 'Um casal pediu para ficar até apagar a última luz. Ficou.' },
  { id: 'troco', quando: c => c.res < 0, t: 'Sobrou troco e faltou nota grande.' },
  { id: 'portao', quando: c => c.res > 0, t: 'Na última noite, a fila bateu palmas para o portão fechar.' },
  { id: 'jornal', quando: c => c.rep >= 60, t: 'O jornal da cidade pôs o parque na primeira página, entre o preço do pão e o tempo.' },
  { id: 'carta', quando: c => c.rep < 45, t: 'Chegaram oito reclamações por escrito. Uma delas, em verso.' },
  { id: 'banda', t: 'A banda da escola tocou duas vezes. Na segunda, a mesma música, melhor.' },
  { id: 'radio', quando: c => c.ano >= 1932 && c.ano < 1990, t: 'Alguém pediu no rádio uma música para "a moça da roda". Vieram três moças.' },
  { id: 'celular', quando: c => c.ano >= 2008, t: 'Foram achados onze celulares. Um deles tocou dentro do lago durante dois dias.' },
  { id: 'pipoca', t: 'A pipoqueira quebrou aberta. Cobriu três metros de chão, e ninguém reclamou.' },
  { id: 'avo', t: 'Uma avó veio todas as quintas e só andou no mesmo brinquedo.' }
];
