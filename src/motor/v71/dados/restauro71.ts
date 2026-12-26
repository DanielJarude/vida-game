/**
 * VIDA 71 · o que se conta na restauração: de onde o carro aparece, o que estava escondido nele, o que acontece em casa no
 * meio da obra e o que cada um diz quando ajuda. Tudo lê a vida (`Ctx71`): sem quem ou o que a história pede, ela não sai.
 */
import type { Pessoa, Vida } from '../../tipos';
import type { Caso71, Retrato71 } from '../retrato71';
import { filhos, idadePessoa, irmaos, moraCom, parceiro, pai, mae, parentes, vinculosVivos } from '../../nucleo';
import { flex, rotuloParentesco } from '../../texto';
import { municipio, pertoDaAgua } from '../../dados/lugares';
import { ocupacao } from '../../dados/ocupacoes';
import { anoDe } from '../../tempo';

export type P71 = 'lataria' | 'motor' | 'eletrica' | 'interior';
export interface Ctx71 {
  v: Vida; r: Retrato71; ano: number;
  /** A máquina: "o Fusca", de 1968. */
  nome: string; art: 'o' | 'a'; anoCarro: number; moto: boolean;
  /** Quem a história envolve, e quem vende quando é gente de fora. */
  q?: Pessoa; vend: string; origem: string;
  gasto: number; ajudou: string[];
}
export const quem71 = (v: Vida, p: Pessoa): string => {
  const x = v.vinculos[p.id]?.parentesco;
  if (!x) return p.nome;
  const r = rotuloParentesco(p, x), s = flex(p.genero, 'seu', 'sua', 'sue');
  return x === 'pai' || x === 'mae' ? `${s} ${r}` : `${s} ${r} ${p.nome}`;
};
const el = (p?: Pessoa) => (p ? flex(p.genero, 'ele', 'ela', 'elu') : 'ele');
const del = (p?: Pessoa) => (p ? flex(p.genero, 'dele', 'dela', 'delu') : 'dele');
const Cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nascAno = (p: Pessoa) => anoDe(p.tNasc);
const igual = (c: { art: string }) => (c.art === 'a' ? 'uma igual' : 'um igual');
const pron = (c: { art: string }) => (c.art === 'a' ? 'ela' : 'ele');
const trab = (v: Vida) => v.trabalho.atual ? ocupacao(v.trabalho.atual.ocupacaoId) : undefined;
const textoDoOficio = (p: Pessoa) => `${p.ocupacao ?? ''} ${p.ocupacaoAntes55 ?? ''} ${p.formacao ?? ''} ${p.vida?.trajetoria?.filter(t => t.tipo === 'trabalho').slice(-3).map(t => t.texto).join(' ') ?? ''}`.toLowerCase();
export const OFICIO_DE_MOTOR = /mec[âa]nic|retific|automobil/;

/* ------------------------------------------------------------------ de onde ele aparece */

export type Lugar71 = 'celeiro' | 'garagem' | 'leilao' | 'patio' | 'subsolo' | 'rua' | 'oficina';
export interface Origem71 {
  id: string;
  /** Quem da vida puxa a história. Devolver `null`: a história pede alguém, e não há. */
  quem?: (v: Vida) => Pessoa | null;
  cabe?: (v: Vida, r: Retrato71) => boolean;
  /** Os anos de fabricação que servem à história. */
  anos?: (v: Vida, q?: Pessoa) => [number, number];
  peso: number; onde: Lugar71; titulo: (c: Ctx71) => string; historia: (c: Ctx71) => string;
  /** Quanto pede, sobre o preço de um parado qualquer. */
  preco: number; olhadas: number; barganha: boolean;
  /** Pontos de história no encontro. */
  hist: number;
  /** O que o lugar fez com ele. */
  estado?: Partial<Record<P71, number>>;
  pista?: Partial<Record<P71, string>>;
}
const viveuEm = (p: Pessoa, i0: number, i1: number): [number, number] => [nascAno(p) + i0, Math.min(nascAno(p) + i1, p.vivo || p.tMorte === undefined ? 9999 : anoDe(p.tMorte))];
const proximo = (v: Vida, min = 20) => vinculosVivos(v).filter(x => !x.p.especie && !x.vin.parentesco && !x.vin.romance && !x.vin.ruptura && x.vin.proximidade >= 45 && idadePessoa(v, x.p) >= min && x.p.municipioId === v.moradia.municipioId).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p;
/** Avós e pais, vivos ou não. */
const daFamilia = (v: Vida, t: 'avo' | 'pai' | 'mae') => Object.values(v.vinculos).filter(x => x.parentesco === t).map(x => v.pessoas[x.pessoaId]).filter((p): p is Pessoa => !!p);
const perfil = (v: Vida) => municipio(v.moradia.municipioId).perfil;
const SETOR: Record<string, (c: Ctx71) => string> = {
  educacao: c => `A família de ${c.vend}, que estudou onde você trabalha, está esvaziando a garagem. Lembraram de você porque uma vez, no corredor, a conversa foi sobre carro velho.`,
  saude: c => `${c.vend} passou meses indo ao seu trabalho e melhorou. Voltou para agradecer e contou do que está parado no quintal.`,
  construcao: c => `Na obra onde você trabalha, a garagem vai ser demolida. ${Cap(c.art)} ${c.nome} está lá dentro, e ${c.vend} só quer que saia antes da máquina entrar.`,
  transporte: c => `No fundo da garagem da firma, atrás dos pneus, está o primeiro carro que ela teve. ${c.vend}, do escritório, achou o documento.`,
  juridico: c => `Um inventário que passou pelo seu trabalho terminou, e ninguém dos herdeiros quis ${c.art} ${c.nome}. ${c.vend} vende para não brigar de novo.`,
  comercio: c => `${c.vend} é da sua clientela há anos. Fechou a casa do pai, e no fundo havia uma lona.`,
  industria: c => `No pátio da firma onde você trabalha, ${c.art} ${c.nome} virou depósito de estopa. ${c.vend}, do almoxarifado, assina a saída se alguém levar embora.`,
  tecnologia: c => `${c.vend}, do seu trabalho, comprou ${c.art} ${c.nome} achando que era só instalar as peças. As peças estão nas caixas. Todas.`,
  engenharia: c => `${c.vend} calculou cada etapa da restauração numa planilha. A planilha está pronta. ${c.art.toUpperCase()} ${c.nome}, não.`,
  cuidado: c => `Quem você ajudava a cuidar deixou ${c.art} ${c.nome} na garagem. ${c.vend}, da família, oferece primeiro a você.`,
  agro: c => `Dois sítios depois do seu trabalho, ${c.vend} usa ${c.art} ${c.nome} como poleiro. As galinhas não se opõem à venda.`,
  seguranca: c => `${c.vend}, que já se aposentou do seu trabalho, comprou ${c.art} ${c.nome} para arrumar na aposentadoria. A coluna não deixou.`,
  criativo: c => `${c.art.toUpperCase()} ${c.nome} serviu de cenário num trabalho seu. Acabou o trabalho, e ${c.vend} não tem onde guardar.`
};
/** Onde a gasolina foi racionada na Segunda Guerra (fontes em FONTES-71-posses). */
const RACIONOU = new Set(['BR', 'US', 'GB', 'AU']);

export const ORIGENS71: Origem71[] = [
  { id: 'avo', quem: v => daFamilia(v, 'avo').sort((a, b) => Number(b.vivo) - Number(a.vivo))[0] ?? null, anos: (_v, q) => viveuEm(q!, 20, 60), peso: 5, onde: 'celeiro', preco: 1, olhadas: 3, barganha: true, hist: 84, estado: { interior: -8 },
    titulo: c => `Igual ao de ${quem71(c.v, c.q!)}`,
    historia: c => c.q!.vivo ? `${Cap(quem71(c.v, c.q!))} teve ${igual(c)}. Quando soube que ${c.vend} tem este parado num galpão, pediu para ir junto olhar.` : `${Cap(quem71(c.v, c.q!))} teve ${igual(c)}. Este está com ${c.vend}, e a família só tem uma foto do outro, com metade da placa.` },
  { id: 'pai_oficina', quem: v => [...daFamilia(v, 'pai'), ...daFamilia(v, 'mae')].find(p => p.vivo && OFICIO_DE_MOTOR.test(textoDoOficio(p))) ?? null, peso: 7, onde: 'oficina', preco: 0.6, olhadas: 4, barganha: false, hist: 72, estado: { motor: 12 },
    titulo: c => `Na oficina de ${quem71(c.v, c.q!)}`, historia: c => `O dono deixou para um orçamento e nunca voltou. ${Cap(quem71(c.v, c.q!))} foi empurrando ${c.art} ${c.nome} para o fundo e só pede o que gastou de peça.`, pista: { motor: 'Já esteve aberto uma vez. As peças estão numa caixa, com etiqueta.' } },
  { id: 'primeiro_do_pai', quem: v => daFamilia(v, 'pai')[0] ?? daFamilia(v, 'mae')[0] ?? null, anos: (_v, q) => viveuEm(q!, 17, 30), peso: 4, onde: 'garagem', preco: 1.05, olhadas: 3, barganha: true, hist: 80,
    titulo: c => `O primeiro de ${quem71(c.v, c.q!)}`, historia: c => c.q!.vivo ? `Antes de você nascer, ${quem71(c.v, c.q!)} teve ${igual(c)}, da mesma cor. ${c.vend} tem este debaixo de uma lona.` : `Era d${c.art === 'a' ? 'uma' : 'um'} assim que ${quem71(c.v, c.q!)} falava quando a conversa era a juventude. ${c.vend} tem este debaixo de uma lona.` },
  { id: 'mesma_idade', cabe: (_v, r) => r.idade >= 25, anos: v => [anoDe(v.eu.tNasc), anoDe(v.eu.tNasc)], peso: 4, onde: 'patio', preco: 0.95, olhadas: 3, barganha: true, hist: 62,
    titulo: () => 'Do ano em que você nasceu', historia: c => `Saiu da fábrica no ano em que você nasceu. ${c.vend} diz que ${pron(c)} está mais ${c.art === 'a' ? 'gasta' : 'gasto'} que você, e só um pouco.` },
  { id: 'amigo', quem: v => proximo(v, 25) ?? null, anos: (_v, q) => [nascAno(q!) - 15, nascAno(q!) + 12], peso: 5, onde: 'garagem', preco: 0.7, olhadas: 4, barganha: false, hist: 76,
    titulo: c => `Na garagem da família de ${c.q!.nome}`, historia: c => `${c.q!.nome} passou a infância no banco de trás. A casa vai ser vendida, e ${el(c.q)} prefere que ${c.art} ${c.nome} fique com alguém que atenda o telefone.` },
  { id: 'sogros', quem: v => { const p = parceiro(v)?.p; return p && !p.especie ? p : null; }, anos: (_v, q) => [nascAno(q!) - 12, nascAno(q!) + 14], peso: 5, onde: 'garagem', preco: 0.65, olhadas: 3, barganha: false, hist: 78,
    titulo: c => `Na casa onde ${c.q!.nome} cresceu`, historia: c => `É ${c.art} ${c.nome} da família de ${c.q!.nome}. Ninguém dá partida desde uma viagem que acabou no acostamento, e cada um conta de um jeito de quem foi a culpa.` },
  { id: 'terra_natal', cabe: v => v.eu.municipioNatal !== v.moradia.municipioId && municipio(v.eu.municipioNatal).pais === municipio(v.moradia.municipioId).pais, anos: v => [1900, anoDe(v.eu.tNasc) + 12], peso: 4, onde: 'rua', preco: 0.85, olhadas: 2, barganha: true, hist: 82, estado: { lataria: -10 },
    titulo: c => `Na sua rua, em ${municipio(c.v.eu.municipioNatal).nome}`, historia: c => `Quando você era criança, ${c.art} ${c.nome} de ${c.vend} já estava parad${c.art} naquela calçada. Continua lá. Crescia uma planta pela janela, e agora é uma árvore.` },
  { id: 'trabalho', cabe: v => { const o = trab(v); return !!o && !!SETOR[o.setor]; }, peso: 4, onde: 'patio', preco: 0.8, olhadas: 3, barganha: true, hist: 66, titulo: () => 'Pelo seu trabalho', historia: c => SETOR[trab(c.v)!.setor](c) },
  { id: 'maresia', cabe: v => pertoDaAgua(v.moradia.municipioId), peso: 2, onde: 'garagem', preco: 0.75, olhadas: 3, barganha: true, hist: 64, estado: { lataria: -18, interior: 14 },
    titulo: () => 'De frente para a água', historia: c => `${c.vend} guardou ${c.art} ${c.nome} por anos numa garagem virada para o vento. Por dentro parece que foi ontem. Por fora, dá para enxergar o que há por dentro.`, pista: { lataria: 'A ferrugem veio de baixo para cima. O ímã gruda em metade.' } },
  { id: 'galpao', cabe: v => ['pequena', 'polo'].includes(perfil(v)), peso: 2, onde: 'celeiro', preco: 0.8, olhadas: 3, barganha: true, hist: 66, estado: { interior: -14, lataria: 6 },
    titulo: c => `No galpão de ${c.vend}`, historia: c => `Fica na saída de ${municipio(c.v.moradia.municipioId).nome}, entre sacos de ração. ${c.vend} precisa do espaço antes da colheita e não faz questão de lembrar por que parou de usar.`, pista: { interior: 'Uma galinha saiu. Depois outra. Há ovos.' } },
  { id: 'subsolo', cabe: v => ['metropole', 'capital', 'metropolitana'].includes(perfil(v)), anos: () => [1935, 9999], peso: 2, onde: 'subsolo', preco: 0.85, olhadas: 2, barganha: true, hist: 56, estado: { lataria: 12, motor: -6 },
    titulo: () => 'Numa vaga de subsolo', historia: c => `Está há tanto tempo na mesma vaga que o prédio pintou o chão em volta. ${c.vend}, do condomínio, quer a vaga de volta até o fim do mês.`, pista: { eletrica: 'Alguém levou a bateria e deixou um bilhete pedindo desculpa.' } },
  { id: 'leilao', cabe: v => perfil(v) !== 'pequena', peso: 2, onde: 'leilao', preco: 1.15, olhadas: 1, barganha: false, hist: 44, estado: { lataria: -22, motor: 14, interior: 12 },
    titulo: () => 'Num leilão', historia: c => `Pintura brilhando e lance baixo. ${c.vend}, que bate o martelo, só deixa olhar uma coisa, e com pressa.`, pista: { lataria: 'O ímã não gruda na porta. É massa, três dedos de massa.', interior: 'O tapete é novo. O assoalho debaixo dele, nem tanto.' } },
  { id: 'casamento_dos_pais', quem: v => { const p = pai(v), m = mae(v); return p && m && p.parceiroId === m.id ? m : null; }, anos: v => { const n = Math.min(v.eu.tNasc, ...irmaos(v).map(i => i.tNasc)); return [anoDe(n) - 9, anoDe(n) - 1]; }, peso: 5, onde: 'garagem', preco: 1, olhadas: 3, barganha: true, hist: 88,
    titulo: () => 'O da foto dos seus pais', historia: c => `Na estante dos seus pais há uma foto dos dois, novinhos, encostados n${c.art === 'a' ? 'uma' : 'um'} ${c.nome}. ${c.vend} tem ${igual(c)} e nunca viu a foto. Seus pais ainda não sabem de nada.` },
  { id: 'filho_achou', quem: v => filhos(v).find(p => { const i = idadePessoa(v, p); return p.vivo && i >= 11 && i <= 17 && moraCom(v).includes(p); }) ?? null, peso: 6, onde: 'rua', preco: 0.9, olhadas: 3, barganha: true, hist: 60,
    titulo: c => `Quem achou foi ${c.q!.nome}`, historia: c => `${c.q!.nome} passa por ${pron(c)} todo dia na volta da escola. Já perguntou o preço a ${c.vend}, já fez uma lista de peças e só falta você.` },
  { id: 'saudade', quem: v => Object.values(v.vinculos).filter(x => x.romance?.estagio === 'casamento').map(x => v.pessoas[x.pessoaId]).find(p => p && !p.vivo && p.tMorte !== undefined && v.t - p.tMorte > 12) ?? null, anos: (v, q) => [nascAno(q!) - 10, anoDe(v.t) - 25], peso: 6, onde: 'rua', preco: 0.9, olhadas: 3, barganha: true, hist: 86,
    titulo: c => `O que ${c.q!.nome} apontava na rua`, historia: c => `${c.q!.nome} mostrava cada ${c.nome} que passava, e você fingia que via pela primeira vez. ${c.vend} está vendendo um. Você viu o anúncio e ficou com o papel na mão.` },
  { id: 'irmao', quem: v => irmaos(v).find(p => p.vivo && idadePessoa(v, p) >= 25) ?? null, anos: (_v, q) => [nascAno(q!) - 12, nascAno(q!) + 18], peso: 4, onde: 'patio', preco: 0.85, olhadas: 3, barganha: true, hist: 74,
    titulo: c => `Igual ao que ${c.q!.nome} bateu`, historia: c => `Aos 18, ${quem71(c.v, c.q!)} encostou ${igual(c)} num poste, bem devagar, na frente da rua inteira. Diz até hoje que foi o freio. Este, de ${c.vend}, ainda tem os quatro para-lamas.` },
  { id: 'juventude', cabe: (_v, r) => r.idade >= 48, anos: v => [anoDe(v.eu.tNasc) + 14, anoDe(v.eu.tNasc) + 24], peso: 5, onde: 'garagem', preco: 1.05, olhadas: 3, barganha: true, hist: 70,
    titulo: () => 'O que você queria aos vinte', historia: c => `Você teve o pôster, a miniatura e a conta de quantos salários faltavam. ${c.vend} tem o de verdade, parado, e pede menos do que o pôster prometia.` },
  { id: 'racionamento', cabe: (_v, r) => RACIONOU.has(r.pais) && r.ano >= 1946 && r.ano <= 1975, anos: () => [1900, 1941], peso: 5, onde: 'celeiro', preco: 0.7, olhadas: 3, barganha: true, hist: 80, estado: { lataria: 8, motor: 8 },
    titulo: () => 'Parado desde a guerra', historia: c => `Quando a gasolina foi racionada, a família de ${c.vend} encostou ${c.art} ${c.nome} "por uns meses". A guerra acabou. Os meses, não.`, pista: { motor: 'Óleo grosso como mel, mas ninguém mexeu. Talvez seja sorte.' } },
  { id: 'herdeiro_da_oficina', cabe: v => v.trabalho.atual?.ocupacaoId === 'mecanico', peso: 6, onde: 'oficina', preco: 0.55, olhadas: 4, barganha: false, hist: 60, estado: { motor: 10 },
    titulo: () => 'Na oficina onde você trabalha', historia: c => `Ocupa um elevador há anos. ${c.vend}, que manda na oficina, desconta do seu salário o que for justo, contanto que o elevador fique livre.` },
  { id: 'neto', quem: v => parentes(v, 'neto').find(p => p.vivo && idadePessoa(v, p) >= 6 && idadePessoa(v, p) <= 15) ?? null, cabe: (_v, r) => r.idade >= 55, peso: 5, onde: 'patio', preco: 0.9, olhadas: 3, barganha: true, hist: 72,
    titulo: c => `${c.q!.nome} quer saber como era`, historia: c => `${c.q!.nome} perguntou se é verdade que ${c.moto ? 'moto pegava no pé' : 'carro tinha uma alavanca para o ar'}. Você podia explicar. Ou podia mostrar: ${c.vend} tem ${c.art === 'a' ? 'uma parada' : 'um parado'}.` }
];

/* ------------------------------------------------------------------ o que estava escondido */

export interface OpAchado71 { id: string; r: string; ef: string; diz: string; hist: number; laco?: number; feliz?: number; dinheiro?: number }
export interface Escondido71 extends Caso71<Ctx71> { t: (c: Ctx71) => string; ops: (c: Ctx71) => OpAchado71[] }
const daGente = (c: Ctx71) => !!c.q && ['avo', 'primeiro_do_pai', 'casamento_dos_pais', 'sogros', 'saudade', 'irmao', 'amigo'].includes(c.origem);
const guardar = (diz: string, hist = 10): OpAchado71 => ({ id: 'guardar', r: 'Guardar para voltar com a máquina', ef: 'Conta pontos de história no encontro', diz, hist });
const devolver = (c: Ctx71, diz: string): OpAchado71 => ({ id: 'devolver', r: `Devolver a ${c.vend}`, ef: 'O certo. Perde um pedaço da história; o ânimo sobe 3', diz, hist: -4, feliz: 3 });
const mostrar = (c: Ctx71, diz: string, laco = 6): OpAchado71[] => (c.q?.vivo ? [{ id: 'mostrar', r: `Levar para ${quem71(c.v, c.q)}`, ef: `O laço com ${c.q.nome} melhora; a peça fica com ${el(c.q)}`, diz, hist: 4, laco }] : []);
export const ESCONDIDOS71: Escondido71[] = [
  { id: 'buque', quando: c => ['terra_natal', 'galpao', 'racionamento', 'maresia', 'trabalho'].includes(c.origem) && !c.moto, t: c => `Debaixo do banco, um buquê seco amarrado com fita e a foto de um casal na frente d${c.art} ${c.nome}.`, ops: c => [devolver(c, `${c.vend} ficou um tempo sem falar. A foto foi para a sala da mãe.`), guardar('O buquê e a foto voltam para o porta-luvas quando a obra acabar.')] },
  { id: 'caderneta', quando: c => ['mesma_idade', 'juventude', 'maresia', 'subsolo', 'pai_oficina', 'trabalho'].includes(c.origem), t: c => `Num saco plástico, uma caderneta: cada litro de gasolina desde ${c.anoCarro}, na mesma letra.`, ops: c => [devolver(c, `${c.vend} leu a primeira página em voz alta e guardou a caderneta no bolso.`), guardar('Você anotou o litro de hoje na linha seguinte.')] },
  { id: 'feira', quando: c => ['leilao', 'galpao', 'herdeiro_da_oficina', 'neto'].includes(c.origem), t: () => 'Preso atrás do banco, um chapéu esmagado e uma lista de compras: "sal, querosene, bala para as crianças".', ops: c => [{ id: 'devolver', r: 'Procurar a família do chapéu', ef: 'Dá trabalho. O ânimo sobe 4; perde um pedaço da história', diz: 'A família mandou de volta uma carta e um saco de balas.', hist: -4, feliz: 4 }, guardar('O chapéu desamassou no vapor da chaleira e voltou para o lugar dele.'), ...(c.r.mora.some(m => m.crianca && !m.bebe) ? [{ id: 'brincar', r: `Deixar o chapéu com ${c.r.mora.find(m => m.crianca && !m.bebe)!.p.nome}`, ef: 'O ânimo sobe 5', diz: 'O chapéu virou de pirata, de detetive e, por uma tarde, de nave.', hist: 0, feliz: 5 }] : [])] },
  { id: 'chaveiro', quando: c => daGente(c) && c.q!.vivo, t: c => `Entre as molas do assento apareceu um chaveiro com as iniciais de ${c.q!.nome}. Não deve ser ${del(c.q)}. Mas são as iniciais.`, ops: c => [...mostrar(c, `${c.q!.nome} disse que não era. Pôs no bolso assim mesmo.`), guardar('A chave nova foi para o chaveiro velho.', 8)] },
  { id: 'multa', quando: c => c.anoCarro >= 1930 && !c.moto, t: c => `No forro da porta, uma multa por buzinar na frente de uma maternidade. É de ${c.anoCarro + 3}.`, ops: c => [devolver(c, `${c.vend} fez as contas nos dedos e descobriu quem tinha nascido naquele dia.`), guardar('Você emoldurou a multa em miniatura, no painel. Todo mundo pergunta.', 12)] },
  { id: 'moeda', quando: c => c.ano - c.anoCarro >= 30, t: () => 'Um saquinho de pano com moedas que já não compram nada. Quem guardou contou certo: vinte, e um botão.', ops: c => [{ id: 'vender', r: 'Vender a quem coleciona', ef: 'Entra um dinheiro pequeno', diz: 'O colecionador quis as moedas e devolveu o botão.', hist: -2, dinheiro: 350 }, guardar('As vinte moedas e o botão ficam no cinzeiro, que nunca mais vai ver cinza.', 7), ...(c.r.mora.some(m => m.idade >= 5 && m.idade < 13) ? [{ id: 'crianca', r: `Dar a ${c.r.mora.find(m => m.idade >= 5 && m.idade < 13)!.p.nome}`, ef: 'O ânimo sobe 4', diz: 'As moedas viraram tesouro e foram enterradas no vaso da sala.', hist: 0, feliz: 4 }] : [])] },
  { id: 'ingresso', quando: c => c.anoCarro >= 1925 && c.anoCarro <= 1990 && !c.moto, t: c => `Dois canhotos de cinema presos no quebra-sol, de ${c.anoCarro + 2}. Mesma sessão, última fila.`, ops: c => [devolver(c, `${c.vend} olhou os canhotos e disse que nunca viu aquele filme. Depois riu: viu, sim, só não prestou atenção.`), guardar('Os canhotos voltaram para o quebra-sol, um ao lado do outro.'), ...(parceiro(c.v) ? [{ id: 'par', r: `Convidar ${parceiro(c.v)!.p.nome} para a última fila`, ef: 'O laço melhora; o ânimo sobe 3', diz: 'O filme era ruim. A fila era ótima.', hist: 2, laco: 5, feliz: 3 }] : [])] },
  { id: 'carta', quando: c => c.origem === 'saudade', t: c => `Não havia nada escondido. Você procurou mesmo assim, em todos os cantos, como ${c.q!.nome} procuraria.`, ops: c => [{ id: 'foto', r: `Pôr uma foto de ${c.q!.nome} no porta-luvas`, ef: 'Conta pontos de história; o ânimo sobe 5', diz: 'Coube certinho, como se o lugar fosse para isso.', hist: 10, feliz: 5 }, { id: 'nada', r: 'Fechar e seguir', ef: 'Nada muda', diz: 'Você ficou um tempo com a mão no painel. Depois pegou a chave de fenda.', hist: 0 }] },
  { id: 'ninho', quando: c => ['terra_natal', 'galpao', 'avo', 'filho_achou'].includes(c.origem), t: () => 'Dentro do farol esquerdo mora uma família de passarinhos. Três bocas abertas.', ops: c => [{ id: 'esperar', r: 'Esperar os três voarem', ef: '1 mês a mais. O ânimo sobe 5', diz: 'No dia em que o último voou, você ficou com pena e com pressa.', hist: 6, feliz: 5 }, { id: 'mudar', r: 'Levar o ninho para uma árvore', ef: 'Nada para. Metade da casa reprova', diz: 'A mãe achou o ninho em dez minutos. Reclamou por dois dias.', hist: 0, feliz: c.r.so ? 0 : -1 }] },
  { id: 'ferramenta', quando: c => c.moto || c.origem === 'herdeiro_da_oficina', t: () => 'Enrolada num pano, a chave de boca original, com o número da peça gravado.', ops: c => [{ id: 'usar', r: 'Usar na obra', ef: 'Sua mão melhora um pouco', diz: 'A chave encaixa em tudo. As suas, nem tanto.', hist: 4 }, guardar('Os jurados adoram ferramenta de fábrica.', 12), ...(c.origem === 'pai_oficina' && c.q?.vivo ? mostrar(c, `${c.q.nome} pesou a chave na mão e disse o ano sem olhar.`) : [])] },
  { id: 'desenho', quando: c => daGente(c) && c.origem !== 'irmao' && !c.moto, t: () => 'Debaixo do tapete, um desenho de criança: o carro, quatro bonecos e um sol com óculos.', ops: c => [...mostrar(c, `${c.q!.nome} reconheceu os bonecos um por um. Faltava só o cachorro.`), guardar('O desenho fica debaixo do tapete novo. Quem levantar, acha.', 9)] },
  { id: 'recibo', quando: c => ['leilao', 'subsolo', 'mesma_idade', 'juventude', 'irmao'].includes(c.origem), t: c => `Dobrado oito vezes dentro da caixa de fusíveis, o recibo de compra de ${c.anoCarro}, com o nome do primeiro dono.`, ops: () => [{ id: 'procurar', r: 'Procurar o primeiro dono', ef: 'Conta pontos de história; o ânimo sobe 2', diz: 'Quem atendeu foi a neta. Contou de onde vem o amassado do teto: um colchão e uma mudança.', hist: 12, feliz: 2 }, guardar('O recibo foi para uma pasta com plástico.', 7)] },
  { id: 'fita', quando: c => c.anoCarro >= 1970 && !c.moto, t: () => 'Uma fita presa no toca-fitas desde o último passeio. Ninguém sabe o que tem nela.', ops: c => [guardar('Ela só toca quando a máquina estiver pronta. Combinado é combinado.', 9), { id: 'ouvir', r: 'Consertar o som e ouvir hoje', ef: 'O ânimo sobe 4', diz: 'Uma voz cantando junto com o rádio, muito mal e muito feliz.', hist: 4, feliz: 4 }, devolver(c, `${c.vend} ouviu até o fim, no carro parado, com a porta aberta.`)] }
];

/* ------------------------------------------------------------------ no meio da obra */

export interface OpMeio71 { id: string; r: string; meses?: number; custo?: number; laco?: number; feliz?: number; estresse?: number; /** Muda o acabamento da lataria. */ capricho?: number; hist?: number; /** Mão de obra: a próxima parte fica melhor. */ mao?: number; extra?: string; diz: string; quando?: boolean }
export interface Meio71 extends Caso71<Ctx71> { quem?: (c: Ctx71) => Pessoa | undefined; titulo: string; t: (c: Ctx71, p: Pessoa) => string; ops: (c: Ctx71, p: Pessoa) => OpMeio71[]; /** O que acontece se ninguém responder. */ passou: string }
const crianca = (c: Ctx71, a: number, b: number) => c.r.mora.find(m => m.idade >= a && m.idade <= b && !!c.v.vinculos[m.p.id]?.parentesco)?.p;
const parDeCasa = (c: Ctx71) => { const p = parceiro(c.v)?.p; return p && c.r.mora.some(m => m.p.id === p.id) ? p : undefined; };
const so71: Pessoa = { nome: '' } as Pessoa;
export const MEIOS71: Meio71[] = [
  { id: 'sabados', titulo: 'Em casa, notaram', quem: c => parDeCasa(c), peso: 3, t: (_c, p) => `“Faz seis sábados que eu almoço ${flex(p.genero, 'sozinho', 'sozinha')}”, disse ${p.nome}. Sem raiva, o que é pior.`, passou: 'Os sábados continuaram iguais, e o almoço esfriou.',
    ops: (c, p) => [{ id: 'viagem', r: 'Parar um mês e viajar a dois', meses: 1, custo: 2500, laco: 8, feliz: 3, diz: 'Ninguém falou de carburador. Você quase.' }, { id: 'junto', r: `Chamar ${p.nome} para lixar junto`, laco: 6, capricho: -4, hist: 4, diz: `${p.nome} lixou reto, falou pouco e escolheu a música. A lateral ficou com uma onda que só vocês veem.`, quando: idadePessoa(c.v, p) < 75 }, { id: 'promessa', r: 'Prometer que está acabando', laco: -4, diz: `${p.nome} disse “tá bom” daquele jeito que não está.` }] },
  { id: 'mao_na_tinta', titulo: 'Uma visita na oficina', quem: c => crianca(c, 3, 9), peso: 3, t: (c, p) => `${p.nome}, ${idadePessoa(c.v, p)} anos, quer ajudar. Já está com o pincel.`, passou: 'O pincel secou, e a vontade também.',
    ops: (_c, p) => [{ id: 'carimbo', r: 'Deixar carimbar a mão no fundo cinza', laco: 7, hist: 5, feliz: 3, diz: `A tinta vai cobrir. ${p.nome} e você vão saber onde está.` }, { id: 'caixa', r: 'Montar uma oficina de papelão ao lado', meses: 1, laco: 9, diz: `A oficina de ${p.nome} entregou dois carros antes da sua.` }, { id: 'depois', r: 'Dizer que é perigoso', laco: -3, diz: `É verdade. ${p.nome} ficou olhando da porta.` }] },
  { id: 'soneca', titulo: 'Barulho na hora errada', quem: c => c.r.mora.find(m => m.bebe)?.p, peso: 4, t: (_c, p) => `A lixadeira acordou ${p.nome} três vezes hoje. Na quarta, quem chorou foi quem estava segurando.`, passou: 'O bebê aprendeu a dormir com barulho. Você não aprendeu a trabalhar com culpa.',
    ops: (c, p) => [{ id: 'mao', r: 'Lixar só à mão', meses: 1, capricho: 4, diz: 'Demora o triplo e fica melhor. A casa inteira dorme.' }, { id: 'passeio', r: `Trabalhar só quando ${p.nome} sai para passear`, meses: 1, laco: 3, diz: 'Quarenta minutos por dia. Você descobriu quanto cabe em quarenta minutos.' }, { id: 'galpao', r: 'Alugar um canto fora de casa', custo: 1800, feliz: 1, diz: `Silêncio em casa. ${parDeCasa(c) ? `${parDeCasa(c)!.nome} agradeceu com um beijo e uma lista de fraldas.` : 'Você volta para casa de hora em hora, por garantia.'}` }] },
  { id: 'vaga', titulo: 'O síndico desceu', quando: c => !c.r.casa && c.r.posse !== 'republica', peso: 3, t: c => `Há uma mancha de óleo na garagem do prédio e um bilhete no para-brisa. O regulamento não prevê ${c.moto ? 'moto' : 'carro'} sem ${c.moto ? 'tanque' : 'porta'}.`, passou: 'O bilhete virou carta, e a carta virou multa pequena, já paga.',
    ops: c => [{ id: 'galpao', r: 'Alugar um boxe perto', custo: 2200, diz: 'O boxe tem luz, tomada e um vizinho que restaura rádios.' }, { id: 'limpar', r: 'Limpar tudo e trabalhar só de dia', meses: 1, estresse: 2, diz: 'O chão ficou mais limpo do que antes. O síndico tirou foto, para mostrar aos outros.' }, { id: 'volta', r: 'Convidar o prédio para ver', hist: 4, feliz: 3, diz: `Desceram onze pessoas. Quatro tiveram ${igual(c)}, e uma sabe estofar.`, mao: 1 }] },
  { id: 'inquilino', titulo: 'O aluguel e a garagem', quando: c => c.r.posse === 'aluguel' && c.r.casa, peso: 3, t: () => 'O dono da casa passou para ver o telhado e viu a garagem. Quer saber se isso é um negócio.', passou: 'O dono da casa não tocou mais no assunto. Você também não.',
    ops: c => [{ id: 'mostrar', r: 'Mostrar tudo e contar a história', hist: 3, feliz: 2, diz: `Ele ficou duas horas. Tinha o manual d${c.art === 'a' ? 'uma dessas' : 'um desses'} em casa e trouxe no dia seguinte.` }, { id: 'piso', r: 'Pôr um piso de borracha por conta própria', custo: 900, estresse: -2, diz: 'O chão alugado vai voltar melhor do que veio.' }] },
  { id: 'cochilo', titulo: 'O banco já tem dono', quem: c => c.r.bichos[0], quando: c => !c.moto, peso: 3, t: (_c, p) => `${p.nome} descobriu o banco de trás. Dorme ali todo dia e olha feio para quem chega com ferramenta.`, passou: 'Vocês dividiram o banco. Você ficou com a beirada.',
    ops: (_c, p) => [{ id: 'capa', r: `Costurar uma capa só para ${p.nome}`, custo: 200, laco: 5, diz: 'A capa é horrível. O dono dela aprovou.' }, { id: 'cama', r: 'Levar o banco velho para dentro de casa', laco: 6, estresse: 1, diz: `Agora a sala tem um banco de carro, e ${p.nome} tem um trono.` }, { id: 'fechar', r: 'Trabalhar de porta fechada', laco: -2, diz: 'Do outro lado, um suspiro a cada dez minutos.' }] },
  { id: 'remedio', titulo: 'As duas da tarde', quem: c => c.r.mora.find(m => (m.idoso || m.fragil) && !!c.v.vinculos[m.p.id]?.parentesco)?.p, peso: 4, t: (_c, p) => `Você perdeu a hora do remédio de ${p.nome} por causa de um parafuso. Não aconteceu nada. Poderia.`, passou: 'Você pôs um alarme. Depois pôs outro.',
    ops: (c, p) => [{ id: 'cadeira', r: `Pôr uma cadeira para ${p.nome} na oficina`, laco: 8, hist: 3, diz: `${p.nome} dá palpite, toma o remédio na hora e chama a chave inglesa pelo nome errado.` }, { id: 'cuidador', r: 'Pagar alguém para as tardes', custo: 2400, estresse: -3, diz: `${p.nome} gostou da companhia. Joga cartas e ganha.` }, { id: 'pausa', r: 'Trabalhar só depois do jantar', meses: 1, laco: 3, diz: `A luz é ruim, a obra anda devagar e ${c.r.so ? 'a casa' : 'todo mundo'} dorme em paz.` }] },
  { id: 'sozinho', titulo: 'Sábado à noite', quando: c => c.r.so, quem: () => so71, peso: 2, t: () => 'Você falou o dia inteiro com uma caixa de câmbio. Às dez, percebeu que era a única voz do dia.', passou: 'O rádio ficou ligado o resto do mês.',
    ops: c => { const a = proximo(c.v, 16); return [...(a ? [{ id: 'chamar', r: `Chamar ${a.nome} para segurar a lanterna`, laco: 6, feliz: 3, diz: `${a.nome} ilumina tudo, menos o parafuso. Foi a melhor noite do mês.` }] : []), { id: 'curso', r: 'Entrar numa turma de sábado de gente que restaura', custo: 700, mao: 1, feliz: 2, diz: 'Oito pessoas, oito opiniões sobre verniz. Você já foi chamado a dar a sua.' }, { id: 'nada', r: 'Pôr música e continuar', feliz: 1, diz: 'A caixa de câmbio não reclamou do repertório.' }]; } },
  { id: 'plantao', titulo: 'O trabalho ligou', quando: c => c.v.trabalho.atual?.carga === 'integral', peso: 2, t: c => `Pediram dois meses de hora extra em ${c.v.trabalho.atual!.empregador}, bem quando a obra pegou ritmo.`, passou: 'Você disse que ia ver. Eles viram por você: foi outra pessoa.',
    ops: () => [{ id: 'aceitar', r: 'Aceitar e parar a obra', meses: 2, custo: -3200, estresse: 4, diz: 'O dinheiro entrou, a poeira também.' }, { id: 'noite', r: 'Aceitar e trabalhar de madrugada nos dois', custo: -3200, estresse: 10, capricho: -5, diz: 'Você lixou uma porta de olhos fechados. Literalmente.' }, { id: 'recusar', r: 'Dizer que não dá', feliz: 2, diz: 'Chamaram outra pessoa. O sábado continuou seu.' }] },
  { id: 'caro_demais', titulo: 'As contas na mesa', quando: c => c.gasto > c.r.dinheiro * 0.8 && c.r.dinheiro < 60000, peso: 4, t: () => 'Você somou os recibos numa folha e parou antes do fim. A folha continua.', passou: 'Os recibos foram para uma gaveta. A gaveta não fecha direito.',
    ops: c => [{ id: 'trocar', r: 'Vender as peças que sobraram', custo: -1400, hist: -2, diz: 'Um rapaz levou tudo numa mochila e pagou em notas pequenas.' }, { id: 'pausa', r: 'Passar um mês sem comprar nada', meses: 1, estresse: -3, diz: 'Você poliu o que já tinha. Descobriu que era bastante.' }, ...(parDeCasa(c) ? [{ id: 'contar', r: `Mostrar a folha a ${parDeCasa(c)!.nome}`, laco: 4, estresse: -4, diz: `${parDeCasa(c)!.nome} leu até o fim, inclusive o verso. “Podia ser um barco”, disse.` }] : [])] },
  { id: 'proposta', titulo: 'Alguém quer do jeito que está', quando: c => c.gasto > 0 && !['saudade', 'casamento_dos_pais'].includes(c.origem), peso: 1, t: c => `Um homem parou na calçada e ofereceu pelas portas d${c.art} ${c.nome} mais do que elas valem. Só pelas portas.`.replace('pelas portas', c.moto ? 'pelo tanque' : 'pelas portas').replace('Só pelas portas', c.moto ? 'Só pelo tanque' : 'Só pelas portas').replace('elas valem', c.moto ? 'ele vale' : 'elas valem'), passou: 'Ele não voltou. Você ficou olhando a peça com outros olhos.',
    ops: c => [{ id: 'vender', r: `Vender e arranjar ${c.moto ? 'outro' : 'outras'} depois`, meses: 1, custo: -2600, capricho: -3, hist: -4, diz: c.moto ? 'O tanque novo é parecido. Parecido.' : 'As portas novas são quase da mesma cor. Quase.' }, { id: 'nao', r: 'Dizer que não está à venda', feliz: 3, diz: 'Foi a primeira vez que você disse a frase. Soou bem.' }] },
  { id: 'adolescente', titulo: 'Uma ideia de quinze anos', quem: c => crianca(c, 12, 17), peso: 3, t: (c, p) => `${p.nome} fez um desenho d${c.art} ${c.nome} com roda grande e uma faixa que brilha no escuro. Está falando sério.`, passou: 'O desenho ficou na parede da oficina, sem resposta.',
    ops: (_c, p) => [{ id: 'faixa', r: 'Aceitar uma faixa, só por dentro da tampa', laco: 8, hist: 2, diz: `Quem abre a tampa vê a faixa e a assinatura de ${p.nome}.` }, { id: 'ensinar', r: 'Dar a primeira tarefa de verdade', meses: 1, laco: 9, mao: 1, diz: `${p.nome} errou duas vezes, xingou uma e acertou. Na terceira, corrigiu você.` }, { id: 'nao', r: 'Explicar o que é originalidade', laco: -4, diz: `A explicação durou quarenta minutos. ${p.nome} aguentou doze.` }] },
  { id: 'chuva', titulo: 'Goteira', quando: c => c.r.casa && c.r.posse !== 'republica', peso: 1, t: c => `A chuva achou um caminho no telhado da garagem e pinga exatamente em cima d${c.art} ${c.nome}.`, passou: 'Você deixou um balde. O balde entendeu a missão.',
    ops: c => [{ id: 'telhado', r: c.r.posse === 'aluguel' ? 'Pedir ao dono da casa que conserte' : 'Consertar o telhado', ...(c.r.posse === 'aluguel' ? { meses: 1 } : { custo: 1600 }), diz: c.r.posse === 'aluguel' ? 'Ele veio na quarta semana, com um cunhado e uma lona.' : 'O telhado ficou melhor que o da casa.' }, { id: 'lona', r: 'Cobrir com uma lona e rezar', capricho: -4, diz: 'A lona segurou quase tudo. O quase ficou marcado no capô.' }] },
  { id: 'gravidez', titulo: 'Um lugar a mais', quando: c => c.v.processos.some(p => p.tipo === 'gestacao' && p.descoberta) || c.r.mora.some(m => !!m.p.gestacao), peso: 5, t: c => `Vai chegar um bebê, e o quarto está cheio de peça d${c.art} ${c.nome}. O berço está na caixa, encostado num para-choque.`.replace('num para-choque', c.moto ? 'num guidão' : 'num para-choque'), passou: 'As peças foram saindo do quarto aos poucos. O berço entrou de uma vez.',
    ops: () => [{ id: 'quarto', r: 'Parar um mês e montar o quarto', meses: 1, feliz: 5, estresse: -3, diz: 'Sobraram quatro parafusos do berço. Você já sabe que sempre sobram.' }, { id: 'deposito', r: 'Alugar um depósito para as peças', custo: 1500, diz: 'O quarto ficou vazio, claro e com cheiro de graxa só até quinta.' }] },
  { id: 'saude_sua', titulo: 'O corpo reclamou', quando: c => c.r.fragil || c.r.idade >= 62, peso: 3, t: () => 'Você agachou para apertar um parafuso e ficou lá, pensando em como levantar.', passou: 'Você comprou um banquinho. Devia ter comprado antes.',
    ops: c => { const j = c.r.mora.find(m => m.idade >= 14 && m.idade < 60)?.p; return [{ id: 'bancada', r: 'Mandar fazer uma bancada alta', custo: 1200, estresse: -2, mao: 1, diz: 'O trabalho veio até você, pela primeira vez.' }, { id: 'devagar', r: 'Fazer metade por dia', meses: 1, feliz: 2, diz: 'Metade por dia dá um inteiro a cada dois. Você fez a conta e gostou.' }, ...(j ? [{ id: 'jovem', r: `Ditar, enquanto ${j.nome} aperta`, laco: 7, diz: `${j.nome} aprendeu três nomes de chave e um palavrão antigo.` }] : [])]; } },
  { id: 'republica', titulo: 'A cozinha da república', quando: c => c.r.posse === 'republica', peso: 5, t: () => 'O carburador está de molho na panela do arroz. Hoje era dia de arroz.', passou: 'Comeram macarrão. Guardaram rancor até terça.',
    ops: () => [{ id: 'jantar', r: 'Pagar o jantar de todo mundo', custo: 250, feliz: 2, diz: 'Pizza para seis. Dois se ofereceram para ajudar no sábado.', mao: 1 }, { id: 'panela', r: 'Comprar outra panela e etiquetar esta', custo: 90, diz: 'Na etiqueta: “NÃO É ARROZ”. Alguém pôs embaixo: “era”.' }] },
  { id: 'pai_dos_outros', titulo: 'Uma mão que treme', quem: c => (c.q?.vivo && ['avo', 'primeiro_do_pai', 'pai_oficina'].includes(c.origem) && idadePessoa(c.v, c.q) >= 65 ? c.q : undefined), peso: 5, t: (c, p) => `${Cap(quem71(c.v, p))} veio ver a obra e quis apertar um parafuso. A mão tremeu, e ${el(p)} riu antes de você.`, passou: 'O parafuso ficou para outro dia, e o dia não veio.',
    ops: (_c, p) => [{ id: 'junto', r: 'Pôr a sua mão por cima e apertar junto', laco: 10, hist: 5, feliz: 4, diz: `Ficou apertado demais. Ninguém vai afrouxar.` }, { id: 'contar', r: `Pedir que ${el(p)} conte como era`, laco: 7, hist: 8, diz: 'A história teve três começos e um cachorro que ninguém conhecia.' }] },
  { id: 'filho_longe', titulo: 'Uma ligação de longe', quem: c => filhos(c.v).find(p => p.vivo && idadePessoa(c.v, p) >= 18 && p.municipioId !== c.v.moradia.municipioId), quando: c => c.ano >= 1950, peso: 2, t: (c, p) => `${p.nome} ligou para saber da obra. Perguntou da cor, do motor e, no fim, se você está comendo direito.`.replace('da obra', c.moto ? 'da moto' : 'do carro'), passou: 'A ligação ficou para retornar.',
    ops: (_c, p) => [{ id: 'esperar', r: `Guardar a última parte para quando ${p.nome} vier`, meses: 1, laco: 9, diz: `${p.nome} veio num fim de semana. A última parte levou o dobro do tempo, de propósito.` }, { id: 'fotos', r: 'Mandar notícias toda semana', laco: 5, diz: 'Você descreve as peças. Do outro lado, alguém aprende os nomes.' }] },
  { id: 'vizinha_ferramenta', titulo: 'Emprestada', quando: c => ['pequena', 'polo'].includes(perfil(c.v)), peso: 1, t: c => `Em ${municipio(c.v.moradia.municipioId).nome} só há um torno, e quem tem pediu uma troca: o torno por três sábados de ajuda no telhado.`, passou: 'O torno continuou onde estava, e as peças também.',
    ops: c => [{ id: 'telhado', r: 'Trocar os três sábados', meses: 1, mao: 1, diz: 'Você aprendeu torno e telhado. Um dos dois vai fazer falta um dia.', quando: c.r.idade < 68 && !c.r.fragil }, { id: 'pagar', r: 'Pagar o serviço', custo: 1100, diz: 'Ficou pronto na mesma tarde, com um bolo de brinde.' }] },
  { id: 'inverno', titulo: 'Frio de rachar', quando: c => ['CA', 'RU', 'SE', 'NO', 'FI', 'DK', 'PL', 'DE', 'AT', 'CH', 'UA'].includes(c.r.pais), peso: 2, t: () => 'A tinta não seca, a chave gruda na mão e o café congela no parapeito.', passou: 'A primavera resolveu, como resolve quase tudo.',
    ops: c => [{ id: 'aquecer', r: 'Comprar um aquecedor', custo: 900, diz: `A garagem virou o lugar mais quente da casa.${c.r.bichos[0] ? ` ${c.r.bichos[0].nome} descobriu primeiro.` : ''}` }, { id: 'esperar', r: 'Esperar o degelo', meses: 1, estresse: -2, diz: 'Você passou o mês lendo o manual. Tem piada no manual.' }] }
];

/* ------------------------------------------------------------------ quem ajuda, e o que diz */

export type Papel71 = 'mecanico' | 'costura' | 'eletricista' | 'chapa' | 'pais' | 'avo' | 'par' | 'crianca' | 'jovem' | 'irmao' | 'amigo' | 'so' | 'oficina';
/** O que a pessoa sabe: de zero a vinte em cada parte, e uma palavra para dizer por quê. */
export function sabe71(p: Pessoa): { papel?: Papel71; parte: Record<P71, number>; porque?: string } {
  const t = textoDoOficio(p), z = { lataria: 0, motor: 0, eletrica: 0, interior: 0 };
  if (OFICIO_DE_MOTOR.test(t)) return { papel: 'mecanico', parte: { ...z, motor: 20, eletrica: 12, lataria: 10 }, porque: 'entende de motor' };
  if (/costur|alfaiat|tapece|estofad|sapateir/.test(t)) return { papel: 'costura', parte: { ...z, interior: 20 }, porque: 'costura como ninguém' };
  if (/eletric|eletr[ôo]nic/.test(t)) return { papel: 'eletricista', parte: { ...z, eletrica: 20 }, porque: 'lê fio como quem lê jornal' };
  if (/funil|sold|serralh|metal[úu]rg|pintor|pintora/.test(t)) return { papel: 'chapa', parte: { ...z, lataria: 20 }, porque: 'tem mão para chapa e tinta' };
  if (/marcen|carpint/.test(t)) return { parte: { ...z, interior: 12, lataria: 6 }, porque: 'mede duas vezes' };
  if (/engenh|t[ée]cnic/.test(t)) return { parte: { ...z, eletrica: 8, motor: 8 }, porque: 'lê o manual inteiro' };
  if (/motorista|caminhon|tax/.test(t)) return { parte: { ...z, motor: 8 }, porque: 'reconhece defeito pelo som' };
  return { parte: z };
}
type Falas = Partial<Record<P71, (n: string, c: Ctx71) => string>>;
export const FALAS71: Record<Papel71, Falas[]> = {
  mecanico: [
    { lataria: n => `${n} ensinou a bater a chapa ouvindo o som. A vizinhança também ouviu.`, motor: n => `Você montou o motor na bancada. ${n} só pôs a mão uma vez, para tirar a sua do lugar errado.`, eletrica: n => `${n} apertou um parafuso e o resto acendeu. Disse que foi sorte. Não foi.`, interior: n => `${n} montou o banco em dez minutos e passou uma hora procurando a chave.` },
    { lataria: n => `${n} passou o dedo na emenda e mandou fazer de novo. Na terceira vez não disse nada, e isso era um elogio.`, motor: n => `${n} fecha os olhos para ouvir motor. Você começou a fechar também.`, eletrica: n => `${n} desenhou o circuito num guardanapo. O guardanapo foi plastificado.` }],
  costura: [{ interior: n => `${n} descosturou o banco velho para copiar o molde. O novo ficou melhor que o molde.`, lataria: n => `${n} não sabe de lata, mas sabe de linha reta. A sua agora também é.`, eletrica: n => `${n} amarrou o chicote com ponto de sapateiro. Não solta nunca mais.`, motor: n => `${n} fez uma capa sob medida para o motor. Ninguém pediu. Ficou linda.` }],
  eletricista: [{ eletrica: n => `${n} refez tudo com fio da cor certa. Tudo acendeu, inclusive uma luz que ninguém sabia que existia.`, motor: n => `${n} acertou a faísca e disse que o resto era encanamento.`, interior: n => `${n} pôs uma luzinha debaixo do painel. Só acende para quem sabe.`, lataria: n => `${n} aterrou a carroceria e, por via das dúvidas, você.` }],
  chapa: [{ lataria: n => `${n} fez a curva do para-lama com um saco de areia e paciência. A ferrugem perdeu.`, motor: n => `${n} soldou o suporte e assinou por dentro.`, eletrica: n => `${n} segurou os fios com a ponta dos dedos, como quem segura uma cobra.`, interior: n => `${n} endireitou o trilho do banco na pancada. Uma só.` }],
  pais: [
    { lataria: n => `${n} lixou o para-lama inteiro contando do primeiro emprego. A história mudou duas vezes.`, motor: n => `${n} e você passaram um domingo sem falar quase nada, passando a chave de mão em mão. Foi um dos bons.`, eletrica: n => `${n} segurou a lanterna. Apontou para tudo, menos para o fio.`, interior: n => `${n} sentou no banco pronto e ficou. Você levou o café até lá.` },
    { lataria: n => `${n} achou um amassado e perguntou quem foi. Você tinha oito anos de novo.`, motor: n => `${n} chamou uma peça pelo nome errado a tarde toda. Agora você também chama.`, eletrica: n => `${n} levou um choquinho e culpou você, por hábito.`, interior: n => `${n} trouxe de casa a almofada que faltava. Era a do sofá.` }],
  avo: [{ interior: n => `${n} escolheu o tecido passando a mão, de olhos fechados. Era aquele mesmo.`, eletrica: n => `${n} separou os fios por cor, numa caixa de biscoito, sem pressa nenhuma.`, motor: n => `${n} ficou na cadeira, dizendo quando estava bom. Acertou todas.`, lataria: n => `${n} lembrou da cor exata antes de você achar a plaqueta.` }],
  par: [
    { lataria: n => `${n} lixou com raiva nos primeiros dez minutos. Depois pegou gosto.`, motor: n => `${n} leu o manual em voz alta, com sotaque de rádio antigo. O motor obedeceu.`, eletrica: n => `Na primeira tentativa, o pisca ligou a buzina. ${n} riu tanto que precisou sentar.`, interior: n => `${n} e você testaram o banco de trás. Por muito tempo. Está aprovado.` },
    { lataria: n => `${n} desenhou um coração na massa antes de lixar. Está lá embaixo.`, motor: n => `${n} descobriu a peça que faltava dentro do próprio bolso.`, interior: n => `${n} costurou metade e você a outra. Dá para ver a fronteira.` }],
  crianca: [{ eletrica: n => `${n} testou a buzina. Está ótima. Está ótima. Está ótima.`, interior: n => `${n} coube debaixo do painel, onde nenhum adulto cabe, e virou peça fundamental.`, lataria: n => `${n} lavou as peças numa bacia e lavou também o chão, a parede e o cachorro do vizinho.`, motor: n => `${n} contou os parafusos. Faltava um. Estava no bolso de quem contou.` }],
  jovem: [
    { lataria: (n, c) => `${n} ${c.ano >= 1982 ? 'pôs o fone' : 'assobiou a mesma música'}, lixou quatro horas e só parou porque acabou a lateral.`, motor: n => `${n} achou no manual o que você jurava saber de cor.`, eletrica: (n, c) => `${n} fez o teste com ${c.ano >= 2008 ? 'o celular' : 'a lanterna'} na boca, iluminando. Tudo acendeu, inclusive a sua preocupação.`, interior: n => `${n} instalou o banco ao contrário. Por um minuto, foi o futuro.` },
    { lataria: (n, c) => `${n} perguntou por que não comprar ${c.art === 'a' ? 'uma nova' : 'um novo'}. No fim da tarde já não perguntava.`, motor: n => `${n} sujou a roupa nova e disse que era de propósito.` }],
  irmao: [{ lataria: n => `${n} e você brigaram pela lixadeira, como brigavam pelo lado da janela.`, motor: n => `${n} apostou que não pegava antes de março. Você anotou a aposta na parede.`, eletrica: n => `${n} ligou o farol na sua cara e correu. Vocês têm idade para isso, aparentemente.`, interior: n => `${n} testou o banco pulando. Vocês descobriram que faltava um parafuso.` }],
  amigo: [
    { lataria: n => `${n} trouxe cerveja e um primo. O primo trabalhou.`, motor: n => `${n} segurou o motor por um segundo e contou por um mês.`, eletrica: n => `${n} garantiu que o vermelho ia no vermelho. Era o azul.`, interior: n => `${n} dormiu no banco para testar. Oito horas. Passou no teste.` },
    { lataria: n => `${n} levou a poeira para casa no cabelo e voltou no sábado seguinte.`, motor: n => `${n} fez a pergunta boba que resolveu tudo.` }],
  so: [
    { lataria: () => 'A chapa ficou lisa de tanto você passar a mão. Suas digitais não.', motor: () => 'Você montou, desmontou e montou. Na terceira, sobraram zero parafusos.', eletrica: () => 'Quarenta e dois fios. Você sabe o nome de cada um.', interior: () => 'Você costurou o banco da frente três vezes. A terceira ficou reta.' },
    { lataria: () => 'Uma semana só na curva do para-lama. Ninguém vai notar, e esse é o objetivo.', motor: () => 'Você conversou com a peça. No fim, ela cedeu.', eletrica: () => 'Às duas da manhã, uma luz acendeu no painel. Você aplaudiu.', interior: () => 'O carpete entrou na quinta tentativa, com um palavrão em cada canto.' },
    { lataria: () => 'Você descobriu, sob a tinta, a cor de outra tinta, e sob ela o metal, que é cinza e bonito.', motor: () => 'Você limpou cada peça com escova de dentes. Depois comprou outra escova de dentes.' }],
  oficina: [
    { lataria: () => 'A funilaria devolveu tudo liso, com uma nota fiscal comprida.', motor: () => 'A retífica entregou o motor numa caixa, brilhando. Parecia joia.', eletrica: () => 'O serviço ficou pronto em quatro dias, com um desenho de cada fio.', interior: () => 'A tapeçaria acertou até o cheiro.' },
    { lataria: () => 'Voltou da funilaria embrulhado em papel, como pão.', motor: () => 'O motor voltou com uma garantia e um cartão de visita.', eletrica: () => 'Voltou funcionando e com uma lista do que estava errado. Duas páginas.', interior: () => 'O estofado voltou tão bom que você tirou o sapato para sentar.' }]
};
export const PECAS71: Record<P71, [string, string][]> = {
  lataria: [['A chapa certa veio de um ferro-velho a dois dias daqui.', 'A soleira nova foi cortada de uma chapa de geladeira. Ninguém precisa saber.'], ['O para-lama de época chegou com a tinta de outro dono.', 'Um para-lama de outro modelo, cortado e soldado. De longe, é irmão.']],
  motor: [['O jogo de pistões estava lacrado desde a fábrica. Deu pena abrir.', 'O carburador veio de um utilitário. São primos.'], ['Quem tinha a peça só vendeu depois de ver uma foto da obra.', 'A bomba é de outra marca. O encaixe é na conversa.']],
  eletrica: [['Achou-se o chicote original numa caixa sem etiqueta. Cheirava a sótão.', 'Chicote universal. Universal quer dizer que sobram onze fios.'], ['As lentes de vidro vieram embrulhadas em jornal velho. Você leu o jornal.', 'Faróis de outro modelo. Iluminam até demais.']],
  interior: [['O tecido saiu de linha há décadas. Uma tecelagem ainda tinha quatro metros.', 'Bancos de um carro mais novo, encurtados. São até mais macios.'], ['O volante de época tem uma rachadura fina, bem onde fica o polegar.', 'Vinil de sofá. Ninguém nunca derramou nada que ele não aguentasse.']]
};
