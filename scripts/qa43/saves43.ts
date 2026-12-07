/** VIDA 43 · saves de QA visual (o técnico em duas épocas, a campanha em duas épocas, o negócio, a empresa). Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import { writeFileSync, mkdirSync } from 'fs';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { garantirFrente } from '../../src/motor/sistemas/frentes';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { aceitarPropostaDeTecnico, passagemAtual, processarTecnico } from '../../src/motor/sistemas/tecnico';
import { entrarNaPolitica, proximaEleicao, registrarCandidatura } from '../../src/motor/sistemas/politica';
import { abrirNegocio, contratarFuncionario } from '../../src/motor/sistemas/negocio';
import { abrirEmpresa } from '../../src/motor/sistemas/empresas';
import { planos43, tec43De, trocas43 } from '../../src/motor/v43/tecnico/tecnico43';
import { escolhasDaData43, pol43De } from '../../src/motor/v43/politica/campanha43';
import { empresasAtivas43, emp43De, escolhasDoMarco43 } from '../../src/motor/v43/empresa/empresa43';
import { garantirMesa43 } from '../../src/motor/v43/mesa43';
import type { Vida } from '../../src/motor/tipos';

const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
const limpar = (v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; return v; };
const gravar = (n: string, v: Vida) => writeFileSync(`${pasta}/${n}.json`, JSON.stringify(limpar(v)));

function tecnico(ano: number, s: number): Vida {
  let v = transacao(noAno(adulto(46, { semente: s, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), ano), (x, r) => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined; x.caminhos.oportunidades = [];
    garantirFrente(x, 'futebol');
    x.trabalho.experiencia['treino'] = 48;
    contratar(x, r, ocupacao('tecnico_futebol'), 'oportunidade');
    processarTecnico(x, r);
    const pr = x.caminhos.tecnico?.proposta;
    if (!passagemAtual(x) && pr) aceitarPropostaDeTecnico(x, r, pr.id);
    const p = passagemAtual(x)!;
    Object.assign(p, { clube: 'Flamengo', municipioId: 'rio-de-janeiro-rj', nivel: 4, pressao: 20, vestiario: 62, contratoAte: x.t + 120 });
    x.momento = null;
  }).vida;
  // Uma temporada inteira, e a seguinte com dois jogos e o terceiro no intervalo.
  const r = criarRng('qa43_tec');
  for (let k = 0; k < 2; k++) {
    const x = tec43De(v)!;
    const n = k === 1 ? 2 : x.jogos.length;
    for (const j of x.jogos.slice(0, n)) {
      v = tenta(v, P({ o: 'tecnico43', acao: 'plano', id: j.id, plano: r.pick(planos43(tec43De(v)!, j)).id }));
      const jj = tec43De(v)!.jogos.find(y => y.id === j.id)!;
      v = tenta(v, P({ o: 'tecnico43', acao: 'intervalo', id: j.id, troca: r.pick(trocas43(jj)).id }));
    }
    if (k === 1) { const j = tec43De(v)!.jogos[2]; v = tenta(v, P({ o: 'tecnico43', acao: 'plano', id: j.id, plano: 'pressao' })); }
    if (k === 0) { garantirMesa43(v); for (const m of [...(v.c43?.mesa ?? [])]) v = tenta(v, P({ o: 'mesa43', acao: 'responder', id: m.id, resposta: m.opcoes[0].id })); v = transacao(v, x => { const p = passagemAtual(x)!; p.pressao = 0; p.contratoAte = x.t + 120; }).vida; v = viver(v, 1); if (!tec43De(v)) throw new Error(`sem técnico depois do ano (${ano}): ${v.trabalho.atual?.ocupacaoId} ${JSON.stringify(v.caminhos.tecnico?.passagens.map(p => [p.clube, p.saida, p.ate]))}`); }
  }
  garantirMesa43(v);
  return v;
}

function politico(ano: number, s: number, cargo: 'vereador' | 'prefeito'): Vida {
  let v = transacao(noAno(adulto(42, { semente: s, municipioId: 'recife-pe' }), ano), x => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    const p = entrarNaPolitica(x, 'comunidade');
    p.partido = 'PSD'; p.tFiliacao = x.t - 60; p.apoio = 55; p.reputacao = 48; p.desgaste = 8; p.fase = 'filiado';
    x.fatos['pol_partido_porte'] = 1;
    const e = proximaEleicao(x.t, 'municipal');
    const i = x.t - x.eu.tNasc; x.t = e.t - 4; x.eu.tNasc = x.t - i;
    registrarCandidatura(x, cargo, e.t);
    x.momento = null;
  }).vida;
  const r = criarRng('qa43_pol');
  for (const d of pol43De(v)!.datas.slice(0, 3)) { const x = pol43De(v)!; v = tenta(v, P({ o: 'campanha43', acao: 'data', id: d.id, escolha: r.pick(escolhasDaData43(v, x, d)).id })); }
  garantirMesa43(v);
  return v;
}

function dono(ano: number, s: number, empresa: boolean): Vida {
  let v = transacao(noAno(adulto(44, { semente: s, municipioId: 'belo-horizonte-mg' }), ano), (x, r) => {
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    x.financas.conta += 900_000;
    abrirNegocio(x, criarRng(s), 'lanchonete');
    contratarFuncionario(x, r, 'experiente');
    if (empresa) abrirEmpresa(x, 'restaurante', false);
    x.momento = null;
  }).vida;
  if (empresa) v = viver(v, 1);
  const r = criarRng('qa43_dono');
  for (let k = 0; k < 2; k++) {
    for (const a of empresasAtivas43(v)) {
      const x = emp43De(v, a.chave)!;
      for (const m of x.marcos.slice(0, k === 1 ? 2 : 5)) v = tenta(v, P({ o: 'empresa43', chave: a.chave, acao: 'marco', id: m.id, escolha: r.pick(escolhasDoMarco43(m)).id }));
    }
    if (k === 0) v = viver(v, 1);
  }
  garantirMesa43(v);
  return v;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  gravar('tecnico43', tecnico(2021, 4301));
  gravar('tecnico1966', tecnico(1966, 4302));
  gravar('campanha43', politico(2019, 4303, 'vereador'));
  gravar('campanha1978', politico(1975, 4304, 'prefeito'));
  gravar('negocio43', dono(2021, 4305, false));
  gravar('empresa1990', dono(1989, 4306, true));
  console.log('ok');
}
main().catch(e => { console.error(e); process.exit(1); });
