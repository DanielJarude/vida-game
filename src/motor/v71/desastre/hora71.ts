/**
 * VIDA 71 · a hora do desastre: o relógio. Cada perigo tem o seu (a água que sobe, o vento que chega, o fogo que anda, a
 * réplica que não avisa), e a lista do que dá para fazer sai da casa e de quem mora nela.
 */
import type { Pessoa } from '../../tipos';
import { rngDe } from '../../rng';
import { flex } from '../../texto';
import { idadePessoa } from '../../nucleo';
import { nomeDaTempestade71 } from '../../sistemas/perigos71';
import { economiaLocal } from '../../dados/lugares';
import { itens71, MOCHILA71, quem71, Quem71, type Ctx71, type Item71 } from './ctx71';
import type { Saida71 } from './tipos71';

export interface AcaoHora71 { id: string; grupo: 'casa' | 'gente' | 'levar' | 'subir' | 'sair'; rotulo: string; sobre: string; min: number; nao?: string; conto: string }
const g = (p: Pessoa, m: string, f: string) => flex(p.genero, m, f);

/** A força deste desastre (0,8 a 1,15), sempre a mesma nesta travessia. */
export const forca71 = (c: Ctx71): number => 0.8 + rngDe(c.v.id, 'desastre71', c.x!.t, 'forca').next() * 0.35;
const CURVA: readonly [number, number][] = [[0, 3], [15, 9], [30, 19], [42, 30], [52, 43], [62, 56], [75, 78], [90, 105], [105, 130], [145, 160]];
const interpola = (l: readonly [number, number][], t: number): number => { for (let k = 1; k < l.length; k++) if (t <= l[k][0]) { const [a, b] = [l[k - 1], l[k]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return l[l.length - 1][1]; };
/** Quanto a rua demora a mais: o ralo preparado e o aviso que a rua conquistou da outra vez. */
const folga = (c: Ctx71): number => (c.preparo.ralo ? 10 : 0) + (c.antes?.marca === 'aviso' && c.antes.municipioId === c.v.moradia.municipioId ? 12 : 0);
export const pisoDaCasa71 = (c: Ctx71): number => (c.palafita ? 95 : c.praia ? 50 : !c.casa ? 45 : c.v.moradia.padrao <= 1 || c.taipa ? 20 : 30);
/** A água na rua, em centímetros, em tal minuto. */
export const aguaNaRua71 = (c: Ctx71, min: number): number => { const t = Math.max(0, min - folga(c)), x = interpola(CURVA, t); return Math.round(x <= 78 ? x : 78 + (x - 78) * forca71(c)); };
export const aguaDentro71 = (c: Ctx71, min: number): number => Math.max(0, aguaNaRua71(c, min) - pisoDaCasa71(c));
const quandoChega = (c: Ctx71, cm: number): number => { for (let m = 0; m <= 160; m++) if (aguaNaRua71(c, m) >= cm) return m; return 160; };
const FOGO: readonly [number, number][] = [[0, 9], [40, 6.2], [60, 4.4], [80, 2.4], [100, 0.9], [115, 0]];
/** A distância do fogo, em quilômetros. O vento vira na segunda meia hora. */
export const fogo71 = (c: Ctx71, min: number): number => Math.round(interpola(FOGO, min / (1.1 - (forca71(c) - 0.8) * 0.5)) * 10) / 10;

/** Quando o relógio acaba. */
export const FIM_DA_HORA71 = (c: Ctx71): number => (c.x!.forma === 'agua' ? quandoChega(c, 78) : c.x!.forma === 'vento' ? 12 : c.x!.forma === 'fogo' ? 98 : 110);
/** A estrada de quem sai antes do vento, e a de cima de quem foge do fogo, fecham. */
export const FECHA71 = (c: Ctx71): number => (c.x!.forma === 'vento' ? 8 : 62);
export const itemDe71 = (c: Ctx71, id: string): Item71 | undefined => itens71(c).find(i => i.id === id);
export const pesoNaMochila71 = (c: Ctx71): number => { const l = itens71(c); return c.x!.levou.reduce((s, id) => s + (l.find(i => i.id === id)?.peso ?? 1), 0); };

/** Quem ainda precisa de ajuda para sair. */
export function faltaAlguem71(c: Ctx71): string[] {
  const x = c.x!, out: string[] = [];
  if (c.crianca) return out;
  if (c.velho && !x.prontos.includes('velho')) out.push(quem71(c.v, c.velho));
  return out;
}

/** Tudo o que dá para fazer agora, nesta casa, com esta gente. */
export function acoesDaHora71(c: Ctx71): AcaoHora71[] {
  const x = c.x!, out: AcaoHora71[] = [], fez = (id: string) => x.feito.includes(id), pronto = (id: string) => x.prontos.includes(id);
  const vento = x.forma === 'vento', fogo = x.forma === 'fogo', agua = x.forma === 'agua', tremor = x.forma === 'tremor', u = vento ? 1 / 15 : 1;
  const m = (min: number) => (vento ? Math.max(0.5, Math.round(min * u * 2) / 2) : min);
  const por = (a: AcaoHora71) => { if (!fez(a.id)) out.push(a); };
  const rua = agua ? aguaNaRua71(c, x.rel) : 0;
  const forte = c.adultos.length > 0;

  /* --- a gente */
  if (c.crianca) {
    const menor = c.R.mora.find(k => k.idade < c.R.idade && k.idade >= 1 && !k.p.especie)?.p;
    if (menor) por({ id: 'irmao', grupo: 'gente', rotulo: `Ajudar ${menor.nome} a calçar o sapato`, sobre: 'O pé esquerdo sempre primeiro', min: m(6), conto: `${menor.nome} calçou os dois. Um era seu, e serviu.` });
    if (c.responsavel) por({ id: 'perguntar', grupo: 'gente', rotulo: `Perguntar a ${quem71(c.v, c.responsavel)} o que fazer`, sobre: 'Quem está com medo gosta de ter resposta', min: m(4), conto: `"Fica perto de mim e não larga a mochila", disse ${quem71(c.v, c.responsavel)}. Já eram duas tarefas.` });
    por({ id: 'lanterna', grupo: 'casa', rotulo: c.ano < 1940 ? 'Segurar o lampião' : 'Segurar a lanterna', sobre: 'Os adultos precisam das duas mãos', min: m(5), conto: 'Você iluminou a gaveta, a escada, a fechadura. Quem precisou enxergar alguma coisa chamou por você.' });
  } else {
    if (c.bebe && !pronto('bebe')) por({ id: 'bebe', grupo: 'gente', rotulo: `Vestir ${c.bebe.nome} e pôr no pano, junto do corpo`, sobre: 'Libera as suas duas mãos', min: m(8), conto: `${c.bebe.nome} dormiu no pano, colad${g(c.bebe, 'o', 'a')} em você, no meio de todo aquele barulho.` });
    if (c.velho && !pronto('velho')) por({ id: 'velho', grupo: 'gente', rotulo: `Aprontar ${quem71(c.v, c.velho)}`, sobre: forte ? 'Casaco, óculos, sapato que não escorrega. A dois' : 'Casaco, óculos, sapato que não escorrega. Só você', min: m(forte ? 12 : 20), conto: `${Quem71(c.v, c.velho)} está de casaco, óculos e sapato, na cadeira perto da porta. Pediu a bolsa. A bolsa está vazia, e foi assim mesmo.` });
    const cr = c.criancas[0];
    if (cr) por({ id: 'filho', grupo: 'gente', rotulo: `Dar uma tarefa a ${cr.nome}`, sobre: idadePessoa(c.v, cr) >= 7 ? 'Contar em voz alta o que já foi' : 'Segurar uma coisa importante', min: m(3), conto: idadePessoa(c.v, cr) >= 7 ? `${cr.nome} conta: "documento, um; remédio, dois". A voz ${g(cr, 'dele', 'dela')} organiza a sua cabeça.` : `${cr.nome} segura a colher de pau como quem segura a casa.` });
    if (c.gravida && c.gravida !== 'eu') por({ id: 'gravida', grupo: 'gente', rotulo: `Mandar ${c.gravida.nome} na frente`, sobre: 'Barriga não corre', min: m(6), conto: `${c.gravida.nome} foi na frente com a primeira carona, reclamando que estava grávida, e não doente.` });
  }
  if (c.cao && !pronto(c.cao.id)) por({ id: `b:${c.cao.id}`, grupo: 'gente', rotulo: `Pôr a guia em ${c.cao.nome}`, sobre: c.caoGrande ? 'Vai puxar para o lado errado' : 'Cabe no braço, se precisar', min: m(c.caoGrande ? 7 : 4), conto: `${c.cao.nome} está na guia, amarrad${g(c.cao, 'o', 'a')} ao pé da mesa, latindo para ${agua ? 'a chuva' : fogo ? 'o céu cor de laranja' : 'o vento'}.` });
  if (c.gato && !pronto(c.gato.id)) por({ id: `b:${c.gato.id}`, grupo: 'gente', rotulo: `Achar ${c.gato.nome} e pôr na caixa`, sobre: 'Primeiro achar', min: m(10), conto: `${c.gato.nome} entrou na caixa de transporte de costas, com as quatro patas abertas.` });
  if (c.outros[0] && !pronto(c.outros[0].id)) { const b = c.outros[0]; por({ id: `b:${b.id}`, grupo: 'gente', rotulo: `Cobrir e levar ${b.nome}`, sobre: b.especie === 'peixe' || b.especie === 'betta' ? 'Do aquário para um pote com tampa' : 'Um pano por cima acalma', min: m(5), conto: `${b.nome} vai num ${b.especie === 'peixe' || b.especie === 'betta' ? 'pote de sorvete com furos na tampa' : 'lugar fechado, com um pano por cima'}, e é quem está mais ${g(b, 'tranquilo', 'tranquila')}.` }); }
  if (c.sitio && c.gado > 0 && !c.crianca && !tremor && !pronto('gado')) por({ id: 'gado', grupo: 'gente', rotulo: vento ? 'Recolher os bichos no galpão' : 'Tocar os bichos para o alto', sobre: `${c.gado} ${c.gado > 1 ? 'cabeças' : 'cabeça'}. Sem isso, você procura depois`, min: m(22), conto: 'Contou uma vez, contou duas. Faltava um, que já estava lá em cima esperando.' });
  if (c.viz && !c.crianca && !fez('viz')) por({ id: 'viz', grupo: 'gente', rotulo: `Bater na porta de ${c.viz.nome}`, sobre: x.vizTipo === 0 ? `Tem ${idadePessoa(c.v, c.viz)} anos e mora só` : x.vizTipo === 1 ? 'Está só com os filhos' : 'Chegou na rua faz uma semana', min: m(9), conto: `${c.viz.nome} já estava com a mão na maçaneta. ${x.vizTipo === 0 ? 'Saiu com um guarda-chuva e o casaco abotoado errado.' : x.vizTipo === 1 ? 'Saíram quatro, em escada, do maior para o menor.' : 'Perguntou para que lado se corre aqui.'}` });

  /* --- a casa */
  if (agua && !c.crianca) {
    por({ id: 'aviso', grupo: 'casa', rotulo: c.internet ? 'Ver o alerta no celular' : c.radio ? 'Ligar o rádio' : 'Perguntar na esquina até onde o rio veio', sobre: 'Saber quanto tempo há', min: 4, conto: '' });
    if (c.luz) por({ id: 'chave', grupo: 'casa', rotulo: 'Desligar a chave geral', sobre: 'Água e tomada não combinam', min: 4, conto: 'A casa emudeceu, e só se ouvia a água.' });
    if (c.casa && c.v.moradia.padrao >= 2) por({ id: 'porta', grupo: 'casa', rotulo: 'Vedar a porta com pano e saco de areia', sobre: 'Segura uns dez centímetros', min: 12, conto: 'Você encheu fronhas com a terra do canteiro. A água achou a porta fechada e foi procurar o ralo.' });
  }
  if (vento && !c.crianca) {
    por({ id: 'aviso', grupo: 'casa', rotulo: c.internet ? 'Ver a rota no celular' : c.radio ? 'Ouvir a rota no rádio' : 'Perguntar aos pescadores', sobre: 'Quando chega, e quando a estrada fecha', min: 0.5, conto: '' });
    if (c.casa) por({ id: 'janelas', grupo: 'casa', rotulo: c.preparo.janela ? 'Fechar as venezianas reforçadas' : 'Pregar tábuas nas janelas', sobre: c.preparo.janela ? 'Já estão prontas na parede' : forte ? 'A dois: um segura, outro prega' : 'Um dia de braço', min: c.preparo.janela ? 0.5 : forte ? 2.5 : 4, conto: 'Por dentro, a casa ficou de noite antes da hora.' });
    else por({ id: 'varanda', grupo: 'casa', rotulo: 'Tirar tudo da varanda', sobre: `Do ${c.andar || 1}º andar, um vaso vira pedra`, min: 1, conto: 'Os vasos dormiram na banheira. A cadeira de praia, na cozinha.' });
    por({ id: 'agua', grupo: 'casa', rotulo: 'Encher banheira, panela e balde', sobre: 'Água para os dias sem bomba', min: 0.5, conto: 'A casa inteira virou caixa-d’água. Até a leiteira.' });
    por({ id: 'mercado', grupo: 'casa', rotulo: 'Enfrentar a fila do mercado', sobre: 'Lata, vela, fósforo. A prateleira já está rala', min: 2, conto: 'Sobraram ervilha em lata e velas de aniversário. Você levou as duas.' });
    if (c.acolhe && idadePessoa(c.v, c.acolhe) >= 65) por({ id: 'parente', grupo: 'gente', rotulo: `Buscar ${quem71(c.v, c.acolhe)}`, sobre: `Tem ${idadePessoa(c.v, c.acolhe)} anos e está do outro lado da cidade`, min: c.carro ? 1.5 : 3, conto: `${Quem71(c.v, c.acolhe)} veio com o travesseiro dela e uma opinião sobre as suas tábuas.`.replace('dela', g(c.acolhe, 'dele', 'dela')) });
  }
  if (fogo && !c.crianca) {
    por({ id: 'aviso', grupo: 'casa', rotulo: c.internet ? 'Ver o mapa do fogo no celular' : c.radio ? 'Ouvir no rádio quais estradas estão abertas' : 'Subir na caixa-d’água para ver', sobre: 'Para que lado o vento leva', min: 4, conto: '' });
    por({ id: 'calha', grupo: 'casa', rotulo: 'Tirar as folhas da calha e do telhado', sobre: 'É por ali que a faísca entra', min: 14, conto: 'Três sacos de folha seca. Cada um deles era um pavio.' });
    por({ id: 'molhar', grupo: 'casa', rotulo: 'Molhar o telhado e as paredes', sobre: c.preparo.cisterna ? 'Com a água da cisterna' : 'Enquanto houver água na torneira', min: 18, conto: 'O telhado soltou vapor. A mangueira perdeu força no fim, e você molhou o resto com balde.' });
    if (c.gas) por({ id: 'gas', grupo: 'casa', rotulo: 'Levar o botijão para longe da casa', sobre: 'E fechar todas as janelas', min: 6, conto: 'O botijão ficou no meio do campinho, como um goleiro sozinho.' });
  }
  if (tremor && !c.crianca) {
    if (c.gas) por({ id: 'gas', grupo: 'casa', rotulo: 'Fechar o gás', sobre: 'Há um cheiro fraco na cozinha', min: 4, conto: 'O cheiro parou. Só então você percebeu que tremia.' });
    por({ id: 'nomes', grupo: 'gente', rotulo: c.R.so ? 'Dizer na rua que na sua casa não falta ninguém' : 'Chamar cada um pelo nome', sobre: c.R.so ? 'Para ninguém entrar à sua procura' : 'E ouvir a resposta', min: 3, conto: c.R.so ? 'Um rapaz já ia entrando para procurar você. Vocês se abraçaram sem se conhecer.' : 'Todo mundo respondeu. A última voz veio com um "que foi?".' });
  }
  if (tremor && c.crianca) por({ id: 'nomes', grupo: 'gente', rotulo: 'Procurar as outras crianças da rua', sobre: 'Contar nos dedos', min: 6, conto: 'Estavam as sete na calçada, comparando galos na testa.' });
  if (agua && c.carro && !fez('carro')) por({ id: 'carro', grupo: 'casa', rotulo: `Levar ${c.carro} para o alto`, sobre: c.adultos.some(p => idadePessoa(c.v, p) >= 18) ? 'Alguém da casa leva e volta a pé' : 'Ir e voltar a pé na chuva', min: c.adultos.some(p => idadePessoa(c.v, p) >= 18) ? 5 : 15, conto: `${c.carro.charAt(0).toUpperCase()}${c.carro.slice(1)} ficou na ladeira da igreja, junto com o carro de todo mundo que pensou a mesma coisa.`, nao: rua > 30 ? 'A rua já está funda demais para o motor' : undefined });

  /* --- as coisas */
  const cabe = MOCHILA71(c) - pesoNaMochila71(c), dentro = agua ? aguaDentro71(c, x.rel) : 0;
  for (const i of itens71(c)) {
    if (x.levou.includes(i.id) || x.alto.includes(i.id)) continue;
    if (dentro > i.cm + 12) continue;
    if (i.peso < 9) out.push({ id: `l:${i.id}`, grupo: 'levar', rotulo: i.nome, sobre: `${i.peso === 1 ? 'Ocupa um lugar' : 'Ocupa dois lugares'}${tremor ? '; você entra de novo na casa' : ''}`, min: m(i.min), nao: i.peso > cabe ? 'A mochila está cheia' : undefined, conto: `Na mochila: ${i.nome}.` });
    if ((agua || vento) && !c.crianca) out.push({ id: `s:${i.id}`, grupo: 'subir', rotulo: i.nome, sobre: agua ? (c.doisAndares ? 'Para o andar de cima' : !c.casa ? 'Para o corredor do primeiro andar' : i.peso === 9 ? 'Em cima da mesa e de dois tijolos' : 'Em cima do guarda-roupa') : 'Para o cômodo sem janela', min: m(i.min + (i.peso === 9 && !forte ? 6 : 0)), conto: `No alto: ${i.nome}.` });
  }

  /* --- sair */
  const falta = faltaAlguem71(c), lento = !!c.bebe || !!c.velho || c.criancas.length > 0;
  const nao = falta.length ? `Falta aprontar ${falta[0]}` : undefined;
  if (c.crianca) {
    if (x.rel >= (vento ? 4 : tremor ? 25 : 28)) out.push({ id: 'ir:pe', grupo: 'sair', rotulo: c.responsavel ? `Dar a mão a ${quem71(c.v, c.responsavel)} e ir` : 'Ir com os adultos', sobre: 'Já chamaram duas vezes', min: 0, conto: '' });
  } else if (agua) {
    if (c.carro && !fez('carro')) out.push({ id: 'ir:carro', grupo: 'sair', rotulo: `Sair com ${c.carro}`, sobre: `Só com menos de 30 centímetros na rua. Agora há ${rua}`, min: 0, nao: nao ?? (rua > 30 ? 'A água apaga o motor' : undefined), conto: '' });
    const limite = lento ? 45 : 60;
    out.push({ id: 'ir:pe', grupo: 'sair', rotulo: 'Sair a pé, com a corda', sobre: `${lento ? 'Com quem você leva, dá' : 'Dá'} até ${limite} centímetros. Agora há ${rua}`, min: 0, nao: nao ?? (rua > limite ? 'Com a água nesta altura, não' : undefined), conto: '' });
    if (c.doisAndares) out.push({ id: 'ir:cima', grupo: 'sair', rotulo: 'Subir e passar a noite no andar de cima', sobre: 'Em casa, até a água descer', min: 0, conto: '' });
    // A rua já não deixa passar e a casa é térrea: resta o telhado, antes que a água decida.
    else if (c.casa && rua > limite) out.push({ id: 'ir:telhado', grupo: 'sair', rotulo: 'Subir no telhado com a lanterna e chamar o barco', sobre: 'A noite inteira lá em cima. A saúde cai 5; o estresse sobe 10', min: 0, nao, conto: '' });
    else if (!c.casa) out.push({ id: 'ir:cima', grupo: 'sair', rotulo: 'Pedir abrigo no andar de cima do prédio', sobre: `Você mora no térreo; o segundo andar está seco`, min: 0, conto: '' });
  } else if (vento) {
    out.push({ id: 'ir:carro', grupo: 'sair', rotulo: c.carro ? `Pegar a estrada com ${c.carro}` : 'Pegar o último ônibus para longe', sobre: 'A estrada fecha na oitava hora', min: 0, nao: nao ?? (x.rel >= 8 ? 'A estrada já fechou' : undefined), conto: '' });
    out.push({ id: 'ir:ficou', grupo: 'sair', rotulo: 'Ficar e esperar o vento em casa', sobre: c.casa ? c.praia ? 'Casa de praia é a primeira que ele encontra' : 'No cômodo do meio, longe das janelas' : `O ${c.andar}º andar balança, e o corredor não tem vidro`, min: 0, conto: '' });
  } else if (fogo) {
    if (c.carro) out.push({ id: 'ir:carro', grupo: 'sair', rotulo: `Sair com ${c.carro} pela estrada de cima`, sobre: x.rel >= 62 ? '' : 'A mais curta, enquanto o vento deixar', min: 0, nao: nao ?? (x.rel >= 62 ? 'O fogo atravessou a estrada de cima' : undefined), conto: '' });
    if (c.carro) out.push({ id: 'ir:pe', grupo: 'sair', rotulo: 'Sair pela estrada do rio', sobre: 'Mais longa, com fila e fumaça', min: 0, nao, conto: '' });
    else out.push({ id: 'ir:carona', grupo: 'sair', rotulo: x.feito.includes('viz') && c.viz ? `Ir com ${c.viz.nome}` : 'Ir a pé até a estrada e pegar carona', sobre: x.feito.includes('viz') && c.viz ? 'Quem você foi buscar arrumou lugar na caminhonete do primo' : 'O caminhão da brigada passa recolhendo gente', min: 0, nao, conto: '' });
  } else out.push({ id: 'ir:ficou', grupo: 'sair', rotulo: 'Parar por hoje e decidir onde dormir', sobre: ({ madrugada: 'Clareia, e ninguém', manha: 'Ninguém', tarde: 'Escurece, e ninguém', noite: 'É tarde, e ninguém' }[c.hora ?? 'manha']) + ' sabe quando treme de novo', min: 0, nao: nao && !c.crianca ? nao : undefined, conto: '' });
  return out;
}

const mins = (n: number): string => (Math.round(n) <= 1 ? '1 minuto' : `${Math.round(n)} minutos`);
/** O que o aviso diz, com as horas de verdade desta travessia. */
export function avisoDaHora71(c: Ctx71): string {
  const x = c.x!;
  if (x.forma === 'agua') return `${c.antes?.cota ? `Da outra vez a água chegou a ${c.antes.cota} centímetros dentro de casa. ` : ''}Pelas contas de agora, ${quandoChega(c, pisoDaCasa71(c)) > x.rel ? `ela entra pela porta em ${mins(quandoChega(c, pisoDaCasa71(c)) - x.rel)}` : 'ela já está na porta'}, e em ${mins(quandoChega(c, 78) - x.rel)} ninguém mais atravessa a rua.`;
  if (x.forma === 'vento') return `O ${nomeDaTempestade71(c.pais).nome} chega em ${Math.max(1, Math.round(12 - x.rel))} ${12 - x.rel < 1.5 ? 'hora' : 'horas'}. ${x.rel < 8 ? `A estrada fecha antes: faltam ${Math.max(1, Math.round(8 - x.rel))}.` : 'A estrada já fechou.'}`;
  if (x.forma === 'fogo') return `O fogo está a ${String(fogo71(c, x.rel)).replace('.', ',')} quilômetros. ${x.rel < 60 ? `O vento deve virar daqui a ${mins(60 - x.rel)}, e aí a estrada de cima fecha.` : 'O vento já virou, e só resta a estrada do rio.'}`;
  return '';
}

/** O que acontece sozinho entre um minuto e outro. */
export function marcosDoRelogio71(c: Ctx71, de: number, ate: number): { texto: string; dano?: number; estresse?: number; saude?: number }[] {
  const x = c.x!, out: { texto: string; dano?: number; estresse?: number; saude?: number }[] = [], passou = (m: number) => de < m && ate >= m;
  if (x.forma === 'agua') {
    if (passou(quandoChega(c, pisoDaCasa71(c)))) out.push({ texto: 'A água passou por baixo da porta. Entra devagar, marrom, trazendo folha.', estresse: 3 });
    if (c.luz && !x.feito.includes('chave') && passou(quandoChega(c, pisoDaCasa71(c) + 28))) out.push({ texto: 'Um estalo, um clarão azul na tomada e tudo ficou escuro. Ninguém estava perto.', dano: 8, estresse: 6 });
    if (c.carro && !x.feito.includes('carro') && passou(quandoChega(c, 32))) out.push({ texto: `${c.carro.charAt(0).toUpperCase()}${c.carro.slice(1)} não sai mais: a água chegou ao motor.`, estresse: 3 });
  }
  if (x.forma === 'vento' && passou(8)) out.push({ texto: 'Fecharam a estrada. Quem ficou, ficou.', estresse: 3 });
  if (x.forma === 'fogo' && passou(60)) out.push({ texto: 'O vento virou. A cinza, que caía no vizinho, começou a cair aqui.', estresse: 4 });
  return out;
}
/** Uma réplica com você lá dentro: uma chance em cinco, sempre a mesma neste passo. */
export const replica71 = (c: Ctx71): boolean => rngDe(c.v.id, 'desastre71', c.x!.t, 'replica', c.x!.feito.length + c.x!.levou.length).chance(0.2);

/** O que o fim da hora fez com a casa (0 a 100), e a altura da água dentro dela. */
export function danoDaCasa71(c: Ctx71): { dano: number; cota?: number } {
  const x = c.x!, k = forca71(c), fez = (id: string) => x.feito.includes(id);
  const teto = (n: number) => Math.max(0, Math.min(85, Math.round(n + x.dano)));
  if (x.forma === 'agua') {
    const cota = Math.max(0, aguaNaRua71(c, 160) - pisoDaCasa71(c) - (fez('porta') ? 10 : 0));
    return { cota, dano: teto(cota <= 0 ? 4 : 12 + cota * 0.42 + (c.taipa ? 18 : 0) - (c.palafita ? 10 : 0)) };
  }
  if (x.forma === 'vento') return { dano: teto((c.casa ? 46 : 16) * k + (c.praia ? 12 : 0) + (c.taipa ? 12 : 0) - (fez('janelas') ? 18 : 0) - (fez('varanda') ? 8 : 0)) };
  if (x.forma === 'fogo') return { dano: teto(62 * k - (fez('molhar') ? 20 : 0) - (fez('calha') ? 16 : 0) - (fez('gas') ? 8 : 0) - (c.preparo.aceiro ? 20 : 0)) };
  if (x.forma === 'tremor') return { dano: teto(34 * k + (c.taipa || c.predioAntigo ? 20 : 0) + (c.v.moradia.padrao <= 1 ? 8 : 0) - (c.R.ano >= 1990 && c.v.moradia.padrao >= 4 ? 10 : 0) - (c.gas && !fez('gas') ? -8 : 0)) };
  return { dano: 0 };
}
export const SAIDA_TEXTO71: Record<Saida71, (c: Ctx71) => string> = {
  pe: c => (c.x!.forma === 'fogo' ? 'Vocês foram pela estrada do rio, com os faróis acesos dentro da fumaça.' : c.crianca ? `Você saiu de mão dada, com a mochila nas costas e a água ${c.x!.forma === 'agua' ? 'no joelho' : 'longe'}.`.replace(' e a água longe', '') : c.R.so ? 'Você amarrou a corda na cintura e no portão, e foi contando os postes.' : 'Vocês foram em fila, um segurando na corda do outro, contando os postes.'),
  carro: c => (c.x!.forma === 'vento' ? 'O céu ainda estava azul no retrovisor. Era isso que assustava.' : c.x!.forma === 'fogo' ? 'Vocês passaram pela estrada de cima com o fogo de um lado só.' : 'O carro fez onda na esquina e passou.'),
  carona: () => 'Na caçamba, dez pessoas, dois cachorros e uma máquina de costura.', cima: c => (c.doisAndares ? 'Da escada, dava para contar os degraus que sobravam.' : 'Abriram a porta antes de você bater.'),
  telhado: c => `${c.x!.rel >= FIM_DA_HORA71(c) ? 'Não deu tempo de sair. ' : ''}A noite foi no telhado, com uma lona e a lanterna. O barco chegou às cinco.`, ficou: () => '', resgate: () => 'Os bombeiros chegaram antes do fogo e tiraram todo mundo pela estrada do rio, no caminhão.'
};
export const custoLocal71 = (c: Ctx71): number => economiaLocal(c.v.moradia.municipioId).custo;
