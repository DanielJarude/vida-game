/**
 * VIDA 66 · A BRAÇADEIRA COM FUNÇÃO. Quem dá e tira a capitania continua sendo `esporte.capitaniaDoClube`. Aqui, o que o
 * capitão faz no ano: a briga do vestiário, um pedido à diretoria e o salário que o clube atrasou (em dinheiro de verdade).
 * A moral, a confiança e as relações são as do vestiário da `v42`, que já pesam na nota dos jogos (`notaDoGrupo42`).
 */
import type { Vida } from '../../tipos';
import type { Esp42, Pessoa42 } from '../../v42/tipos42';
import type { Faixa66 } from './tipos66';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { dinheiro } from '../../texto';
import { doClube, oClube } from '../../dados/clubes';
import { perfilDe } from '../../sistemas/perfisEsportivos';
import { lancar } from '../../sistemas/extrato';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { rodizio53 } from '../../v53/vistos53';
import { anoTemporada42, mudar, vivos42 } from '../../v42/comum42';
import { atletaAtivo42, esp42De } from '../../v42/esporte/temporada42';
import { sincronizar42 } from '../../v42/esporte/torcida42';
// O fechamento do ano do vestiário se registra antes deste (a ordem dos ganchos é a do registro).
import '../../v42/esporte/esporte42';
import { cap66 } from './comum66';

export type Lado66 = 'ouvir' | 'a' | 'b' | 'tecnico';
export type Pauta66 = 'estrutura' | 'premio' | 'jovem';
export type Cobranca66 = 'negociar' | 'imprensa' | 'greve';
export type OpCapitao66 =
  | { o: 'capitao66'; acao: 'mediar'; lado: Lado66 }
  | { o: 'capitao66'; acao: 'diretoria'; pauta: Pauta66 }
  | { o: 'capitao66'; acao: 'salario'; como: Cobranca66 };

const ehTecnico = (p: Pessoa42) => /técnico|coach/.test(p.papel);

/** O capitão de agora, com o vestiário dele. */
export function capitaoDe66(v: Vida): { x: Esp42; clube: string; f: Faixa66 } | undefined {
  const e = v.caminhos.esporte;
  if (!e?.capitao || e.fase !== 'profissional' || e.capitao.clube !== e.clube || !perfilDe(e.modalidade).coletivo || !atletaAtivo42(v)) return undefined;
  const f = v.esp66?.faixa;
  return { x: esp42De(v)!, clube: e.clube, f: f && f.clube === e.clube ? f : { clube: e.clube, desde: e.capitao.desde, feitas: {}, historia: [] } };
}
const gravar = (v: Vida, c: { f: Faixa66 }): Faixa66 => ((v.esp66 ??= {}).faixa = c.f);

const MOTIVOS = [
  'por causa de uma entrada dura no treino', 'por uma conversa vazada para a imprensa', 'por quem bate as cobranças do time', 'por uma brincadeira que passou do ponto na concentração',
  'por causa de um atraso que virou multa para todos', 'por uma reclamação feita na frente do técnico', 'pelo lugar no ônibus, que nunca é só o lugar no ônibus'
];
/** A briga do ano no vestiário: dois nomes do grupo (os mesmos o ano inteiro) e o motivo. */
export function brigaDoAno66(v: Vida, x: Esp42): { a: Pessoa42; b: Pessoa42; motivo: string } | undefined {
  const g = vivos42(x.grupo).filter(p => !ehTecnico(p));
  if (g.length < 2) return undefined;
  const ano = anoTemporada42(v), r = rngDe(v.id, 'capitao66_briga', ano);
  const i = Math.floor(r.next() * g.length), j = (i + 1 + Math.floor(r.next() * (g.length - 1))) % g.length;
  // Os motivos andam em ordem embaralhada pela vida: sete anos sem repetir.
  const passo = 1 + Math.floor(rngDe(v.id, 'capitao66_passo').next() * (MOTIVOS.length - 1));
  return { a: g[i], b: g[j], motivo: MOTIVOS[(ano * passo) % MOTIVOS.length] };
}

const PAUTAS: Record<Pauta66, { nome: string; sobre: string }> = {
  estrutura: { nome: 'Pedir melhoria no centro de treinamento', sobre: 'Se aceitarem, o grupo inteiro se aproxima e a saúde agradece.' },
  premio: { nome: 'Pedir prêmio por campanha', sobre: 'Se aceitarem, terminar entre os quatro primeiros paga um salário a mais para você.' },
  jovem: { nome: 'Pedir contrato melhor para quem está subindo da base', sobre: 'Se aceitarem, a pessoa mais nova do grupo não esquece.' }
};
export const PAUTAS66 = PAUTAS;
const COBRANCAS: Record<Cobranca66, { nome: string; chance: number; parte: number; falha: number; sobre: string }> = {
  negociar: { nome: 'Negociar um acordo por escrito', chance: 0.75, parte: 0.8, falha: 0.4, sobre: 'O clube paga 80%; se enrolar, 40%. Sem briga com ninguém.' },
  imprensa: { nome: 'Contar à imprensa', chance: 0.6, parte: 1, falha: 0.4, sobre: 'O clube paga tudo; se resistir, 40%. A diretoria e o técnico se afastam nos dois casos.' },
  greve: { nome: 'Parar os treinos com o elenco', chance: 0.65, parte: 1, falha: 0.25, sobre: 'O clube paga tudo; se resistir, 25%. O grupo se une; a torcida se divide.' }
};
export const COBRANCAS66 = COBRANCAS;
/** O capitão que o grupo segue consegue mais: a moral pesa em todas as conversas. */
export const chanceDaPauta66 = (v: Vida, x: Esp42, p: Pauta66) => Math.round(clamp((p === 'jovem' ? 0.5 : p === 'estrutura' ? 0.4 : 0.35) + (x.moral - 50) / 160 + ((v.caminhos.esporte?.reputacao ?? 50) - 55) / 200, 0.1, 0.85) * 100) / 100;
export const chanceDaCobranca66 = (x: Esp42, c: Cobranca66) => Math.round(clamp(COBRANCAS[c].chance + (x.moral - 50) / 200, 0.2, 0.9) * 100) / 100;
export const chanceDeMediar66 = (x: Esp42) => Math.round(clamp(0.55 + (x.moral - 50) / 130, 0.2, 0.9) * 100) / 100;

export function dispCapitao66(v: Vida, op: OpCapitao66): Veredito {
  const c = capitaoDe66(v);
  if (!c) return bloqueio('requisito', 'Só para quem usa a braçadeira no clube de agora.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const ano = anoTemporada42(v);
  if (op.acao === 'salario') {
    if (!COBRANCAS[op.como]) return bloqueio('impossivel', 'Esse jeito não existe.');
    return c.f.atraso ? PERMITIDO : bloqueio('impossivel', 'O clube está em dia.');
  }
  if (c.f.feitas[op.acao] === ano) return bloqueio('incompativel', op.acao === 'mediar' ? 'A briga deste ano já passou pela sua mão.' : 'Uma pauta por temporada: a deste ano já foi.');
  if (op.acao === 'mediar') return !['ouvir', 'a', 'b', 'tecnico'].includes(op.lado) || !brigaDoAno66(v, c.x) ? bloqueio('impossivel', 'Não há o que mediar.') : PERMITIDO;
  if (!PAUTAS[op.pauta]) return bloqueio('impossivel', 'Essa pauta não existe.');
  if (op.pauta === 'jovem' && !vivos42(c.x.grupo).some(p => /jovem/.test(p.papel))) return bloqueio('impossivel', 'Não há ninguém da base no grupo agora.');
  return PERMITIDO;
}

const todos = (x: Esp42, n: number) => { for (const p of vivos42(x.grupo)) if (!ehTecnico(p)) p.relacao = mudar(p.relacao, n); };
const deTecnico = (x: Esp42, n: number) => { const t = vivos42(x.grupo).find(ehTecnico); if (t) t.relacao = mudar(t.relacao, n); x.confianca = mudar(x.confianca, n); };

export function fazerCapitao66(v: Vida, op: OpCapitao66): string {
  const c = capitaoDe66(v)!, { x } = c, f = gravar(v, c), ano = anoTemporada42(v);
  const fica = (texto: string) => { f.historia.push({ ano, texto }); if (f.historia.length > 12) f.historia.splice(0, f.historia.length - 12); return texto; };
  if (op.acao === 'mediar') {
    const { a, b } = brigaDoAno66(v, x)!;
    f.feitas['mediar'] = ano;
    if (op.lado === 'tecnico') {
      deTecnico(x, 4); x.moral = mudar(x.moral, -5);
      return fica(`Você levou o caso ao técnico. ${a.nome} e ${b.nome} pagaram multa, e o grupo achou que isso se resolvia ali dentro.`);
    }
    if (op.lado === 'ouvir') {
      if (rngDe(v.id, 'capitao66_mediar', ano).chance(chanceDeMediar66(x))) {
        a.relacao = mudar(a.relacao, 7); b.relacao = mudar(b.relacao, 7); x.moral = mudar(x.moral, 6);
        return fica(rodizio53(v, 'capitao66_paz', [`Porta fechada, meia hora, sem técnico. ${a.nome} e ${b.nome} saíram se falando.`, `Você pôs ${a.nome} e ${b.nome} na mesma dupla de treino a semana inteira. Na sexta, já riam.`, `${a.nome} pediu desculpa primeiro; ${b.nome} demorou um dia. Bastou.`]));
      }
      x.moral = mudar(x.moral, -3); a.relacao = mudar(a.relacao, -3); b.relacao = mudar(b.relacao, -3);
      return fica(`${a.nome} e ${b.nome} ouviram você e continuaram sem se falar. O vestiário ficou com dois cantos.`);
    }
    const [sim, nao] = op.lado === 'a' ? [a, b] : [b, a];
    sim.relacao = mudar(sim.relacao, 12); nao.relacao = mudar(nao.relacao, -14); x.moral = mudar(x.moral, 1);
    f.contra = { id: nao.id, nome: nao.nome, ano };
    return fica(`Você deu razão a ${sim.nome} na frente do grupo. ${nao.nome} não discutiu; só parou de olhar para você.`);
  }
  if (op.acao === 'diretoria') {
    f.feitas['diretoria'] = ano;
    if (!rngDe(v.id, 'capitao66_diretoria', op.pauta, ano).chance(chanceDaPauta66(v, x, op.pauta))) {
      x.moral = mudar(x.moral, 1);
      return fica(rodizio53(v, 'capitao66_nega', [`A diretoria ofereceu café e disse que o orçamento do ano estava fechado. O grupo soube que você foi.`, `"Ano que vem a gente conversa", disse a diretoria. O elenco agradeceu a tentativa.`, `A resposta ${doClube(c.clube)} foi não, com um gráfico para explicar.`]));
    }
    if (op.pauta === 'estrutura') { todos(x, 5); x.moral = mudar(x.moral, 6); v.corpo.saude = clamp(v.corpo.saude + 2); return fica('Dois meses depois, a sala de recuperação foi reformada. Ninguém no grupo esqueceu quem pediu.'); }
    if (op.pauta === 'premio') {
      const valor = Math.round((v.trabalho.atual?.salario ?? 0) / 100) * 100;
      f.premio = { ano, valor }; x.moral = mudar(x.moral, 5); todos(x, 3);
      return fica(`A diretoria aceitou: terminar entre os quatro primeiros paga ${dinheiro(valor)} para você, e o proporcional para cada um.`);
    }
    const j = vivos42(x.grupo).find(p => /jovem/.test(p.papel))!;
    j.relacao = mudar(j.relacao, 20); x.moral = mudar(x.moral, 4);
    return fica(`${j.nome} assinou um contrato de verdade e ligou para casa do estacionamento. Depois, ligou para você.`);
  }
  const d = f.atraso!, k = COBRANCAS[op.como], sim = rngDe(v.id, 'capitao66_salario', op.como, d.ano).chance(chanceDaCobranca66(x, op.como));
  const pago = Math.round(d.valor * (sim ? k.parte : k.falha));
  v.financas.conta += pago; lancar(v, `Salário atrasado ${doClube(c.clube)}`, 'renda', pago);
  f.atraso = undefined;
  if (op.como === 'negociar') x.moral = mudar(x.moral, sim ? 5 : 1);
  else if (op.como === 'imprensa') { deTecnico(x, -6); x.moral = mudar(x.moral, sim ? 6 : 0); }
  else { todos(x, 5); x.moral = mudar(x.moral, sim ? 8 : 3); x.torcida = mudar(x.torcida, sim ? -2 : -6); sincronizar42(x); deTecnico(x, -3); }
  const texto = `${op.como === 'negociar' ? 'Você sentou com a diretoria em nome do elenco' : op.como === 'imprensa' ? 'Você contou à imprensa quantos meses o clube devia' : 'Você parou os treinos junto com o elenco'}. ${sim ? `${cap66(oClube(c.clube))} pagou ${k.parte === 1 ? 'tudo' : 'quase tudo'}` : `${cap66(oClube(c.clube))} enrolou e pagou uma parte`}: ${dinheiro(pago)} dos ${dinheiro(d.valor)} que eram seus.`;
  escrever(v, { texto: `Como líder do elenco, cobrou o salário atrasado ${doClube(c.clube)}: ${sim ? 'o clube pagou' : 'veio só uma parte'}.`, relevancia: 'biografia', tema: 'trabalho', tom: sim ? 'bom' : undefined, escolha: true });
  return fica(texto);
}

/** O ano do capitão: o prêmio, quem ficou contrariado, o atraso sem cobrança, e o atraso novo (só clubes de divisão abaixo da elite). */
export function anoDoCapitao66(v: Vida): void {
  const f = v.esp66?.faixa, e = v.caminhos.esporte;
  const c = capitaoDe66(v);
  const ano = anoTemporada42(v), fechou = ano - 1;
  if (f && (!c || f.clube !== c.clube)) { delete v.esp66!.faixa; if (!c) return; }
  if (!c || !e) return;
  const t = e.temporadas?.[e.temporadas.length - 1];
  const g = gravar(v, c);
  const conta = (texto: string, tom?: 'bom' | 'ruim') => { g.historia.push({ ano: fechou, texto }); if (g.historia.length > 12) g.historia.shift(); escrever(v, { texto, relevancia: 'cotidiano', tema: 'trabalho', tom }); };
  if (g.premio && g.premio.ano <= fechou) {
    if (t && t.ano === g.premio.ano && t.colocacao <= 4) { v.financas.conta += g.premio.valor; lancar(v, 'Prêmio por campanha', 'renda', g.premio.valor); conta(`A campanha pagou o prêmio que você tinha negociado: ${dinheiro(g.premio.valor)}.`, 'bom'); }
    g.premio = undefined;
  }
  if (g.contra && g.contra.ano <= fechou) {
    const p = vivos42(c.x.grupo).find(y => y.id === g.contra!.id);
    if (p) {
      if (p.relacao >= 45) { c.x.moral = mudar(c.x.moral, 2); conta(`${p.nome} procurou você para dizer que a briga do ano passado estava esquecida.`, 'bom'); }
      else { c.x.moral = mudar(c.x.moral, -5); conta(`${p.nome} cobrou, na frente do grupo, o dia em que você deu razão ao outro lado.`, 'ruim'); }
    }
    g.contra = undefined;
  }
  // Ninguém cobrou no ano: o clube paga metade e considera o assunto encerrado.
  if (g.atraso) {
    const pago = Math.round(g.atraso.valor / 2);
    v.financas.conta += pago; lancar(v, 'Salário atrasado do clube', 'renda', pago);
    c.x.moral = mudar(c.x.moral, -6);
    conta(`Sem cobrança, o clube pagou metade do atrasado (${dinheiro(pago)}) e deu o assunto por encerrado. O elenco esperava mais de quem usa a braçadeira.`, 'ruim');
    g.atraso = undefined;
    return;
  }
  const emp = v.trabalho.atual, r = rngDe(v.id, 'capitao66_atraso', ano);
  if (!emp || e.emprestimo || e.nivel >= 4 || !r.chance([0, 0.3, 0.22, 0.12][e.nivel])) return;
  const meses = 2 + Math.floor(r.next() * 2);
  const valor = Math.min(Math.round(emp.salario * meses / 10) * 10, Math.max(0, Math.round(v.financas.conta / 10) * 10));
  if (valor < emp.salario / 2) return;
  v.financas.conta -= valor; lancar(v, 'Salário que o clube não pagou', 'despesa', -valor);
  g.atraso = { ano, meses, valor };
  conta(`${cap66(oClube(c.clube))} fechou o ano devendo ${meses} meses de salário ao elenco (${dinheiro(valor)} eram seus). O grupo olhou para a braçadeira.`, 'ruim');
}

registrarExtra38(['capitao66'], dispCapitao66 as never, fazerCapitao66 as never);
registrarGanchoDoAno39(anoDoCapitao66);
