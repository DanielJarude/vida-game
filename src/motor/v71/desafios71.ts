/**
 * VIDA 71 · AS CONVERSAS DAS VIDAS DESAFIO. Cada uma das oito vidas tem as suas, e nenhuma serve em outra: o aluguel do
 * galpão, o quarto da cunhada, a proposta pelo terreno do parque. Aparecem no Hoje, uma por vez; o botão diz o que muda, e
 * o que muda é o estado de verdade (a conta, o laço, o carro da obra, a fama da cozinha). O que é da frente se joga na frente.
 */
import type { Pessoa, Vida } from '../tipos';
import { DESAFIOS70, type DesafioId70 } from '../dados/desafios70';
import { escrever, filhos, idade, idadePessoa, lembrarCom, mae, pai } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { clamp, rngDe } from '../rng';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { registrarViagem } from '../sistemas/passaporte';
import { precoDeImovel } from '../sistemas/mercado';
import { modeloMoradia } from '../dados/bens';
import { dizer70, gastar70, humor70, laco70, podePagar70, preco70, type Efeito70 } from '../v70/efeitos70';
import { chefDe71, equipe71 } from './chef71';
import { abertas71, renda71, rendendo71 } from './inventor71';
import { CORES71, obra71 } from './restauro71';
import { u71 } from '../sistemas/parqueConta71';
import { PASSOS74 } from '../v74/desafios74';
import { FALA71, falaInglesDeLa71, PAIS_DE_LA71, reviuALa71 } from './desafiosLer71';

export type Estado71d = NonNullable<Vida['desafio70']>;
type Estado = Estado71d;
export type OpDesafio71 = { o: 'desafio71'; acao: 'responder'; passo: string; op: string } | { o: 'desafio71'; acao: 'largar' };
export interface Op71d { id: string; r: string; /** O que se sabe antes de escolher. */ ef: string; e?: Efeito70; a?: string; nao?: string; faz?: () => void; t: string }
export interface Passo71d { id: string; /** Pode voltar em outro ano. */ volta?: true; quando: (v: Vida, e: Estado) => boolean; t: (v: Vida, e: Estado) => string; ops: (v: Vida, e: Estado) => Op71d[] }

const passou = (v: Vida, e: Estado) => Math.floor((v.t - e.desde) / 12);
const nome = (v: Vida, id?: string) => (id ? v.pessoas[id]?.nome : undefined) ?? 'alguém';
const soma = (e: Estado, n: number) => { e.tom = clamp((e.tom ?? 0) + n); };
const lembrar = (v: Vida, id: string | undefined, x: string) => { if (id && v.vinculos[id]) lembrarCom(v, id, x, 'apoio', 2); };
/** O que se repete de um ano para o outro muda de texto: a primeira frase na primeira vez, a segunda na segunda. */
const naVez = (e: Estado, id: string, l: string[]): string => l[Object.keys(e.passos ?? {}).filter(k => k.startsWith(`${id}:`)).length % l.length];
const deu = (e: Estado, id: string, op?: string) => (op ? e.passos?.[id]?.op === op : !!e.passos?.[id]);

/* ------------------------------------------------------------------ quem é quem em cada vida */
const madrasta = (v: Vida) => { const q = pai(v)?.parceiroId; return q && v.pessoas[q]?.vivo ? v.pessoas[q] : undefined; };
const deLa = (v: Vida): (Pessoa | undefined)[] => (v.intercambio71?.feitos?.[0]?.gente ?? []).map(id => (v.pessoas[id]?.vivo ? v.pessoas[id] : undefined));
/** Os dois que estavam no ginásio, do mais velho ao mais novo. */
export const doisDoAbrigo71 = (v: Vida, e: Estado): Pessoa[] => filhos(v).filter(p => p.vivo && p.tNasc < e.desde).sort((a, b) => a.tNasc - b.tNasc).slice(0, 2);
const longe = (v: Vida, e: Estado) => doisDoAbrigo71(v, e).filter(p => !v.vinculos[p.id].convivio.includes('casa'));
const parque = (v: Vida, e: Estado) => v.financas.empresas?.find(x => x.id === e.alvo);

function irParaLa(v: Vida, oque: string): void {
  const f = v.intercambio71!.feitos[0];
  registrarViagem(v, { destino: 'Belfast, Reino Unido', paises: [PAIS_DE_LA71], via: 'experiencia', dias: 12 });
  for (const id of f.gente.slice(0, 3)) { laco70(v, id, 14); lembrar(v, id, oque); }
}
/** A casa erguida no morro: um imóvel seu de verdade, simples e com o acabamento por fazer. */
export function mudarParaAObra71(v: Vida, e: Estado): void {
  const id = `i${v.seq++}`, m = modeloMoradia('casa_simples'), mun = v.moradia.municipioId, valor = Math.round(precoDeImovel(v, m, mun) * 0.6 / 1000) * 1000;
  v.financas.bens.push({ id, tipo: 'imovel', modeloId: 'casa_simples', nome: 'casa simples', valor, precoPago: valor, tCompra: v.t, municipioId: mun, estado: 58, bairro: 'no alto do morro', dono: 'eu', historia: [{ t: v.t, texto: 'Levantada em mutirão, no terreno que a prefeitura deu.' }] });
  v.moradia = { tipo: 'propria', municipioId: mun, imovelId: id, modeloId: 'casa_simples', aluguel: 0, padrao: m.padrao, tInicio: v.t, bairro: 'no alto do morro', aceitaPet: true };
  e.obra = undefined;
  escrever(v, { texto: 'Mudou para a casa que levantou em mutirão, no alto do morro. A parede da cozinha saiu torta e ninguém desfez.', relevancia: 'marco', tema: 'casa', tom: 'bom', pessoas: doisDoAbrigo71(v, e).map(p => p.id) });
}

/* ------------------------------------------------------------------ as conversas */

const PASSOS: Partial<Record<DesafioId70, Passo71d[]>> = {
  enderecos: [
    { id: 'aniversario', quando: v => idade(v) === 15 && !!v.educacao.basica, t: () => 'Seu aniversário: dois bolos, duas casas, a mesma hora.', ops: (v, e) => [
      { id: 'juntar', r: 'Juntar os dois numa pizzaria', ef: 'Pode aproximar muito os dois', e: { custo: 120, estresse: 9 }, faz: () => soma(e, 24), t: 'Sentaram em pontas opostas. No parabéns, cantaram no mesmo tom.' },
      { id: 'dois', r: 'Um bolo no sábado, outro no domingo', ef: 'Aproxima um pouco, sem briga', e: { estresse: 2, feliz: 2 }, faz: () => soma(e, 12), t: 'Dois parabéns, dois pedidos. Você fez o mesmo pedido nos dois.' },
      { id: 'turma', r: 'Passar o dia com a turma', ef: 'Você descansa deles, e eles ficam como estão', e: { estresse: -8, feliz: 5 }, faz: () => soma(e, 2), t: `${pai(v)?.nome ?? 'Seu pai'} e ${mae(v)?.nome ?? 'sua mãe'} se ligaram para saber onde você estava. Já é alguma coisa.` }] },
    { id: 'nota', quando: v => idade(v) === 16 && !!v.educacao.basica && !v.intercambio71?.atual, t: () => 'Nota baixa em matemática. A escola chamou os dois na mesma tarde.', ops: (v, e) => [
      { id: 'sala', r: 'Entrar na sala junto com eles', ef: 'Aproxima muito; a tarde vai ser horrível', e: { estresse: 9 }, faz: () => soma(e, 22), t: 'Discutiram até a professora pedir silêncio. Saíram rindo dela.' },
      { id: 'grupo', r: 'Criar um grupo só dos três', ef: 'Aproxima um pouco', e: { estresse: 3 }, faz: () => soma(e, 13), t: `O nome do grupo é "Equações". ${mae(v)?.nome ?? 'Sua mãe'} manda bom dia todo dia.` },
      { id: 'um', r: 'Contar só para um', ef: 'Você se poupa; o outro vai descobrir', e: { estresse: -5 }, faz: () => { soma(e, -6); laco70(v, pai(v)?.id, -4); }, t: `${pai(v)?.nome ?? 'Seu pai'} soube pelo boletim, na gaveta, em agosto.` }] },
    { id: 'leticia', quando: v => idade(v) >= 17 && !!v.educacao.basica && !v.intercambio71?.atual && !!pai(v)?.vivo && !!mae(v)?.vivo, t: v => `${pai(v)!.nome} vai morar com a ${madrasta(v)?.nome ?? 'Letícia'}. Sua mãe ainda não sabe.`, ops: (v, e) => {
      const n = madrasta(v)?.nome ?? 'Letícia';
      return [
        { id: 'contar', r: 'Contar você, com calma, e ficar para o jantar', ef: 'Aproxima; pesa em você', e: { estresse: 9, a: 6 }, a: mae(v)!.id, faz: () => soma(e, 23), t: `Ela lavou a louça inteira em silêncio. Depois perguntou se a ${n} era legal.` },
        { id: 'pedir', r: 'Pedir que ele mesmo conte', ef: 'Aproxima; não é tarefa sua', e: { estresse: 2 }, faz: () => soma(e, 17), t: 'Ele foi até o portão. Ficaram vinte minutos. Você viu da janela.' },
        { id: 'fingir', r: 'Fingir que não sabe de nada', ef: 'Você se poupa; alguém vai contar errado', e: { estresse: -6 }, faz: () => soma(e, -5), t: 'Durou onze dias.' }];
    } }
  ],
  junho: [
    { id: 'carta', quando: (v, e) => !!v.intercambio71?.feitos?.length && !v.intercambio71.atual && passou(v, e) <= 3 && !reviuALa71(v) && !!deLa(v)[2], t: v => `${nome(v, deLa(v)[2]!.id)} mandou uma foto do violão: a corda continua desafinada. Embaixo, uma pergunta: "quando?"`, ops: (v) => [
      { id: 'cofre', r: 'Abrir um pote só para a passagem', ef: 'Sai um pouco agora; quando for a hora, a viagem sai bem mais barata', e: { custo: 900, a: 6 }, a: deLa(v)[2]!.id, t: 'O pote é de repolho em conserva, lavado três vezes. O cheiro ficou, e é bom.' },
      { id: 'escrever', r: 'Escrever todo mês, em inglês', ef: 'A língua não enferruja', e: { a: 10 }, a: deLa(v)[2]!.id, faz: () => aprender(v, 8), t: 'Escreveu mesmo. Até março. Depois ela passou a escrever pelas duas casas.' },
      { id: 'piada', r: 'Responder com uma piada', ef: 'Ninguém promete nada', e: { feliz: 3, a: -2 }, a: deLa(v)[2]!.id, t: 'Ela riu, por escrito. A pergunta continuou lá.' }] },
    { id: 'aula', volta: true, quando: v => !!v.intercambio71?.feitos?.length && !v.intercambio71.atual && !falaInglesDeLa71(v) && idade(v) < 25, t: (v, e) => naVez(e, 'aula', [v.intercambio71!.feitos[0].L >= 55 ? 'Você entende tudo, e na hora de responder a frase vem com três palavras faltando.' : 'No mercado, alguém pediu ajuda em inglês. Você apontou para o repolho com muita segurança.', 'Um turista perguntou o caminho da praia. Você mandou o homem para a rodoviária.', 'Chegou uma mensagem de voz de lá, com quatro minutos. Você entendeu os três primeiros.', 'Você sonhou em inglês. No sonho, ninguém entendia você também.']), ops: (v, e) => [
      { id: 'curso', r: 'Pagar um curso à noite', ef: 'A língua anda bastante', e: { custo: 1800, estresse: 5 }, faz: () => aprender(v, 15), t: naVez(e, 'aula', ['A professora perguntou de onde vinha o seu sotaque. Você disse "Belfast", e ela riu antes de entender que era verdade.', 'Mudaram você de turma. Na nova, todo mundo fala rápido e ninguém fala de repolho.', 'Na prova oral, você contou uma piada. O examinador anotou alguma coisa e sorriu depois.', 'O colega do lado faltou, e a professora conversou uma hora só com você.']) },
      { id: 'video', r: 'Ligar toda quinta para a casa de lá', ef: 'A língua anda, e eles ficam por perto', e: { estresse: 2, a: 7 }, a: deLa(v)[0]?.id ?? deLa(v)[2]?.id, faz: () => aprender(v, 10), t: naVez(e, 'aula', ['Quinta é a noite do repolho. Você fala com quatro pessoas, uma panela e a chuva.', 'Agora eles deixam o telefone em pé na mesa, no seu lugar.', 'Discutiram o preço do gás por meia hora, e você também tinha uma opinião.', 'A ligação caiu no meio, e eles ligaram de volta para terminar a fofoca.']) },
      { id: 'deixar', r: 'Deixar para o ano que vem', ef: 'A língua fica onde está', e: { estresse: -2 }, t: naVez(e, 'aula', ['O dicionário ficou segurando a janela, que batia.', 'Você viu um filme com legenda e disse que contava.', 'A gramática virou apoio de panela.', 'O curso mandou um lembrete. Em inglês.']) }] },
    { id: 'festa', quando: v => !!v.intercambio71?.feitos?.length && !v.intercambio71.atual && idade(v) >= 20 && idade(v) <= 23 && !reviuALa71(v) && !!deLa(v)[1], t: v => `${deLa(v)[0]?.nome ?? 'A família'} avisou: ${nome(v, deLa(v)[1]!.id)} vai se aposentar, e tem festa em maio.`, ops: (v, e) => [
      { id: 'ir', r: 'Vender a bicicleta e comprar a passagem', ef: 'Você vai rever todos eles', e: { custo: deu(e, 'carta', 'cofre') ? 13000 : 20000, feliz: 10 }, faz: () => irParaLa(v, 'Você atravessou o mar para a festa da aposentadoria.'), t: 'Chovia. Foram os três buscar você, com um guarda-chuva.' },
      { id: 'video', r: 'Mandar um vídeo cantando', ef: 'Bonito, de longe', e: { a: 6 }, a: deLa(v)[1]!.id, t: 'Passaram o vídeo no telão. Duas vezes.' },
      { id: 'nao', r: 'Dizer que este ano não dá', ef: 'Você guarda o dinheiro', e: { a: -4 }, a: deLa(v)[0]?.id ?? deLa(v)[1]!.id, t: 'A resposta foi um coração e um mapa.' }] },
    { id: 'aoife', quando: (v, e) => idade(v) === 24 && deu(e, 'festa', 'video') && !reviuALa71(v) && !!deLa(v)[2], t: v => `${nome(v, deLa(v)[2]!.id)} vai tocar num bar pela primeira vez. São vinte lugares, e ela guardou um.`, ops: (v, e) => [
      { id: 'ir', r: 'Ir', ef: 'Você chega a tempo da segunda música', e: { custo: deu(e, 'carta', 'cofre') ? 13000 : 20000, feliz: 8 }, faz: () => irParaLa(v, 'Você estava na segunda fila do primeiro show.'), t: 'Ela parou no meio, afinou a corda olhando para você e começou de novo.' },
      { id: 'flor', r: 'Mandar flores com um bilhete', ef: 'O lugar fica vazio', e: { custo: 200, a: 4 }, a: deLa(v)[2]!.id, t: 'As flores ficaram no seu lugar, com casaco e tudo.' }] }
  ],
  galpao: [
    { id: 'aluguel', quando: (v, e) => passou(v, e) <= 1 && !!obra71(v) && v.financas.dividas.some(d => d.descricao === ALUGUEL71), t: () => 'O dono do galpão quer receber até sexta. São cinco meses.', ops: v => {
      const o = obra71(v)!, m = o.partes.motor!, tirar = () => { v.financas.dividas = v.financas.dividas.filter(d => d.descricao !== ALUGUEL71); };
      return [
        { id: 'motor', r: 'Vender o motor de reserva e pagar tudo', ef: 'A dívida acaba; o motor do carro fica sem peça para trocar', faz: () => { tirar(); m.est = Math.round(clamp(m.est - 14, 6, 90)); o.hist = clamp(o.hist - 6); }, t: 'O motor foi embora numa caminhonete. Seu avô teria chorado e feito igual.' },
        { id: 'servico', r: 'Consertar o carro do dono do galpão', ef: 'A dívida vira serviço e come dois meses da sua obra', e: { estresse: 5 }, faz: () => { tirar(); o.m = Math.min(o.limite, o.m + 2); }, t: 'Ele voltou com o cunhado, que também tem carro.' },
        { id: 'cambio', r: 'Pagar um mês e comprar o câmbio certo', ef: 'O motor melhora muito; os outros quatro meses continuam devidos', e: { custo: 1500, estresse: 6 }, faz: () => { m.est = Math.round(clamp(m.est + 14, 6, 90)); o.hist = clamp(o.hist + 3); }, t: 'O câmbio veio enrolado num cobertor. Encaixou no primeiro empurrão.' }];
    } },
    { id: 'paralama', quando: v => { const o = obra71(v); return o?.fase === 'obra' && o.partes.lataria?.peca === undefined; }, t: () => 'A lataria: um para-lama original apareceu a vinte horas de ônibus daqui.', ops: v => {
      const o = obra71(v)!, l = o.partes.lataria!, bom = (n: number, h: number) => () => { l.est = Math.round(clamp(l.est + n, 6, 92)); o.hist = clamp(o.hist + h); };
      return [
        { id: 'onibus', r: 'Ir buscar', ef: 'A lataria melhora muito, e a história do carro também', e: { custo: 1100, estresse: 4 }, faz: bom(13, 4), t: 'Vinte horas com um para-lama no colo. Fizeram quatro amizades: você e ele.' },
        { id: 'mao', r: 'Bater um igual na mão, com o Zeca da oficina', ef: 'Sai barato e leva um mês', e: { custo: 150 }, faz: () => { bom(6, 3)(); o.m = Math.min(o.limite, o.m + 1); o.mao += 1; }, t: 'Ficou um dedo mais gordo que o outro. Só vocês dois sabem.' },
        { id: 'massa', r: 'Usar massa e tinta', ef: 'De graça; jurado de encontro repara', faz: bom(2, -8), t: 'De longe, um espelho.' }];
    } },
    { id: 'chamas', quando: v => { const o = obra71(v); return !!o && (o.fase === 'pintura' || (o.fase === 'obra' && o.partes.lataria?.q !== undefined)) && o.pintura === undefined; }, t: v => `No caderno do seu avô tem um desenho do carro com chamas na lateral. A cor de fábrica era ${CORES71[obra71(v)!.orig][0]}.`, ops: v => {
      const o = obra71(v)!;
      return [
        { id: 'chamas', r: 'Riscar as chamas por baixo da tinta, como ele queria', ef: 'A história do carro sobe muito; custa três noites', e: { estresse: 5, feliz: 6 }, faz: () => { o.hist = clamp(o.hist + 9); }, t: 'Três noites com pincel fino. No caderno, embaixo do desenho, estava o seu nome.' },
        { id: 'moldura', r: 'Emoldurar a página e deixar a lataria lisa', ef: 'A história sobe um pouco', e: { custo: 90 }, faz: () => { o.hist = clamp(o.hist + 5); }, t: 'A moldura foi no banco do carona, com cinto.' },
        { id: 'guardar', r: 'Fechar o caderno', ef: 'O carro fica como era de fábrica', t: 'Você fechou o caderno devagar. Ele também não gostava de palpite.' }];
    } },
    { id: 'volta', volta: true, quando: (v, e) => { const b = v.financas.bens.find(y => y.id === e.alvo), r = b?.tipo === 'veiculo' ? b.restauro71 : undefined; return !!r?.lugar && r.lugar > 1 && r.ano !== undefined && r.ano < anoDe(v.t); }, t: (_v, e) => naVez(e, 'volta', ['O encontro é daqui a dois meses. No ano passado, o jurado anotou três coisas e deixou o papel no para-brisa.', 'Abriram as inscrições do encontro. O papel deste jurado veio com frente e verso.', 'O encontro mudou de praça. O organizador ligou para saber se o carro do seu avô vai.', 'Mais um encontro. No papel do ano passado só tem uma linha: "quase".']), ops: (v, e) => {
      const tentar = (mais: number) => () => {
        const b = v.financas.bens.find(y => y.id === e.alvo)!; if (b.tipo !== 'veiculo' || !b.restauro71) return;
        const r = b.restauro71, n = Math.round(clamp((r.nota ?? 60) + mais + rngDe(v.id, 'volta71d', v.t).int(-3, 3)));
        r.nota = n; r.ano = anoDe(v.t); r.lugar = n >= 86 ? 1 : n >= 79 ? 2 : n >= 72 ? 3 : 4 + (100 - n) % 7;
        (b.historia ??= []).push({ t: v.t, texto: r.lugar <= 3 ? `Voltou ao encontro e ficou em ${r.lugar}º lugar.` : 'Voltou ao encontro, sem troféu.' });
      };
      return [
        { id: 'oficina', r: 'Seguir o papel, item por item, numa oficina boa', ef: 'O carro ganha pontos', e: { custo: 4200 }, faz: tentar(3), t: naVez(e, 'volta', ['O terceiro item era "limpar embaixo do banco". Você achou um pente que era do seu avô.', 'O mecânico cobrou pelo serviço e não cobrou pelas histórias. As histórias demoraram mais.', 'Trocaram uma borracha da porta. Agora ela fecha com o som que o jurado queria ouvir.', 'O dono da oficina pediu uma foto ao lado do carro. Saiu de olhos fechados e pediu outra.']) },
        { id: 'noites', r: 'Consertar você, de noite', ef: 'O carro ganha uns poucos pontos', e: { estresse: 7 }, faz: tentar(1), t: naVez(e, 'volta', ['Os vizinhos já sabem: luz acesa no galpão, café às onze.', 'Sobrou um parafuso. Você passou três noites procurando de onde.', 'Você poliu o mesmo farol duas vezes. O outro ficou com ciúme.', 'Às duas da manhã, o motor pegou de primeira. Só você ouviu, e o cachorro da esquina.']) },
        { id: 'igual', r: 'Levar do jeito que está', ef: 'Depende do jurado', faz: tentar(-2), t: naVez(e, 'volta', ['O jurado era outro. Tinha outra lista.', 'Uma criança perguntou se o carro era de desenho. O jurado não perguntou nada.', 'Choveu no desfile. O limpador funcionou dos dois lados, e isso ninguém anotou.', 'Você sabia o nome de todos os jurados. Eles sabiam o do carro.']) }];
    } }
  ],
  estrela: [
    { id: 'oito', quando: (v, e) => passou(v, e) === 0 && !!chefDe71(v), t: () => 'Oito e dez. O salão espera, e o avental dele ficou no gancho.', ops: v => {
      const h = chefDe71(v)!, todos = (n: number) => { for (const q of ['a', 'b', 'c'] as const) h.eq[q].c = clamp(h.eq[q].c + n); };
      return [
        { id: 'cinco', r: 'Cortar o cardápio para cinco pratos', ef: 'A equipe confia mais em você; ninguém se espanta', e: { estresse: 3 }, faz: () => { todos(7); h.rep = clamp(h.rep + 1); }, t: 'Saíram os sessenta. O antigo chefe soube por alguém.' },
        { id: 'tudo', r: 'Fazer tudo, com você no passe', ef: 'A fama da casa sobe; a equipe acaba exausta', e: { estresse: 10 }, faz: () => { todos(-7); h.rep = clamp(h.rep + 7); }, t: 'O último prato saiu à uma. Alguém dormiu em cima da farinha.' },
        { id: 'fechar', r: 'Fechar e pedir desculpa', ef: 'A equipe agradece; a fama da casa cai', e: { estresse: -4 }, faz: () => { todos(12); h.rep = clamp(h.rep - 7); h.dono = clamp(h.dono - 8); }, t: 'Vocês jantaram os seis, na cozinha, o cardápio inteiro.' }];
    } },
    { id: 'esquina', quando: (v, e) => passou(v, e) >= 2 && !!chefDe71(v), t: v => `Quem saiu às oito da noite abriu uma casa na esquina e ofereceu o dobro a ${equipe71(v, chefDe71(v)!, 'a').nome}.`, ops: v => {
      const h = chefDe71(v)!, n = equipe71(v, h, 'a').nome;
      return [
        { id: 'folga', r: `Dar a ${n} a segunda-feira e um prato com o nome no cardápio`, ef: 'Fica, e com mais confiança em você; quem manda na casa reclama', faz: () => { h.eq.a.c = clamp(h.eq.a.c + 14); h.dono = clamp(h.dono - 6); }, t: `O prato vende pouco. ${n} pergunta por ele toda noite.` },
        { id: 'bolso', r: 'Completar o salário do seu bolso, por um ano', ef: 'Fica, e a equipe inteira fica sabendo', e: { custo: 5000 }, faz: () => { for (const q of ['a', 'b', 'c'] as const) h.eq[q].c = clamp(h.eq[q].c + 6); }, t: 'Você nunca contou. A folha de pagamento contou.' },
        { id: 'esquina', r: 'Ir jantar na esquina e desejar sorte', ef: 'A confiança cai um pouco; a fama da casa sobe um pouco', e: { custo: 180 }, faz: () => { h.eq.a.c = clamp(h.eq.a.c - 8); h.rep = clamp(h.rep + 3); }, t: 'A comida era boa. O sal, demais. Vocês não comentaram, ao mesmo tempo.' }];
    } },
    { id: 'casas', quando: v => idade(v) >= 35 && (chefDe71(v)?.rep ?? 0) >= 55, t: () => 'Um grupo quer abrir mais três casas com o seu nome.', ops: v => {
      const h = chefDe71(v)!, c = equipe71(v, h, 'c').nome;
      return [
        { id: 'segunda', r: 'Recusar e usar as segundas para testar pratos', ef: 'A equipe confia mais, e a fama da casa sobe', faz: () => { for (const q of ['a', 'b', 'c'] as const) h.eq[q].c = clamp(h.eq[q].c + 8); h.rep = clamp(h.rep + 5); }, t: 'Nas segundas, vocês erram com gosto. Um dos erros entrou no cardápio.' },
        { id: 'uma', r: `Abrir uma, com ${c} no comando`, ef: 'Entra dinheiro; a cozinha daqui sente falta', e: { custo: -30000, estresse: 5 }, faz: () => { h.eq.c.c = clamp(h.eq.c.c - 10); h.rep = clamp(h.rep + 2); }, t: 'A segunda casa tem fila. A primeira tem ciúme.' },
        { id: 'tres', r: 'Aceitar as três', ef: 'Entra muito dinheiro; você some da cozinha, e a fama cai', e: { custo: -90000, estresse: 12 }, faz: () => { for (const q of ['a', 'b', 'c'] as const) h.eq[q].c = clamp(h.eq[q].c - 14); h.rep = clamp(h.rep - 18); }, t: 'Você assina pratos que nunca provou.' }];
    } }
  ],
  agua: [
    { id: 'cunhada', quando: (v, e) => passou(v, e) === 0 && v.moradia.tipo === 'cedida' && !longe(v, e).length, t: () => 'Terceira semana no ginásio. Sua cunhada oferece um quarto, só para as crianças.', ops: (v, e) => {
      const [a, b] = doisDoAbrigo71(v, e);
      return [
        { id: 'mandar', r: `Mandar ${a.nome} e ${b.nome} e trabalhar dobrado`, ef: 'Vocês se separam por um tempo', e: { custo: -9000, feliz: -8, estresse: 6 }, faz: () => { for (const p of [a, b]) { const x = v.vinculos[p.id]; x.convivio = x.convivio.filter(c => c !== 'casa'); laco70(v, p.id, -6); } }, t: `Ligam às oito. ${b.nome} conta o dia de trás para a frente.` },
        { id: 'cozinha', r: 'Ficar os três e cuidar da cozinha do abrigo', ef: 'Vocês juntos, com um pagamento pequeno', e: { custo: -3000 }, faz: () => { for (const p of [a, b]) laco70(v, p.id, 6); }, t: `Você aprendeu a fazer sopa para duzentos. ${a.nome} virou chefe da fila.` },
        { id: 'molhada', r: 'Voltar para a casa molhada', ef: 'Sobra algum dinheiro; não é seguro', e: { custo: -4500, saude: -8, estresse: 9 }, t: 'Dormiram na parte de cima, com a mala perto da porta.' }];
    } },
    { id: 'buscar', volta: true, quando: (v, e) => longe(v, e).length > 0 && deu(e, 'cunhada', 'mandar') && passou(v, e) >= 1, t: (v, e) => { const p = longe(v, e)[longe(v, e).length - 1]; return naVez(e, 'buscar', [`${p.nome} perguntou, no fim da ligação, se a cama do lado da sua ainda está vazia.`, `${p.nome} mandou um desenho da família. Você está numa ponta da folha.`, `Na ligação de domingo, ${p.nome} chamou a casa da tia de "aqui em casa".`]); }, ops: (v, e) => {
      const xs = longe(v, e);
      return [
        { id: 'buscar', r: `Buscar ${xs.map(p => p.nome).join(' e ')} hoje`, ef: v.moradia.tipo === 'cedida' ? 'Voltam para o ginásio, com você' : 'Voltam para casa', e: { feliz: 10, custo: 300 }, faz: () => { for (const p of xs) { const x = v.vinculos[p.id]; p.municipioId = v.moradia.municipioId; if (!x.convivio.includes('casa')) x.convivio.push('casa'); laco70(v, p.id, 10); } }, t: 'As mochilas estavam prontas atrás da porta. Fazia tempo.' },
        { id: 'mais', r: 'Pedir mais um ano à sua cunhada', ef: 'Sobra dinheiro; a distância aumenta', e: { custo: -7000, feliz: -6 }, faz: () => { for (const p of xs) laco70(v, p.id, -10); }, t: naVez(e, 'buscar', ['Do outro lado, ficou um silêncio educado demais para a idade.', 'Sua cunhada disse que não é incômodo. Disse duas vezes.', 'Desta vez, quem se despediu primeiro foi do lado de lá.']) }];
    } },
    { id: 'terreno', quando: (v, e) => passou(v, e) >= 1 && passou(v, e) <= 3 && v.moradia.tipo !== 'propria', t: () => 'A prefeitura dá um terreno alto, longe da escola. Ou uma indenização, que não paga uma casa.', ops: (v, e) => [
      { id: 'mutirao', r: 'Pegar o terreno e levantar em mutirão', ef: 'Falta pagar o material; a casa fica pronta em dois anos, se a obra não parar', e: { custo: 3500, estresse: 10 }, faz: () => { e.obra = v.t + 24; }, t: 'Vinte e duas pessoas num domingo. A parede saiu torta e ninguém desfez.' },
      { id: 'dinheiro', r: 'Pegar o dinheiro', ef: 'Ajuda na entrada de uma casa', e: { custo: -100000 }, t: 'O cheque veio num envelope com janela. Você guardou o envelope também.' },
      { id: 'justica', r: 'Entrar na justiça por um valor justo', ef: 'Leva perto de três anos, e pode não dar em nada', e: { custo: 700, estresse: 4 }, t: 'O processo tem quatro volumes e um nome: o seu.' }] },
    { id: 'carne', quando: (v, e) => passou(v, e) >= 1 && v.financas.negativado && v.financas.dividas.some(d => d.descricao === CARNE71), t: () => 'O carnê da cozinha nova continua chegando. A cozinha foi embora com a água.', ops: v => {
      const d = v.financas.dividas.find(x => x.descricao === CARNE71)!, u = preco70(v, 1000) / 1000;
      return [
        { id: 'quitar', r: 'Quitar com desconto', ef: 'O nome fica limpo, e um banco volta a emprestar', e: { custo: Math.round(d.saldo * 0.7 / u) }, faz: () => { v.financas.dividas = v.financas.dividas.filter(x => x !== d); v.financas.negativado = false; }, t: 'O recibo diz "cozinha completa". Você guardou junto com a foto dela.' },
        { id: 'depois', r: 'Guardar o dinheiro para a casa', ef: 'O nome continua sujo, e a dívida cresce', e: { estresse: 5 }, t: 'O carnê tem capa de granito. É a parte da cozinha que sobrou.' }];
    } },
    { id: 'laje', quando: (v, e) => e.obra !== undefined && v.t >= e.obra - 12, t: () => 'O cimento acabou na altura da janela. Falta o telhado.', ops: (_v, e) => [
      { id: 'pagar', r: 'Comprar telha e madeira', ef: 'A obra segue no prazo', e: { custo: 9000 }, t: 'O telhado chegou num caminhão que não subia o morro. Subiu nos ombros.' },
      { id: 'festa', r: 'Fazer sopa para vender na rua, todo sábado', ef: 'A obra atrasa um ano; o telhado sai da panela', e: { estresse: 8 }, faz: () => { e.obra = e.obra! + 12; }, t: 'A receita era a do ginásio. Metade da fila também era.' }] },
    { id: 'sentenca', quando: (v, e) => deu(e, 'terreno', 'justica') && v.t - e.passos!.terreno.t >= 30, t: () => 'Saiu a decisão. O envelope é grosso.', ops: v => {
      const ganhou = rngDe(v.id, 'sentenca71d').chance(0.6);
      return [{ id: 'abrir', r: 'Abrir na mesa da cozinha', ef: 'Não dá para saber antes', faz: () => { if (ganhou) gastar70(v, 'Indenização da enchente', -preco70(v, 70000)); }, t: ganhou ? 'Sua assinatura aparece em trinta e uma páginas, e na última tem um número. O dinheiro já está na conta.' : 'Negado. Trinta e uma páginas para dizer que choveu.' }];
    } },
    { id: 'choveu', quando: (v, e) => passou(v, e) >= 4, t: () => 'Choveu três dias. O rio subiu até a ponte.', ops: (v, e) => { const [a, b] = doisDoAbrigo71(v, e), todos = (n: number) => () => { for (const p of [a, b]) if (p) laco70(v, p.id, n); }; return [
      { id: 'rua', r: 'Organizar a rua: bote, lista, sirene', ef: 'Pesa, e ninguém fica para trás', e: { estresse: 7, feliz: 6 }, faz: todos(5), t: 'A água parou a dois quarteirões. A lista ficou na porta da padaria.' },
      { id: 'sair', r: 'Sair cedo, com os documentos', ef: 'Seguro', e: { custo: 250 }, faz: todos(3), t: a ? `${a.nome} já tinha separado a mochila. Desde a outra água, separa.` : 'A mochila já estava pronta.' },
      { id: 'esperar', r: 'Esperar para ver', ef: 'Você poupa a mudança; pode sair caro', e: { estresse: 10, custo: 2500 }, faz: todos(-6), t: 'Saíram de noite, pela janela, no bote do vizinho.' }]; } }
  ],
  patente: [
    { id: 'fogo', quando: (v, e) => passou(v, e) <= 1 && v.inventor71?.proj?.et === 1, t: () => 'O primeiro protótipo pegou fogo. Pouco.', ops: v => {
      const p = v.inventor71!.proj!, ver = (n: number) => p.vistos.push(...abertas71(p).map(x => x.id).filter(id => !p.vistos.includes(id)).slice(0, n));
      return [
        { id: 'engenheiro', r: 'Contratar um engenheiro por três meses', ef: 'Você fica sabendo de todos os defeitos do desenho', e: { custo: 9000 }, faz: () => ver(9), t: 'Ele trocou uma peça e devolveu metade do que ia cobrar a mais, de vergonha.' },
        { id: 'sucata', r: 'Refazer com sucata, à noite', ef: 'Aparece um defeito; sai barato', e: { custo: 300, estresse: 5 }, faz: () => ver(1), t: 'A máquina de lavar da vizinha nunca mais foi vista.' },
        { id: 'bico', r: 'Fazer um bico e deixar na gaveta por uns meses', ef: 'O dinheiro da rescisão respira', e: { custo: -7000 }, t: 'A gaveta não fecha direito.' }];
    } },
    { id: 'patrao', quando: v => { const p = v.inventor71?.proj; return !!p && !p.dir && (p.testes > 0 || p.et === 2); }, t: () => 'Seu antigo patrão quer ver o desenho. "Só para dar uma opinião."', ops: v => {
      const p = v.inventor71!.proj!;
      return [
        { id: 'busca', r: 'Fazer a busca de patentes antes de mostrar', ef: 'O pedido não corre risco de ser recusado por um parecido', e: { custo: 400 }, faz: () => { p.busca = true; }, t: 'Ele deu a opinião. Depois ofereceu dinheiro pela opinião dele.' },
        { id: 'oque', r: 'Mostrar o que faz, sem dizer como', ef: 'Nada se perde', t: 'Ele olhou embaixo da mesa. Duas vezes.' },
        { id: 'entregar', r: 'Vender uma cópia do desenho', ef: 'Entra dinheiro; guardar segredo já não vale nada', e: { custo: -12000 }, faz: () => { p.aberto = true; }, t: 'Seis meses depois, a fábrica lançou uma coisa muito parecida, com o cabo do lado errado.' }];
    } },
    { id: 'natal', quando: v => rendendo71(v).some(f => f.dir === 'patente' || f.dir === 'modelo'), t: () => 'Uma loja quer duzentas peças até o Natal.', ops: v => {
      const f = rendendo71(v).find(y => y.dir === 'patente' || y.dir === 'modelo')!;
      return [
        { id: 'linha', r: 'Montar a linha na garagem, com os vizinhos', ef: 'A invenção passa a render mais todo ano', e: { custo: 5000, estresse: 8 }, faz: () => { f.bonus += 70; }, t: 'A rua inteira cheirava a solda e café. Saíram duzentas e uma.' },
        { id: 'peca', r: 'Deixar outra oficina fazer e receber por peça', ef: 'Rende um pouco mais, sem trabalho', e: { custo: -1500 }, faz: () => { f.bonus += 25; }, t: 'O primeiro cheque foi de quarenta reais. Está na parede.' },
        { id: 'nao', r: 'Recusar: ainda não está perfeito', ef: 'Nada muda na renda', e: { estresse: -4 }, t: 'Está perfeito. O Natal foi há três meses.' }];
    } },
    { id: 'vaga', volta: true, quando: (v, e) => passou(v, e) >= 1 && !v.trabalho.atual && v.financas.conta < preco70(v, 15000), t: (_v, e) => naVez(e, 'vaga', ['O dinheiro da rescisão está no fim. A fábrica ligou: precisam de alguém por quatro meses.', 'A conta está baixa de novo, e a fábrica tem um pedido grande para o fim do ano. São quatro meses.', 'O encarregado novo achou seu número num caderno. Quatro meses, para ensinar a turma que chegou.', 'A fábrica vai trocar as máquinas. Querem você por quatro meses, para desligar as velhas direito.']), ops: (_v, e) => [
      { id: 'ir', r: 'Fazer os quatro meses', ef: 'Entra dinheiro sem contar como emprego fixo', e: { custo: -14000, estresse: 10, feliz: -4 }, t: naVez(e, 'vaga', ['Puseram você na mesma cadeira. Ela ainda range para a esquerda.', 'No último dia teve bolo. Escreveram "até a próxima", com um ponto de interrogação.', 'A turma nova anotava tudo o que você dizia. Uma parte era sobre o trabalho.', 'A máquina 4 desligou com um suspiro. Você trouxe o botão dela no bolso.']) },
      { id: 'nao', r: 'Agradecer e ficar na garagem', ef: 'Nada muda no bolso', e: { feliz: 4 }, t: naVez(e, 'vaga', ['Você desligou e apertou um parafuso que já estava apertado.', 'Eles pediram uma indicação. Você passou o número do vizinho.', 'Você disse não com educação e jantou sopa a semana toda.', 'Do outro lado, alguém suspirou. Você também, depois de desligar.']) }] }
  ],
  verba: [
    { id: 'cara', quando: v => { const x = v.arqueologia71?.exp; return !!x && x.et <= 1; }, t: () => 'Um fazendeiro da região diz que tem "uma cara de barro" em cima da geladeira.', ops: v => {
      const a = v.arqueologia71!, x = a.exp!, d = a.gente.des.nome;
      return [
        { id: 'cafe', r: 'Tomar café com ele três domingos', ef: 'As pessoas de lá confiam mais, e a sua equipe entende melhor o lugar', e: { estresse: -3 }, faz: () => { x.conf = clamp(x.conf + 8); x.hist = clamp(x.hist + 8); }, t: 'No terceiro domingo, ele puxou um mapa da gaveta dos talheres.' },
        { id: 'aluno', r: `Mandar ${d} conversar`, ef: `${d} aprende, e vocês ganham dois dias de campo`, faz: () => { x.mais += 2; if (x.et === 1) { x.dias += 2; x.total += 2; } }, t: 'Voltou com um queijo e uma pista.' },
        { id: 'comprar', r: 'Oferecer dinheiro pela peça', ef: 'Rápido. A confiança cai muito', e: { custo: 800 }, faz: () => { x.conf = clamp(x.conf - 18); }, t: 'Ele se ofendeu. A universidade também.' }];
    } },
    { id: 'convite', quando: (v, e) => passou(v, e) >= 2 && !v.arqueologia71?.exp, t: v => `${v.arqueologia71!.gente.des.nome} recebeu convite de uma universidade maior e veio contar, com o chapéu na mão.`, ops: v => {
      const a = v.arqueologia71!, d = a.gente.des.nome;
      return [
        { id: 'carta', r: 'Escrever a carta de recomendação', ef: 'Seu nome cresce entre os colegas; o próximo convite chega um ano antes', e: { feliz: 3 }, faz: () => { a.nome = clamp(a.nome + 8); antes(v); }, t: `A carta tinha duas páginas. ${d} pediu para emoldurar a segunda.` },
        { id: 'dividir', r: 'Propor que fique e assine junto com você', ef: 'Vocês escrevem o próximo pedido a quatro mãos; o convite chega um ano antes', e: { custo: 900 }, faz: () => antes(v), t: `O nome de ${d} saiu antes do seu, por ordem alfabética, segundo ${d}.` },
        { id: 'nada', r: 'Dizer que faça o que achar melhor', ef: 'Nada muda', t: 'Vocês olharam para o chão, que é o que sabem olhar.' }];
    } },
    { id: 'corte', quando: v => idade(v) >= 56 && !v.arqueologia71?.exp, t: () => 'A universidade cortou as viagens de campo. A sua sala virou depósito de cadeiras.', ops: v => [
      { id: 'escola', r: 'Levar os cacos para as escolas e pedir ajuda à cidade', ef: 'O próximo convite chega um ano antes', e: { estresse: 5, feliz: 4 }, faz: () => antes(v), t: 'Uma turma da quarta série juntou onze reais e um dente de tubarão.' },
      { id: 'bolso', r: 'Pagar do seu bolso o começo da próxima', ef: 'O próximo convite chega dois anos antes', e: { custo: 9000 }, faz: () => { antes(v); antes(v); }, t: 'O gerente do banco perguntou a finalidade. Você escreveu "buraco".' },
      { id: 'cadeira', r: 'Sentar numa das cadeiras e esperar', ef: 'Nada muda', e: { estresse: -6 }, t: 'Eram cadeiras boas, aliás.' }] }
  ],
  parque: [
    { id: 'eixo', quando: (v, e) => passou(v, e) <= 1 && !!roda(v, e)?.lacrado, t: () => 'O engenheiro olhou a roda-gigante e guardou a caneta.', ops: (v, e) => {
      const m = parque(v, e)!, r = roda(v, e)!, preco = Math.round(26000 * u71(v, m) / 100) * 100;
      return [
        { id: 'trocar', r: 'Trocar o eixo inteiro', ef: `Seguro. Saem ${preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })} do caixa do parque`, nao: m.caixa < preco ? 'O caixa do parque não chega a isso.' : undefined, faz: () => { m.caixa -= preco; r.lacrado = undefined; r.d = 4; m.reputacao = Math.round(clamp(m.reputacao + 5)); }, t: 'O eixo novo veio num caminhão com escolta. A cidade foi ver passar.' },
        { id: 'carrossel', r: 'Abrir só com o carrossel, por enquanto', ef: 'Pouco público e pouco risco; a roda continua fechada', faz: () => { m.reputacao = Math.round(clamp(m.reputacao + 3)); }, t: 'O cavalo branco perdeu uma orelha em 1987. As crianças brigam por ele.' },
        { id: 'pintar', r: 'Pintar e abrir assim mesmo', ef: 'A roda volta a girar, e pode parar com gente em cima', faz: () => { r.lacrado = undefined; r.d = 70; }, t: 'Ficou linda. Rangeu a tarde inteira.' }];
    } },
    { id: 'fa', quando: (v, e) => passou(v, e) >= 1 && !!parque(v, e), t: () => 'A banda da cidade afinou os instrumentos pelo rangido do portão. Agora quer tocar na abertura.', ops: (v, e) => {
      const m = parque(v, e)!, custo = Math.round(2500 * u71(v, m) / 100) * 100;
      return [
        { id: 'banda', r: 'Fazer a noite da banda, com os antigos funcionários', ef: 'A fama do parque sobe; o caixa paga o lanche', e: { feliz: 6 }, nao: m.caixa < custo ? 'O caixa do parque não chega a isso.' : undefined, faz: () => { m.caixa -= custo; m.reputacao = Math.round(clamp(m.reputacao + 8)); }, t: 'O pipoqueiro de 1974 ainda tinha a chave. Do portão, não: da pipoqueira.' },
        { id: 'oleo', r: 'Pôr óleo no portão', ef: 'Acaba o rangido e acaba a conversa', e: { estresse: -4 }, faz: () => { m.reputacao = Math.round(clamp(m.reputacao - 2)); }, t: 'Uma senhora perguntou quem tinha morrido.' }];
    } },
    { id: 'rede', quando: (v, e) => passou(v, e) >= 2 && !!parque(v, e), t: () => 'Uma rede de parques quer pôr o nome dela no seu portão.', ops: (v, e) => {
      const m = parque(v, e)!, paga = Math.round(45000 * u71(v, m) / 1000) * 1000;
      return [
        { id: 'nao', r: 'Recusar e pintar o nome do seu irmão', ef: 'A fama do parque sobe', e: { feliz: 6 }, faz: () => { m.reputacao = Math.round(clamp(m.reputacao + 6)); }, t: 'O pintor errou uma letra. O seu irmão também errava.' },
        { id: 'nome', r: 'Alugar o portão por uns anos', ef: `Entram ${paga.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })} no caixa; a cidade torce o nariz`, faz: () => { m.caixa += paga; m.reputacao = Math.round(clamp(m.reputacao - 8)); }, t: 'Puseram um logotipo no cavalo branco. Você tirou à noite.' }];
    } }
  ]
};
export const CARNE71 = 'Em cobrança: o carnê da cozinha nova';
export const ALUGUEL71 = 'Aluguel atrasado do galpão';
const roda = (v: Vida, e: Estado) => parque(v, e)?.setor?.parque71?.itens.find(x => x.t === 'roda');
function aprender(v: Vida, n: number): void {
  const f = v.intercambio71!.feitos[0]; f.L = Math.min(100, f.L + n);
  if (f.L >= FALA71) { const m = (v.mundo ??= { migracoes: [], adaptacao: 100, idiomas: [] }); if (!m.idiomas.includes('inglês')) m.idiomas.push('inglês'); }
}
/** A espera entre uma expedição e outra anda um ano. */
function antes(v: Vida): void { const l = v.arqueologia71?.feitas; if (l?.length) l[l.length - 1].t -= 12; }

/* ------------------------------------------------------------------ na tela */

export interface PassoNaTela71 { id: string; texto: string; ops: { id: string; rotulo: string; efeito: string; nao?: string }[] }
const chave = (v: Vida, p: Passo71d) => (p.volta ? `${p.id}:${anoDe(v.t)}` : p.id);
function aberto(v: Vida): { p: Passo71d; k: string; e: Estado } | undefined {
  const e = v.desafio70;
  if (!e || e.cumprido || e.perdido || v.morte || v.ramo69 || v.justica?.prisao) return undefined; // no "E se?" o desafio não vale
  const p = (PASSOS[e.id as DesafioId70] ?? PASSOS74[e.id as DesafioId70])?.find(x => !e.passos?.[chave(v, x)] && x.quando(v, e));
  return p && { p, k: chave(v, p), e };
}
const custoDe = (v: Vida, o: Op71d) => (idade(v) < 18 ? 0 : preco70(v, o.e?.custo ?? 0));
export function passoDoDesafio71(v: Vida): PassoNaTela71 | undefined {
  const x = aberto(v); if (!x) return undefined;
  return { id: x.k, texto: x.p.t(v, x.e), ops: x.p.ops(v, x.e).map(o => {
    const custo = custoDe(v, o), ef = o.e ? dizer70({ ...o.e, ...(custo ? {} : { custo: 0 }) }, { a: o.a ? nome(v, o.a) : undefined, laco: 'o laço com' }, custo) : '', falta = o.nao ?? ((o.e?.custo ?? 0) > 0 && custo ? (podePagar70(v, custo).grau === 'permitido' ? undefined : 'O dinheiro não chega a isso.') : undefined);
    return { id: o.id, rotulo: o.r, efeito: `${o.ef}.${ef && ef !== 'Nada muda agora.' ? ` ${ef}` : ''}`, ...(falta ? { nao: falta } : {}) };
  }) };
}
/** O que a última conversa deixou (para a tela dizer o que aconteceu, neste ano). */
export const ultimoDito71 = (v: Vida): string | undefined => Object.values(v.desafio70?.passos ?? {}).filter(x => x.t === v.t).pop()?.texto;

export function dispDesafio71(v: Vida, op: OpDesafio71): Veredito {
  const e = v.desafio70;
  if (!e) return bloqueio('impossivel', 'Esta vida não tem desafio.');
  if (op.acao === 'largar') return e.cumprido || e.perdido ? bloqueio('impossivel', 'O desafio já acabou.') : PERMITIDO;
  const p = passoDoDesafio71(v), o = p?.id === op.passo ? p.ops.find(x => x.id === op.op) : undefined;
  return !o ? bloqueio('impossivel', 'Essa conversa já passou.') : o.nao ? bloqueio('requisito', o.nao) : PERMITIDO;
}
export function fazerDesafio71(v: Vida, op: OpDesafio71): string {
  if (op.acao === 'largar') { v.desafio70 = undefined; return 'Você largou o desafio. A vida continua, sem o prêmio.'; }
  const { p, k, e } = aberto(v)!, pergunta = p.t(v, e), o = p.ops(v, e).find(x => x.id === op.op)!, custo = custoDe(v, o);
  if (custo) gastar70(v, `${DESAFIOS70.find(d => d.id === e.id)!.titulo}: ${o.r.charAt(0).toLowerCase()}${o.r.slice(1)}`.slice(0, 80), custo * Math.sign(o.e!.custo!));
  if (o.e) humor70(v, o.e);
  if (o.a && o.e?.a) laco70(v, o.a, o.e.a);
  o.faz?.();
  if (v.desafio70?.id === 'enderecos' && p.id === 'leticia') chegaMadrasta(v);
  (e.passos ??= {})[k] = { op: o.id, t: v.t, texto: o.t };
  escrever(v, { texto: `${pergunta} ${o.t}`, relevancia: 'biografia', tema: 'escolha', escolha: true, ...(o.a ? { pessoas: [o.a] } : {}) });
  return o.t;
}
/** Quem o pai levou para morar com ele passa a existir na vida. */
function chegaMadrasta(v: Vida): void {
  const p = pai(v); if (!p || madrasta(v)) return;
  const q = criarPessoa(v, rngDe(v.id, 'madrasta71d'), { nome: 'Letícia', genero: 'feminino', idade: Math.max(28, idadePessoa(v, p) - 4), municipioId: p.municipioId });
  vincular(v, q, { parentesco: 'madrasta', origem: 'familia', proximidade: 30 });
  p.parceiroId = q.id; q.parceiroId = p.id;
}

/* ------------------------------------------------------------------ o ano */

registrarGanchoDoAno39(v => {
  const e = v.desafio70; if (!e || e.cumprido || e.perdido || v.morte || v.ramo69) return;
  if (e.id === 'patente' && !v.trabalho.atual && !v.justica?.prisao && rendendo71(v).some(f => (f.dir === 'patente' || f.dir === 'modelo') && f.n >= 1 && renda71(v, { ...f, n: f.n - 1 }) > 0)) e.anos = (e.anos ?? 0) + 1;
  if (e.id === 'agua' && e.obra !== undefined) {
    if (v.moradia.tipo === 'propria') e.obra = undefined;
    else if (v.t >= e.obra && e.passos?.laje) mudarParaAObra71(v, e);
  }
});
// O modo rápido para nelas; a fila do Hoje não repete o que a faixa do desafio já mostra (`v64/esperas`).
ESPERAS58.push(v => { const p = passoDoDesafio71(v); return p ? { id: `desafio71:${p.id}`, titulo: p.texto.length > 70 ? `${p.texto.slice(0, 69).replace(/\s+\S*$/, '')}…` : p.texto, onde: 'Hoje' } : undefined; });
registrarExtra38(['desafio71'], dispDesafio71 as never, fazerDesafio71 as never);

