/** VIDA 40 · saves de QA visual (uma vida com cada coisa nova). Uso: esbuild ... && node x.cjs <pasta> */
import '../../src/motor/sistemas/extrasCarregar38';
import '../../src/motor/sistemas/extrasCarregar40';
import { writeFileSync, mkdirSync } from 'fs';
import { criarVida } from '../../src/motor/criacao';
import { avancarAno } from '../../src/motor/ano';
import { executar, type Acao } from '../../src/motor/acoes';
import { fazerCrime40 } from '../../src/motor/v40/crime/crime40';
import { abrirEmpresa } from '../../src/motor/sistemas/empresas';
import { ofertasRurais } from '../../src/motor/v18/rural/acoes18';
import { todasAsPropriedades } from '../../src/motor/v18/rural/fazenda18';
import { anoDoCampo40 } from '../../src/motor/v40/campo40';
import type { Vida } from '../../src/motor/tipos';
const pasta = process.argv[2]; mkdirSync(pasta, { recursive: true });
const P = (op: unknown): Acao => ({ tipo: 'personalizar', op } as Acao);
function adulto(municipioId: string, semente: number, anos = 30): Vida {
  let v = criarVida({ nome: 'Rafael', sobrenome: 'Moura', genero: 'masculino', municipioId, semente });
  for (let i = 0; i < anos; i++) { v = avancarAno(v).vida; if (v.momento) v = executar(v, { tipo: 'decidir', opcaoId: v.momento.opcoes.find(o => !o.bloqueio)!.id }).vida; if (v.morte) break; }
  v.momento = null; (v as unknown as { fila?: unknown }).fila = undefined;
  return v;
}
// 1. O crime, a torcida, os equipamentos, a empresa com sucessor, a casa do lugar.
let v = adulto('rio-de-janeiro-rj', 40);
v.financas.conta = 3_000_000;
v.crime40 = { carreiras: {}, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [], contato: 'x' };
fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'assaltante' });
v = executar(v, P({ o: 'torcida40', acao: 'entrar', clube: 'Flamengo' })).vida;
v = executar(v, P({ o: 'equip40', acao: 'comprar', item: 'cameras' })).vida;
abrirEmpresa(v, 'restaurante', false);
writeFileSync(`${pasta}/crime.json`, JSON.stringify(v));
// 2. Dono de clube com diretoria.
let d = adulto('sao-paulo-sp', 41);
d.financas.conta = 3e9;
d = executar(d, { tipo: 'clube20', oque: { op: 'comprar', nome: 'Bahia', pais: 'BR' } } as Acao).vida;
if (d.clube20) { d.clube20.caixa = 5e8; for (const cargo of ['futebol', 'medico', 'financeiro']) d = executar(d, { tipo: 'clube20', oque: { op: 'diretoria', sub: { acao: 'contratar', cargo, i: 0 } } } as Acao).vida; }
writeFileSync(`${pasta}/clube.json`, JSON.stringify(d));
// 3. A vida no sítio, no Sul (enxaimel/chalé são da cidade; aqui, a roça).
let s = adulto('joinville-sc', 42);
s.financas.conta = 30_000_000;
const o = ofertasRurais(s).find(x => x.p.tipo === 'sitio');
if (o) { s = executar(s, { tipo: 'rural18', oque: { op: 'comprar', oferta: o.id } } as Acao).vida; const x = todasAsPropriedades(s).find(y => y.imovel)!; s.moradia = { ...s.moradia, tipo: 'propria', imovelId: x.imovel!.id }; x.p.rebanhos.push({ especie: 'cavalos', cabecas: 2, genetica: 50, sanidade: 70 } as never); anoDoCampo40(s); }
writeFileSync(`${pasta}/campo.json`, JSON.stringify(s));
console.log('ok', !!v.crime40, !!v.torcida40, !!d.clube20?.diretoria40, !!s.campo40);
