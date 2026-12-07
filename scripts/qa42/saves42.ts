/** VIDA 42 · saves de QA visual (atletas de cada família, artistas de cada linguagem). Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import { writeFileSync, mkdirSync } from 'fs';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { criarRng } from '../../src/motor/rng';
import { transacao } from '../../src/motor/nucleo';
import { entrarNaBase, profissionalizar } from '../../src/motor/sistemas/esporte';
import { garantirFrente } from '../../src/motor/sistemas/frentes';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { clubesDoPais } from '../../src/motor/dados/clubes';
import { esp42De, escolhasDo42, atletaAtivo42 } from '../../src/motor/v42/esporte/temporada42';
import { art42De, artistaAtivo42, escolhasDaData42 } from '../../src/motor/v42/arte/arte42';
import { opcoesDaEtapa42, etapaAtual42 } from '../../src/motor/v42/arte/projeto42';
import { garantirMesa42 } from '../../src/motor/v42/mesa42';
import { ano42 } from '../../src/motor/v42/comum42';
import type { Dominio, Vida } from '../../src/motor/tipos';

const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const tenta = (v: Vida, a: Acao) => podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v;
const limpar = (v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; return v; };
const gravar = (n: string, v: Vida) => writeFileSync(`${pasta}/${n}.json`, JSON.stringify(limpar(v)));

function atleta(d: Dominio, ano: number, s: number, nivel: 1 | 2 | 3 | 4, clube?: string): Vida {
  return transacao(noAno(adulto(22, { semente: s, genero: s % 2 ? 'masculino' : 'feminino', municipioId: 'rio-de-janeiro-rj' }), ano), x => {
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 86, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 88;
    entrarNaBase(x, d, x.moradia.municipioId, clube ?? `equipe de ${d}`);
    profissionalizar(x, criarRng(s), nivel);
  }).vida;
}
function artista(oc: string, d: Dominio, ano: number, s: number): Vida {
  return transacao(noAno(adulto(29, { semente: s, genero: s % 2 ? 'masculino' : 'feminino', municipioId: 'sao-paulo-sp' }), ano), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 80, interesse: 95, meses: 120, auge: 90 });
    x.trabalho.atual = undefined; x.educacao.matricula = undefined;
    contratar(x, criarRng(s), ocupacao(oc), 'convite');
    x.financas.conta += 80000;
  }).vida;
}
/** Uma temporada inteira jogada (escolhas variadas) e a seguinte pela metade. */
function temporadas(v: Vida, anos: number, metade = true): Vida {
  const r = criarRng('qa42');
  for (let k = 0; k <= anos; k++) {
    const a = atletaAtivo42(v); if (!a) break;
    const x = esp42De(v)!;
    const js = x.jogos.filter(j => !j.feito);
    const n = k === anos && metade ? 2 : js.length;
    if (a.familia === 'circuito') v = tenta(v, P({ o: 'esporte42', acao: 'grupo', grupo: 'pico', alvo: x.jogos[4].id }));
    if (a.familia === 'luta') v = tenta(v, P({ o: 'esporte42', acao: 'grupo', grupo: 'corte', alvo: 'moderado' }));
    for (const j of js.slice(0, n)) v = tenta(v, P({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: r.pick(escolhasDo42(v, j, a.familia)).id }));
    v = tenta(v, P({ o: 'esporte42', acao: 'torcida', torcida: 'autografos' }));
    garantirMesa42(v);
    if (k < anos) { const s = v.c42?.mesa[0]; if (s) v = tenta(v, P({ o: 'mesa42', acao: 'responder', id: s.id, resposta: s.opcoes[0].id })); v = viver(v, 1); }
  }
  return v;
}
function anosDeArte(v: Vida, anos: number): Vida {
  const r = criarRng('qa42a');
  for (let k = 0; k <= anos; k++) {
    const a = artistaAtivo42(v); if (!a) break;
    const x = art42De(v)!;
    const ds = x.datas.filter(d => !d.feito);
    for (const d of ds.slice(0, k === anos ? 2 : ds.length)) v = tenta(v, P({ o: 'arte42', acao: 'data', id: d.id, escolha: r.pick(escolhasDaData42(a.ling, d)).id }));
    if (!art42De(v)!.projeto) v = tenta(v, P({ o: 'arte42', acao: 'comecar', tipo: { musica: 'album', cena: 'peca', danca: 'espetaculo', escrita: 'livro' }[a.ling] }));
    for (let e = 0; e < 2; e++) { const p = art42De(v)!.projeto; if (!p) break; v = tenta(v, P({ o: 'arte42', acao: 'etapa', escolha: r.pick(opcoesDaEtapa42(p.tipo, etapaAtual42(p), ano42(v))).id })); }
    garantirMesa42(v);
    if (k < anos) { const s = v.c42?.mesa[0]; if (s) v = tenta(v, P({ o: 'mesa42', acao: 'responder', id: s.id, resposta: s.opcoes[0].id })); v = viver(v, 1); }
  }
  return v;
}

async function main() {
  await carregarMundo(); definirPaisCorrente('BR');
  const fla = clubesDoPais('BR').find(c => c.nome === 'Flamengo')!.nome;
  // 1. Futebol, Flamengo, 2014: três temporadas — a torcida já forma opinião.
  let f = atleta('futebol', 2014, 4251, 4, fla);
  f = transacao(f, x => { esp42De(x)!.torcida = 80; }).vida;
  f = temporadas(f, 3);
  gravar('futebol42', f);
  // 2. Tênis 2008 (circuito, Grand Slams).
  gravar('tenis42', temporadas(atleta('tenis', 2008, 4252, 4), 1));
  // 3. Lutas 2012 (cartel, cinturão).
  gravar('lutas42', temporadas(atleta('lutas', 2012, 4253, 3), 2));
  // 4. Vôlei 1998.
  gravar('volei42', temporadas(atleta('volei', 1998, 4254, 4), 1));
  // 5. Música 1978 (censura, LP), com álbum em andamento.
  gravar('musica42', anosDeArte(artista('musico_profissional', 'musica', 1978, 4261), 2));
  // 6. Atriz 2016 (testes, streaming).
  gravar('ator42', anosDeArte(artista('ator', 'teatro', 2016, 4262), 1));
  // 7. Bailarina 1999 (Joinville).
  gravar('danca42', anosDeArte(artista('bailarino', 'danca', 1999, 4263), 1));
  // 8. Escritor 2010 (Flip, Bienal).
  gravar('escrita42', anosDeArte(artista('escritor', 'escrita', 2010, 4264), 2));
  console.log('ok', f.c42?.esp?.torcida, f.c42?.esp?.livro.length, f.c42?.mesa.length);
}
main();
