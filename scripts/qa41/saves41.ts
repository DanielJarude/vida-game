/** VIDA 41 · saves de QA visual. Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import { writeFileSync, mkdirSync } from 'fs';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { entrarNaPolitica } from '../../src/motor/sistemas/politica';
import { clubesAVenda, mercadoDoAno } from '../../src/motor/v20/clubes/clubes20';
import { jogosDoAno41, ETAPAS_CARAVANA41 } from '../../src/motor/v41/torcida/torcida41';
import type { Vida } from '../../src/motor/tipos';
const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const C = (oque: Record<string, unknown>): Acao => ({ tipo: 'clube20', oque } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const tenta = (v: Vida, a: Acao) => podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v;
const limpar = (v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; return v; };
const gravar = (n: string, v: Vida) => writeFileSync(`${pasta}/${n}.json`, JSON.stringify(limpar(v)));

async function main() {
  await carregarMundo(); definirPaisCorrente('BR');
  const r = criarRng('qa41');
  // 1. Dono de clube em 2014, dois anos de jogo.
  let d = noAno(adulto(40, { semente: 101, municipioId: 'campinas-sp' }), 2014); d.financas.conta = 4e8;
  const alvo = clubesAVenda(d, 'BR').filter(x => x.divisao === 4).sort((a, b) => a.preco - b.preco)[0];
  d = executar(d, C({ op: 'comprar', nome: alvo.nome, pais: 'BR' })).vida;
  for (let k = 0; k < 2; k++) { for (const m of d.clube20?.mesa31 ?? []) d = tenta(d, C({ op: 'responder', id: m.id, opcao: m.opcoes[0].id })); const m = mercadoDoAno(d); if (m[0]) d = tenta(d, C({ op: 'contratar', id: m[0].id, parcelar: true })); d = viver(d, 1); }
  gravar('dono41', d);
  // 2. Sócio que chega a presidente (Palmeiras), de 1995.
  let s = noAno(adulto(28, { semente: 206, municipioId: 'sao-paulo-sp' }), 1995); s.financas.conta = 2e6;
  s = executar(s, P({ o: 'socio41', acao: 'associar', clube: 'Palmeiras', pais: 'BR' })).vida;
  const AS = ['sede', 'social', 'grupo_situacao', 'candidatar_conselho', 'campanha_visitar', 'campanha_debate', 'campanha_alianca', 'votar_aprovar', 'discurso', 'aceitar_convite', 'pasta', 'candidatar_vice', 'candidatar_presidente', 'sucessao'];
  for (let k = 0; k < 30 && !(s.socio41?.cargo === 4); k++) { for (const a of AS) s = tenta(s, P({ o: 'socio41', acao: a })); s = viver(s, 1); }
  gravar('socio41', s);
  // 3. Torcida (Corinthians) em 2012, alguns anos com jogos, caravanas e brigas.
  let t = noAno(adulto(22, { semente: 303, municipioId: 'sao-paulo-sp' }), 2008); t.financas.conta = 3e5;
  t = executar(t, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
  for (let k = 0; k < 5; k++) {
    const x = t.torcida40; if (!x) break;
    for (const j of jogosDoAno41(t, x).slice(0, 4)) { t = tenta(t, j.casa ? P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: r.pick(['cantar', 'festa', 'provocar']) }) : P({ o: 'torcida41', acao: 'caravana', id: j.id })); for (const e of ETAPAS_CARAVANA41) t = tenta(t, P({ o: 'torcida41', acao: 'etapa', escolha: r.pick(e.opcoes).id })); }
    for (const a of t.torcida40?.t41?.alas ?? []) t = tenta(t, P({ o: 'torcida41', acao: 'ala', ala: a.id, modo: 'aproximar' }));
    t = tenta(t, P({ o: 'torcida40', acao: 'candidatar' }));
    t = viver(t, 1);
  }
  gravar('torcida41', t);
  // 4. Partido clandestino em 1970.
  let c = noAno(adulto(28, { semente: 404, municipioId: 'sao-paulo-sp' }), 1969); c.financas.conta = 5e5;
  c.caminhos.politica = undefined; c.anoAtual = { acoes: [] };
  const pc = entrarNaPolitica(c, 'estudantil'); pc.reputacao = 40; pc.apoio = 30;
  c = executar(c, P({ o: 'partido41', acao: 'fundar', sigla: 'PLV', nome: 'Partido da Liberdade', bandeira: 'educacao' })).vida;
  for (const a of ['celula', 'jornal', 'frente']) c = tenta(c, P({ o: 'partido41', acao: a }));
  c = viver(c, 1);
  gravar('clandestino41', c);
  // 5. Deputado federal formado em Direito, 2015–2020, com partido próprio registrado.
  let e = noAno(adulto(45, { semente: 505, municipioId: 'sao-paulo-sp' }), 2015); e.financas.conta = 5e6;
  e.caminhos.politica = undefined; e.anoAtual = { acoes: [] };
  e.educacao.concluidos.push({ cursoId: 'direito', nome: 'Direito', nivel: 'superior', area: 'direito', tFim: e.t - 300, instituicao: 'USP' } as never);
  const pe = entrarNaPolitica(e, 'comunidade'); pe.partido = 'MDB'; pe.tFiliacao = e.t - 60; pe.partidos = [{ sigla: 'MDB', tInicio: pe.tFiliacao }];
  pe.fase = 'mandato'; pe.reputacao = 70; pe.apoio = 55; pe.mandato = { cargo: 'deputado_federal', tInicio: e.t, tFim: e.t + 46, aprovacao: 55, feito: 0 };
  for (let k = 0; k < 2; k++) {
    for (const a of [P({ o: 'mandato41', acao: 'apresentar', tema: 'saude' }), P({ o: 'mandato41', acao: 'gabinete', perfil: 'tecnico' }), P({ o: 'mandato41', acao: 'emenda', destino: 'saude' }), P({ o: 'mandato41', acao: 'pesquisa' }), P({ o: 'mandato41', acao: 'cpi', tema: 'a violência nos estádios' }), P({ o: 'mandato41', acao: 'cpi_assinaturas' }), P({ o: 'partido41', acao: 'disputar_interno' }), P({ o: 'poder41', acao: 'pedir_cargo' }), P({ o: 'poder41', acao: 'aceitar_governo' })]) e = tenta(e, a);
    for (const pr of e.pol41?.projetos ?? []) e = tenta(e, P({ o: 'mandato41', acao: 'articular', id: pr.id }));
    e = viver(e, 1);
  }
  for (const a of ['pedir_cargo', 'aceitar_governo']) e = tenta(e, P({ o: 'poder41', acao: a }));
  gravar('deputado41', e);
  console.log('ok', d.clube20?.nome, s.socio41?.cargo, t.torcida40?.cargo, t.torcida40?.t41?.marcas.length, c.pol41?.partido?.fase, e.pol41?.projetos.length, !!e.pol41?.governo, e.caminhos.politica?.mandato?.cargo);
}
main();
