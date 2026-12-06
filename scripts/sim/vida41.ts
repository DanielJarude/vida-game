/**
 * VIDA 41 · simulação dos caminhos novos (o clube do dono e do presidente, a torcida, o partido, o mandato), com escolhas
 * aleatórias entre as ações possíveis de cada ano. Conta quedas (exceções), números inválidos e o que cada caminho
 * alcançou — para ver se a profundidade se abre de fato e se nada quebra em décadas de jogo.
 *
 *   npx esbuild scripts/sim/vida41.ts --bundle --platform=node --outfile=<scratch>/v41.cjs && N=20 node <scratch>/v41.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng, type Rng } from '../../src/motor/rng';
import { anoDe } from '../../src/motor/tempo';
import { entrarNaPolitica, PRIORIDADES } from '../../src/motor/sistemas/politica';
import { clubesAVenda, mercadoDoAno } from '../../src/motor/v20/clubes/clubes20';
import { jogosDoAno41, ETAPAS_CARAVANA41 } from '../../src/motor/v41/torcida/torcida41';
import { livres41 } from '../../src/motor/v41/clube/financas41';
import type { Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 12);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const C = (oque: Record<string, unknown>): Acao => ({ tipo: 'clube20', oque } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };

interface Conta { vidas: number; anos: number; quedas: string[]; invalidos: string[]; feitos: Record<string, number>; acoes: Record<string, number> }
const conta = (): Conta => ({ vidas: 0, anos: 0, quedas: [], invalidos: [], feitos: {}, acoes: {} });
const somar = (c: Conta, k: string) => { c.feitos[k] = (c.feitos[k] ?? 0) + 1; };

function numerosValidos(x: unknown, caminho: string, erros: string[]) {
  if (typeof x === 'number') { if (!Number.isFinite(x)) erros.push(caminho); return; }
  if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) numerosValidos(y, `${caminho}.${k}`, erros);
}

function rodar(nome: string, criar: (s: number) => Vida, acoesDoAno: (v: Vida, r: Rng) => Acao[], anos: number, final: (v: Vida, c: Conta) => void): Conta {
  const c = conta();
  for (let s = 1; s <= N; s++) {
    let v = criar(s);
    const r = criarRng(`${nome}_${s}`);
    c.vidas++;
    try {
      for (let k = 0; k < anos && !v.morte; k++) {
        const cand = acoesDoAno(v, r).sort(() => r.next() - 0.5);
        let feitas = 0;
        for (const a of cand) {
          if (feitas >= 6) break;
          if (!podeTentar(disponibilidade(v, a))) continue;
          v = executar(v, a).vida;
          const op = (a as { op?: { o: string; acao: string } }).op;
          const k2 = op ? `${op.o}:${op.acao}` : `clube20:${(a as { oque?: { op: string } }).oque?.op}`;
          c.acoes[k2] = (c.acoes[k2] ?? 0) + 1;
          feitas++;
        }
        v = viver(v, 1);
        c.anos++;
      }
      const erros: string[] = [];
      for (const campo of ['clube20', 'socio41', 'torcida40', 'pol41'] as const) numerosValidos((v as unknown as Record<string, unknown>)[campo], campo, erros);
      if (erros.length) c.invalidos.push(`${nome} ${s}: ${erros.slice(0, 3).join(', ')}`);
      final(v, c);
    } catch (e) {
      c.quedas.push(`${nome} ${s}: ${(e as Error).stack?.split('\n').slice(0, 3).join(' | ')}`);
    }
  }
  return c;
}

async function main() {
  await carregarMundo();
  definirPaisCorrente('BR');
  const res: Record<string, Conta> = {};

  // A · o dono, de 2012 a 2027.
  res.dono = rodar('dono', s => {
    let v = noAno(adulto(40, { semente: 100 + s, municipioId: 'campinas-sp' }), 2012); v.financas.conta = 4e8;
    const alvo = clubesAVenda(v, 'BR').filter(x => x.divisao === 4).sort((a, b) => a.preco - b.preco)[s % 3];
    return executar(v, C({ op: 'comprar', nome: alvo.nome, pais: 'BR' })).vida;
  }, (v, r) => {
    const c = v.clube20; if (!c) return [];
    const out: Acao[] = (c.mesa31 ?? []).map(m => C({ op: 'responder', id: m.id, opcao: r.pick(m.opcoes).id }));
    const m = mercadoDoAno(v); if (m.length) { const j = r.pick(m); out.push(C({ op: 'contratar', id: j.id, parcelar: r.chance(0.5) })); }
    const l = livres41(v); if (l.length) out.push(P({ o: 'clube41', acao: 'livre', id: r.pick(l).id }));
    out.push(P({ o: 'clube41', acao: 'renegociar' }));
    return out;
  }, 15, (v, c) => { if (v.clube20) somar(c, 'ainda_dono'); if ((v.clube20?.fin41?.excessos.length ?? 0) > 0) somar(c, 'punido_pelo_controle'); if (v.clube20?.fin41?.reneg) somar(c, 'renegociou'); if (Object.keys(v.clube20?.arcos41 ?? {}).length) somar(c, 'arcos_de_varios_anos'); });

  // B · o sócio, de 1995 a 2025.
  const ACOES_SOCIO = ['sede', 'social', 'grupo_situacao', 'grupo_oposicao', 'candidatar_conselho', 'campanha_visitar', 'campanha_debate', 'campanha_alianca', 'votar_aprovar', 'votar_reprovar', 'discurso', 'investigar', 'aceitar_convite', 'candidatar_presidente', 'pasta', 'enfrentar', 'candidatar_vice', 'substituir', 'sucessao', 'recompor', 'saf_externo'];
  res.socio = rodar('socio', s => {
    const v = noAno(adulto(28, { semente: 200 + s, municipioId: 'sao-paulo-sp' }), 1995); v.financas.conta = 2e6;
    return executar(v, P({ o: 'socio41', acao: 'associar', clube: 'Palmeiras', pais: 'BR' })).vida;
  }, () => ACOES_SOCIO.map(a => P({ o: 'socio41', acao: a })), 30, (v, c) => { const s = v.socio41; if (!s) return; somar(c, `cargo_${s.cargo}`); if (v.clube20?.modo41 === 'presidente') somar(c, 'presidente_com_clube'); if (s.saf) somar(c, 'saf'); });

  // C · a torcida, de 2003 a 2028.
  res.torcida = rodar('torcida', s => {
    const v = noAno(adulto(19, { semente: 300 + s, municipioId: 'sao-paulo-sp' }), 2003); v.financas.conta = 3e5;
    return executar(v, P({ o: 'torcida40', acao: 'entrar', clube: r0(s) })).vida;
  }, (v, r) => {
    const t = v.torcida40; if (!t || t.saiu !== undefined) return [];
    const out: Acao[] = [];
    const js = jogosDoAno41(v, t);
    for (const j of js) out.push(j.casa ? P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: r.pick(['cantar', 'festa', 'protesto', 'provocar']) }) : P({ o: 'torcida41', acao: 'caravana', id: j.id }));
    for (let k = 0; k < ETAPAS_CARAVANA41.length; k++) out.push(P({ o: 'torcida41', acao: 'etapa', escolha: r.pick(ETAPAS_CARAVANA41[k].opcoes).id }));
    for (const a of t.t41?.alas ?? []) out.push(P({ o: 'torcida41', acao: 'ala', ala: a.id, modo: r.pick(['aproximar', 'enfrentar']) }));
    for (const rv of t.t41?.rivais ?? []) out.push(P({ o: 'torcida41', acao: 'rival', clube: rv.clube, modo: r.pick(['pacto', 'faixa']) }));
    for (const m of ['alas', 'debate', 'promessa', 'radicais']) out.push(P({ o: 'torcida41', acao: 'campanha', modo: m }));
    out.push(P({ o: 'torcida40', acao: 'candidatar' }), P({ o: 'torcida41', acao: 'advogado' }), P({ o: 'torcida41', acao: 'cadastrar' }), P({ o: 'torcida40', acao: 'sede' }));
    return out;
  }, 25, (v, c) => { const t = v.torcida40; if (!t) return; somar(c, `cargo_${t.cargo}`); for (const m of t.t41?.marcas ?? []) somar(c, `marca_${m.tipo}`); if (t.t41?.alas.some(a => a.saiu !== undefined)) somar(c, 'racha'); });

  // D · o partido clandestino, de 1966 a 2000.
  const ACOES_PART = ['celula', 'jornal', 'cautela', 'frente', 'ficar', 'exilio', 'legalizar', 'coletar_rua', 'coletar_aliados', 'coletar_pagos', 'registrar', 'diretorio', 'filiar', 'formar_quadros', 'expulsar', 'reunificar', 'disputar_interno'];
  res.partido = rodar('partido', s => {
    const v = noAno(adulto(25, { semente: 400 + s, municipioId: 'sao-paulo-sp' }), 1966); v.financas.conta = 5e6;
    v.caminhos.politica = undefined; v.anoAtual = { acoes: [] };
    const p = entrarNaPolitica(v, 'estudantil'); p.reputacao = 40; p.apoio = 30;
    return executar(v, P({ o: 'partido41', acao: 'fundar', sigla: 'PLV', nome: 'Partido da Liberdade', bandeira: 'educacao', comunista: s % 2 === 0 || undefined })).vida;
  }, (_v, r) => ACOES_PART.filter(() => r.chance(0.7)).map(a => P({ o: 'partido41', acao: a })), 34, (v, c) => { const p = v.pol41?.partido; if (!p) return; somar(c, `fase_${p.fase}`); for (const m of v.pol41!.marcas) if (/exílio|polícia política|anistia|Voltou/.test(m.texto)) somar(c, m.texto.slice(0, 30)); });

  // E · o deputado federal, de 2011 a 2027.
  res.deputado = rodar('deputado', s => {
    const v = noAno(adulto(45, { semente: 500 + s, municipioId: 'sao-paulo-sp' }), 2011); v.financas.conta = 5e6;
    v.caminhos.politica = undefined; v.anoAtual = { acoes: [] };
    v.educacao.concluidos.push({ cursoId: 'direito', nome: 'Direito', nivel: 'superior', area: 'direito', tFim: v.t - 300, instituicao: 'USP' });
    const p = entrarNaPolitica(v, 'comunidade'); p.partido = 'MDB'; p.tFiliacao = v.t - 60; p.partidos = [{ sigla: 'MDB', tInicio: p.tFiliacao }];
    p.fase = 'mandato'; p.reputacao = 65; p.apoio = 50; p.mandato = { cargo: 'deputado_federal', tInicio: v.t, tFim: v.t + 46, aprovacao: 55, feito: 0 };
    return v;
  }, (v, r) => {
    const x = v.pol41;
    const out: Acao[] = [P({ o: 'mandato41', acao: 'apresentar', tema: r.pick(PRIORIDADES) }), P({ o: 'mandato41', acao: 'lado', lado: r.pick(['base', 'oposicao', 'independente']) }), P({ o: 'mandato41', acao: 'cpi', tema: 'as obras paradas' }), P({ o: 'mandato41', acao: 'cpi_assinaturas' }), P({ o: 'mandato41', acao: 'emenda', destino: r.pick(['saude', 'obra', 'base']) }), P({ o: 'mandato41', acao: 'gabinete', perfil: r.pick(['tecnico', 'politico']) }), P({ o: 'mandato41', acao: 'pesquisa' })];
    for (const pr of x?.projetos ?? []) out.push(P({ o: 'mandato41', acao: r.pick(['articular', 'urgencia']), id: pr.id }));
    for (const a of ['pedir_cargo', 'aceitar_governo', 'programa', 'verba', 'mesa_candidatar', 'mesa_bancadas', 'mesa_governo', 'mesa_cargos', 'mesa_pauta', 'mesa_votacao', 'pautar_governo', 'engavetar', 'stf_aceitar', 'stf_votacao', 'stf_aposentar']) out.push(P({ o: 'poder41', acao: a }));
    out.push(P({ o: 'poder41', acao: 'stf_responder', resposta: r.pick(['tecnica', 'politica', 'evasiva']) }), P({ o: 'poder41', acao: 'stf_votar', voto: r.pick(['relator', 'divergir', 'vista']) }));
    if (x?.governo?.crise) out.push(P({ o: 'poder41', acao: 'crise', opcao: r.pick(x.governo.crise.opcoes).id }));
    out.push(P({ o: 'partido41', acao: 'disputar_interno' }));
    return out;
  }, 16, (v, c) => { const x = v.pol41; if (!x) return; if ((x.projetos ?? []).some(p => p.resultado === 'sancionado')) somar(c, 'lei_aprovada'); if (x.exMesa?.length || x.mesa) somar(c, 'presidiu_a_casa'); if (x.exGoverno?.length || x.governo) somar(c, 'foi_do_governo'); if (x.stf) somar(c, 'stf'); if (x.cpi?.fase === 'relatorio') somar(c, 'cpi_relatorio'); if ((x.interno?.nivel ?? 0) >= 4) somar(c, 'direcao_estadual_ou_mais'); });

  for (const [k, c] of Object.entries(res)) {
    console.log(`\n== ${k}: ${c.vidas} vidas, ${c.anos} anos · quedas ${c.quedas.length} · números inválidos ${c.invalidos.length}`);
    for (const q of c.quedas.slice(0, 5)) console.log('  QUEDA', q);
    for (const q of c.invalidos.slice(0, 5)) console.log('  INVÁLIDO', q);
    console.log('  alcançado:', JSON.stringify(c.feitos));
    console.log('  ações:', Object.entries(c.acoes).sort((a, b) => b[1] - a[1]).map(([a, n]) => `${a}=${n}`).join(' '));
  }
}
function r0(s: number) { return ['Corinthians', 'Palmeiras', 'São Paulo'][s % 3]; }
main().catch(e => { console.error(e); process.exit(1); });
