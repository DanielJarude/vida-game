/** VIDA 50 · sanidade: o atleta joga os marcantes de um jeito e a temporada respeita (copas, tabela). */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import '../../src/motor/sistemas/extrasCarregar41';
import '../../src/motor/sistemas/extrasCarregar42';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { viver } from '../../src/motor/__tests__/ajuda';
import { carregarMundo } from '../../src/motor/mundo/carregar';
import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { transacao } from '../../src/motor/nucleo';
import { criarRng } from '../../src/motor/rng';
import { entrarNaBase, profissionalizar } from '../../src/motor/sistemas/esporte';
import { garantirFrente } from '../../src/motor/sistemas/frentes';
import { clubesDoPais } from '../../src/motor/dados/clubes';
import { esp42De, jogar42, tendencia50 } from '../../src/motor/v42/esporte/temporada42';
import type { Dominio, Vida } from '../../src/motor/tipos';

function atleta(d: Dominio, nivel: 1 | 2 | 3 | 4, semente: number, clube = 'Flamengo'): Vida {
  return transacao(adulto(21, { semente, genero: 'masculino', municipioId: 'rio-de-janeiro-rj' }), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: 88, interesse: 95, meses: 140, auge: 100 });
    x.corpo.forma = 90;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, d, x.moradia.municipioId, d === 'futebol' ? clubesDoPais('BR').find(c => c.nome === clube)!.nome : `equipe de ${d}`);
    profissionalizar(x, criarRng(semente), nivel);
  }).vida;
}
(async () => {
  await carregarMundo(); definirPaisCorrente('BR');
  for (const d of (process.env.D ?? 'futebol').split(',') as Dominio[]) for (let s = 0; s < Number(process.env.N ?? 3); s++) {
    let v = atleta(d, 4, 5000 + s);
    for (let ano = 0; ano < 3; ano++) {
      const x = esp42De(v)!;
      const ruim = s % 2 === 1; // metade joga "poupar" sempre; metade "arriscar"
      const t0 = tendencia50(v); if (process.env.DBG) console.log("prep", x.ano, JSON.stringify(x.copas50), v.t % 12);
      for (let k = 0; k < 15; k++) { const j = x.jogos.find(y => !y.feito); if (!j) break; jogar42(v, j.id, ruim ? (d === 'futebol' || d === 'basquete' ? 'poupar' : 'classificar') : (d === 'futebol' || d === 'basquete' ? 'arriscar' : 'atacar')); }
      const t1 = tendencia50(v);
      const linhas = x.jogos.filter(j => j.ano === x.ano).map(j => `${j.titulo} → ${j.feito?.placar}${j.feito?.penaltis ? ` (pên. ${j.feito.penaltis})` : ''}`);
      v = viver(v, 1); v.momento = null;
      const e = v.caminhos.esporte!;
      const t = e.temporadas?.[e.temporadas.length - 1];
      console.log(`\n${d} s${s} ${ruim ? 'POUPAR' : 'ARRISCAR'} ano ${t?.ano}: tendência ${t0?.antes}→${t1?.agora}; colocação ${t?.colocacao}; copas ${(t?.copas ?? []).map(c => `${c.id}:${c.fase}`).join(' ')}${t?.titulos !== undefined ? ` títulos ${t.titulos}` : ''}`);
      for (const l of linhas) console.log('   ' + l);
      for (const n of x.notas50 ?? []) console.log('   · ' + n.ano + ' ' + n.texto);
    }
  }
})();
