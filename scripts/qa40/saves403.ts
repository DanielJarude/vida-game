/** VIDA 40.3 · saves de QA visual: PM em SP, policial em Londres, sargento da Marinha, atirador rico, torcedor. Uso: esbuild ... --format=esm --outfile=x.mjs && node x.mjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import { writeFileSync, mkdirSync } from 'fs';
import { criarVida } from '../../src/motor/criacao';
import { avancarAno } from '../../src/motor/ano';
import { executar, type Acao } from '../../src/motor/acoes';
import { contratar } from '../../src/motor/sistemas/trabalho';
import { ocupacao } from '../../src/motor/dados/ocupacoes';
import { criarRng } from '../../src/motor/rng';
import type { Vida } from '../../src/motor/tipos';
import { transacao } from '../../src/motor/nucleo';
import { migrar } from '../../src/motor/sistemas/migracao';
import { carregarMundo } from '../../src/motor/mundo/carregar';
await carregarMundo();
const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: unknown): Acao => ({ tipo: 'personalizar', op } as Acao);
function adulto(municipioId: string, semente: number, anos = 30): Vida {
  let v = criarVida({ nome: 'Rafael', sobrenome: 'Moura', genero: 'masculino', municipioId, semente });
  for (let i = 0; i < anos; i++) { v = avancarAno(v).vida; if (v.momento) v = executar(v, { tipo: 'decidir', opcaoId: v.momento.opcoes.find(o => !o.bloqueio)!.id }).vida; if (v.morte) break; }
  v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined;
  return v;
}
function farda(oc: string, municipioId: string, semente: number, nome: string) {
  let v = adulto(municipioId.includes(':') ? 'sao-paulo-sp' : municipioId, semente, 28);
  if (municipioId.includes(':')) { v.financas.conta = 1_000_000; v.moradia.tipo = 'aluguel' as never; (v.eu as unknown as { nacionalidades: string[] }).nacionalidades = ['BR', 'PT']; }
  if (municipioId.includes(':')) v = transacao(v, (x, r) => { migrar(x, r, municipioId, 'pessoal'); }).vida;
  if (v.trabalho.atual) v.trabalho.atual = undefined as never;
  contratar(v, criarRng(semente), ocupacao(oc), 'concurso');
  const e = v.trabalho.atual!; e.formacaoAte = undefined;
  v.financas.conta = 50000;
  writeFileSync(`${pasta}/${nome}.json`, JSON.stringify(v));
  console.log(nome, e.ocupacaoId, v.moradia.municipioId);
}
farda('soldado_pm', 'sao-paulo-sp', 61, 'pm');
farda('policial', 'pt:lisboa', 62, 'lisboa');
farda('sargento', 'rio-de-janeiro-rj', 63, 'exercito');
// Atirador rico com armas e equipamentos.
let a = adulto('sao-paulo-sp', 64, 35);
a.financas.conta = 2_000_000;
for (const op of [{ o: 'armas40', acao: 'comprar', arma: 'revolver', acab: 'niquelado' }, { o: 'armas40', acao: 'comprar', arma: 'espingarda_dupla', acab: 'nogueira' }, { o: 'armas40', acao: 'associar' }, { o: 'equip40', acao: 'comprar', item: 'luneta' }, { o: 'equip40', acao: 'comprar', item: 'kit_limpeza' }])
  a = executar(a, P(op)).vida;
writeFileSync(`${pasta}/atirador.json`, JSON.stringify(a));
console.log('atirador', a.armas40?.armas.map(x => `${x.arma}/${x.acab}`));
// Torcedor em SP, sem organizada (para ver os grupos).
const t = adulto('sao-paulo-sp', 65, 22);
writeFileSync(`${pasta}/torcida.json`, JSON.stringify(t));
