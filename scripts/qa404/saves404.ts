/** VIDA 40.4 · saves de QA visual. Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import { writeFileSync, mkdirSync } from 'fs';
import { criarVida } from '../../src/motor/criacao';
import { avancarAno } from '../../src/motor/ano';
import { executar, type Acao } from '../../src/motor/acoes';
import { anoDoCrime40, fazerCrime40 } from '../../src/motor/v40/crime/crime40';
import { entrar } from '../../src/motor/sistemas/ilicito';
import { transacao } from '../../src/motor/nucleo';
import type { Vida } from '../../src/motor/tipos';
const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: unknown): Acao => ({ tipo: 'personalizar', op } as Acao);
function adulto(municipioId: string, semente: number, anos = 30): Vida {
  let v = criarVida({ nome: 'Rafael', sobrenome: 'Moura', genero: 'masculino', municipioId, semente });
  for (let i = 0; i < anos; i++) { v = avancarAno(v).vida; if (v.momento) v = executar(v, { tipo: 'decidir', opcaoId: v.momento.opcoes.find(o => !o.bloqueio)!.id }).vida; if (v.morte) break; }
  v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined;
  return v;
}
// 1. Crime: assaltante no 3º degrau (com equipe e trabalho grande) e estelionatário.
let v = adulto('rio-de-janeiro-rj', 40);
v.financas.conta = 3_000_000;
v.crime40 = { carreiras: {}, calor: 30, medo: 25, codigo: ['nao_rouba_trabalhador'], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [], contato: 'x' };
fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'assaltante' });
fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'estelionatario' });
v.crime40.carreiras.assaltante!.degrau = 3; v.crime40.carreiras.assaltante!.rep = 70; v.crime40.carreiras.assaltante!.trabalhos = 14;
for (let k = 0; k < 3; k++) v = executar(v, P({ o: 'crime40', acao: 'recrutar', carreira: 'assaltante' })).vida;
v.crime40!.propostas = []; anoDoCrime40(v);
writeFileSync(`${pasta}/crime404.json`, JSON.stringify(v));
// 2. Quem tinha as frentes antigas do Submundo (sem carreira ainda).
let a = adulto('sao-paulo-sp', 41);
a = transacao(a, (x, r) => { entrar(x, 'patrimonial', undefined, r); }).vida;
a.financas.conta = 200_000;
writeFileSync(`${pasta}/antigo404.json`, JSON.stringify(a));
// 3. Diretor de torcida (Flamengo).
let t = adulto('rio-de-janeiro-rj', 42);
t.financas.conta = 300_000;
t = executar(t, P({ o: 'torcida40', acao: 'entrar', clube: 'Flamengo' })).vida;
if (t.torcida40) { t.torcida40.cargo = 3; t.torcida40.reputacao = 55; t.torcida40.historico.push({ t: t.t - 24, texto: 'Organizou a primeira caravana.' }); }
writeFileSync(`${pasta}/torcida404.json`, JSON.stringify(t));
// 4. Concurseira em São Paulo, estudando para carreiras policiais.
let c = criarVida({ nome: 'Ana', sobrenome: 'Lima', genero: 'feminino', municipioId: 'sao-paulo-sp', semente: 43 });
for (let i = 0; i < 26; i++) { c = avancarAno(c).vida; if (c.momento) c = executar(c, { tipo: 'decidir', opcaoId: c.momento.opcoes.find(o => !o.bloqueio)!.id }).vida; }
c.momento = null; (c as unknown as { fila?: unknown }).fila = undefined;
c = executar(c, { tipo: 'rotina', id: 'estudar_concurso', ativa: true, nivel: 2 } as Acao).vida;
c.caminhos.concurso.meses = 18; c.caminhos.concurso.foco = 'policial'; c.caminhos.concurso.mesesFoco = 12;
writeFileSync(`${pasta}/concurso404.json`, JSON.stringify(c));
console.log('ok', Object.keys(v.crime40!.carreiras), v.crime40!.propostas.length, !!a.caminhos.envolvimento, t.torcida40?.cargo, c.caminhos.concurso.meses);
