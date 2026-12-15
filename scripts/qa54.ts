/**
 * VIDA 54 · saves de QA: vidas prontas para abrir as telas novas (a mesa da juíza, o júri do promotor, a fila do
 * defensor, a agência do empresário com negociação na mesa, a torcida com marcas no desenho). Gravados em
 * docs/vida54-qa/ (importar pelo menu de saves do jogo).
 *
 *   bash sim.sh scripts/qa54.ts
 */
import '../src/motor/sistemas/extrasCarregar38';
import '../src/motor/sistemas/extrasCarregar40';
import '../src/motor/sistemas/extrasCarregar41';
import '../src/motor/sistemas/extrasCarregar53';
import '../src/motor/sistemas/extrasCarregar54';
import { writeFileSync } from 'node:fs';
import { carregarMundo } from '../src/motor/mundo/carregar';
import { adulto } from '../src/motor/__tests__/cenarios';
import { executar, type Acao } from '../src/motor/acoes';
import { rngDe } from '../src/motor/rng';
import { ocupacao } from '../src/motor/dados/ocupacoes';
import { contratar } from '../src/motor/sistemas/trabalho';
import { jus54De, montarAnoJus54 } from '../src/motor/v54/justica/justica54';
import { anoDoEmpresario54 } from '../src/motor/v54/empresario/empresario54';
import type { Vida } from '../src/motor/tipos';

await carregarMundo();
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
const salvar = (n: string, v: Vida) => { v.momento = null; delete (v as { fila?: unknown }).fila; writeFileSync(`docs/vida54-qa/vida54-${n}.json`, JSON.stringify(v)); console.log(n); };

function jurista(id: string, ano: number, semente: number, casos?: string[]): Vida {
  const v = noAno(adulto(36, { semente, municipioId: 'campinas-sp' }), ano);
  v.educacao.concluidos.push({ cursoId: 'direito', nome: 'Direito', nivel: 'superior', area: 'direito', tFim: v.t - 120, instituicao: 'PUC-Campinas' });
  contratar(v, rngDe('qa54', id), ocupacao(id), 'oportunidade');
  const x = jus54De(v)!;
  x.pilha = 1800;
  montarAnoJus54(v, x);
  if (casos) x.casos = casos;
  return v;
}
salvar('juiza', jurista('juiz_direito', 2017, 541, ['j_custodia', 'j_juri', 'j_telefonema']));
salvar('promotor', jurista('promotor', 2021, 542, ['p_anpp', 'p_juri', 'p_vereador']));
salvar('defensora', jurista('defensor', 2019, 543, ['d_fila', 'd_juri', 'd_cumpriu']));

let e = noAno(adulto(36, { semente: 544, municipioId: 'sao-paulo-sp' }), 2009);
e.trabalho.experiencia.atleta = 150; e.financas.conta = 300000;
e = executar(e, P({ o: 'empresario54', acao: 'abrir' })).vida;
for (const a of e.emp54!.carteira) { a.forca += 22; a.pot = Math.max(a.pot, a.forca + 4); }
noAno(e, 2010); anoDoEmpresario54(e);
salvar('empresario', e);

let t = noAno(adulto(30, { semente: 545, municipioId: 'sao-paulo-sp' }), 2016);
t.financas.conta = 900000;
t = executar(t, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
t.torcida40!.cargo = 3;
for (const id of ['faixa', 'bandeirao', 'camisa', 'ala_samba']) t = executar(t, P({ o: 'torcida54', acao: 'sala', id })).vida;
salvar('torcedor', t);
