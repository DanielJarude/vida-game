/**
 * VIDA 55 · A MESMA COISA, DITA DE OUTRO JEITO.
 *
 * Numa vida longa, muita coisa acontece mais de uma vez (o amigo que abre a segunda loja, o primo que vai morar junto, o
 * nome sujo de novo). Cada uma dessas notícias tinha uma frase só, e a Linha da Vida repetia a frase inteira. Aqui, a
 * primeira vez sai como sempre foi; da segunda em diante, outra forma da mesma notícia, em rodízio. Os nomes ($1, $2)
 * vêm da frase original: o fato é o mesmo, muda o jeito de contar.
 *
 * Só entra frase cuja repetição foi medida (docs/VIDA55-REPORT.md). A contagem fica em `v.fatos`.
 */
import type { Vida } from '../../tipos';
import { LINHA76 } from '../../dados76/linha76';
import { LINHA77 } from '../../dados77/linha77';
import { marcarLido76, quandoLido76 } from '../../v76/lido76';

interface Variacao { id: string; re: RegExp; outras: string[] }

export const VARIACOES55: readonly Variacao[] = [
  { id: 'morar', re: /^(\S+) foi morar com ([^.]+)\.$/, outras: ['$1 e $2 alugaram uma casa juntos.', '$1 juntou as coisas com $2.', 'Agora é para a casa dos dois que se liga: $1 e $2 foram morar juntos.'] },
  { id: 'casou', re: /^(\S+) casou com ([^.,]+), e você estava na festa\.$/, outras: ['$1 e $2 se casaram. Você ficou até varrerem o salão.', 'Casamento de $1 com $2: você foi, dançou mal e chorou na hora certa.', '$1 casou com $2. Na foto grande, você está na segunda fila.'] },
  { id: 'segunda_unidade', re: /^O negócio de (.+) deu certo: já tem uma segunda unidade\.$/, outras: ['$1 abriu outra loja: o negócio cresceu.', 'O negócio de $1 virou dois endereços.', 'Quem duvidou de $1 agora pede emprego: o negócio tem uma filial.'] },
  { id: 'inauguracao', re: /^(\S+) largou o emprego e abriu (.+) — você foi à inauguração\.$/, outras: ['$1 pediu as contas e abriu $2. Você passou lá no primeiro sábado.', '$1 agora trabalha por conta: $2. A primeira nota do caixa foi sua.'] },
  { id: 'nome_sujo', re: /^Nome sujo de novo\.$/, outras: ['As contas venceram antes do dinheiro, e o nome voltou para a lista.', 'Outra vez sem crédito na praça.', 'O telefone voltou a tocar de número desconhecido: cobrança.'] },
  { id: 'caducou', re: /^Mais uma dívida velha caducou\.$/, outras: ['Cinco anos, e outra dívida deixou de valer.', 'O nome limpou de novo, pelo calendário.'] },
  { id: 'fins_de_semana', re: /^Trabalhou um ano inteiro nos fins de semana para fechar as contas\.$/, outras: ['Outro ano sem sábado nem domingo, para as contas fecharem.', 'O fim de semana virou expediente de novo.'] },
  { id: 'horas_extras', re: /^(.*)horas extras(.*)fechar as contas\.$/, outras: ['Saiu mais tarde quase todo dia daquele ano: era o que fechava o mês.', 'O ano passou no serviço, de hora extra em hora extra.'] },
  { id: 'pediu_dinheiro', re: /^(\S+) pediu ajuda com dinheiro, com vergonha de pedir\.$/, outras: ['$1 veio com rodeios até dizer o que era: precisava de dinheiro.', '$1 perguntou se dava para emprestar, e já prometeu a data.', '$1 está no aperto e pediu a você primeiro.'] },
  { id: 'quartinho', re: /^Despejo\. Sem ter para onde ir, foi dormir de favor num quartinho nos fundos da casa de um conhecido\.$/, outras: ['Despejo outra vez. Uma pensão no centro aceitou receber por semana.', 'De novo na rua com as caixas. Um colega de trabalho tinha um colchão sobrando.', 'O oficial de justiça voltou. Desta vez, foi um quarto dividido com dois desconhecidos.'] },
  { id: 'reencontro', re: /^Esbarrou em (\S+) .*$/, outras: ['Encontrou $1 na saída de um consultório. Um cabelo branco a mais de cada lado, e a mesma risada.', '$1 chamou você pelo apelido antigo, do outro lado da rua. Conversaram em pé por uma hora.', 'Viu $1 de longe e quase não foi falar. Foi, e valeu.'] },
  { id: 'saidas_pararam', re: /^As saídas com (\S+) foram rareando até pararem\..*$/, outras: ['Com $1, não houve briga nem conversa: um dia ninguém marcou mais.', 'A história com $1 não passou dos primeiros encontros.'] },
  { id: 'mudou_celular', re: /^(\S+) se mudou para ([^.]+)\. A amizade passou a caber no celular\.$/, outras: ['$1 foi embora para $2. Ficou de mandar o endereço.', '$1 agora mora em $2: a próxima visita vai precisar de mala.', 'Caminhão de mudança na porta de $1: destino, $2.'] },
  { id: 'casou_longe', re: /^(\S+) casou com ([^.,]+)\.$/, outras: ['$1 e $2 se casaram. Você viu as fotos.', 'Chegou a notícia: $1 casou com $2.', '$1 agora assina com $2: casaram.'] },
  { id: 'separaram', re: /^(\S+) e (\S+) se separaram\.$/, outras: ['$1 e $2 não estão mais juntos.', 'Acabou entre $1 e $2, e cada um ficou com metade da louça.', '$1 saiu de casa: era o fim com $2.'] },
  { id: 'cidade_cara', re: /^(\S+) se mudou para ([^:]+): a cidade grande ficou cara demais\.$/, outras: ['$1 fez as contas e foi para $2, onde o aluguel cabe.', '$1 trocou a cidade grande por $2.'] },
  { id: 'aniversario_so', re: /^(\S+) virou alguém de quem você lembra no aniversário, e só\.$/, outras: ['De $1, sobrou o parabéns do ano.', 'Você e $1 já não sabem da vida um do outro.', 'Faz tempo que o nome de $1 não aparece em conversa nenhuma.'] },
  { id: 'perdendo_vista', re: /^Você e (\S+) foram se perdendo de vista\.$/, outras: ['Sem briga e sem despedida, você e $1 pararam de se ver.', 'A última vez com $1 já tinha sido a última, e ninguém percebeu.'] },
  { id: 'homenagem', re: /^Na despedida de ([^,]+), prestou uma homenagem\.$/, outras: ['Falou no enterro de $1. A voz falhou no meio.', 'Na despedida de $1, contou uma história que fez a sala rir.', 'Escreveu duas linhas para $1 e conseguiu ler até o fim.'] },
  { id: 'saiu_de_casa', re: /^(\S+) saiu de casa\. O quarto ficou vazio\.$/, outras: ['$1 foi embora com duas malas. A casa ficou grande.', 'Chegou a vez de $1 sair. Um prato a menos na mesa.'] },
  { id: 'novo_devedor', re: /^De novo no cadastro de devedores\.$/, outras: ['As contas venceram antes do dinheiro, outra vez.', 'Outra vez sem crédito na praça.'] },
  { id: 'sem_pais', re: /^(Sem os pais, a casa da família não se sustentava sozinha\.) (.*)$/, outras: ['A casa pesava demais para uma pessoa só. $2', 'Não deu para manter a casa. $2'] },
  { id: 'soube_da_fase', re: /^(\S+) soube da sua fase e apareceu sem ser chamad[oae]: (.*)$/, outras: ['$1 ficou sabendo por outros e veio: $2', 'Bateram na porta, e era $1: $2'] },
  { id: 'alagou', re: /^Uma tempestade parou (.+): avenidas alagadas, ônibus parados, gente dormindo no trabalho\.$/, outras: ['Choveu em duas horas o que se esperava para o mês, e $1 ficou debaixo d\'água.', 'A chuva levou carro, muro e sofá em $1. No dia seguinte, era lama e vassoura na rua inteira.'] },
  { id: 'perdeu_emprego_casa', re: /^(Seu pai|Sua mãe) perdeu o emprego(?: de ([^.]+))?\. O dinheiro em casa encurtou\.$/, outras: ['$1 chegou cedo em casa, no meio da semana: tinham dispensado gente de novo.', 'Mais um corte, e $1 estava na lista. A compra do mês encolheu.'] }
];

/** VIDA 76: as variações de sempre, somadas às novas (a mesma notícia pode estar nas duas listas). */
const TODAS76: readonly Variacao[] = [
  ...VARIACOES55.map(x => { const y = LINHA76.find(z => z.re.source === x.re.source); return y ? { ...x, outras: [...x.outras, ...y.outras] } : x; }),
  ...LINHA76.filter(y => !VARIACOES55.some(x => x.re.source === y.re.source)).map(y => ({ ...y, id: `76${y.id}` })),
  ...LINHA77.map(y => ({ ...y, id: `77${y.id}` }))
];

/** A frase que entra na Linha da Vida: a original na primeira vez, outra forma nas seguintes. */
export function variar55(v: Vida, texto: string): string {
  for (const x of TODAS76) {
    const m = x.re.exec(texto);
    if (!m) continue;
    const k = `var55_${x.id}`;
    const n = v.fatos[k] ?? 0;
    v.fatos[k] = n + 1;
    const ciclo = [...x.outras, texto], chave = (k: number) => `l:${x.id}#${k}`;
    // VIDA 76: na primeira vida, a primeira vez sai como sempre foi; depois, a que está há mais tempo sem ser lida, contando as outras vidas.
    let e = x.outras.length;
    if (n > 0 || v.lidos76?.antes) { e = 0; for (let k = 1; k < ciclo.length; k++) if (quandoLido76(v, chave(k)) < quandoLido76(v, chave(e))) e = k; }
    marcarLido76(v, chave(e));
    if (e === x.outras.length) return texto;
    // VIDA 74: "Seu pai" no meio da frase é "seu pai".
    return ciclo[e].replace(/\$(\d)/g, (_t, i, onde: number) => { const g = m[Number(i)] ?? ''; return onde > 0 && /^(Seu|Sua) /.test(g) ? g.charAt(0).toLowerCase() + g.slice(1) : g; });
  }
  return texto;
}
