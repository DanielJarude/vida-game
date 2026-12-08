/** VIDA 52 · saves de QA do cartão da vida (uma vida terminada, rica; outra devendo). Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import '../../src/motor/sistemas/extrasCarregar43';
import '../../src/motor/sistemas/extrasCarregar44';
import { writeFileSync, mkdirSync } from 'fs';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { calcularHeranca } from '../../src/motor/sistemas/partilha';
import type { Dominio, Vida } from '../../src/motor/tipos';
import { disponibilidade, executar, type Acao } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { jogosDoAno41 } from '../../src/motor/v41/torcida/torcida41';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { transacao } from '../../src/motor/nucleo';
import { criarRng } from '../../src/motor/rng';
import { entrarNaBase, profissionalizar } from '../../src/motor/sistemas/esporte';
import { garantirFrente } from '../../src/motor/sistemas/frentes';
import { clubesDoPais } from '../../src/motor/dados/clubes';
import { esp42De } from '../../src/motor/v42/esporte/temporada42';

const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const gravar = (n: string, v: Vida) => { v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined; writeFileSync(`${pasta}/${n}.json`, JSON.stringify(v)); };
const morrer = (v: Vida, causa: string) => { v.morte = { t: v.t, causa, heranca: calcularHeranca(v) }; return v; };

const rica = adulto(83, { semente: 5201, genero: 'feminino', municipioId: 'recife-pe' });
rica.financas.conta = 4_870_000; rica.financas.dividas = []; rica.financas.negativado = false;
gravar('morta-rica', morrer(rica, 'de insuficiência cardíaca'));
const pobre = adulto(47, { semente: 5202, genero: 'masculino', municipioId: 'sao-paulo-sp' });
pobre.financas.conta = 0;
gravar('morto-cedo', morrer(pobre, 'num acidente de carro'));

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const tenta = (v: Vida, a: Acao) => (podeTentar(disponibilidade(v, a)) ? executar(v, a).vida : v);
(async () => {
  await carregarMundo(); definirPaisCorrente('BR');
  // O torcedor: diretor da organizada, com três jogos da liga já feitos (o momento e as situações do ano à vista).
  let t = adulto(30, { semente: 5203, genero: 'masculino', municipioId: 'sao-paulo-sp' });
  t.financas.conta = 400000;
  t = tenta(t, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' }));
  if (t.torcida40) { t.torcida40.cargo = 3; t.torcida40.reputacao = 70; }
  for (const j of jogosDoAno41(t, t.torcida40!).filter(j => j.fonte === 'liga').slice(0, 3)) t = tenta(t, P({ o: 'torcida41', acao: 'jogo', id: j.id, modo: 'cantar' }));
  gravar('torcedor', t);
  // O atleta: futebol, primeira divisão, a temporada de cinco jogos que decidem.
  const d: Dominio = 'futebol';
  const a = transacao(adulto(23, { semente: 5204, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 88, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 90;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, d, x.moradia.municipioId, clubesDoPais('BR').find(c => c.nome === 'Flamengo')!.nome);
    profissionalizar(x, criarRng(5204), 4);
  }).vida;
  esp42De(a);
  gravar('atleta', a);
  console.log('ok', !!t.torcida40, t.torcida40?.t41?.temporada?.jogos.filter(j => j.feito).length, !!a.caminhos.esporte);
})();
