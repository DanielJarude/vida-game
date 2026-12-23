/**
 * VIDA 66 · O CONCORRENTE COM NOME. Antes, "abriu um concorrente" era uma linha e uma queda. Agora ele tem nome, dono,
 * força e memória: de tempos em tempos faz um lance, e o lance seguinte depende do que você respondeu. Ficar em paz também
 * é um caminho.
 *
 * O dono do jogo pediu que as empresas não quebrem mais por conteúdo novo: a força do rival só mexe no movimento (no
 * máximo dois pontos por ano, e só tira de negócio firme com casa cheia); custo, só o que você escolher pagar.
 */
import type { Negocio, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { anoDe } from '../../tempo';
import { escrever } from '../../nucleo';
import { dinheiro as fmt } from '../../texto';
import { sortearNome } from '../../dados/nomes';
import { nivelDeOferta } from '../../dados/lugares';
import { paisDaVida } from '../../mundo/vida';
import { cabeNoCaixaEBolso, donoIntegral, em, negocioAberto, pagarPeloCaixa, presencaDe } from '../../sistemas/negocio';
import { ESPERAS58 } from '../../sistemas/ganchos58';
import type { Rival66 } from './regras66';
import { valor66 } from './franquia66';

const NOMES: Record<string, string[]> = {
  rua: ['Ponto Novo', 'Casa Aroeira', 'Esquina do Vale', 'Varanda Azul', 'Quatro Irmãos', 'Largo da Matriz'],
  online: ['Caixa de Vento', 'Pedido Certo', 'Loja Aroeira', 'Balcão Azul', 'Entrega Boa'],
  atendimento: ['Espaço Aroeira', 'Sala Norte', 'Núcleo Prisma', 'Casa Azul', 'Espaço da Praça'],
  obra: ['Aroeira Obras', 'Obras do Vale', 'Nível e Prumo', 'Pedra Clara', 'Traço Firme']
};
export const rivalDe66 = (v: Vida): Rival66 | undefined => { const r = negocioAberto(v)?.rival66; return r && r.fim === undefined ? r : undefined; };
export const palavraDaForca66 = (x: number) => x >= 70 ? 'mais forte que você' : x >= 45 ? 'do seu tamanho' : x >= 25 ? 'atrás de você' : 'por um fio';
export const palavraDoHumor66 = (x: number) => x >= 65 ? 'em bons termos' : x >= 40 ? 'cada um no seu canto' : 'em pé de guerra';

interface Mao { v: Vida; n: Negocio; x: Rival66; chance: (p: number) => boolean; movimento: (d: number) => void; fama: (d: number) => void; forca: (d: number) => void; humor: (d: number) => void }
interface Resposta66 { id: string; texto: string; custo?: number; efeito: string; faz: (m: Mao) => string }
interface Lance66 { id: string; titulo: string; texto: (v: Vida, n: Negocio, x: Rival66) => string; cabe?: (v: Vida, n: Negocio, x: Rival66) => boolean; respostas: Resposta66[] }

const alvoDe = (v: Vida, x: Rival66) => x.lance?.alvo ? v.pessoas[x.lance.alvo] : undefined;
const dono = (x: Rival66) => x.genero === 'feminino' ? 'ela' : 'ele';

export const LANCES66: Lance66[] = [
  {
    id: 'preco', titulo: 'baixou os preços',
    texto: (_v, n, x) => `${x.dono} pôs os preços de ${x.nome} abaixo dos seus. ${presencaDe(n) === 'rua' ? 'A placa está virada para a sua porta.' : 'Os seus clientes já receberam a tabela.'}`,
    respostas: [
      { id: 'igualar', texto: 'Baixar o preço junto', custo: 3000, efeito: 'A freguesia fica (+3 de movimento) e o concorrente perde força. A relação esfria.', faz: m => { m.movimento(3); m.forca(-7); m.humor(-6); return `A tabela mudou nos dois lados. ${m.x.dono} não esperava resposta tão rápida.`; } },
      { id: 'qualidade', texto: 'Manter o preço e caprichar', custo: 2000, efeito: 'A fama sobe 3. O concorrente perde um pouco de força.', faz: m => { m.fama(3); m.forca(-4); return 'O preço ficou, e o serviço melhorou. Quem comparou, ficou.'; } },
      { id: 'deixar', texto: 'Não fazer nada', efeito: 'Não custa nada agora. O concorrente cresce, e tende a repetir.', faz: m => { m.forca(9); return `${m.x.nome} encheu por uns meses. O preço baixo ficou.`; } }
    ]
  },
  {
    id: 'funcionario', titulo: 'quer alguém da sua equipe', cabe: (_v, n) => (n.equipe ?? []).length > 0,
    texto: (v, _n, x) => `${x.dono} ofereceu mais para ${alvoDe(v, x)?.nome ?? 'alguém da sua equipe'} trabalhar lá. A conversa chegou até você.`,
    respostas: [
      { id: 'cobrir', texto: 'Cobrir a oferta com um aumento de 10%', efeito: 'A pessoa fica. O salário maior entra na folha do negócio para sempre.', faz: m => { const f = m.n.equipe?.find(q => q.pessoaId === m.x.lance?.alvo); const p = alvoDe(m.v, m.x); if (f) f.salario = Math.round(f.salario * 1.1 / 10) * 10; const vin = p && m.v.vinculos[p.id]; if (vin) vin.proximidade = clamp(vin.proximidade + 6); m.forca(-2); return `${p?.nome ?? 'A pessoa'} ficou, com aumento.`; } },
      { id: 'conversar', texto: 'Conversar, sem mexer no salário', efeito: 'Metade das vezes, a pessoa fica; na outra metade, vai embora.', faz: m => { const p = alvoDe(m.v, m.x); if (m.chance(0.5)) { return `${p?.nome ?? 'A pessoa'} ouviu, agradeceu e ficou.`; } sairDaEquipe(m); m.forca(4); return `${p?.nome ?? 'A pessoa'} foi trabalhar com ${m.x.dono}.`; } },
      { id: 'deixar', texto: 'Desejar boa sorte', efeito: 'A pessoa sai da equipe (e da folha). O concorrente ganha um pouco de força, e a relação melhora.', faz: m => { const p = alvoDe(m.v, m.x); sairDaEquipe(m); m.forca(4); m.humor(8); return `${p?.nome ?? 'A pessoa'} saiu pela porta da frente. ${m.x.dono} soube como foi.`; } }
    ]
  },
  {
    id: 'copia', titulo: 'copiou o que você faz',
    texto: (_v, n, x) => `A novidade que só se achava ${em(n.nome)} agora está em ${x.nome} também, quase igual. ${x.dono} diz que a ideia é antiga.`,
    respostas: [
      { id: 'inovar', texto: 'Lançar uma novidade', custo: 2500, efeito: 'A fama sobe 4 e o concorrente perde força: copiar leva tempo.', faz: m => { m.fama(4); m.forca(-6); return 'Quando a cópia ficou pronta, você já estava em outra.'; } },
      { id: 'advertir', texto: 'Mandar uma notificação por advogado', custo: 1500, efeito: 'Metade das vezes, a cópia sai do ar. A relação piora de qualquer jeito.', faz: m => { m.humor(-15); if (m.chance(0.5)) { m.forca(-9); return `${m.x.nome} tirou a cópia do ar sem dizer nada.`; } return `A resposta veio em duas linhas: ideia não tem dono. A cópia ficou.`; } },
      { id: 'deixar', texto: 'Deixar: quem copia vem depois', efeito: 'Não custa nada. O concorrente ganha um pouco de força.', faz: m => { m.forca(5); return 'Uns foram ver a cópia. Parte voltou.'; } }
    ]
  },
  {
    id: 'boato', titulo: 'espalhou um boato', cabe: (_v, _n, x) => x.humor < 45,
    texto: (_v, n, x) => `Corre que ${n.nome} vai fechar. Três pessoas diferentes ouviram isso em ${x.nome}.`,
    respostas: [
      { id: 'responder', texto: 'Desmentir, de cabeça erguida', efeito: 'A fama sobe 2. A relação esfria mais.', faz: m => { m.fama(2); m.humor(-6); return 'O desmentido correu mais que o boato.'; } },
      { id: 'procurar', texto: 'Ir até lá e conversar', efeito: 'Seis em cada dez vezes, vira trégua. Nas outras, nada muda.', faz: m => { if (m.chance(0.6)) { m.humor(28); m.forca(-2); return `${m.x.dono} jurou que não foi ${dono(m.x)}, e o boato morreu ali. Vocês trocaram telefone.`; } return `${m.x.dono} não quis conversa.`; } },
      { id: 'calar', texto: 'Não dar ouvidos', efeito: 'Não custa nada. O concorrente ganha um pouco de força.', faz: m => { m.forca(4); return 'O assunto cansou sozinho, meses depois.'; } }
    ]
  },
  {
    id: 'tregua', titulo: 'propôs uma parceria', cabe: (_v, _n, x) => x.humor >= 55,
    texto: (_v, _n, x) => `${x.dono} propôs comprar dos fornecedores junto com você: pedido maior, preço menor para os dois.`,
    respostas: [
      { id: 'aceitar', texto: 'Aceitar a compra conjunta', efeito: 'Entra uma economia no caixa agora, e a relação melhora. O concorrente também cresce um pouco.', faz: m => { const g = valor66(m.v, 3500); m.n.caixa = (m.n.caixa ?? 0) + g; m.humor(14); m.forca(4); return `O primeiro pedido junto poupou ${fmt(g)} para o caixa.`; } },
      { id: 'recusar', texto: 'Agradecer: cada um no seu canto', efeito: 'Nada muda no caixa. A relação esfria um pouco.', faz: m => { m.humor(-8); return `${m.x.dono} deu de ombros. A porta ficou encostada.`; } }
    ]
  },
  {
    id: 'aperto', titulo: 'está para fechar', cabe: (_v, _n, x) => x.forca <= 25,
    texto: (_v, _n, x) => `${x.dono} já não esconde: ${x.nome} não fecha as contas. O ponto e a clientela estão à venda.`,
    respostas: [
      { id: 'comprar', texto: 'Comprar o ponto e a clientela', custo: 9000, efeito: 'O movimento sobe 8, e o concorrente sai de cena.', faz: m => { m.movimento(8); encerrar(m); return `${m.x.dono} entregou a chave e a lista de clientes. ${m.x.nome} acabou.`; } },
      { id: 'ajudar', texto: 'Emprestar o que ajuda a atravessar o ano', custo: 2000, efeito: 'O concorrente fica de pé, e em paz com você: os próximos lances tendem a ser de parceria.', faz: m => { m.humor(40); m.forca(18); return `${m.x.dono} não esqueceu. Os dois seguiram abertos.`; } },
      { id: 'esperar', texto: 'Esperar', efeito: 'Seis em cada dez vezes, ele fecha e o movimento sobe 4. Nas outras, se recupera.', faz: m => { if (m.chance(0.6)) { m.movimento(4); encerrar(m); return `${m.x.nome} fechou em silêncio. Parte dos clientes veio para você.`; } m.forca(20); return `${m.x.nome} achou um sócio e se recuperou.`; } }
    ]
  }
];
export const lanceAberto66 = (v: Vida): { x: Rival66; l: Lance66 } | undefined => { const x = rivalDe66(v), l = x?.lance && LANCES66.find(q => q.id === x.lance!.id); return x && l ? { x, l } : undefined; };

function sairDaEquipe(m: Mao): void {
  const id = m.x.lance?.alvo;
  if (!id) return;
  m.n.equipe = (m.n.equipe ?? []).filter(f => f.pessoaId !== id);
  const vin = m.v.vinculos[id];
  if (vin) { vin.ambiente = undefined; vin.convivio = vin.convivio.filter(c => c !== 'trabalho'); }
}
function encerrar(m: Mao): void { m.x.fim = m.v.t; m.x.historia.push({ t: m.v.t, texto: 'Fechou as portas.' }); }
const mao = (v: Vida, n: Negocio, x: Rival66): Mao => {
  const r = rngDe(v.id, 'rival66', x.t, v.t, x.lance?.id ?? '');
  return {
    v, n, x, chance: p => r.chance(p),
    movimento: d => { n.clientela = clamp(n.clientela + d); if (donoIntegral(v) === n && v.trabalho.atual) v.trabalho.atual.clientela = n.clientela; },
    fama: d => { n.reputacao = clamp((n.reputacao ?? 40) + d); }, forca: d => { x.forca = clamp(x.forca + d); }, humor: d => { x.humor = clamp(x.humor + d); }
  };
};

export const custoDaResposta66 = (v: Vida, o: { custo?: number }) => o.custo ? valor66(v, o.custo) : 0;
export function dispRival66(v: Vida, resposta: string): Veredito {
  const n = negocioAberto(v), a = lanceAberto66(v), o = a?.l.respostas.find(q => q.id === resposta);
  if (!n || !a || !o) return bloqueio('impossivel', 'Não há nada à espera de resposta.');
  const custo = custoDaResposta66(v, o);
  return !custo || cabeNoCaixaEBolso(v, n, custo) ? PERMITIDO : bloqueio('requisito', `Custa ${fmt(custo)}, mais do que há no caixa e com você.`);
}
export function fazerRival66(v: Vida, resposta: string): string {
  const n = negocioAberto(v)!, { x, l } = lanceAberto66(v)!, o = l.respostas.find(q => q.id === resposta)!;
  const custo = custoDaResposta66(v, o);
  if (custo) pagarPeloCaixa(v, n, custo);
  const texto = o.faz(mao(v, n, x));
  x.ultima = { lance: l.id, resposta, t: v.t };
  x.lance = undefined;
  x.historia = [...x.historia, { t: v.t, texto }].slice(-12);
  escrever(v, { texto: `${x.nome} ${l.titulo}. ${texto}`, relevancia: x.fim !== undefined ? 'biografia' : 'cotidiano', tema: 'trabalho', escolha: true });
  return texto;
}

/** O lance seguinte olha para a sua última resposta: preço que funcionou se repete; o que você cobriu vira outra coisa. */
function proximoLance(v: Vida, n: Negocio, x: Rival66): Lance66 | undefined {
  const cabem = LANCES66.filter(l => !l.cabe || l.cabe(v, n, x));
  const quer = (id: string) => cabem.find(l => l.id === id);
  if (x.forca <= 25) return quer('aperto');
  const u = x.ultima, r = rngDe(v.id, 'lance66', x.t, v.t);
  if (x.humor >= 65 && u?.lance !== 'tregua') return quer('tregua');
  if (u?.lance === 'preco' && u.resposta === 'deixar' && r.chance(0.6)) return quer('preco');
  if (u?.lance === 'preco' && u.resposta === 'igualar') return quer('funcionario') ?? quer('copia');
  if (u?.resposta === 'advertir') return quer('boato') ?? quer('preco');
  const outros = cabem.filter(l => l.id !== u?.lance && l.id !== 'aperto');
  return outros.length ? r.pick(outros) : undefined;
}
/** A frase que liga este lance ao que você fez da última vez. */
export function lembranca66(x: Rival66): string | undefined {
  const u = x.ultima;
  if (!u) return undefined;
  const l = LANCES66.find(q => q.id === u.lance), o = l?.respostas.find(q => q.id === u.resposta);
  return l && o ? `Da última vez (${anoDe(u.t)}), ${x.nome} ${l.titulo}; a sua resposta foi "${o.texto.charAt(0).toLowerCase()}${o.texto.slice(1)}".` : undefined;
}

/** Depois do ano do negócio. */
export function anoDoRival66(v: Vida): void {
  const n = negocioAberto(v);
  if (!n || n.ficouEm) return;
  let x = rivalDe66(v);
  const r = rngDe(v.id, 'ano_rival66', n.tInicio, v.t);
  if (!x) {
    const antigo = n.rival66, veio = [n.concorrente, v.fatos['neg53_concorrente']].some(t => t !== undefined && t >= n.tInicio && t > (antigo?.fim ?? -1));
    const anos = (v.t - Math.max(n.tInicio, antigo?.fim ?? 0)) / 12;
    if (!veio && !(anos >= 3 && nivelDeOferta(v.moradia.municipioId) >= 2 && r.chance(0.2))) return;
    const genero = r.chance(0.5) ? 'feminino' as const : 'masculino' as const;
    const nomes = (NOMES[presencaDe(n)] ?? NOMES.rua).filter(q => q !== antigo?.nome && !n.nome.includes(q));
    x = n.rival66 = { nome: r.pick(nomes), genero, dono: sortearNome(r, genero, anoDe(v.t) - r.int(28, 55), paisDaVida(v)), t: v.t, forca: r.int(42, 58), humor: r.int(35, 55), historia: [] };
    x.historia.push({ t: v.t, texto: 'Apareceu no seu caminho.' });
    escrever(v, { texto: `O concorrente ${em(n.nome).replace(/^n/, 'd')} tem nome: ${x.nome}, de ${x.dono}.`, relevancia: 'cotidiano', tema: 'trabalho' });
    return;
  }
  // Um ano sem resposta vale como deixar passar (a última saída de cada lance é a que não custa nada).
  if (x.lance && v.t - x.lance.t >= 12) {
    const l = LANCES66.find(q => q.id === x!.lance!.id), nada = l?.respostas.find(q => q.id === 'calar' || q.id === 'deixar' || q.id === 'esperar' || q.id === 'recusar');
    if (l && nada) {
      const m = mao(v, n, x);
      // Sem resposta, ninguém é tirado da equipe à revelia: só a força muda.
      const texto = l.id === 'funcionario' ? 'Você não respondeu, e a oferta venceu.' : nada.faz(m);
      x.historia = [...x.historia, { t: v.t, texto }].slice(-12);
      x.ultima = { lance: l.id, resposta: nada.id, t: v.t };
    }
    x.lance = undefined;
    if (x.fim !== undefined) return;
  }
  x.forca = clamp(x.forca + (50 - x.forca) * 0.05 + r.normal() * 4 - ((n.reputacao ?? 40) >= 65 ? 2 : 0));
  const d = clamp(Math.round((50 - x.forca) / 22), -2, 2);
  if (d > 0 || (d < 0 && n.estado === 'firme' && n.clientela > 55)) mao(v, n, x).movimento(d);
  // Negócio apertado não recebe lance: a hora ruim já tem as decisões dela, e o rival não empurra ninguém para fora.
  if (!x.lance && n.estado !== 'apertado' && !n.anosNoVermelho && (n.caixa ?? 0) >= valor66(v, 3000) && v.t - Math.max(x.t, x.ultima?.t ?? 0) >= 18 && r.chance(0.6)) {
    const l = proximoLance(v, n, x);
    if (l) x.lance = { id: l.id, t: v.t, ...(l.id === 'funcionario' ? { alvo: r.pick(n.equipe!).pessoaId } : {}) };
  }
}
ESPERAS58.push(v => { const a = lanceAberto66(v); return a ? { id: `rival66:${a.x.t}:${a.x.lance!.t}`, titulo: `${a.x.nome} ${a.l.titulo}`, onde: 'Carreira › Trabalho › o seu negócio' } : undefined; });
