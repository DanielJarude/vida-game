/**
 * VIDA 42 · simulação da temporada vivida (atletas de cada família) e da arte a fundo (cada linguagem), em três épocas,
 * com escolhas aleatórias entre as ações possíveis de cada ano — e um grupo de controle que não decide nada. Conta quedas,
 * números inválidos, a nota média do ano, o que os marcantes somaram, o status com a torcida, obras, contratos, fãs.
 *
 *   npx esbuild scripts/sim/vida42.ts --bundle --platform=node --outfile=<scratch>/v42.cjs && N=10 node <scratch>/v42.cjs
 */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng, type Rng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { entrarNaBase, profissionalizar } from '../../src/motor/sistemas/esporte';
import { garantirFrente } from '../../src/motor/sistemas/frentes';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { clubesDoPais } from '../../src/motor/dados/clubes';
import { executarEsports25, forcaDoNivel } from '../../src/motor/v25/esports/esports25';
import { atletaAtivo42, esp42De, escolhasDo42 } from '../../src/motor/v42/esporte/temporada42';
import { acoesDaTorcida42, statusDaTorcida42 } from '../../src/motor/v42/esporte/torcida42';
import { art42De, artistaAtivo42, escolhasDaData42, ROTULO_GRUPO_ARTE42 } from '../../src/motor/v42/arte/arte42';
import { opcoesDaEtapa42, etapaAtual42 } from '../../src/motor/v42/arte/projeto42';
import { projetosPossiveis42 } from '../../src/motor/v42/arte/arteOps42';
import { garantirMesa42 } from '../../src/motor/v42/mesa42';
import { ano42 } from '../../src/motor/v42/comum42';
import type { Dominio, Vida } from '../../src/motor/tipos';

const N = Number(process.env.N ?? 8);
const ANOS = Number(process.env.ANOS ?? 10);
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };

interface Conta { vidas: number; anos: number; quedas: string[]; invalidos: string[]; feitos: Record<string, number>; acoes: Record<string, number>; somas: number[]; notas: number[] }
const conta = (): Conta => ({ vidas: 0, anos: 0, quedas: [], invalidos: [], feitos: {}, acoes: {}, somas: [], notas: [] });
const somar = (c: Conta, k: string, n = 1) => { c.feitos[k] = (c.feitos[k] ?? 0) + n; };

function numerosValidos(x: unknown, caminho: string, erros: string[]) {
  if (typeof x === 'number') { if (!Number.isFinite(x)) erros.push(caminho); return; }
  if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) numerosValidos(y, `${caminho}.${k}`, erros);
}

function atleta(d: Dominio | 'esports', ano: number, s: number): Vida {
  let v = noAno(adulto(21, { semente: 4200 + s, genero: s % 2 ? 'masculino' : 'feminino', municipioId: 'rio-de-janeiro-rj' }), ano);
  v = transacao(v, x => {
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    if (d === 'esports') {
      executarEsports25(x, { op: 'comecar', jogo: 'cs' });
      const e = x.esports25!;
      e.fase = 'profissional'; e.nivel = 3;
      for (const k of Object.keys(e.atributos)) (e.atributos as Record<string, number>)[k] = forcaDoNivel('cs', 3) + (s % 4) * 2;
      e.equipe = { nome: 'Equipe Teste', nivel: 3, forca: 62, desde: x.t, salario: 4000, titular: true };
      return;
    }
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 70 + (s % 4) * 7, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 88;
    entrarNaBase(x, d, x.moradia.municipioId, d === 'futebol' ? clubesDoPais('BR').find(c => c.nome === 'Flamengo')!.nome : `equipe de ${d}`);
    profissionalizar(x, criarRng(4200 + s), ((s % 4) + 1) as 1 | 2 | 3 | 4);
  }).vida;
  return v;
}

function artista(oc: string, d: Dominio, ano: number, s: number): Vida {
  return transacao(noAno(adulto(26, { semente: 4300 + s, genero: s % 2 ? 'masculino' : 'feminino', municipioId: 'sao-paulo-sp' }), ano), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 68 + (s % 4) * 6, interesse: 95, meses: 120, auge: 90 });
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    contratar(x, criarRng(4300 + s), ocupacao(oc), 'convite');
    x.financas.conta += 60000;
  }).vida;
}

function acoesDoAtleta(v: Vida, r: Rng): Acao[] {
  const a = atletaAtivo42(v); if (!a) return [];
  const x = esp42De(v)!;
  const out: Acao[] = [];
  for (const j of x.jogos) if (!j.feito) out.push(P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: r.pick(escolhasDo42(v, j, a.familia)).id }));
  for (const g of ['cobrar', 'conversar_tecnico', 'defender_jovem', 'treino_extra', 'descansar']) if (r.chance(0.4)) out.push(P({ o: 'esporte42', acao: 'grupo', grupo: g }));
  if (a.familia === 'circuito') out.unshift(P({ o: 'esporte42', acao: 'grupo', grupo: 'pico', alvo: r.pick(x.jogos).id }));
  if (a.familia === 'luta') out.unshift(P({ o: 'esporte42', acao: 'grupo', grupo: 'corte', alvo: r.pick(['forte', 'moderado', 'subir']) }));
  for (const t of acoesDaTorcida42(x)) if (r.chance(0.35)) out.push(P({ o: 'esporte42', acao: 'torcida', torcida: t }));
  garantirMesa42(v);
  for (const s of v.c42?.mesa ?? []) if (s.area === 'esporte') out.push(P({ o: 'mesa42', acao: 'responder', id: s.id, resposta: r.pick(s.opcoes).id }));
  return out;
}

function acoesDoArtista(v: Vida, r: Rng): Acao[] {
  const a = artistaAtivo42(v); if (!a) return [];
  const x = art42De(v)!;
  const out: Acao[] = [];
  for (const d of x.datas) if (!d.feito) out.push(P({ o: 'arte42', acao: 'data', id: d.id, escolha: r.pick(escolhasDaData42(a.ling, d)).id }));
  if (!x.projeto) out.push(P({ o: 'arte42', acao: 'comecar', tipo: r.pick(projetosPossiveis42(v, a.ling)) }));
  else { const ops = opcoesDaEtapa42(x.projeto.tipo, etapaAtual42(x.projeto), ano42(v)); out.push(P({ o: 'arte42', acao: 'etapa', escolha: r.pick(ops).id }), P({ o: 'arte42', acao: 'etapa', escolha: r.pick(ops).id })); }
  for (const g of Object.keys(ROTULO_GRUPO_ARTE42)) if (r.chance(0.3)) out.push(P({ o: 'arte42', acao: 'grupo', grupo: g }));
  garantirMesa42(v);
  for (const s of v.c42?.mesa ?? []) if (s.area === 'arte') out.push(P({ o: 'mesa42', acao: 'responder', id: s.id, resposta: r.pick(s.opcoes).id }));
  return out;
}

function rodar(nome: string, criar: (s: number) => Vida, decide: boolean, area: 'esporte' | 'arte'): Conta {
  const c = conta();
  for (let s = 1; s <= N; s++) {
    let v = criar(s);
    const r = criarRng(`${nome}_${s}`);
    c.vidas++;
    try {
      for (let k = 0; k < ANOS && !v.morte; k++) {
        if (decide) {
          const cand = area === 'esporte' ? acoesDoAtleta(v, r) : acoesDoArtista(v, r);
          // os jogos e as datas na ordem; o resto embaralhado
          const ordem = cand.filter(a => ['jogar', 'data', 'pico', 'corte'].includes(((a as { op: { acao: string; grupo?: string } }).op.acao === 'grupo' ? (a as { op: { grupo: string } }).op.grupo : (a as { op: { acao: string } }).op.acao)));
          const resto = cand.filter(a => !ordem.includes(a)).sort(() => r.next() - 0.5);
          for (const a of [...ordem.filter(a => ['pico', 'corte'].includes((a as { op: { grupo?: string } }).op.grupo ?? '')), ...ordem.filter(a => !['pico', 'corte'].includes((a as { op: { grupo?: string } }).op.grupo ?? '')), ...resto.slice(0, 8)]) {
            if (!podeTentar(disponibilidade(v, a))) continue;
            v = executar(v, a).vida;
            const op = (a as { op: { o: string; acao: string } }).op;
            c.acoes[`${op.o}:${op.acao}`] = (c.acoes[`${op.o}:${op.acao}`] ?? 0) + 1;
          }
        }
        v = viver(v, 1);
        c.anos++;
        const x = area === 'esporte' ? v.c42?.esp : v.c42?.art;
        const l = x?.livro.filter(y => y.linhas.length).slice(-1)[0];
        if (l && area === 'esporte' && l.soma !== undefined) c.somas.push(l.soma);
        if (l) for (const y of l.linhas) if (y.nota !== undefined) c.notas.push(y.nota);
      }
      const erros: string[] = [];
      numerosValidos(v.c42, 'c42', erros);
      if (!Number.isFinite(v.financas.conta)) erros.push('conta');
      if (erros.length) c.invalidos.push(`${nome} ${s}: ${erros.slice(0, 3).join(', ')}`);
      if (area === 'esporte') {
        const x = v.c42?.esp;
        if (x) { somar(c, `torcida_${statusDaTorcida42(x.torcida)}`); if (Object.values(x.torcidas ?? {}).some(t => t.apelido)) somar(c, 'apelido'); if (x.cartel?.cinturao) somar(c, 'cinturao'); if (x.grupo.some(p => p.saiu !== undefined)) somar(c, 'grupo_mudou'); }
        else somar(c, 'sem_carreira_no_fim');
      } else {
        const x = v.c42?.art;
        if (x) { somar(c, 'obras', x.projetos.filter(p => p.recepcao !== undefined).length); somar(c, 'engavetados', x.projetos.filter(p => p.abandonado).length); if (x.contrato) somar(c, 'com_contrato'); if (x.faClube) somar(c, 'fa_clube'); somar(c, `fas_${x.fas >= 75 ? 'devotos' : x.fas >= 50 ? 'apaixonados' : x.fas >= 25 ? 'fieis' : 'poucos'}`); }
        else somar(c, 'sem_carreira_no_fim');
      }
      somar(c, 'marcas', v.c42?.marcas.length ?? 0);
      if (Object.keys(v.c42?.arcos ?? {}).length || (v.c42?.mesa ?? []).some(s => (s.fase ?? 0) > 0)) somar(c, 'arco_aberto');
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
  const ESPORTES: (Dominio | 'esports')[] = ['futebol', 'basquete', 'volei', 'futsal', 'tenis', 'natacao', 'atletismo', 'lutas', 'esports'];
  const ARTES: [string, Dominio][] = [['musico_profissional', 'musica'], ['ator', 'teatro'], ['bailarino', 'danca'], ['escritor', 'escrita']];
  for (const ano of [1972, 1996, 2016]) {
    for (const d of ESPORTES) {
      if (d === 'esports' && ano < 2005) continue;
      res[`${d}_${ano}`] = rodar(`${d}_${ano}`, s => atleta(d, ano, s), true, 'esporte');
    }
    for (const [oc, d] of ARTES) res[`${oc}_${ano}`] = rodar(`${oc}_${ano}`, s => artista(oc, d, ano, s), true, 'arte');
  }
  // O controle: sem decidir nada (os marcantes simulados não devem mudar a nota do ano em média).
  res.futebol_controle = rodar('futebol_controle', s => atleta('futebol', 2016, s), false, 'esporte');
  res.musica_controle = rodar('musica_controle', s => artista('musico_profissional', 'musica', 2016, s), false, 'arte');

  let quedas = 0, inval = 0;
  for (const [k, c] of Object.entries(res)) {
    quedas += c.quedas.length; inval += c.invalidos.length;
    console.log(`\n== ${k}: ${c.vidas} vidas, ${c.anos} anos · quedas ${c.quedas.length} · inválidos ${c.invalidos.length} · nota média ${media(c.notas).toFixed(2)}${c.somas.length ? ` · soma média ${media(c.somas).toFixed(2)} (min ${Math.min(...c.somas).toFixed(2)}, max ${Math.max(...c.somas).toFixed(2)})` : ''}`);
    for (const q of c.quedas.slice(0, 3)) console.log('  QUEDA', q);
    for (const q of c.invalidos.slice(0, 3)) console.log('  INVÁLIDO', q);
    console.log('  alcançado:', JSON.stringify(c.feitos));
    console.log('  ações:', Object.entries(c.acoes).sort((a, b) => b[1] - a[1]).map(([a, n]) => `${a}=${n}`).join(' '));
  }
  console.log(`\nTOTAL quedas ${quedas} · inválidos ${inval}`);
}
main().catch(e => { console.error(e); process.exit(1); });
