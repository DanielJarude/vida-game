/**
 * VIDA 43 · simulação do técnico (os cinco jogos com plano e intervalo), da campanha (as cinco datas) e do dono (os
 * cinco marcos), em três épocas, com escolhas aleatórias — e grupos de controle que não decidem nada. Conta quedas,
 * números inválidos, o que os jogos somaram, a torcida, demissões, eleições ganhas, negócios que sobreviveram.
 *
 *   npx esbuild scripts/sim/vida43.ts --bundle --platform=node --outfile=<scratch>/v43.cjs && N=8 node <scratch>/v43.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng, type Rng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { garantirFrente } from '../../src/motor/sistemas/frentes';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { aceitarPropostaDeTecnico, passagemAtual, processarTecnico } from '../../src/motor/sistemas/tecnico';
import { entrarNaPolitica, podeConcorrer, proximaEleicao, registrarCandidatura } from '../../src/motor/sistemas/politica';
import { abrirNegocio } from '../../src/motor/sistemas/negocio';
import { abrirEmpresa } from '../../src/motor/sistemas/empresas';
import { planos43, statusTorcidaTec43, tec43De, trocas43 } from '../../src/motor/v43/tecnico/tecnico43';
import { escolhasDaData43, pol43De } from '../../src/motor/v43/politica/campanha43';
import { empresasAtivas43, emp43De, escolhasDoMarco43 } from '../../src/motor/v43/empresa/empresa43';
import { garantirMesa43 } from '../../src/motor/v43/mesa43';
import type { CargoEletivo, Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 8);
const ANOS = Number(process.env.ANOS ?? 8);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };

interface Conta { vidas: number; anos: number; quedas: string[]; invalidos: string[]; feitos: Record<string, number>; acoes: Record<string, number>; somas: number[] }
const conta = (): Conta => ({ vidas: 0, anos: 0, quedas: [], invalidos: [], feitos: {}, acoes: {}, somas: [] });
const somar = (c: Conta, k: string, n = 1) => { c.feitos[k] = (c.feitos[k] ?? 0) + n; };
function numerosValidos(x: unknown, caminho: string, erros: string[]) {
  if (typeof x === 'number') { if (!Number.isFinite(x)) erros.push(caminho); return; }
  if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) numerosValidos(y, `${caminho}.${k}`, erros);
}
const fazer = (c: Conta, v: Vida, a: Acao): Vida => {
  if (!podeTentar(disponibilidade(v, a))) return v;
  const op = (a as unknown as { op: { o: string; acao: string } }).op;
  c.acoes[`${op.o}:${op.acao}`] = (c.acoes[`${op.o}:${op.acao}`] ?? 0) + 1;
  return executar(v, a).vida;
};
function mesa(c: Conta, v: Vida, r: Rng, area: string): Vida {
  garantirMesa43(v);
  for (const s of [...(v.c43?.mesa ?? [])]) if (s.area === area) v = fazer(c, v, P({ o: 'mesa43', acao: 'responder', id: s.id, resposta: r.pick(s.opcoes).id }));
  return v;
}

/* ------------------------------------------------------------------ o técnico */

function tecnico(ano: number, s: number, grande: boolean): Vida {
  return transacao(noAno(adulto(45, { semente: 4300 + s, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), ano), (x, r) => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined; x.caminhos.oportunidades = [];
    garantirFrente(x, 'futebol');
    x.trabalho.experiencia['treino'] = 48;
    contratar(x, r, ocupacao('tecnico_futebol'), 'oportunidade');
    processarTecnico(x, r);
    const pr = x.caminhos.tecnico?.proposta;
    if (!passagemAtual(x) && pr) aceitarPropostaDeTecnico(x, r, pr.id);
    const p = passagemAtual(x);
    if (p && grande) Object.assign(p, { clube: 'Flamengo', municipioId: 'rio-de-janeiro-rj', nivel: 4, pressao: 10, vestiario: 60, contratoAte: x.t + 120 });
    x.momento = null;
  }).vida;
}

function anoDoTecnico(c: Conta, v: Vida, r: Rng): Vida {
  const x = tec43De(v);
  if (!x) return v;
  for (const j of x.jogos) {
    if (j.feito) continue;
    v = fazer(c, v, P({ o: 'tecnico43', acao: 'plano', id: j.id, plano: r.pick(planos43(tec43De(v)!, j)).id }));
    const jj = tec43De(v)!.jogos.find(y => y.id === j.id)!;
    if (jj.meio) v = fazer(c, v, P({ o: 'tecnico43', acao: 'intervalo', id: j.id, troca: r.pick(trocas43(jj)).id }));
  }
  const y = tec43De(v)!;
  for (const e of ['conversar', 'capitao', 'barrar', 'promover', 'reuniao']) if (r.chance(0.35)) {
    const alvo = e === 'promover' ? y.elenco.find(a => a.papel === 'garoto da base' && a.saiu === undefined)?.id : e === 'conversar' ? r.pick([...y.elenco, ...y.staff]).id : r.pick(y.elenco.filter(a => a.saiu === undefined)).id;
    v = fazer(c, v, P({ o: 'tecnico43', acao: 'elenco', elenco: e, alvo }));
  }
  for (const t of ['coletiva', 'dedicar', 'responder']) if (r.chance(0.35)) v = fazer(c, v, P({ o: 'tecnico43', acao: 'torcida', torcida: t }));
  return mesa(c, v, r, 'tecnico');
}

function rodarTecnico(nome: string, ano: number, grande: boolean, decide: boolean): Conta {
  const c = conta();
  for (let s = 1; s <= N; s++) {
    let v = tecnico(ano, s, grande);
    const r = criarRng(`${nome}_${s}`);
    c.vidas++;
    try {
      for (let k = 0; k < ANOS && !v.morte; k++) {
        if (decide) v = anoDoTecnico(c, v, r);
        const antes = v.caminhos.tecnico?.passagens.length ?? 0;
        v = viver(v, 1);
        c.anos++;
        if ((v.caminhos.tecnico?.passagens.length ?? 0) > antes || v.caminhos.tecnico?.passagens.some(p => p.saida === 'demissao' && p.ate !== undefined && v.t - p.ate < 12)) somar(c, 'trocou_ou_caiu');
        const l = v.c43?.tec?.livro.filter(y => y.linhas.length).slice(-1)[0];
        if (l?.soma !== undefined && l.ano === Math.floor((v.t - 6) / 12)) c.somas.push(l.soma);
      }
      const erros: string[] = [];
      numerosValidos(v.c43, 'c43', erros);
      if (!Number.isFinite(v.financas.conta)) erros.push('conta');
      if (erros.length) c.invalidos.push(`${nome} ${s}: ${erros.slice(0, 3).join(', ')}`);
      const x = v.c43?.tec;
      if (x) { somar(c, `torcida_${statusTorcidaTec43(x.torcida)}`); somar(c, 'saidas_elenco', x.elenco.filter(a => a.saiu !== undefined).length); }
      else somar(c, 'sem_banco_no_fim');
      const dem = v.caminhos.tecnico?.passagens.filter(p => p.saida === 'demissao').length ?? 0;
      somar(c, 'demissoes', dem);
      somar(c, 'titulos', v.caminhos.tecnico?.passagens.reduce((t, p) => t + p.temporadas.reduce((u, y) => u + (y.titulos?.length ?? 0), 0), 0) ?? 0);
      somar(c, 'marcas', v.c43?.marcas.length ?? 0);
    } catch (e) {
      c.quedas.push(`${nome} ${s}: ${(e as Error).stack?.split('\n').slice(0, 4).join(' | ')}`);
    }
  }
  return c;
}

/* ------------------------------------------------------------------ a campanha */

function politico(ano: number, s: number): Vida {
  return transacao(noAno(adulto(40, { semente: 4400 + s, municipioId: s % 2 ? 'recife-pe' : 'campinas-sp' }), ano), x => {
    const p = entrarNaPolitica(x, 'comunidade');
    p.partido = 'PSD'; p.tFiliacao = x.t - 48; p.apoio = 40 + (s % 4) * 8; p.reputacao = 35 + (s % 3) * 10; p.desgaste = 10; p.fase = 'filiado';
    x.fatos['pol_partido_porte'] = 1;
    x.momento = null;
  }).vida;
}

function rodarCampanha(nome: string, ano: number, decide: boolean): Conta {
  const c = conta();
  for (let s = 1; s <= N; s++) {
    let v = politico(ano, s);
    const r = criarRng(`${nome}_${s}`);
    c.vidas++;
    try {
      for (let k = 0; k < 3 && !v.morte; k++) {
        const e = proximaEleicao(v.t, 'municipal');
        const cargo: CargoEletivo = v.caminhos.politica?.historico.some(h => h.resultado === 'eleito') ? 'prefeito' : 'vereador';
        v = transacao(v, x => { const i = x.t - x.eu.tNasc; x.t = e.t - 4; x.eu.tNasc = x.t - i; x.momento = null; if (podeTentar(podeConcorrer(x, cargo, e.t))) registrarCandidatura(x, cargo, e.t); }).vida;
        if (!v.caminhos.politica?.campanha) { somar(c, 'nao_concorreu'); v = viver(v, 1); continue; }
        if (decide) {
          for (const eq of ['aproximar', 'contas']) if (r.chance(0.5)) { const x = pol43De(v)!; v = fazer(c, v, P({ o: 'campanha43', acao: 'equipe', equipe: eq, alvo: r.pick(x.equipe).id })); }
          for (const d of pol43De(v)?.datas ?? []) { const x = pol43De(v)!; v = fazer(c, v, P({ o: 'campanha43', acao: 'data', id: d.id, escolha: r.pick(escolhasDaData43(v, x, x.datas.find(y => y.id === d.id)!)).id })); }
          v = mesa(c, v, r, 'politica');
        }
        v = viver(v, 1);
        c.anos++;
        const h = v.caminhos.politica?.historico.filter(y => y.cargo === cargo).slice(-1)[0];
        if (h && h.t === e.t) somar(c, h.resultado === 'eleito' ? `eleito_${cargo}` : `derrotado_${cargo}`);
        const l = v.c43?.pol?.livro.filter(y => y.linhas.length).slice(-1)[0];
        if (l?.soma !== undefined) c.somas.push(l.soma);
        v = viver(v, 2);
      }
      const erros: string[] = [];
      numerosValidos(v.c43, 'c43', erros);
      if (erros.length) c.invalidos.push(`${nome} ${s}: ${erros.slice(0, 3).join(', ')}`);
    } catch (e) {
      c.quedas.push(`${nome} ${s}: ${(e as Error).stack?.split('\n').slice(0, 4).join(' | ')}`);
    }
  }
  return c;
}

/* ------------------------------------------------------------------ o dono */

function dono(ano: number, s: number): Vida {
  return transacao(noAno(adulto(38, { semente: 4500 + s, municipioId: 'belo-horizonte-mg' }), ano), x => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    x.financas.conta += 400_000;
    abrirNegocio(x, criarRng(4500 + s), s % 2 ? 'lanchonete' : 'salao');
    if (s % 3 === 0) abrirEmpresa(x, 'restaurante', false);
    x.momento = null;
  }).vida;
}

function rodarDono(nome: string, ano: number, decide: boolean): Conta {
  const c = conta();
  for (let s = 1; s <= N; s++) {
    let v = dono(ano, s);
    const r = criarRng(`${nome}_${s}`);
    c.vidas++;
    try {
      for (let k = 0; k < ANOS && !v.morte; k++) {
        if (decide) {
          for (const a of empresasAtivas43(v)) {
            for (const m of emp43De(v, a.chave)?.marcos ?? []) if (!m.feito) v = fazer(c, v, P({ o: 'empresa43', chave: a.chave, acao: 'marco', id: m.id, escolha: r.pick(escolhasDoMarco43(m)).id }));
            const x = emp43De(v, a.chave);
            if (x && r.chance(0.4)) v = fazer(c, v, P({ o: 'empresa43', chave: a.chave, acao: 'gente', gente: r.pick(['aproximar', 'renegociar', 'trocar_contador']), alvo: r.pick(x.gente).id }));
          }
          v = mesa(c, v, r, 'dono');
        }
        v = viver(v, 1);
        c.anos++;
      }
      const erros: string[] = [];
      numerosValidos(v.c43, 'c43', erros);
      if (!Number.isFinite(v.financas.conta)) erros.push('conta');
      if (erros.length) c.invalidos.push(`${nome} ${s}: ${erros.slice(0, 3).join(', ')}`);
      const n = v.caminhos.negocio;
      somar(c, n && n.estado !== 'fechado' ? 'negocio_aberto' : 'negocio_fechou');
      if (n && n.estado !== 'fechado') somar(c, 'clientela_soma', n.clientela);
      somar(c, 'empresas_ativas', empresasAtivas43(v).length);
      somar(c, 'marcas', v.c43?.marcas.length ?? 0);
      somar(c, 'livros', Object.values(v.c43?.emp ?? {}).reduce((t, x) => t + x.livro.filter(l => l.linhas.length).length, 0));
    } catch (e) {
      c.quedas.push(`${nome} ${s}: ${(e as Error).stack?.split('\n').slice(0, 4).join(' | ')}`);
    }
  }
  return c;
}

const media = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : NaN);

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  const res: Record<string, Conta> = {};
  for (const ano of [1968, 1996, 2021]) {
    res[`tecnico_grande_${ano}`] = rodarTecnico(`tg_${ano}`, ano, true, true);
    res[`tecnico_comum_${ano}`] = rodarTecnico(`tc_${ano}`, ano, false, true);
    res[`campanha_${ano}`] = rodarCampanha(`pc_${ano}`, ano, true);
    res[`dono_${ano}`] = rodarDono(`dn_${ano}`, ano, true);
  }
  res.tecnico_controle = rodarTecnico('tg_ctl', 2016, true, false);
  res.campanha_controle = rodarCampanha('pc_ctl', 2016, false);
  res.dono_controle = rodarDono('dn_ctl', 2016, false);
  let quedas = 0, inval = 0;
  for (const [k, c] of Object.entries(res)) {
    quedas += c.quedas.length; inval += c.invalidos.length;
    console.log(`\n== ${k}: ${c.vidas} vidas, ${c.anos} anos · quedas ${c.quedas.length} · inválidos ${c.invalidos.length}${c.somas.length ? ` · soma média ${media(c.somas).toFixed(2)} (min ${Math.min(...c.somas).toFixed(1)}, max ${Math.max(...c.somas).toFixed(1)})` : ''}`);
    for (const q of c.quedas.slice(0, 3)) console.log('  QUEDA', q);
    for (const q of c.invalidos.slice(0, 3)) console.log('  INVÁLIDO', q);
    console.log('  alcançado:', JSON.stringify(c.feitos));
    console.log('  ações:', Object.entries(c.acoes).sort((a, b) => b[1] - a[1]).map(([a, n]) => `${a}=${n}`).join(' '));
  }
  console.log(`\nTOTAL quedas ${quedas} · inválidos ${inval}`);
}
main().catch(e => { console.error(e); process.exit(1); });
